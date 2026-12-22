const myVersion = "0.4.0", myProductName = "convertNewsProduct"; 

/*
	12/5/26 by CC -- converts an old FeedLand news product, an OPML
	template, to the new kind, a single JSON file.

		node convertnewsproduct.js <address or path of the OPML template> [<file to write>]

	An old product is an outline with a title, description and image in
	its head, and up to four sections: tabs, script, style and html. The
	new kind is one JSON file with title, description, image, tabs, style
	and script, which you upload to a FeedLand server.

	What carries over as it is: the title, description and image, the
	script and the style.

	The tabs. An old template could say what's in a tab three ways, and
	each becomes a tab in the JSON:
		a category -- stays a category. The old tab named a user too; the
		new one is always your own category, so the user's name is dropped.
		a link to an OPML list -- becomes a reading list tab.
		the feeds listed under the tab -- becomes a feeds tab, with the
		same addresses.

	What doesn't carry over: the html section. The new page has the
	standard top, the image, title and tagline.

	It prints a note for each thing you have to do after, like subscribe
	to a reading list.
	*/

const fs = require ("fs");
const utils = require ("daveutils");
const opml = require ("opml");

function isComment (theNode) { //from notComment in riverclient
	return (utils.getBoolean (theNode.isComment));
	}
function getSubText (theNode) { //the lines under a section, as text, indented with tabs the way they're indented in the outline; from getSubText in riverclient
	var theText = "", indentlevel = 0;
	function add (theLine) {
		theText += utils.filledString ("\t", indentlevel) + theLine + "\n";
		}
	function addSubs (theNode) {
		if (theNode.subs !== undefined) {
			theNode.subs.forEach (function (sub) {
				if (!isComment (sub)) {
					add (sub.text);
					indentlevel++;
					addSubs (sub);
					indentlevel--;
					}
				});
			}
		}
	addSubs (theNode);
	return (theText);
	}
function getSummit (theOutline, summitText) { //the top-level section with this name, tabs, script, style or html; from getSummit in riverclient
	var theSummit;
	if (theOutline.opml.body.subs !== undefined) {
		theOutline.opml.body.subs.forEach (function (item) {
			if (utils.stringLower (item.text) == summitText) {
				theSummit = item;
				}
			});
		}
	return (theSummit);
	}
function readTemplate (templateAddress, callback) { //an address on the web or a file on this machine
	if (utils.beginsWith (templateAddress, "http://") || utils.beginsWith (templateAddress, "https://")) {
		opml.readOutline (templateAddress, callback);
		}
	else {
		fs.readFile (templateAddress, function (err, opmltext) {
			if (err) {
				callback (err);
				}
			else {
				opml.parse (opmltext.toString (), callback);
				}
			});
		}
	}
function getProductName (templateAddress) { //nbariver.opml is nbariver; the file's name is the product's short name, lower case, with only letters, numbers, dashes and underscores
	var name = utils.stringLastField (templateAddress, "/");
	name = utils.stringNthField (name, "?", 1);
	if (utils.endsWith (utils.stringLower (name), ".opml")) {
		name = utils.stringMid (name, 1, name.length - 5);
		}
	name = utils.stringLower (name).replace (/[^a-z0-9_-]/g, "-");
	if (name.length === 0) {
		name = "newsproduct";
		}
	return (name);
	}
function convertTemplate (theOutline) { //returns the product and the notes for the person
	const head = (theOutline.opml.head === undefined) ? new Object () : theOutline.opml.head;
	const theNotes = new Array ();
	function getHeadValue (name) {
		return ((head [name] === undefined) ? "" : head [name]);
		}
	const theProduct = {
		title: getHeadValue ("title"),
		description: getHeadValue ("description"),
		image: getHeadValue ("image"),
		tabs: new Array (),
		style: "",
		script: ""
		};
	
	const tabsSummit = getSummit (theOutline, "tabs");
	if ((tabsSummit !== undefined) && (tabsSummit.subs !== undefined)) {
		tabsSummit.subs.forEach (function (theNode) {
			if (!isComment (theNode)) {
				if (theNode.type == "category") { //a category of a user's feeds
					theProduct.tabs.push ({
						title: theNode.text,
						type: "category",
						catname: theNode.catname
						});
					theNotes.push ("The tab \"" + theNode.text + "\" used " + theNode.screenname + "'s \"" + theNode.catname + "\" category. In the new kind a category is always your own, so you need feeds in a category named \"" + theNode.catname + "\" in your account.");
					}
				else {
					if ((theNode.type == "include") && (theNode.url !== undefined)) { //a link to an OPML list
						theProduct.tabs.push ({
							title: theNode.text,
							type: "readinglist",
							opmlUrl: theNode.url
							});
						theNotes.push ("The tab \"" + theNode.text + "\" is a reading list now. Subscribe to it in your account: " + theNode.url);
						}
					else { //the feeds are listed under the tab
						const feedUrls = new Array ();
						if (theNode.subs !== undefined) {
							theNode.subs.forEach (function (item) {
								if (!isComment (item)) {
									if (item.xmlUrl !== undefined) {
										feedUrls.push (item.xmlUrl);
										}
									}
								});
							}
						theProduct.tabs.push ({
							title: theNode.text,
							type: "feeds",
							feedUrls
							});
						theNotes.push ("The tab \"" + theNode.text + "\" lists " + feedUrls.length + " feeds. A feed shows news only if someone on the server is subscribed to it.");
						}
					}
				}
			});
		}
	
	const styleSummit = getSummit (theOutline, "style");
	if (styleSummit !== undefined) {
		theProduct.style = getSubText (styleSummit);
		}
	const scriptSummit = getSummit (theOutline, "script");
	if (scriptSummit !== undefined) {
		theProduct.script = getSubText (scriptSummit);
		}
	if (getSummit (theOutline, "html") !== undefined) {
		theNotes.push ("This product has an html section, which isn't carried over. The new page has the standard top: the image, title and tagline.");
		}
	
	return ({theProduct, theNotes});
	}

function convertNewsProduct (templateAddress, pathOutput, callback) {
	readTemplate (templateAddress, function (err, theOutline) {
		if (err) {
			const message = "Can't convert " + templateAddress + " because it couldn't be read: " + err.message;
			callback ({message});
			}
		else {
			const converted = convertTemplate (theOutline);
			if (converted.theProduct.tabs.length === 0) {
				const message = "Can't convert " + templateAddress + " because it has no tabs section, or the section is empty.";
				callback ({message});
				}
			else {
				if (pathOutput === undefined) {
					pathOutput = getProductName (templateAddress) + ".json";
					}
				fs.writeFile (pathOutput, JSON.stringify (converted.theProduct, undefined, "\t") + "\n", function (err) {
					if (err) {
						const message = "Can't convert " + templateAddress + " because the file " + pathOutput + " couldn't be written: " + err.message;
						callback ({message});
						}
					else {
						callback (undefined, {pathOutput, theProduct: converted.theProduct, theNotes: converted.theNotes});
						}
					});
				}
			}
		});
	}

const templateAddress = process.argv [2];
if (templateAddress === undefined) {
	console.log ("\n" + myProductName + " v" + myVersion + "\n\nnode convertnewsproduct.js <address or path of the OPML template> [<file to write>]\n");
	}
else {
	convertNewsProduct (templateAddress, process.argv [3], function (err, data) {
		if (err) {
			console.log ("\n" + err.message + "\n");
			process.exitCode = 1;
			}
		else {
			console.log ("\nWrote " + data.pathOutput + ": \"" + data.theProduct.title + "\", " + data.theProduct.tabs.length + ((data.theProduct.tabs.length == 1) ? " tab" : " tabs") + ".\n");
			data.theNotes.forEach (function (theNote, ix) {
				console.log ((ix + 1) + ". " + theNote);
				});
			console.log ("\nThe file's name is the product's short name. Upload it to your FeedLand server to see the page.\n");
			}
		});
	}
