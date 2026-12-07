/*  newsproducts.js -- news products, the way Dave and CC redesigned them 11/1/26.
	
	A product is a record in the newsproducts table: short name, owner,
	title, description, image, tabs, the user's CSS and JavaScript, and a
	private flag. Each tab draws its feeds from one of the owner's
	categories or reading lists. The page is rendered here, river and all,
	so a reader needs nothing from FeedLand but the file. Each tab's river
	is also available by itself, as JSON and as HTML.
	
	On the desktop the page is pushed to a host on the web whenever one of
	the product's feeds gets a new item. The host only stores and serves,
	like a publicfolder; config.newsProductHost says where it is. Where
	there's no host, the page is served live at /products/owner/name/.
	
	Old products, the Settings fields and the outline kind, are untouched.
	They live in feedland.js under /newsproduct. By CC, 11/1/26.
	
	12/4/26 by CC -- on the desktop a product is a file, not a record.
	config.newsProductsFolder names a folder in the data folder, and each
	file in it is a product: daves-news.json is the product whose short
	name is daves-news. A person makes one in a text editor, changes it by
	saving, removes it by deleting the file. Dave: "the editors can live
	externally. other people can make editors. but setting a standard for
	the JSON that's what we need." The folder is watched with chokidar,
	so a save is rendered and pushed right away. A server, which has no
	config.newsProductsFolder, keeps its products in the database as
	before.  */

const fs = require ("fs");
const path = require ("path"); //12/4/26 by CC
const request = require ("request");
const utils = require ("daveutils");

var config, database; //set by start, feedland's own config and database objects
var whenLastProductCheck = new Date (0);
var flCheckingProducts = false;

function start (theConfig, theDatabase) {
	config = theConfig;
	database = theDatabase;
	if ((config.newsProductHost !== undefined) && (typeof config.newsProductHost !== "object")) { //12/6/26 by CC -- a config.json from before 11/1/26 can have a string here, a domain name; the host is an object with two addresses now, so a string isn't one, and we go on as a server with no host
		config.newsProductHost = undefined;
		}
	if (usingProductsFolder ()) { //12/4/26 by CC
		startProductsFolder ();
		}
	}

function encodeHtml (theString) {
	if ((theString === undefined) || (theString === null)) {
		return ("");
		}
	return (theString.toString ().replace (/&/g, "&amp;").replace (/</g, "&lt;").replace (/>/g, "&gt;").replace (/"/g, "&quot;"));
	}
function isLegalProductName (name) { //letters, numbers, dashes and underscores; it's part of the page's address
	if ((name === undefined) || (name.length === 0)) {
		return (false);
		}
	for (var i = 0; i < name.length; i++) {
		const ch = name [i];
		if (!(utils.isAlpha (ch) || utils.isNumeric (ch) || (ch === "_") || (ch === "-"))) {
			return (false);
			}
		}
	return (true);
	}
function getPublicUrl (productRec) { //where readers find the page
	if (config.newsProductHost === undefined) {
		return (config.urlServerForClient + "products/" + productRec.screenname + "/" + productRec.name + "/");
		}
	else {
		return (config.newsProductHost.urlPublicFolder + productRec.screenname + "/" + productRec.name + "/");
		}
	}
function getLocalUrl (productRec) { //the live render on this server
	return (config.urlServerForClient + "products/" + productRec.screenname + "/" + productRec.name + "/");
	}
var productsFolderState = new Object (); //12/4/26 by CC -- for each product in the newsProducts folder, by short name: the newest item we saw at its last render, when that was and where the page went (what the database keeps in the product's row), and the file's text the last time we acted on it
var productsFolderQueue = new Array (), flProductsFolderQueueBusy = false; //12/4/26 by CC -- the products whose files changed, waiting their turn to be rendered and pushed, one at a time

function usingProductsFolder () { //12/4/26 by CC -- true on the desktop, where config.newsProductsFolder names the folder; a server keeps its products in the database
	return ((typeof config.newsProductsFolder === "string") && (config.newsProductsFolder.length > 0));
	}
function getProductsFolderState (name) { //12/4/26 by CC
	if (productsFolderState [name] === undefined) {
		productsFolderState [name] = {
			idLastItem: 0,
			whenRendered: undefined,
			urlPublic: undefined,
			jsontext: undefined
			};
		}
	return (productsFolderState [name]);
	}
function getNameFromProductFile (fname) { //12/4/26 by CC -- daves-news.json is the product daves-news; undefined for a file that isn't a product, .DS_Store for one
	const lowername = utils.stringLower (fname);
	const extension = ".json";
	if (!lowername.endsWith (extension)) {
		return (undefined);
		}
	const name = lowername.substring (0, lowername.length - extension.length);
	if (isLegalProductName (name)) {
		return (name);
		}
	else {
		return (undefined);
		}
	}
function getProductFilePath (name, callback) { //12/4/26 by CC -- the file whose name is the product's short name, however its letters are capitalized; undefined when there is none
	fs.readdir (config.newsProductsFolder, function (err, theList) {
		var thePath;
		if (!err) {
			theList.forEach (function (fname) {
				if (getNameFromProductFile (fname) === name) {
					thePath = config.newsProductsFolder + fname;
					}
				});
			}
		callback (thePath);
		});
	}
function getJsonErrorMessage (jsontext, err) { //12/4/26 by CC -- what's wrong with the JSON and where; an older Node says only how many characters in, so the line and column are worked out here
	var message = err.message;
	if (message.indexOf ("(line ") === -1) {
		const theMatch = /position (\d+)/.exec (message);
		if (theMatch !== null) {
			const ixError = Number (theMatch [1]);
			const linesBefore = jsontext.substring (0, ixError).split ("\n");
			const lineNum = linesBefore.length;
			const columnNum = linesBefore [linesBefore.length - 1].length + 1;
			message += " (line " + lineNum + " column " + columnNum + ")";
			}
		}
	return (message);
	}
function getProductFromFile (screenname, name, callback) { //12/4/26 by CC -- the product's record, read from its file; calls back with the file's text as the third param, even when the file can't be made into a product
	getProductFilePath (name, function (thePath) {
		if (thePath === undefined) {
			const message = "Can't find the news product \"" + name + "\" because there is no file named " + name + ".json in the newsProducts folder.";
			callback ({message});
			return;
			}
		fs.readFile (thePath, function (err, filetext) {
			if (err) {
				callback (err);
				return;
				}
			var jsontext = filetext.toString ();
			if (jsontext.charCodeAt (0) === 0xFEFF) { //a byte order mark, some text editors put one at the start of a file
				jsontext = jsontext.substring (1);
				}
			var jstruct;
			try {
				jstruct = JSON.parse (jsontext);
				}
			catch (err) {
				const message = "Can't read the news product \"" + name + "\" because there's a mistake in its file, " + name + ".json: " + getJsonErrorMessage (jsontext, err) + ".";
				callback ({message, flBadFile: true}, undefined, jsontext);
				return;
				}
			if ((typeof jstruct !== "object") || (jstruct === null) || Array.isArray (jstruct)) {
				const message = "Can't read the news product \"" + name + "\" because its file, " + name + ".json, doesn't start with { and end with }.";
				callback ({message, flBadFile: true}, undefined, jsontext);
				return;
				}
			jstruct.name = name; //the file's name is the short name; a name inside the file doesn't count
			delete jstruct.oldName;
			const cleaned = cleanProductRec (jstruct, "read the news product \"" + name + "\"");
			if (cleaned.err !== undefined) {
				cleaned.err.flBadFile = true;
				callback (cleaned.err, undefined, jsontext);
				return;
				}
			const productRec = cleaned.productRec;
			const theState = getProductsFolderState (name);
			productRec.screenname = screenname;
			productRec.whenRendered = theState.whenRendered;
			productRec.idLastItem = theState.idLastItem;
			productRec.urlPublic = theState.urlPublic;
			callback (undefined, productRec, jsontext);
			});
		});
	}
function getProductsInFolder (screenname, callback) { //12/4/26 by CC -- every product in the folder, in order by name; a file that can't be read is in the list too, as a private product with nothing in it and fileError saying why
	fs.readdir (config.newsProductsFolder, function (err, theList) {
		const theNames = new Array (), theProducts = new Array ();
		if (!err) {
			theList.forEach (function (fname) {
				const name = getNameFromProductFile (fname);
				if ((name !== undefined) && (theNames.indexOf (name) === -1)) {
					theNames.push (name);
					}
				});
			}
		theNames.sort ();
		function doNext (ix) {
			if (ix >= theNames.length) {
				callback (undefined, theProducts);
				return;
				}
			const name = theNames [ix];
			getProductFromFile (screenname, name, function (err, productRec) {
				if (err) {
					theProducts.push ({
						screenname,
						name,
						title: name,
						description: "",
						image: "",
						tabs: new Array (),
						style: "",
						script: "",
						flPrivate: true,
						idLastItem: 0,
						fileError: err.message
						});
					}
				else {
					theProducts.push (productRec);
					}
				doNext (ix + 1);
				});
			}
		doNext (0);
		});
	}
function getProductsFolderOwner (callback) { //12/4/26 by CC -- whose products are in the folder; the files don't say, and a FeedLand on the desktop has one user
	database.getAllUsers (function (err, theUsers) {
		if (err) {
			callback (err);
			}
		else {
			if (theUsers.length === 0) {
				const message = "Can't tell whose news products are in the newsProducts folder because no user has subscribed to a feed yet.";
				callback ({message});
				}
			else {
				callback (undefined, theUsers [0].screenname);
				}
			}
		});
	}
function writeProductFile (productRec, callback) { //12/4/26 by CC -- the file holds only what a person would type; the short name is the file's name, and what we know about the last render stays out of it
	const fileRec = {
		title: productRec.title,
		description: productRec.description,
		image: productRec.image,
		tabs: productRec.tabs,
		style: productRec.style,
		script: productRec.script,
		flPrivate: productRec.flPrivate
		};
	const jsontext = JSON.stringify (fileRec, undefined, "\t"); //indented with tabs, the way config.json is; a person opens this in a text editor
	getProductFilePath (productRec.name, function (thePath) {
		if (thePath === undefined) {
			thePath = config.newsProductsFolder + productRec.name + ".json";
			}
		utils.sureFilePath (thePath, function () {
			fs.writeFile (thePath, jsontext, function (err) {
				if (err) {
					callback (err);
					}
				else {
					getProductsFolderState (productRec.name).jsontext = jsontext; //we wrote it and whoever called us renders it, so when the watcher reports the change there's nothing left to do
					callback (undefined);
					}
				});
			});
		});
	}
function renderFileErrorHtml (name, message) { //12/4/26 by CC -- the page at the product's address when its file can't be read, in place of the news
	var htmltext = "";
	function add (theString) {
		htmltext += theString + "\n";
		}
	add ("<html>");
	add ("<head>");
	add ("<meta charset=\"utf-8\">");
	add ("<title>" + encodeHtml (name) + "</title>");
	add ("</head>");
	add ("<body style=\"font-family: sans-serif; font-size: 18px; line-height: 150%; margin: 50px; max-width: 700px;\">");
	add ("<p>" + encodeHtml (message) + "</p>");
	add ("<p>Fix the file, save it, and reload this page.</p>");
	add ("</body>");
	add ("</html>");
	return (htmltext);
	}

function getStoredNewsProduct (screenname, name, callback) { //12/4/26 by CC -- these seven are every place a product is read or written; each goes to the folder on the desktop, to the database on a server
	if (usingProductsFolder ()) {
		getProductFromFile (screenname, utils.stringLower (name), function (err, productRec) {
			callback (err, productRec);
			});
		}
	else {
		database.getNewsProduct (screenname, name, callback);
		}
	}
function getStoredUserNewsProducts (screenname, callback) { //12/4/26 by CC
	if (usingProductsFolder ()) {
		getProductsInFolder (screenname, callback);
		}
	else {
		database.getUserNewsProducts (screenname, callback);
		}
	}
function getAllStoredNewsProducts (callback) { //12/4/26 by CC
	if (usingProductsFolder ()) {
		getProductsFolderOwner (function (err, screenname) {
			if (err) {
				callback (err);
				}
			else {
				getProductsInFolder (screenname, callback);
				}
			});
		}
	else {
		database.getAllNewsProducts (callback);
		}
	}
function addStoredNewsProduct (productRec, callback) { //12/4/26 by CC
	if (usingProductsFolder ()) {
		writeProductFile (productRec, callback);
		}
	else {
		database.addNewsProduct (productRec, callback);
		}
	}
function updateStoredNewsProduct (screenname, oldName, productRec, callback) { //12/4/26 by CC -- oldName is the product as it was; when the name changed, the new file is written and the old one deleted
	if (usingProductsFolder ()) {
		if (oldName === productRec.name) {
			writeProductFile (productRec, callback);
			}
		else {
			writeProductFile (productRec, function (err) {
				if (err) {
					callback (err);
					return;
					}
				getProductFilePath (oldName, function (pathOldFile) {
					delete productsFolderState [oldName];
					if (pathOldFile === undefined) {
						callback (undefined);
						}
					else {
						fs.unlink (pathOldFile, function (err) {
							callback (err);
							});
						}
					});
				});
			}
		}
	else {
		database.updateNewsProduct (screenname, oldName, productRec, callback);
		}
	}
function setStoredNewsProductRendered (screenname, name, idLastItem, urlPublic, callback) { //12/4/26 by CC
	if (usingProductsFolder ()) {
		const theState = getProductsFolderState (name);
		theState.whenRendered = new Date ().toUTCString ();
		theState.idLastItem = idLastItem;
		theState.urlPublic = urlPublic;
		callback (undefined);
		}
	else {
		database.setNewsProductRendered (screenname, name, idLastItem, urlPublic, callback);
		}
	}
function deleteStoredNewsProduct (screenname, name, callback) { //12/4/26 by CC
	if (usingProductsFolder ()) {
		getProductFilePath (name, function (thePath) {
			if (thePath === undefined) {
				const message = "Can't delete the news product \"" + name + "\" because there is no file named " + name + ".json in the newsProducts folder.";
				callback ({message});
				}
			else {
				fs.unlink (thePath, function (err) {
					if (err) {
						callback (err);
						}
					else {
						delete productsFolderState [name];
						callback (undefined);
						}
					});
				}
			});
		}
	else {
		database.deleteNewsProduct (screenname, name, callback);
		}
	}

function doNextInProductsFolderQueue () { //12/4/26 by CC -- one changed file at a time: read it, and if it isn't what we last acted on, render it and push it
	if (flProductsFolderQueueBusy || (productsFolderQueue.length === 0)) {
		return;
		}
	flProductsFolderQueueBusy = true;
	const name = productsFolderQueue.shift ();
	function finish (whatHappened) {
		if (whatHappened !== undefined) {
			console.log ("newsProducts folder: " + whatHappened);
			}
		flProductsFolderQueueBusy = false;
		doNextInProductsFolderQueue ();
		}
	getProductsFolderOwner (function (err, screenname) {
		if (err) {
			finish (err.message);
			return;
			}
		getProductFromFile (screenname, name, function (err, productRec, jsontext) {
			const theState = getProductsFolderState (name);
			if ((jsontext !== undefined) && (jsontext === theState.jsontext)) { //the file is as it was when we last acted on it; we wrote it ourselves, or it was saved with nothing changed
				finish (undefined);
				return;
				}
			theState.jsontext = jsontext;
			if (err) { //a mistake in the file; the page that's on the web stays as it is, and the page on this machine says what's wrong
				finish (err.message);
				return;
				}
			renderAndPush (productRec, function (err, data) {
				if (err) {
					finish (name + ": " + err.message);
					}
				else {
					if (data.urlPublic === undefined) {
						finish (name + " changed; it's private, so nothing was pushed");
						}
					else {
						finish (name + " changed; pushed to " + data.urlPublic);
						}
					}
				});
			});
		});
	}
function productFileChanged (fname) { //12/4/26 by CC -- a file was added to the folder or saved
	const name = getNameFromProductFile (fname);
	if (name !== undefined) {
		if (productsFolderQueue.indexOf (name) === -1) {
			productsFolderQueue.push (name);
			}
		doNextInProductsFolderQueue ();
		}
	}
function productFileDeleted (fname) { //12/4/26 by CC -- a file left the folder: the product is gone, and its page comes off the web
	const name = getNameFromProductFile (fname);
	if (name === undefined) {
		return;
		}
	getProductFilePath (name, function (thePath) {
		if (thePath !== undefined) { //there's still a file for this product, it was only renamed in its capitals, or saved by deleting and writing again
			return;
			}
		delete productsFolderState [name];
		getProductsFolderOwner (function (err, screenname) {
			if (err) {
				console.log ("newsProducts folder: " + err.message);
				return;
				}
			unpublishProduct (screenname, name, function () {
				console.log ("newsProducts folder: " + name + " was deleted; its page is off the web");
				});
			});
		});
	}
function exportDatabaseProductsToFolder (callback) { //12/4/26 by CC -- the first time a FeedLand that keeps its products in files runs, the products in its database are written out as files, so nobody loses one
	database.getAllNewsProducts (function (err, theProducts) {
		if (err) {
			console.log ("newsProducts folder: " + err.message);
			callback ();
			return;
			}
		function doNext (ix) {
			if (ix >= theProducts.length) {
				callback ();
				return;
				}
			const productRec = theProducts [ix];
			productRec.name = utils.stringLower (productRec.name);
			writeProductFile (productRec, function (err) {
				if (err) {
					console.log ("newsProducts folder: " + err.message);
					}
				else {
					const theState = getProductsFolderState (productRec.name); //what the database knew about its last render comes along, so a product that's already on the web isn't pushed again for nothing
					theState.idLastItem = productRec.idLastItem;
					theState.whenRendered = productRec.whenRendered;
					if ((typeof productRec.urlPublic === "string") && (productRec.urlPublic.length > 0)) {
						theState.urlPublic = getPublicUrl (productRec);
						}
					console.log ("newsProducts folder: wrote " + productRec.name + ".json from the database");
					}
				doNext (ix + 1);
				});
			}
		doNext (0);
		});
	}
function startProductsFolder () { //12/4/26 by CC -- called once at startup, on the desktop
	function startWatcher () {
		const chokidar = require ("chokidar"); //here and not at the top of the file, so a server, which keeps its products in the database, doesn't need the package
		const theWatcher = chokidar.watch (config.newsProductsFolder, {
			depth: 0,
			awaitWriteFinish: { //wait until the text editor is done writing; Dave: "once a second is plenty"
				stabilityThreshold: 300,
				pollInterval: 100
				}
			});
		theWatcher.on ("all", function (event, f) { //the files already in the folder at startup arrive as "add", so each is rendered once when FeedLand starts
			const fname = path.basename (f);
			switch (event) {
				case "add":
				case "change":
					productFileChanged (fname);
					break;
				case "unlink":
					productFileDeleted (fname);
					break;
				}
			});
		}
	fs.stat (config.newsProductsFolder, function (err, stats) {
		if (err) { //no folder yet, this is the first time
			fs.mkdir (config.newsProductsFolder, {recursive: true}, function (err) {
				if (err) {
					console.log ("newsProducts folder: " + err.message);
					}
				else {
					exportDatabaseProductsToFolder (startWatcher);
					}
				});
			}
		else {
			startWatcher ();
			}
		});
	}

function formatWhen (theDate) { //the fallback text; the page re-formats it in the reader's time zone
	if (theDate === undefined) { //11/2/26 by CC -- a feed with no pubDate; the page writes "[ no date ]" where My News does
		return ("");
		}
	const d = new Date (theDate);
	if (isNaN (d.getTime ())) {
		return ("");
		}
	return (d.toLocaleString ("en-US", {month: "short", day: "numeric", hour: "numeric", minute: "2-digit"}));
	}
function getTabFeeds (productRec, callback) { //for each tab, its feed urls, or the error that says why there are none
	
	/*  11/2/26 by CC -- a category exists when one of the owner's feeds is
		in it, the way the Cats menu in FeedLand sees categories, Dave's
		ruling; the Categories field in Settings doesn't come into it. A
		reading list exists when the owner is subscribed to it.
		
		11/8/26 by CC -- a tab can name more than one category, separated by
		commas, the way the Categories field in Settings does; the tab shows
		the feeds of all of them. Dave: "in the settings we let people enter
		lists of comma separated categories, we should do it here too." The
		tab is an error only when none of its categories has a feed in it;
		then the message names them all.  */
	
	const theTabs = new Array ();
	database.getReadingListSubscriptions (productRec.screenname, function (err, theReadingLists) {
		if (err) {
			callback (err);
			return;
			}
		function findReadingList (opmlUrl) {
			var theList;
			theReadingLists.forEach (function (item) {
				if (item.opmlUrl === opmlUrl) {
					theList = item;
					}
				});
			return (theList);
			}
		function getCatnames (catnameList) { //"nba, mlb, nfl" becomes ["nba", "mlb", "nfl"]; blanks are dropped
			const theCatnames = new Array ();
			((catnameList === undefined) ? "" : catnameList).split (",").forEach (function (catname) {
				catname = catname.trim ();
				if (catname.length > 0) {
					theCatnames.push (catname);
					}
				});
			return (theCatnames);
			}
		function getFeedUrlsInCategories (theCatnames, callback) { //the feed urls of all the categories together, each url once
			const feedUrls = new Array ();
			function doNextCategory (ix) {
				if (ix >= theCatnames.length) {
					callback (undefined, feedUrls);
					return;
					}
				database.getFeedUrlsInCategory (productRec.screenname, theCatnames [ix], function (err, urlsInCategory) {
					if (err) {
						callback (err);
						return;
						}
					urlsInCategory.forEach (function (feedUrl) {
						if (feedUrls.indexOf (feedUrl) === -1) {
							feedUrls.push (feedUrl);
							}
						});
					doNextCategory (ix + 1);
					});
				}
			doNextCategory (0);
			}
		function doNext (ix) {
			if (ix >= productRec.tabs.length) {
				callback (undefined, theTabs);
				return;
				}
			const tabRec = productRec.tabs [ix];
			const theTab = {
				title: tabRec.title,
				type: tabRec.type,
				catname: tabRec.catname,
				opmlUrl: tabRec.opmlUrl,
				feedUrls: new Array ()
				};
			theTabs.push (theTab);
			if (tabRec.type === "feeds") { //12/5/26 by CC -- the tab lists its feeds itself; a feed shows news only if someone on this server is subscribed to it, as on the old kind of news product
				if (Array.isArray (tabRec.feedUrls) && (tabRec.feedUrls.length > 0)) {
					theTab.feedUrls = tabRec.feedUrls;
					}
				else {
					theTab.error = "Can't show the tab \"" + tabRec.title + "\" because it doesn't list any feeds.";
					}
				doNext (ix + 1);
				return;
				}
			if (tabRec.type === "readinglist") {
				const listRec = findReadingList (tabRec.opmlUrl);
				if (listRec === undefined) {
					theTab.error = "Can't show the tab \"" + tabRec.title + "\" because you're not subscribed to the reading list " + tabRec.opmlUrl + ".";
					}
				else {
					theTab.feedUrls = listRec.feedUrls;
					}
				doNext (ix + 1);
				}
			else {
				const theCatnames = getCatnames (tabRec.catname);
				getFeedUrlsInCategories (theCatnames, function (err, feedUrls) {
					if (err) {
						theTab.error = err.message;
						}
					else {
						if (feedUrls.length === 0) {
							if (theCatnames.length == 1) {
								theTab.error = "Can't show the tab \"" + tabRec.title + "\" because there is no category named \"" + theCatnames [0] + "\".";
								}
							else {
								theTab.error = "Can't show the tab \"" + tabRec.title + "\" because none of its categories, " + theCatnames.join (", ") + ", has a feed in it.";
								}
							}
						else {
							theTab.feedUrls = feedUrls;
							}
						}
					doNext (ix + 1);
					});
				}
			}
		doNext (0);
		});
	}
function getAllFeedUrls (theTabs) {
	var theUrls = new Array ();
	theTabs.forEach (function (theTab) {
		theTab.feedUrls.forEach (function (feedUrl) {
			if (theUrls.indexOf (feedUrl) === -1) {
				theUrls.push (feedUrl);
				}
			});
		});
	return (theUrls);
	}
function getTabRivers (theTabs, callback) { //fill in each tab's river, with the feed titles the river query doesn't carry
	const allUrls = getAllFeedUrls (theTabs);
	database.getFeedsFromUrls (allUrls, function (err, feedRecs) {
		if (err) {
			callback (err);
			return;
			}
		const feedTable = new Object ();
		feedRecs.forEach (function (feedRec) {
			feedTable [feedRec.feedUrl] = feedRec;
			});
		function doNext (ix) {
			if (ix >= theTabs.length) {
				callback (undefined, theTabs);
				return;
				}
			const theTab = theTabs [ix];
			if ((theTab.error !== undefined) || (theTab.feedUrls.length === 0)) {
				theTab.river = {feeds: new Array ()};
				doNext (ix + 1);
				}
			else {
				database.getRiverFromList (JSON.stringify (theTab.feedUrls), function (err, jsontext) {
					if (err) {
						theTab.error = err.message;
						theTab.river = {feeds: new Array ()};
						}
					else {
						var theRiver;
						try {
							theRiver = JSON.parse (jsontext);
							}
						catch (err) {
							theTab.error = "Can't show the tab \"" + theTab.title + "\" because the river couldn't be read.";
							theRiver = {feeds: new Array ()};
							}
						delete theRiver.metadata;
						theRiver.feeds.forEach (function (riverFeed) {
							const feedRec = feedTable [riverFeed.feedUrl];
							if (feedRec !== undefined) {
								riverFeed.title = feedRec.title;
								riverFeed.htmlUrl = feedRec.htmlUrl;
								riverFeed.pubDate = feedRec.pubDate; //11/2/26 by CC -- the section header shows it, as My News does
								riverFeed.description = feedRec.description; //11/2/26 by CC -- the tip on the feed's name
								}
							});
						theTab.river = theRiver;
						}
					doNext (ix + 1);
					});
				}
			}
		doNext (0);
		});
	}
function renderRiverHtml (theTab) { //one tab's river, built the way My News builds it in feedlandHome, so it looks the same
	
	/*  11/2/26 by CC -- Dave's ruling: below the header and the row of tabs,
		a product page has to look exactly like My News. So this makes the
		same elements with the same class names as getDivRiverSection and
		getDivRiverItem in riverviewer.js, and the page carries riverviewer.css,
		the stylesheet that gives them their look. Titles and descriptions go
		in as the feed sent them, HTML and all, as they do there; that's also
		what fixed the "&amp;" that showed in a description on 11/2. The row
		of icons under each item is there, dimmed: what they do takes FeedLand
		and a sign-in, which a published page doesn't have. The headphones
		work when the item has an enclosure. The times are written by the
		page in the reader's own zone, see getPageScript.
		
		11/9/26 by CC -- a one-line post that comes with an outline, the way
		Scripting News posts do, shows the outline's text, as My News does;
		the feed's description is the same words with the links stripped out,
		so on the page the links were gone. Scott's report, feedland2 issue 5.
		A post whose outline has levels under it still shows the description;
		the outliner that lays those out is in the browser.  */
	
	var htmltext = "";
	function add (theString) {
		htmltext += theString + "\n";
		}
	function whenAttribute (theDate) { //the ISO date for a data-when attribute, "" when there is none
		if (theDate === undefined) {
			return ("");
			}
		const d = new Date (theDate);
		if (isNaN (d.getTime ())) {
			return ("");
			}
		return (d.toISOString ());
		}
	function hasEnclosure (feedItem, flImageOk, flNoTypeOk) { //from hasEnclosure in riverviewer.js
		if ((feedItem.enclosure === undefined) || (feedItem.enclosure.url === undefined)) {
			return (false);
			}
		if ((!flNoTypeOk) && (feedItem.enclosure.type === undefined)) {
			return (false);
			}
		if ((!flImageOk) && (feedItem.enclosure.type !== undefined) && (feedItem.enclosure.type.indexOf ("image") === 0)) {
			return (false);
			}
		return (true);
		}
	function getItemText (feedItem) { //from getItemText in riverviewer.js; an item with a markdown or a many-level outline shows its description, the outliner and the markdown processor are in the browser
		function hasRealLink (feedItem) {
			if (feedItem.link === undefined) {
				return (false);
				}
			if (feedItem.guid === undefined) {
				return (true);
				}
			return (feedItem.link !== feedItem.guid);
			}
		const description = (feedItem.description === undefined) ? "" : feedItem.description;
		if ((feedItem.outline !== undefined) && (feedItem.outline.subs === undefined)) { //a one-line post from an outline, Scripting News's kind: its text, with the links the feed's description lost; what oldSchoolStyleOutlineRender does in My News
			return ("<div class=\"divSingularItem\">" + feedItem.outline.text + "</div>");
			}
		if (feedItem.title === undefined) { //a titleless item: the text, then the domain it links to
			var link = "";
			if (hasRealLink (feedItem)) {
				link = " <a class=\"aLink\" href=\"" + encodeHtml (feedItem.link) + "\">" + encodeHtml (utils.getDomainFromUrl (feedItem.link)) + "</a>";
				}
			return ("<div class=\"divSingularItem\">" + description + link + "</div>");
			}
		else {
			var title = feedItem.title;
			if (feedItem.link !== undefined) {
				title = "<a href=\"" + encodeHtml (feedItem.link) + "\" target=\"_blank\">" + title + "</a>";
				}
			return ("<div class=\"divTitledItem\"><div class=\"divTitle\">" + title + "</div><div class=\"divTitledItemBody\">" + description + "</div></div>");
			}
		}
	function getImageEnclosureHtml (feedItem) { //from getRiverItemImageEnclosure: artcasting, the picture under the text
		var imagetext = "";
		if (hasEnclosure (feedItem, true, false) && (feedItem.enclosure.type.indexOf ("image/") === 0)) {
			imagetext = "<div class=\"divInlineImage\"><img src=\"" + encodeHtml (feedItem.enclosure.url) + "\"></div>";
			}
		return ("<div class=\"divRiverItemImageEnclosure\">" + imagetext + "</div>");
		}
	function getSectionHeaderHtml (riverFeed) { //from getDivRiverSection: the feed's pubDate at the right, its icon, name and feed link at the left
		const feedTitle = (riverFeed.title === undefined) ? utils.getDomainFromUrl (riverFeed.feedUrl) : riverFeed.title;
		const linktext = encodeHtml (utils.maxStringLength (feedTitle, 50, false, true));
		const urlIcon = "https://icons.duckduckgo.com/ip3/" + utils.getDomainFromUrl (riverFeed.feedUrl) + ".ico";
		var htmlLink = linktext;
		if (riverFeed.htmlUrl !== undefined) {
			htmlLink = "<a href=\"" + encodeHtml (riverFeed.htmlUrl) + "\" target=\"_blank\">" + linktext + "</a>";
			}
		const titleAttribute = (riverFeed.description === undefined) ? "" : " title=\"" + encodeHtml (riverFeed.description) + "\"";
		var headertext = "<div class=\"divSectionHeader\">";
		headertext += "<span class=\"spFeedPubDate\" data-when=\"" + whenAttribute (riverFeed.pubDate) + "\" title=\"The feed's pubDate\">" + encodeHtml (formatWhen (riverFeed.pubDate)) + "</span>";
		headertext += "<span class=\"spFeedTitle\"" + titleAttribute + ">";
		headertext += "<span class=\"spFavicon\"><img class=\"imgFavIcon\" src=\"" + encodeHtml (urlIcon) + "\"></span>";
		headertext += "<span class=\"spHtmlLink\">" + htmlLink + "</span>";
		headertext += "<span class=\"spFeedLink\"><a href=\"" + encodeHtml (riverFeed.feedUrl) + "\"> (Feed)</a></span>";
		headertext += "</span>";
		headertext += "</div>";
		return (headertext);
		}
	function getItemFooterHtml (feedItem) { //from getRiverItemFooter: the time, linked to the item, then the icons My News shows, dimmed here
		const tipDisabled = "Works in FeedLand, not on a published page.";
		var whentext = encodeHtml (formatWhen (feedItem.whenUpdated));
		if (feedItem.link !== undefined) {
			whentext = "<a href=\"" + encodeHtml (feedItem.link) + "\" target=\"_blank\">" + whentext + "</a>";
			}
		const ctLikes = (feedItem.ctLikes === undefined) ? 0 : feedItem.ctLikes;
		var footertext = "<div class=\"divRiverItemFooter\">";
		footertext += "<span class=\"spRiverItemPermalink\" data-when=\"" + whenAttribute (feedItem.whenUpdated) + "\" title=\"Links to item, on web\">" + whentext + "</span>";
		footertext += "<span class=\"spLikes spRiverIconDisabled\" title=\"" + tipDisabled + "\"><i class=\"fa fa-thumbs-up\"></i><span class=\"spLikeCount\">" + ctLikes + "</span></span>";
		footertext += "<span class=\"spShareButton spRiverIconDisabled\" title=\"" + tipDisabled + "\"><i class=\"fa fa-retweet\"></i></span>";
		footertext += "<span class=\"spDocButton spRiverIconDisabled\" title=\"" + tipDisabled + "\"><i class=\"far fa-file-alt\"></i></span>";
		footertext += "<span class=\"spBookmarkButton spRiverIconDisabled\" title=\"" + tipDisabled + "\"><i class=\"far fa-bookmark\"></i></span>";
		footertext += "<span class=\"spDataButton spRiverIconDisabled\" title=\"" + tipDisabled + "\"><i class=\"fa fa-code\"></i></span>";
		if (hasEnclosure (feedItem, false, true)) { //the one that works: it opens the enclosure, as it does in My News
			footertext += "<span class=\"spEnclosureButton\" title=\"Listen to or view the enclosure.\"><a href=\"" + encodeHtml (feedItem.enclosure.url) + "\" target=\"_blank\"><i class=\"fa fa-headphones\"></i></a></span>";
			}
		else {
			footertext += "<span class=\"spEnclosureButton spEnclosureButtonDisabled\" title=\"No enclosure attached to this item.\"><i class=\"fa fa-headphones\"></i></span>";
			}
		footertext += "</div>";
		return (footertext);
		}
	function getItemHtml (feedItem) { //from getDivRiverItem: the body, the MORE button riverviewer.css hides, the footer
		var itemtext = "<div class=\"divRiverItem\" data-id=\"" + encodeHtml (feedItem.id) + "\">";
		itemtext += "<div class=\"divRiverItemBody\">" + getItemText (feedItem) + getImageEnclosureHtml (feedItem) + "</div>";
		itemtext += "<div class=\"divMoreButton\"><span><span class=\"spMoreWord\">MORE </span><i class=\"fa fa-arrow-down\"></i></span></div>";
		itemtext += getItemFooterHtml (feedItem);
		itemtext += "</div>";
		return (itemtext);
		}
	if (theTab.error !== undefined) {
		add ("<div class=\"divTabError\">" + encodeHtml (theTab.error) + "</div>");
		return (htmltext);
		}
	if (theTab.river.feeds.length === 0) {
		add ("<div class=\"divTabEmpty\">No news yet.</div>");
		return (htmltext);
		}
	add ("<div class=\"divRiverDisplay\">");
	theTab.river.feeds.forEach (function (riverFeed) {
		add ("<div class=\"divRiverSection\" data-feedUrl=\"" + encodeHtml (riverFeed.feedUrl) + "\">");
		add (getSectionHeaderHtml (riverFeed));
		riverFeed.items.forEach (function (feedItem) {
			add (getItemHtml (feedItem));
			});
		add ("</div>");
		});
	add ("</div>");
	return (htmltext);
	}
function getRiverStylesheetHtml () { //the two stylesheets My News uses for its items, so the river on a product page looks the same
	
	/*  11/2/26 by CC -- when the app carries the FeedLand page,
		config.pathHomeFolder names its folder, and the stylesheet is copied
		into the page from there, so a published page stands on its own and
		matches the FeedLand it came from. On a server with no such folder
		the page links to the copy on the web, config.urlNewsProductRiverStylesheet.
		
		11/9/26 by CC -- oldschoolrender.css too. It's the second stylesheet
		the FeedLand page loads for its items; it sizes a post without a title
		(divSingularItem, 16px) and a titled post's text. Without it a
		titleless post fell to the page's base size, 14px, and read smaller
		than the titled ones. Scott's report, feedland2 issue 5.  */
	
	var htmltext = "";
	function addStylesheet (fname, urlOnTheWeb) {
		if (config.pathHomeFolder !== undefined) {
			try {
				htmltext += "<style>\n" + fs.readFileSync (config.pathHomeFolder + fname, "utf8") + "\n</style>\n";
				return;
				}
			catch (err) {
				console.log ("getRiverStylesheetHtml: " + err.message);
				}
			}
		htmltext += "<link rel=\"stylesheet\" href=\"" + urlOnTheWeb + "\">\n";
		}
	addStylesheet ("oldschoolrender.css", config.urlNewsProductOutlineStylesheet);
	addStylesheet ("riverviewer.css", config.urlNewsProductRiverStylesheet);
	return (htmltext);
	}
function renderPageHtml (productRec, theTabs, whenRendered) { //the whole page: title, tagline, image, a row of tabs, and under them the river, looking as it does in My News
	var htmltext = "";
	function add (theString) {
		htmltext += theString + "\n";
		}
	function tabId (ix) {
		return ("tab" + (ix + 1));
		}
	function getOpmlLink (theTab) { //12/5/26 by CC -- where the XML button goes for this tab, and the name of the list for its tooltip; undefined when there's nowhere for it to go
		if (theTab.type === "readinglist") { //a reading list is an OPML file already
			if ((theTab.opmlUrl === undefined) || (theTab.opmlUrl.length === 0)) {
				return (undefined);
				}
			return ({urlOpml: theTab.opmlUrl, listname: theTab.title});
			}
		else { //a category: FeedLand's own OPML for it, the address the old page used, see setOpmlLinkWithCategory in riverclient
			const catname = ((theTab.catname === undefined) ? "" : theTab.catname).split (",") [0].trim (); //a tab with more than one category links to the first
			if ((catname.length === 0) || (config.urlServerForClient === undefined)) {
				return (undefined);
				}
			const urlOpml = config.urlServerForClient + "opml?screenname=" + encodeURIComponent (productRec.screenname) + "&catname=" + encodeURIComponent (catname);
			return ({urlOpml, listname: catname});
			}
		}
	function getOpmlLinkAttributes (theTab) { //12/5/26 by CC -- on a tab, what the XML button needs when the reader clicks the tab
		const theLink = getOpmlLink (theTab);
		if (theLink === undefined) {
			return ("");
			}
		return (" data-urlopml=\"" + encodeHtml (theLink.urlOpml) + "\" data-listname=\"" + encodeHtml (theLink.listname) + "\"");
		}
	function getOpmlButtonHtml () { //12/5/26 by CC -- the XML button, the old page's, from index.html in riverclient; it starts out on the first tab's list
		const theLink = (theTabs.length === 0) ? undefined : getOpmlLink (theTabs [0]);
		if (theLink === undefined) { //it's in the page, hidden, a click on another tab can show it
			return ("<div class=\"divOpmlLink\" style=\"display: none;\" data-toggle=\"tooltip\" data-placement=\"right\"><a href=\"\" target=\"_blank\"><div class=\"divXmlIcon\">XML</div></a></div>");
			}
		const tooltip = "Get the list for \"" + theLink.listname + "\"";
		return ("<div class=\"divOpmlLink\" data-toggle=\"tooltip\" data-placement=\"right\" data-original-title=\"" + encodeHtml (tooltip) + "\"><a href=\"" + encodeHtml (theLink.urlOpml) + "\" target=\"_blank\"><div class=\"divXmlIcon\">XML</div></a></div>");
		}
	add ("<html>");
	add ("<head>");
	add ("<title>" + encodeHtml (productRec.title) + "</title>");
	add ("<meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\">");
	add ("<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">");
	if (productRec.description.length > 0) {
		add ("<meta name=\"description\" content=\"" + encodeHtml (productRec.description) + "\">");
		}
	add ("<script src=\"//s3.amazonaws.com/scripting.com/code/includes/jquery-1.9.1.min.js\"></script>");
	add ("<script src=\"//s3.amazonaws.com/scripting.com/code/includes/basic/code.js\"></script>"); //11/2/26 by CC -- the shared utilities FeedLand's page loads; getFacebookTimeString writes the times
	add ("<script src=\"//s3.amazonaws.com/fargo.io/cms/dateFormat.js\"></script>"); //11/2/26 by CC -- formatDate, which getFacebookTimeString calls for "Yesterday at"
	add ("<link href=\"//s3.amazonaws.com/scripting.com/code/includes/bootstrap.css\" rel=\"stylesheet\">");
	add ("<script src=\"//s3.amazonaws.com/scripting.com/code/includes/bootstrap.min.js\"></script>");
	add ("<link rel=\"stylesheet\" href=\"//s3.amazonaws.com/scripting.com/code/fontawesome/css/all.css\">");
	add ("<link href=\"//fonts.googleapis.com/css?family=Ubuntu:400,500i,700\" rel=\"stylesheet\">");
	add ("<link href=\"//fonts.googleapis.com/css?family=Oswald:400,700\" rel=\"stylesheet\" type=\"text/css\">");
	add (getRiverStylesheetHtml ()); //11/2/26 by CC -- the river's look is My News's
	add ("<style>");
	add (getPageStyles ());
	add ("</style>");
	if (productRec.style.length > 0) {
		add ("<style>");
		add (productRec.style);
		add ("</style>");
		}
	add ("</head>");
	add ("<body>");
	add ("<div class=\"divPageBody\">");
	add ("<div class=\"divNewsProduct\">");
	add ("<div class=\"divRiverPageTop\">");
	add (getOpmlButtonHtml ()); //12/5/26 by CC -- first in the top of the page and floated right, as on the old page
	add ("<table class=\"tableProductHead\"><tr>");
	if (productRec.image.length > 0) {
		add ("<td><div class=\"divProductLogo\"><img src=\"" + encodeHtml (productRec.image) + "\"></div></td>");
		}
	add ("<td><div class=\"divNameAndTagline\"><div class=\"divProductTitle\">" + encodeHtml (productRec.title) + "</div><div class=\"divProductTagline\">" + encodeHtml (productRec.description) + "</div></div></td>");
	add ("</tr></table>");
	add ("</div>");
	add ("<div class=\"divRiverContent\">");
	if (theTabs.length > 1) {
		add ("<ul class=\"nav nav-tabs\">");
		theTabs.forEach (function (theTab, ix) {
			const activeClass = (ix === 0) ? " class=\"active\"" : "";
			add ("<li" + activeClass + "><a href=\"#" + tabId (ix) + "\" data-toggle=\"tab\"" + getOpmlLinkAttributes (theTab) + ">" + encodeHtml (theTab.title) + "</a></li>"); //12/5/26 by CC -- the tab carries its list's address for the XML button
			});
		add ("</ul>");
		add ("<div class=\"tab-content\">");
		theTabs.forEach (function (theTab, ix) {
			const activeClass = (ix === 0) ? "active " : "";
			add ("<div class=\"" + activeClass + "tab-pane\" id=\"" + tabId (ix) + "\">");
			add (renderRiverHtml (theTab));
			add ("</div>");
			});
		add ("</div>");
		}
	else {
		theTabs.forEach (function (theTab) {
			add (renderRiverHtml (theTab));
			});
		}
	add ("</div>");
	add ("<div class=\"divPageFooter\">Updated <span class=\"spItemWhen\" data-when=\"" + whenRendered.toISOString () + "\">" + encodeHtml (formatWhen (whenRendered)) + "</span>. Made with <a href=\"https://feedland.org/\">FeedLand</a>.</div>");
	add ("</div>");
	add ("</div>");
	add ("<script>");
	add (getPageScript ());
	add ("</script>");
	if (productRec.script.length > 0) {
		add ("<script>");
		add (productRec.script);
		add ("</script>");
		}
	add ("</body>");
	add ("</html>");
	return (htmltext);
	}
function getPageStyles () { //the page's own look: the header, the row of tabs, the footer; the river's look is riverviewer.css, see getRiverStylesheetHtml
	return (`
		body {
			font-family: Ubuntu;
			font-size: 18px; /* 12/5/26 by CC -- this and the rules marked riverclient are the old page's, from styles.css in riverclient */
			background-color: whitesmoke;
			margin: 0;
			}
		.divPageBody {
			width: 60%;
			margin-top: 20px;
			margin-left: auto;
			margin-right: auto;
			}
		.divRiverPageTop { /* riverclient */
			width: 650px;
			margin-left: auto;
			margin-right: auto;
			margin-bottom: 20px;
			}
		.divRiverContent { /* riverclient */
			padding: 5px;
			padding-left: 15px;
			padding-right: 15px;
			background-color: inherit;
			}
		.divRiverDisplay { /* riverclient */
			margin-top: -10px;
			margin-left: 30px;
			}
		.divRiverSection { /* the space over each feed's section on the old page; it came from river6's browsers/styles.css, which this page doesn't load */
			margin-top: 2em;
			}
		.spLikes, .spShareButton { /* riverclient -- the old page didn't show these two */
			display: none;
			}
		.divOpmlLink { /* the XML button, these three rules are from misc.css in feedlandHome */
			float: right;
			margin-top: 15px;
			width: 36px;
			height: 14px;
			background-color: orange;
			border: 1px solid darkorange;
			margin-bottom: 25px;
			}
		.divOpmlLink a {
			text-decoration: none;
			color: white;
			}
		.divOpmlLink:hover {
			background-color: darkorange;
			}
		.divXmlIcon {
			font-family: "Ubuntu";
			color: white;
			font-size: 11px;
			text-align: center;
			font-weight: bold;
			margin-top: -3px;
			cursor: pointer;
			}
		.tableProductHead {
			margin-left: auto;
			margin-right: auto;
			}
		.tableProductHead td {
			padding: 4px;
			vertical-align: middle;
			}
		.divProductLogo img {
			max-height: 100px;
			max-width: 200px;
			}
		.divProductTitle {
			font-family: Oswald;
			font-size: 42px;
			line-height: 1.3em;
			letter-spacing: -2px;
			}
		.divProductTagline { /* 12/5/26 by CC -- it was gray, #555; on the old page the tagline is the color of the rest of the text */
			font-size: 16px;
			}
		.divRiverContent .nav-tabs {
			margin-bottom: 15px;
			}
		.divRiverItemFooter .spRiverIconDisabled { /* the icons that need FeedLand, dimmed */
			opacity: 0.4;
			cursor: default;
			}
		.divRiverItemFooter .spEnclosureButton a {
			color: inherit;
			}
		.divTabError {
			color: #a00;
			background-color: #fff0f0;
			border: 1px solid #e0b0b0;
			border-radius: 5px;
			padding: 10px 15px;
			margin: 10px 0;
			}
		.divTabEmpty {
			color: #888;
			font-style: italic;
			padding: 10px 0;
			}
		.divPageFooter {
			font-size: 12px;
			color: #888;
			text-align: center;
			margin: 40px 0 30px 0;
			}
		@media only screen and (max-width: 768px) { /* the river's rules from mobile.css in feedlandHome */
			.divPageBody {
				width: 96%;
				margin-top: 5px;
				}
			.divProductTitle {
				font-size: 30px;
				}
			.divRiverPageTop { /* riverclient */
				width: 100%;
				}
			.divOpmlLink { /* riverclient -- no XML button on a phone */
				display: none !important;
				}
			.divRiverContent {
				width: 95%;
				padding-left: 8px;
				}
			.divRiverDisplay {
				width: 94%;
				margin-left: auto;
				margin-right: auto;
				}
			}
		`);
	}
function getPageScript () { //the times, written in the reader's own zone, the way My News writes them
	
	/*  11/2/26 by CC -- an item's time is getFeedlandTimeString's text, "3
		hours", "Yesterday at 10:41 AM": getFacebookTimeString in the shared
		code.js the page loads, with the options misc.js in feedlandHome gives
		it. A feed's pubDate is "Today, 12:28 PM" or the date and the time,
		from getFeedPubdateString in riverviewer.js. Both are written again
		once a minute, as the river page does.  */
	
	return (`
		function getFeedlandTimeString (when, flLongStrings) { //from misc.js in feedlandHome
			const options = {
				flBriefYearDates: true,
				nowString: "now",
				flUseYesterdayString: false
				};
			return (getFacebookTimeString (when, flLongStrings, options));
			}
		function getFeedPubdateString (pubDate) { //from getDivRiverSection in riverviewer.js
			if (pubDate.length === 0) {
				return ("[&nbsp;no date&nbsp;]");
				}
			const now = new Date (), d = new Date (pubDate);
			const timestring = d.toLocaleTimeString (undefined, {hour: "numeric", minute: "2-digit"});
			if (sameDay (d, now)) {
				return ("Today, " + timestring);
				}
			return (d.toLocaleDateString () + ", " + timestring);
			}
		function setTimes () {
			$(".spRiverItemPermalink").each (function () {
				const when = $(this).attr ("data-when");
				if (when.length > 0) {
					const whentext = getFeedlandTimeString (when, true);
					const theLink = $(this).find ("a");
					if (theLink.length > 0) {
						if (theLink.text () !== whentext) {
							theLink.text (whentext);
							}
						}
					else {
						$(this).text (whentext);
						}
					}
				});
			$(".spFeedPubDate").each (function () {
				$(this).html (getFeedPubdateString ($(this).attr ("data-when")));
				});
			$(".spItemWhen").each (function () {
				const theDate = new Date ($(this).attr ("data-when"));
				if (!isNaN (theDate.getTime ())) {
					$(this).text (theDate.toLocaleString ([], {month: "short", day: "numeric", hour: "numeric", minute: "2-digit"}));
					}
				});
			}
		function setOpmlLink (urlOpml, listname) { //the XML button goes to the list for the tab you're looking at, from setOpmlLinkWithCategory in riverclient
			if ((urlOpml === undefined) || (urlOpml.length === 0)) { //a tab with no list to link to
				$(".divOpmlLink").css ("display", "none");
				}
			else {
				$(".divOpmlLink").css ("display", "");
				$(".divOpmlLink a").prop ("href", urlOpml);
				$(".divOpmlLink").attr ("data-original-title", "Get the list for \\"" + listname + "\\"");
				}
			}
		$(document).ready (function () {
			setTimes ();
			setInterval (setTimes, 60000);
			$(".divOpmlLink").tooltip ();
			hitCounter (); //12/7/26 by CC -- count the page at counters.scripting.com, as the old page, riverclient, did at the end of its startup; hitCounter is in the shared code.js the page loads
			$(".divRiverContent .nav-tabs a").click (function () {
				setOpmlLink ($(this).attr ("data-urlopml"), $(this).attr ("data-listname"));
				});
			});
		`);
	}
function renderProduct (productRec, callback) { //the page and each tab's river, as HTML and JSON
	const whenRendered = new Date ();
	getTabFeeds (productRec, function (err, theTabs) {
		if (err) {
			callback (err);
			return;
			}
		getTabRivers (theTabs, function (err) {
			if (err) {
				callback (err);
				return;
				}
			const theFiles = new Array (); //what gets pushed to the host, or served
			theFiles.push ({relpath: "index.html", type: "text/html", text: renderPageHtml (productRec, theTabs, whenRendered)});
			theTabs.forEach (function (theTab, ix) {
				const tabRec = {title: theTab.title, type: theTab.type, catname: theTab.catname, opmlUrl: theTab.opmlUrl, error: theTab.error, whenRendered, river: theTab.river};
				theFiles.push ({relpath: "tab" + (ix + 1) + ".json", type: "application/json", text: utils.jsonStringify (tabRec)});
				theFiles.push ({relpath: "tab" + (ix + 1) + ".html", type: "text/html", text: renderRiverHtml (theTab)});
				});
			const productCopy = Object.assign ({}, productRec);
			delete productCopy.id;
			theFiles.push ({relpath: "product.json", type: "application/json", text: utils.jsonStringify (productCopy)});
			const tabErrors = new Array ();
			theTabs.forEach (function (theTab) {
				if (theTab.error !== undefined) {
					tabErrors.push (theTab.error);
					}
				});
			callback (undefined, {theFiles, theTabs, tabErrors, whenRendered, feedUrls: getAllFeedUrls (theTabs)});
			});
		});
	}

function pushFileToHost (productRec, theFile, callback) {
	const theUrl = config.newsProductHost.urlHost + "publish?screenname=" + encodeURIComponent (productRec.screenname) + "&name=" + encodeURIComponent (productRec.name) + "&relpath=" + encodeURIComponent (theFile.relpath);
	const theOptions = {
		url: theUrl,
		method: "POST",
		body: theFile.text,
		headers: {"content-type": theFile.type},
		timeout: 30000
		};
	request (theOptions, function (err, response, body) {
		if (err) {
			callback (err);
			}
		else {
			if ((response.statusCode >= 200) && (response.statusCode <= 299)) {
				callback (undefined);
				}
			else {
				const message = "Can't publish " + theFile.relpath + " for the news product " + productRec.name + " because the host answered " + response.statusCode + ": " + body + ".";
				callback ({message});
				}
			}
		});
	}
function pushProduct (productRec, rendered, callback) { //every file to the host, one after another
	if (config.newsProductHost === undefined) {
		callback (undefined);
		return;
		}
	function doNext (ix) {
		if (ix >= rendered.theFiles.length) {
			callback (undefined);
			return;
			}
		pushFileToHost (productRec, rendered.theFiles [ix], function (err) {
			if (err) {
				callback (err);
				}
			else {
				doNext (ix + 1);
				}
			});
		}
	doNext (0);
	}
function unpublishProduct (screenname, name, callback) { //the host forgets the product; for a delete, a rename, or one made private
	if (config.newsProductHost === undefined) {
		callback (undefined);
		return;
		}
	const theUrl = config.newsProductHost.urlHost + "unpublish?screenname=" + encodeURIComponent (screenname) + "&name=" + encodeURIComponent (name);
	request ({url: theUrl, method: "GET", timeout: 30000}, function (err, response, body) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined);
			}
		});
	}
function renderAndPush (productRec, callback) { //render, push unless private, remember where things stand
	
	/*  Calls back with what the dialog shows after a save: the public
		address, the live local address, and the tab errors if any. A private
		product is never pushed; if it was public before, the host forgets
		it.  */
	
	renderProduct (productRec, function (err, rendered) {
		if (err) {
			callback (err);
			return;
			}
		database.getNewestItemIdForFeeds (rendered.feedUrls, function (err, idNewest) {
			if (err) {
				idNewest = 0;
				}
			function finish (urlPublic) {
				setStoredNewsProductRendered (productRec.screenname, productRec.name, idNewest, urlPublic, function (err) {
					if (err) {
						callback (err);
						}
					else {
						callback (undefined, {urlPublic, urlLocal: getLocalUrl (productRec), tabErrors: rendered.tabErrors, whenRendered: rendered.whenRendered});
						}
					});
				}
			if (productRec.flPrivate) {
				unpublishProduct (productRec.screenname, productRec.name, function (err) {
					finish (undefined);
					});
				}
			else {
				pushProduct (productRec, rendered, function (err) {
					if (err) {
						callback (err);
						}
					else {
						finish (getPublicUrl (productRec));
						}
					});
				}
			});
		});
	}
function checkNewsProducts () { //every minute: a product whose feeds have new items gets rendered and pushed again
	
	/*  FeedLand knows when a feed gets new items; here we ask the other
		way around, cheaply: the newest item id among the product's feeds,
		against the id we saw at the last render. One query per product,
		no rendering unless something changed.  */
	
	if (flCheckingProducts) {
		return;
		}
	if (utils.secondsSince (whenLastProductCheck) < config.minSecsBetwNewsProductChecks) {
		return;
		}
	whenLastProductCheck = new Date ();
	flCheckingProducts = true;
	getAllStoredNewsProducts (function (err, theProducts) {
		if (err) {
			console.log ("checkNewsProducts: " + err.message);
			flCheckingProducts = false;
			return;
			}
		function doNext (ix) {
			if (ix >= theProducts.length) {
				flCheckingProducts = false;
				return;
				}
			const productRec = theProducts [ix];
			if (productRec.flPrivate || (config.newsProductHost === undefined)) { //nothing to push for this one
				doNext (ix + 1);
				return;
				}
			getTabFeeds (productRec, function (err, theTabs) {
				if (err) {
					console.log ("checkNewsProducts: " + productRec.name + ": " + err.message);
					doNext (ix + 1);
					return;
					}
				database.getNewestItemIdForFeeds (getAllFeedUrls (theTabs), function (err, idNewest) {
					if (err) {
						console.log ("checkNewsProducts: " + productRec.name + ": " + err.message);
						doNext (ix + 1);
						return;
						}
					if ((productRec.whenRendered === undefined) || (idNewest > productRec.idLastItem)) {
						renderAndPush (productRec, function (err, data) {
							if (err) {
								console.log ("checkNewsProducts: " + productRec.name + ": " + err.message);
								}
							else {
								console.log ("checkNewsProducts: rendered and pushed " + productRec.name + " to " + data.urlPublic);
								}
							doNext (ix + 1);
							});
						}
					else {
						doNext (ix + 1);
						}
					});
				});
			}
		doNext (0);
		});
	}
function everyMinute () {
	checkNewsProducts ();
	}

function getProductFromPostBody (postBody) { //what the dialog sends; cleaned up, or an error
	var jstruct;
	try {
		jstruct = JSON.parse (postBody.toString ());
		}
	catch (err) {
		return ({err: {message: "Can't save the news product because the data sent to the server couldn't be read."}});
		}
	return (cleanProductRec (jstruct, "save the news product"));
	}
function cleanProductRec (jstruct, whatWeAreDoing) { //12/4/26 by CC -- what a person typed, in the editor or in a file, made into a product record, or an error that starts "Can't " + whatWeAreDoing
	function getString (name) {
		const val = jstruct [name];
		return ((val === undefined) || (val === null)) ? "" : val.toString ();
		}
	const productRec = {
		name: utils.stringLower (utils.trimWhitespace (getString ("name"))),
		title: utils.trimWhitespace (getString ("title")),
		description: utils.trimWhitespace (getString ("description")),
		image: utils.trimWhitespace (getString ("image")),
		tabs: new Array (),
		style: getString ("style"),
		script: getString ("script"),
		flPrivate: utils.getBoolean (jstruct.flPrivate)
		};
	if (!isLegalProductName (productRec.name)) {
		return ({err: {message: "Can't " + whatWeAreDoing + " because the short name \"" + productRec.name + "\" can only have letters, numbers, dashes and underscores."}});
		}
	if (productRec.title.length === 0) {
		productRec.title = productRec.name;
		}
	if (Array.isArray (jstruct.tabs)) {
		jstruct.tabs.forEach (function (tabRec) {
			function getTabType () { //12/5/26 by CC -- three kinds of tab now; anything else is a category, as before
				if ((tabRec.type === "readinglist") || (tabRec.type === "feeds")) {
					return (tabRec.type);
					}
				return ("category");
				}
			const theTab = {
				title: utils.trimWhitespace ((tabRec.title === undefined) ? "" : tabRec.title.toString ()),
				type: getTabType ()
				};
			if (theTab.type === "feeds") { //12/5/26 by CC -- the feeds' addresses are listed in the product itself, in feedUrls
				theTab.feedUrls = new Array ();
				if (Array.isArray (tabRec.feedUrls)) {
					tabRec.feedUrls.forEach (function (feedUrl) {
						feedUrl = utils.trimWhitespace (((feedUrl === undefined) || (feedUrl === null)) ? "" : feedUrl.toString ());
						if (feedUrl.length > 0) {
							theTab.feedUrls.push (feedUrl);
							}
						});
					}
				if (theTab.title.length === 0) {
					theTab.title = "Feeds";
					}
				productRec.tabs.push (theTab);
				return;
				}
			if (theTab.type === "readinglist") {
				theTab.opmlUrl = utils.trimWhitespace ((tabRec.opmlUrl === undefined) ? "" : tabRec.opmlUrl.toString ());
				if (theTab.title.length === 0) {
					theTab.title = theTab.opmlUrl;
					}
				}
			else {
				theTab.catname = utils.trimWhitespace ((tabRec.catname === undefined) ? "" : tabRec.catname.toString ());
				if (theTab.title.length === 0) {
					theTab.title = theTab.catname;
					}
				}
			productRec.tabs.push (theTab);
			});
		}
	if (productRec.tabs.length === 0) {
		return ({err: {message: "Can't " + whatWeAreDoing + " because it has no tabs. Add at least one."}});
		}
	const oldName = utils.stringLower (utils.trimWhitespace (getString ("oldName")));
	return ({productRec, oldName: (oldName.length === 0) ? undefined : oldName});
	}
function saveNewsProduct (screenname, postBody, callback) { //add or update, then render and push; calls back with the record and where it went
	const parsed = getProductFromPostBody (postBody);
	if (parsed.err !== undefined) {
		callback (parsed.err);
		return;
		}
	const productRec = parsed.productRec;
	productRec.screenname = screenname;
	function afterSave () {
		getStoredNewsProduct (screenname, productRec.name, function (err, savedRec) {
			if (err) {
				callback (err);
				return;
				}
			renderAndPush (savedRec, function (err, data) {
				if (err) {
					callback (err);
					}
				else {
					data.product = savedRec;
					callback (undefined, data);
					}
				});
			});
		}
	if (parsed.oldName === undefined) { //a new product
		getStoredNewsProduct (screenname, productRec.name, function (err, existingRec) {
			if (existingRec !== undefined) {
				callback ({message: "Can't create the news product because you already have one named \"" + productRec.name + "\"."});
				}
			else {
				addStoredNewsProduct (productRec, function (err) {
					if (err) {
						callback (err);
						}
					else {
						afterSave ();
						}
					});
				}
			});
		}
	else {
		function doUpdate () {
			updateStoredNewsProduct (screenname, parsed.oldName, productRec, function (err) {
				if (err) {
					callback (err);
					}
				else {
					if (parsed.oldName !== productRec.name) { //renamed: the host forgets the old address
						unpublishProduct (screenname, parsed.oldName, function () {
							afterSave ();
							});
						}
					else {
						afterSave ();
						}
					}
				});
			}
		if (parsed.oldName === productRec.name) {
			doUpdate ();
			}
		else {
			getStoredNewsProduct (screenname, productRec.name, function (err, existingRec) {
				if (existingRec !== undefined) {
					callback ({message: "Can't rename the news product to \"" + productRec.name + "\" because you already have one with that name."});
					}
				else {
					doUpdate ();
					}
				});
			}
		}
	}
function deleteNewsProduct (screenname, name, callback) {
	deleteStoredNewsProduct (screenname, name, function (err) {
		if (err) {
			callback (err);
			}
		else {
			unpublishProduct (screenname, name, function () {
				callback (undefined, {name});
				});
			}
		});
	}
function getMyNewsProducts (screenname, callback) { //the list for the dialog, with each product's tab errors and addresses
	getStoredUserNewsProducts (screenname, function (err, theProducts) {
		if (err) {
			callback (err);
			return;
			}
		function doNext (ix) {
			if (ix >= theProducts.length) {
				callback (undefined, theProducts);
				return;
				}
			const productRec = theProducts [ix];
			productRec.urlLocal = getLocalUrl (productRec);
			if ((typeof productRec.urlPublic === "string") && (productRec.urlPublic.length > 0)) { //12/3/26 by CC -- it has been pushed, so it has a public address; say where that is now, not where it was at the last push
				productRec.urlPublic = getPublicUrl (productRec);
				}
			getTabFeeds (productRec, function (err, theTabs) {
				productRec.tabErrors = new Array ();
				if (productRec.fileError !== undefined) { //12/4/26 by CC -- the product's file can't be read; the list shows why, the way it shows a tab that can't be shown
					productRec.tabErrors.push (productRec.fileError);
					}
				if (!err) {
					theTabs.forEach (function (theTab) {
						if (theTab.error !== undefined) {
							productRec.tabErrors.push (theTab.error);
							}
						});
					}
				doNext (ix + 1);
				});
			}
		doNext (0);
		});
	}
function serveProductFile (theRequest, callback) { //GET /products/owner/name/, or one of the tab files; rendered live
	
	/*  The address is /products/<owner>/<name>/ for the page, and
		/products/<owner>/<name>/tab1.json or tab1.html for a river on its
		own. Calls back with (err, type, text); a missing product is an
		error the caller returns as 404.  */
	
	const parts = theRequest.path.split ("/");
	const screenname = decodeURIComponent (parts [2]), name = utils.stringLower (decodeURIComponent ((parts [3] === undefined) ? "" : parts [3]));
	const fname = (parts [4] === undefined) ? "" : utils.stringLower (parts [4]);
	getStoredNewsProduct (screenname, name, function (err, productRec) {
		if (err) {
			if (err.flBadFile && (fname.length === 0)) { //12/4/26 by CC -- the product's file is there but can't be read; the person who just saved it is looking at this page to see what happened, so it says what's wrong and where
				callback (undefined, "text/html", renderFileErrorHtml (name, err.message));
				}
			else {
				callback (err);
				}
			return;
			}
		renderProduct (productRec, function (err, rendered) {
			if (err) {
				callback (err);
				return;
				}
			var theFile;
			rendered.theFiles.forEach (function (item) {
				if (item.relpath === ((fname.length === 0) ? "index.html" : fname)) {
					theFile = item;
					}
				});
			if (theFile === undefined) {
				callback ({message: "Can't find " + fname + " in the news product " + name + "."});
				}
			else {
				callback (undefined, theFile.type, theFile.text);
				}
			});
		});
	}
function handleHttpRequest (theRequest, helpers) { //called from feedland.js before its own switch; true if we took the request
	
	/*  helpers come from handleHttpRequest in feedland.js: httpReturn,
		returnError, callWithScreenname, so the auth and the error shapes
		are the ones every other call uses.  */
	
	const params = theRequest.params;
	const lowerpath = theRequest.lowerpath;
	if (lowerpath.indexOf ("/products/") === 0) {
		serveProductFile (theRequest, function (err, type, text) {
			if (err) {
				theRequest.httpReturn (404, "text/plain", err.message);
				}
			else {
				theRequest.httpReturn (200, type, text);
				}
			});
		return (true);
		}
	switch (theRequest.method) {
		case "POST":
			switch (lowerpath) {
				case "/savenewsproduct":
					helpers.callWithScreenname (function (screenname) {
						saveNewsProduct (screenname, theRequest.postBody, helpers.httpReturn);
						});
					return (true);
				}
			break;
		case "GET":
			switch (lowerpath) {
				case "/savenewsproduct": //12/5/26 by CC -- the standard way, the product in a jsontext param, as newblogpost and the settings calls send theirs; the page's servercall reports the error when we refuse one
					helpers.callWithScreenname (function (screenname) {
						saveNewsProduct (screenname, (params.jsontext === undefined) ? "" : params.jsontext, helpers.httpReturn);
						});
					return (true);
				case "/getmynewsproducts":
					helpers.callWithScreenname (function (screenname) {
						getMyNewsProducts (screenname, helpers.httpReturn);
						});
					return (true);
				case "/getnewsproduct":
					getStoredNewsProduct (params.screenname, params.name, helpers.httpReturn);
					return (true);
				case "/deletenewsproduct":
					helpers.callWithScreenname (function (screenname) {
						deleteNewsProduct (screenname, params.name, helpers.httpReturn);
						});
					return (true);
				case "/rendernewsproduct": //render and push now, the dialog's Publish button
					helpers.callWithScreenname (function (screenname) {
						getStoredNewsProduct (screenname, params.name, function (err, productRec) {
							if (err) {
								helpers.httpReturn (err);
								}
							else {
								renderAndPush (productRec, helpers.httpReturn);
								}
							});
						});
					return (true);
				}
			break;
		}
	return (false);
	}

exports.start = start;
exports.everyMinute = everyMinute;
exports.handleHttpRequest = handleHttpRequest;
