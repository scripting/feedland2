var appPrefs = {
	ctStartups: 0,
	whenLastStartup: undefined,
	lastFeedUrl: "http://scripting.com/rss.xml",
	urlCurrentFeed: "",
	flPostOnReturnKey: false,
	savedEditorText: "",
	myFeedTitle: "My Feed",
	myFeedDescription: "The feed for my FeedLand notes.",
	urlReaderApp: "http://xmlviewer.scripting.com/?url=",
	sortFeedListBy: "whenUpdated", //7/4/22 by DW
	sortFeedReverse: false, //7/11/22 by DW
	
	sortUsersListBy: "started", //10/24/22 by DW
	sortUsersReverse: false, //10/24/22 by DW
	
	urlFeedToCheck: "http://scripting.com/rss.xml", //7/10/22 by DW
	flNewsbox: false, //7/29/22 by DW
	maxNewsboxItems: 100,
	flUseRiverReader: false, //8/1/22 by DW
	flEditBoxAboveReader: false,
	urlSubscriptionList: "", //7/29/23 by DW -- this should start out as the empty string
	flRiverIsHomePage: false, //8/28/22 by DW
	flBlockUpdatesToFeedList: false,
	lastRiverTab: undefined, //9/9/22 by DW
	
	urlLinkBlogTool: undefined, //8/22/23 by DW
	
	urlLinkblog: undefined, //8/22/23 by DW
	
	homePageCategoryList: "", //9/26/22 by DW
	usersCategoryList: "",
	newsproductCategoryList: "",
	newsproductTitle: "",
	newsproductDescription: "",
	newsproductImage: "",
	newsproductStyle: "",
	newsproductScript: "",
	
	flShowBigTitle: true, //10/8/22 by DW
	flCanOfferToAddFeeds: true, //10/30/22 by DW
	lastEmailAddress: "", //12/7/22 by DW
	startPagePath: "", //12/8/22 by DW
	flSuspendUpdates: false, //12/8/22 by DW
	
	flLoadNewPostsButton: false, //8/18/23 by DW
	flBookmarksInitialized: false, //8/30/23 by DW
	
	urlReadingList: "", //10/12/23 by DW
	lastScreenname: "", //10/18/23 by DW
	unsubCatstring: "", //10/21/23 by DW
	flShowSocketNewsInConsole: true, //10/28/23 by DW
	flViewMenu: false //11/20/23 by DW
	};
var myNodeStorageApp = undefined;

const feedlandHomeVersion = "1.9.9"; //12/25/26 by CC

const urlStarterFeeds = "//s3.amazonaws.com/scripting.com/publicfolder/feedland/subscriptionLists/starterfeeds.opml"; //2/13/23 by DW

var globalFeedStruct; //for communication with the mailbox reader
var flBuildFeedsMenu = false;
var globalFeedUrlBeingViewed; //8/6/22 by DW
const feedIcon = "<i class=\"feedIcon fa fa-rss\"></i>";
const flWatchSocketForOtherCopies = true; //10/21/22 by DW
const maxSuspendedUpdates = 1000; //6/22/23 by DW
const maxConcurrentFeedChecks = 10; //5/14/26 by DW

var globals = {
	whenstart: new Date (),
	allUsers: undefined,
	userSubscriptions: undefined, //11/12/22 by DW
	emailMemory: undefined, //12/22/22 by DW
	myBookmarksMenu: undefined,
	suspendedUpdates: new Array (), //6/23/23 by DW
	flMyfeedPage: false, //6/24/23 by DW
	flUserFeedsPage: false, //9/27/23 by DW
	currentCatname: undefined, //10/6/23 by DW
	handleInfiniteScroll: function () { //2/21/24 by DW
		console.log ("globals.handleInfiniteScroll: at bottom of page.");
		}
	}


function watchForInfiniteScroll () { //2/21/24 by DW
	var whenLastInfiniteScroll = new Date ();
	window.onscroll = function (ev) {
		if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight) {
			if (secondsSince (whenLastInfiniteScroll) > 1) {
				whenLastInfiniteScroll = new Date ();
				globals.handleInfiniteScroll ();
				}
			}
		};
	}

//wordpress -- 10/30/23 by DW
	function checkWordpressOauth () {
		console.log ("checkWordpressOauth");
		const allparams = getAllUrlParams (location.search); //9/7/22 by DW
		const accesstoken = allparams.wordpressaccesstoken;
		if (accesstoken !== undefined) {
			console.log ("checkWordpressOauth: accesstoken == " + accesstoken);
			localStorage.wordpressAccessToken = accesstoken;
			doRedirect (getFeedlandServerAddress ()); //10/31/23 by DW
			}
		else { //9/14/23 by DW
			if (beginsWith (location.hash, "#?wordpressaccesstoken=")) {
				const urlRedirect = stringDelete (location.hash, 1, 1);
				console.log ("checkWordpressOauth: urlRedirect == " + urlRedirect);
				location.href = urlRedirect;
				}
			}
		}
	function connectWithWordpress () {
		const url = "connect?urlapphomepage=" + encodeURIComponent (getFeedlandServerAddress ()); //9/4/23 by DW
		console.log ("connectWithWordpress: url == " + url);
		if (userIsSignedIn ()) { //11/1/23 by DW
			delete localStorage.emailMemory;
			setTimeout (function () { //give the localStorage op a chance to complete before redirecting
				doRedirect (url);
				}, 100);
			}
		else {
			doRedirect (url);
			}
		}

var includesAlreadyRead = {
	};
function useStylesheet (url) { //11/6/23 by DW
	if (includesAlreadyRead [url] === undefined) {
		var header = document.getElementsByTagName ("head") [0];
		var styleSheet = document.createElement ("link");
		styleSheet.rel = "stylesheet";
		styleSheet.type = "text/css";
		styleSheet.href = url;
		header.appendChild (styleSheet);
		includesAlreadyRead [url] = true;
		}
	}
function useStartupStylesheet () { //11/6/23 by DW
	console.log ("useStartupStylesheet");
	if (localStorage.urlStartupStylesheet !== undefined) {
		useStylesheet (localStorage.urlStartupStylesheet);
		}
	}

function myAboutDialog () {
	console.log ("myAboutDialog");
	
	const serverAddress = getFeedlandServerAddress ();
	const linkToServer = "<a href=\"" + serverAddress + "\" target=\"_blank\">" + serverAddress + "</a>";
	
	var htmltext = "";
	function add (s) {
		htmltext += s;
		}
	
	add ("<div class=\"divAboutDialogText\">");
	add ("<b>" + appConsts.productnameForDisplay + "</b>");
	add ("<ul>");
	add ("<li>Server address: " + linkToServer + "</li>");
	const databaseName = (beginsWith (appConsts.databaseName, "[%")) ? "Database" : appConsts.databaseName; //12/19/26 by CC -- a server older than feedland2 1.9.3 doesn't fill in the macro
	add ("<li>" + databaseName + ": v" + appConsts.mysqlVersion + ".</li>"); //12/19/26 by CC -- mysqlVersion is the version of whichever database it is
	add ("<li>FeedLand: v" + appConsts.version + ".</li>"); 
	add ("<li>FeedLand Home: v" + feedlandHomeVersion + ".</li>");
	add ("</ul>");
	add ("</div>");
	
	alertDialog (htmltext);
	}

function toggleSupervisorMode () {
	function translateSearchstring (searchfor, replacewith) {
		var searchstring = location.search;
		searchstring = searchstring.replace ("username=" + searchfor, "username=" + replacewith);
		searchstring = searchstring.replace ("screenname=" + searchfor, "screenname=" + replacewith);
		return (searchstring);
		}
	if (isSupervisorMode ()) {
		confirmDialog ("Stop supervising \"" + getScreenName () + "\"?", function () {
			if (globals.emailMemory === undefined) { //11/8/23 by DW
				delete localStorage.adminActingAs;
				location.reload ();
				}
			else {
				const url = translateSearchstring (getScreenName (), globals.emailMemory.screenname);
				delete localStorage.adminActingAs;
				doRedirect (url);
				}
			});
		}
	else {
		const lastWho = (localStorage.lastWhoActingAs === undefined) ? "" : localStorage.lastWhoActingAs;
		askDialog ("Screenname of account to supervise:", lastWho, "", function (whoActingAs, flcancel) {
			if (!flcancel) {
				getUserInfo (whoActingAs, function (err, theUser) { //11/12/23 by DW
					if (err) {
						alertDialog ("Can't supervise because there is no user named \"" + whoActingAs + "\".");
						}
					else {
						const url = translateSearchstring (getScreenName (), whoActingAs);
						localStorage.lastWhoActingAs = whoActingAs;
						localStorage.adminActingAs = whoActingAs;
						doRedirect (url);
						}
					});
				}
			});
		}
	}
function updateSupervisorMenuItem () { //11/5/23 by DW
	var menuItemtext;
	if (isSupervisorMode ()) {
		menuItemtext = "Stop supervising";
		}
	else {
		menuItemtext = "Start supervising"
		}
	if ($("#idSupervisorMenutext").text () != menuItemtext) {
		$("#idSupervisorMenutext").text (menuItemtext);
		}
	
	const displayAtt = (userIsAdmin () || isSupervisorMode ()) ? "block" : "none"; //11/8/23 by DW
	if ($("#idStartSupervisorMenu").css ("display") != displayAtt) {
		$("#idStartSupervisorMenu").css ("display", displayAtt);
		$("#idSupervisorDivider").css ("display", displayAtt);
		}
	}

function categoricalUnsubscribe () { //10/21/23 by DW
	console.log ("categoricalUnsubscribe");
	askDialog ("Category for mass unsubscribe (no undo, be careful):", appPrefs.unsubCatstring, "", function (catstring, flcancel) {
		if (!flcancel) {
			catstring = stringLower (catstring);
			appPrefs.unsubCatstring = catstring;
			prefsChanged ();
			
			getUsersSubscriptionList (function (err, theSubs) {
				if (err) {
					alertDialog (err.message);
					}
				else {
					let ctUnsubs = 0;
					function doUnsub (ix) {
						if (ix < theSubs.length) {
							const theSub = theSubs [ix];
							let flfound = false;
							theSub.categories.forEach (function (item) {
								if (stringLower (item) == catstring) {
									flfound = true;
									}
								});
							if (flfound) {
								console.log ("categoricalUnsubscribe: feedUrl == " + theSub.feedUrl);
								unsubscribe (theSub.feedUrl, function (err) {
									if (!err) {
										ctUnsubs++;
										}
									doUnsub (ix + 1);
									});
								}
							else {
								doUnsub (ix + 1);
								}
							}
						else {
							alertDialog (ctUnsubs + " feeds unsubscribed.");
							}
						}
					doUnsub (0);
					}
				});
			}
		});
	}

function getEmailMemoryFromLocalStorage () {  //12/22/22 by DW
	if (localStorage.emailMemory !== undefined) { 
		try {
			globals.emailMemory = JSON.parse (localStorage.emailMemory);
			return (true);
			}
		catch (err) {
			}
		}
	return (false);
	}

function userConnectWithEmail () { //12/7/22 by DW
	const lastEmailAddress = (localStorage.lastEmailAddress === undefined) ? "" : localStorage.lastEmailAddress; //11/12/23 by DW
	myAskDialog ("Email address to send confirmation to:", lastEmailAddress, "We'll send a confirming email to this address.", function (emailAddress, flcancel) {
		if (!flcancel) {
			localStorage.lastEmailAddress = emailAddress;
			sendConfirmingEmail (emailAddress, function (err, data) {
				if (err) {
					myAlertDialog ("There was an error sending the email: " + err.message);
					}
				else {
					myAlertDialog ("Please check your email.");
					}
				});
			}
		});
	}
function handleEmailConfirmation () {
	const searchstring = location.search;
	var paramval = {};
	const firstParam = getFirstUrlParam (paramval, searchstring);
	if (firstParam == "emailconfirmed") {
		var allparams = getAllUrlParams (location.search); 
		const emailMemory = {
			emailaddress: allparams.email, 
			code: allparams.code, 
			screenname: allparams.screenname
			};
		
		localStorage.emailMemory = jsonStringify (emailMemory);
		globals.emailMemory = emailMemory;
		
		if (allparams.screenname !== undefined) { //1/7/23 by DW
			appPrefs.screenname = allparams.screenname;
			}
		
		console.log ("handleEmailConfirmation: localStorage.emailMemory == " + localStorage.emailMemory);
		
		location.href = "/?username=" + allparams.screenname;
		}
	}
function regenerateEmailSecretCommand () { //12/26/22 by DW
	if (userIsSignedIn ()) {
		confirmDialog ("Regenerate your email secret?", function () { //9/16/22 by DW
			regenerateEmailSecret (function (err, data) {
				if (err) {
					myAlertDialog (err.message);
					}
				else {
					globals.emailMemory.code = data.emailSecret; 
					localStorage.emailMemory = jsonStringify (globals.emailMemory);
					myAlertDialog ("Your email secret has changed.");
					}
				});
			});
		}
	else {
		alertDialog ("You must be signed on with email or Twitter to regenerate the email secret.");
		}
	}

function openSigninScreen () { //11/14/23 by DW
	doRedirect ("/?signonscreen=true");
	}
function assureCanAddNewAccounts () { //12/12/22 by DW
	if (!appConsts.flEnableNewUsers) {
		twDisconnectFromTwitter ();
		openSigninScreen ();
		}
	}

function getTheUsers (callback) { //11/12/22 by DW
	if (globals.allUsers !== undefined) {
		callback (undefined, globals.allUsers);
		}
	else {
		getAllUsers (function (err, theUsers) {
			if (err) {
				callback (err);
				}
			else {
				globals.allUsers = theUsers;
				callback (undefined, theUsers);
				}
			});
		}
	}
function bumpStartupCount () { //11/12/22 by DW
	appPrefs.ctStartups++;
	appPrefs.whenLastStartup = new Date ();
	prefsChanged ();
	}

function checkReadingListCommand () { //10/12/23 by DW
	askDialog ("URL for the OPML reading list:", appPrefs.urlReadingList, "", function (opmlUrl, flcancel) {
		if (!flcancel) {
			const whenstart = new Date ();
			appPrefs.urlReadingList = opmlUrl;
			prefsChanged ();
			checkReadingList (opmlUrl, function (err, theReadingList) {
				if (err) {
					alertDialog (err.message);
					}
				else {
					console.log ("checkReadingListCommand: " + secondsSince (whenstart) + " secs.");
					alertDialog ("\"" + theReadingList.title + "\" has been checked " + theReadingList.ctChecks + " times.");
					}
				});
			}
		});
	}
function subscribeToReadingListCommand () { //10/12/23 by DW
	askDialog ("URL for the OPML reading list to subscribe to:", appPrefs.urlReadingList, "", function (opmlUrl, flcancel) {
		if (!flcancel) {
			const whenstart = new Date ();
			appPrefs.urlReadingList = opmlUrl;
			prefsChanged ();
			subscribeToReadingList (opmlUrl, function (err, theReadingList) {
				if (err) {
					alertDialog (err.message);
					}
				else {
					console.log ("subscribeToReadingListCommand: " + secondsSince (whenstart) + " secs.");
					console.log ("subscribeToReadingListCommand: theReadingList == " + jsonStringify (theReadingList));
					
					const url = "/?readinglist=" + encodeURIComponent (opmlUrl);
					doRedirect (url);
					}
				});
			}
		});
	}
function unsubReadingListCommand () { //10/13/23 by DW
	askDialog ("URL for the OPML reading list to unsubscribe from:", appPrefs.urlReadingList, "", function (opmlUrl, flcancel) {
		if (!flcancel) {
			const whenstart = new Date ();
			appPrefs.urlReadingList = opmlUrl;
			prefsChanged ();
			unsubReadingList (opmlUrl, function (err, theReadingList) {
				if (err) {
					console.log (err.message);
					}
				else {
					console.log ("unsubReadingListCommand: " + secondsSince (whenstart) + " secs.");
					console.log ("unsubReadingListCommand: data == " + jsonStringify (theReadingList));
					}
				});
			}
		});
	}
function getMyReadingListSubscriptions () { //10/13/23 by DW
	const whenstart = new Date ();
	getReadingListSubscriptions (getScreenName (), function (err, theReadingLists) {
		if (err) {
			console.log (err.message);
			}
		else {
			theList = "";
			theReadingLists.forEach (function (item, ix) {
				theList += item.opmlUrl + "\n";
				});
			alertDialog ("Open the JavaScript console to see the list.");
			console.log (theList);
			}
		});
	}

function displayMyFeed (flViewUserFeeds=false, linkblogParams) {
	
	var initialEditorText = appPrefs.savedEditorText;
	if (linkblogParams !== undefined) { //3/31/23 by DW
		console.log ("displayMyFeed: linkblogParams == " + jsonStringify (linkblogParams));
		if ((linkblogParams.description !== undefined) && (linkblogParams.description.length > 0)) {
			initialEditorText = linkblogParams.description;
			}
		else {
			initialEditorText = linkblogParams.title;
			}
		}
	
	const feedUrl = getUsersBlogUrl ();
	
	const whereToAppend = $(".divSignedOn");
	whereToAppend.empty ();
	const divMyFeedPage = $("<div class=\"divMyFeedPage\"></div>");
	whereToAppend.append (divMyFeedPage);
	
	var divEditboxContainer = $("<div class=\"divEditboxContainer\"></div>");
	divMyFeedPage.append (divEditboxContainer); 
	initEditBox (initialEditorText, linkblogParams, postFromEditbox, updateFromEditbox, divEditboxContainer); 
	
	const divRiverContent = $("<div class=\"divRiverContent\"></div>");
	divMyFeedPage.append (divRiverContent);
	const riverUrl = (flViewUserFeeds) ? {userfeeds: true} : feedUrl; //4/21/23 by DW
	displayTraditionalRiver (riverUrl, divRiverContent, undefined, function () { 
		if (linkblogParams !== undefined) {
			$(".divBodyEditor").focus ();
			}
		});
	}

function hotlistNews () {
	window.location.href = "/?hotlistnews=true";
	}
function userFeedsNews () {
	window.location.href = "/?userfeedsnews=true";
	}
function everyonesNews () {
	window.location.href = "/?everything=true";
	}

function buildCategoriesMenu () { //10/6/23 by DW
	function getEmpiricalCatsArray (theSubs) { //10/29/23 by DW
		var catsarray = new Array ();
		for (var x in globals.sortedSubs) {
			catsarray.push (x);
			}
		catsarray.sort (function (a, b) {
			var alower = stringLower (a);
			var blower = stringLower (b);
			if (alower == blower) {
				val = 0;
				}
			else {
				if (blower > alower) {
					val = -1;
					}
				else {
					val = 1;
					}
				}
			return (val);
			});
		return (catsarray);
		}
	console.log ("buildCategoriesMenu");
	
	const check = "<i class=\"fa fa-check iMenuCheck\"></i>";
	const currentCatname = stringLower (globals.currentCatname);
	
	const theList = $(".catsMenuList");
	theList.empty ();
	
	var catsarray = getEmpiricalCatsArray (); //10/29/23 by DW
	catsarray.forEach (function (catname) {
		var myCheck = (stringLower (catname) == currentCatname) ? check : "";
		
		const menuItem = $("<li class=\"dropdown-submenu\"></li>");
		const menuName = $("<a href=\"#\" tabindex=\"-1\">" + myCheck + catname + "</a>");
		menuItem.append (menuName);
		const ul = $("<ul class=\"dropdown-menu ulViewbyMenu\"></ul>");
		const feedlist = $("<li><a>Feed list</a></li>");
		const latestnews = $("<li><a>Latest news</a></li>");
		ul.append (feedlist);
		ul.append (latestnews);
		menuItem.append (ul);
		theList.append (menuItem);
		
		function encodeCatname (catname) {
			return (encodeURIComponent (stringLower (trimWhitespace (catname))));
			}
		feedlist.click (function () {
			console.log ("feed list: catname == " + catname);
			if (userIsSignedIn ()) {
				const url = "/?username=" + getScreenName () + "&catname=" + encodeCatname (catname);
				doRedirect (url);
				}
			});
		latestnews.click (function () {
			console.log ("latest news: catname == " + catname);
			if (userIsSignedIn ()) {
				const url = "/?river=true&screenname=" + getScreenName () + "&catname=" + encodeCatname (catname);
				doRedirect (url);
				}
			});
		
		});
	}

function getOpmlDialog (callback) { //6/30/22 by DW
	const accept = ".opml";
	var theDialog = $("<input type=\"file\" accept=\"" + accept + "\" style=\"display: none;\">");
	function readFile (file) {
		var ext = stringLower (stringLastField (file.name, "."));
		if ((ext == "opml") || (ext == "md")) {
			
			var url = window.URL.createObjectURL (file);
			
			var reader = new FileReader ();
			reader.onload = function (e) {
				var opmltext = reader.result;
				callback (opmltext);
				}
			reader.readAsText (file);
			}
		}
	$(theDialog).change (function (event) {
		if (this.files.length > 0) {
			readFile (this.files [0]);
			}
		});
	$("body").append (theDialog);
	$(theDialog).trigger ("click"); 
	}
function opmlSubscribeWithStatus (opmltext) {
	var theAlertDialog = myAlertDialog ("Starting...", function () {
		location.reload ();
		});
	function statusCallback (theMessage) {
		$(theAlertDialog).trigger ("changePrompt", theMessage);
		}
	$(theAlertDialog).trigger ("changeButton", ["Cancel"]);
	opmlSubscribe (opmltext, statusCallback, function (err, sublist) {
		if (err) {
			alertDialog (err.message);
			}
		else {
			if (sublist.length == 0) {
				statusCallback ("There are no new feeds in the OPML file.");
				}
			else {
				const feeds = (sublist.length == 1) ? "feed" : "feeds";
				statusCallback (sublist.length + " " + feeds + " subscribed to.");
				}
			$(theAlertDialog).trigger ("changeButton", ["OK"]);
			}
		});
	}
function opmlSubscribeFromUrl () {
	myAskDialog ("URL for the OPML subscription list:", appPrefs.urlSubscriptionList, "", function (url, flcancel) {
		if (!flcancel) {
			getTextFromWeb (url, function (err, opmltext) {
				if (err) {
					myAlertDialog (err.message);
					}
				else {
					appPrefs.urlSubscriptionList = url;
					prefsChanged ();
					opmlSubscribeWithStatus (opmltext);
					}
				});
			}
		});
	}
function importOpmlCommand () { //6/30/22 by DW
	getOpmlDialog (function (opmltext) {
		opmlSubscribeWithStatus (opmltext);
		});
	}
function addAFewFeeds (callback) { //7/7/22 by DW
	const urlStarterFeeds = appConsts.serverConfig.urlStarterFeeds; //1/22/23 by DW
	getTextFromWeb (urlStarterFeeds, function (err, opmltext) { //httpRequest (urlStarterFeeds, undefined, undefined, function (err, opmltext) {
		if (err) {
			alertDialog ("Can't read the starter feeds OPML file because: " + err.message);
			console.log ("addAFewFeeds: err.message == " + err.message);
			}
		else {
			confirmDialog ("Subscribe to a few feeds to get started?", function () { //9/16/22 by DW
				opmlSubscribeWithStatus (opmltext);
				});
			}
		});
	}
function checkFeedNowCommand () { //7/10/22 by DW
	myAskDialog ("The URL of the feed you want to check:", appPrefs.urlFeedToCheck, "", function (url, flcancel) {
		if (!flcancel) {
			appPrefs.urlFeedToCheck = url;
			prefsChanged ();
			checkFeedOnServer (url, function (err, data) {
				if (err) {
					console.log ("checkFeedNowCommand: err.message == " + err.message);
					}
				else {
					console.log ("checkFeedNowCommand: data == " + jsonStringify (data));
					}
				});
			}
		});
	}
function subscribeToOneFeedCommand (feedUrl=appPrefs.lastFeedUrl) { //10/20/23 by DW
	console.log ("subscribeToOneFeedCommand");
	askDialog ("Enter the URL of the feed:", feedUrl, "", function (feedUrl, flcancel) {
		if (!flcancel) {
			appPrefs.lastFeedUrl = feedUrl;
			prefsChanged ();
			subscribe (feedUrl, function (err, data) {
				if (err) {
					alertDialog (err.message);
					}
				else {
					console.log ("addToFeedsMenu: data == " + jsonStringify (data));
					location.href = "?feedurl=" + encodeURIComponent (data.feedUrl); //6/29/22 by DW
					}
				});
			}
		});
	}
function subscribeForBookmarklet (urlPageWeCameFrom) { //10/22/23 by DW
	askDialog ("Enter the URL of the feed or web page containing the feed:", urlPageWeCameFrom, "", function (feedUrl, flcancel) {
		if (flcancel) {
			doRedirect (urlPageWeCameFrom);
			}
		else {
			appPrefs.lastFeedUrl = feedUrl;
			prefsChanged ();
			subscribe (feedUrl, function (err, data) {
				if (err) {
					alertDialog (err.message);
					doRedirect (urlPageWeCameFrom);
					}
				else {
					console.log ("addToFeedsMenu: data == " + jsonStringify (data));
					doRedirect ("?feedurl=" + encodeURIComponent (data.feedUrl));
					}
				});
			}
		});
	}

function setStartPageCommandCommand () { //12/8/22 by DW
	confirmDialog ("Save this as your start page?", function () { 
		appPrefs.startPagePath = window.location.search;
		prefsChanged ();
		});
	}
function suspendUpdatesCommand () { //12/8/22 by DW
	var thePrompt;
	if (appPrefs.flSuspendUpdates) {
		thePrompt = "Resume automatic news updates?";
		}
	else {
		thePrompt = "Suspend automatic news updates?";
		}
	confirmDialog (thePrompt, function () { 
		appPrefs.flSuspendUpdates = !appPrefs.flSuspendUpdates;
		prefsChanged ();
		});
	}
function updateSuspendUpdatesCommand () { //12/8/22 by DW
	const menutext = ((appPrefs.flSuspendUpdates) ? "Resume" : "Suspend") + " updates...";
	const theItem = $("#idSuspendUpdatesCommand");
	if (theItem.html () != menutext) {
		theItem.html (menutext);
		}
	}

function prefsChanged () {
	myNodeStorageApp.prefsChanged ();
	feedlandPrefsUpload (); //9/28/22 by DW
	}
function transitionUrlLinkblog () { //8/22/23 by DW
	var flchanged = false;
	
	if (appPrefs.urlLinkBlogTool !== undefined) {
		if (appPrefs.urlLinkBlogTool == "https://feedland.org/?linkblog=true&") { //its initial value, the user didn't change it
			appPrefs.urlLinkBlogTool = undefined;
			flchanged = true;
			}
		}
	if (appPrefs.urlLinkblog === undefined) { //first time we're running with new version
		if (appPrefs.urlLinkBlogTool !== undefined) { //use the one the user defined
			appPrefs.urlLinkblog = appPrefs.urlLinkBlogTool;
			appPrefs.urlLinkBlogTool = undefined;
			}
		else { //this is the point, we want to be sure the url points to the server they're using
			appPrefs.urlLinkblog = appConsts.urlTwitterServer + "?linkblog=true&" ;
			}
		flchanged = true;
		}
	if (flchanged) {
		console.log ("transitionUrlLinkblog: appPrefs.urlLinkblog == " + appPrefs.urlLinkblog);
		prefsChanged ();
		}
	}
function patchAppPrefs () {
	transitionUrlLinkblog (); //8/22/23 by DW
	
	if (appPrefs.categoryList !== undefined) { //9/8/22 by DW
		delete appPrefs.categoryList;
		prefsChanged ();
		console.log ("patchAppPrefs: appPrefs.categoryList is deleted");
		}
	}

function getAppPrefs (callback) { //12/24/22 by DW
	getUserDataFile (appConsts.fnamePrefs, true, true, function (err, data) {
		if (err) {
			callback (err);
			}
		else {
			var jstruct = JSON.parse (data.filedata);
			for (var x in jstruct) {
				appPrefs [x] = jstruct [x];
				}
			callback (undefined, appPrefs);
			}
		});
	}
function saveAppPrefs (callback) { //12/24/22 by DW
	uploadUserDataFile (appConsts.fnamePrefs, jsonStringify (appPrefs), "application/json", true, function (err, data) {
		if (callback !== undefined) {
			callback (err, data);
			}
		});
	}

function getUsersBlogUrl (screenname) { //5/5/22 by DW
	if (screenname === undefined) {
		screenname = getScreenName ();
		}
	return (appConsts.urlForFeeds + screenname + ".xml")
	}
function isUsersBlogUrl (url) { //12/5/22 by DW
	return (beginsWith (url, appConsts.urlForFeeds));
	}
function postFromEditbox (thePost, callback) {
	newBlogPost (thePost, callback);
	makeSureUserIsSubscribed (getUsersBlogUrl ()); //11/5/22 by DW
	}
function updateFromEditbox (thePost, callback) {
	var whatWeSend = {
		guid: thePost.guid,
		markdowntext: thePost.markdowntext,
		title: thePost.title,
		link: thePost.link,
		enclosureUrl: thePost.enclosureUrl
		}
	updateBlogPost (whatWeSend, callback);
	}
function settingsCommand () {
	console.log ("settingsCommand"); //9/21/23 by DW
	getAppPrefs (function (err) { //sets the global appPrefs
		if (err) {
			myAlertDialog (err.message);
			}
		else {
			prefsDialogShow (function () {
				newsBoxPrefChanged (); //7/29/22 by DW
				saveAppPrefs (); //12/25/22 by DW
				feedlandPrefsUpload (); //9/15/22 by DW
				updateNewsproductMenuItem (); //9/28/22 by DW
				buildCategoriesMenu (); //10/6/23 by DW
				});
			}
		});
	}
function uploadFile (relpath, filedata, type, flPrivate=true, callback) {
	twUploadFile (relpath, filedata, type, flPrivate, function (data) { 
		if (callback !== undefined) {
			callback (undefined, data);
			}
		});
	}

function viewingRiverPage () { //return true if it's a river
	return ($(".divRiverDisplay").length > 0);
	}
function viewingFeedlistPage () { //return true if it's a feed list
	return ($(".divFeedList").length > 0);
	}

function addSuspendedUpdate (theItem, theFeed) { //7/12/23 by DW
	function showThisUpdate (theUpdate) {
		newRiverItem (theUpdate.theItem, theUpdate.theFeed);
		updateFeedlistFeed (theUpdate.theFeed); 
		}
	if (appPrefs.flLoadNewPostsButton) { //8/18/23 by DW
		function showLoadNewPostsButton (buttonText) { //6/22/23 by DW
			const flDialogInFront = $(".modal").is (':visible');
			if (globals.flMyfeedPage) { //don't wait with new posts -- 6/24/23 by DW
				showThisUpdate (globals.suspendedUpdates [0]);
				globals.suspendedUpdates = new Array ();
				}
			else {
				if (!flDialogInFront) { //7/17/23 by DW
					const theButton = $("<button class=\"btn btnFixed btnNotify\"><i class=\"fa fa-check\"></i>&nbsp;" + buttonText + "</button>");
					if (viewingRiverPage ()) {
						const whereToAppend = $(".divRiverDisplay");
						whereToAppend.prepend (theButton);
						theButton.click (function () {
							theButton.remove ();
							
							window.scrollTo ({ //6/30/23 by DW
								top: 0,
								behavior: "auto"
								});
							
							globals.suspendedUpdates.forEach (function (theUpdate) {
								showThisUpdate (theUpdate);
								});
							globals.suspendedUpdates = new Array ();
							});
						}
					if (viewingFeedlistPage ()) {
						const whereToAppend = $(".divFeedList");
						whereToAppend.prepend (theButton);
						theButton.click (function () {
							theButton.remove ();
							window.scrollTo ({ //6/30/23 by DW
								top: 0,
								behavior: "auto"
								});
							setTimeout (function () { //start new thread to do this so button is removed immediately
								globals.suspendedUpdates.forEach (function (theUpdate) {
									updateFeedlistFeed (theUpdate.theFeed);
									});
								globals.suspendedUpdates = new Array ();
								}, 1);
							});
						}
					}
				}
			}
		if (globals.suspendedUpdates.length < maxSuspendedUpdates) { //6/22/23 by DW
			if (viewingRiverPage ()) {
				globals.suspendedUpdates.push ({
					theItem,
					theFeed
					});
				}
			if (viewingFeedlistPage ()) {
				globals.suspendedUpdates.push ({
					theFeed
					});
				}
			if (globals.suspendedUpdates.length == 1) {
				const buttonText = (viewingRiverPage ()) ? "Load new posts" : "View updated feeds";
				showLoadNewPostsButton (buttonText);
				}
			}
		}
	}

function getRiverUrl (feedUrl) { //11/1/22 by DW
	return ("?river=" + encodeURIComponent (feedUrl));
	}
function viewMyOpml () {
	const url = "/opml?screenname=" + encodeURIComponent (getScreenName ());
	window.open (url);
	}
function viewFeedPage (feedurl, urlReadingList) { 
	$("#idFeedViewerPage").css ("display", "block");
	viewTraditionalFeedPage (feedurl, urlReadingList);
	}
function viewMySubscriptions () { //6/28/22 by DW
	window.location.href = "/?username=" + getScreenName ();
	}
function viewMyNews () { //7/13/22 by DW
	doRedirect ("/?river=true&screenname=" + getScreenName ());
	}
function editMyFeed () { //11/7/22 by DW
	window.location.href = "/?myfeed";
	}
function viewMyLikes (screenname) { //11/1/22 by DW
	if ((screenname === undefined) || (screenname === "")) {
		if (userIsSignedIn ()) {
			screenname = getScreenName ();
			}
		else {
			alertDialog ("Can't display the Likes because you didn't specify a screenname value.");
			return;
			}
		}
	
	const feedurl = "http://data.feedland.org/likes/" + screenname + ".xml";
	
	getFeed (feedurl, function (err, theFeed) {
		if (err) {
			alertDialog ("Can't display the Likes because the feed is not in the database.");
			}
		else {
			window.location.href = getRiverUrl (feedurl);
			}
		});
	}
function viewMyNewsproduct () { //9/28/22 by DW
	if (userHasNewsProduct ()) { //12/17/22 by DW
		var urlNewsProducts = appConsts.urlNewsProducts;
		if (urlNewsProducts == "https://newsprod.scripting.com/") {
			urlNewsProducts = "http://my.feedland.org/";
			}
		const url = urlNewsProducts + getScreenName (); //9/18/23 by DW
		window.open (url); //1/16/23 by DW -- open in a new tab
		}
	}
function userHasNewsProduct () { //12/17/22 by DW
	const flHasNewsproduct = trimWhitespace (appPrefs.newsproductCategoryList).length > 0;
	return (flHasNewsproduct);
	}
function updateNewsproductMenuItem () {
	const menuItem = $("#idNewsproductMenuItem");
	const flDisabled = menuItem.hasClass ("disabled");
	if (appConsts.flNewsProducts) {
		const flHasNewsproduct = userHasNewsProduct ();
		if (flHasNewsproduct & flDisabled) {
			menuItem.removeClass ("disabled");
			}
		else {
			if ((!flHasNewsproduct) && (!flDisabled)) {
				menuItem.addClass ("disabled");
				}
			}
		}
	else {
		if (!flDisabled) {
			menuItem.addClass ("disabled");
			}
		}
	}

function goBackCommand () { //10/25/26 by CC
	history.back ();
	}
function goForwardCommand () { //10/25/26 by CC
	history.forward ();
	}
function reloadCommand () { //10/25/26 by CC
	location.reload ();
	}
function goHomeCommand () { //10/25/26 by CC
	location.href = getFeedlandServerAddress () + appPrefs.startPagePath;
	}
function openDataFolderCommand () { //10/25/26 by CC
	if (window.feedlandApp === undefined) {
		alertDialog ("Can't open the data folder because this FeedLand isn't running in the desktop app.");
		}
	else {
		window.feedlandApp.openDataFolder ();
		}
	}
function changeNameCommand () { //10/25/26 by DW
	askDialog ("Change your user name:", getScreenName (), "Enter a new name here.", function (newName, flcancel) {
		if (!flcancel) {
			renameUser (newName, function (err, data) {
				if (err) {
					alertDialog (err.message);
					}
				else {
					globals.emailMemory.screenname = data.screenname;
					localStorage.emailMemory = jsonStringify (globals.emailMemory);
					location.href = "/?username=" + data.screenname;
					}
				});
			}
		});
	}
function getDatabaseStatsCommand () { //10/25/26 by DW
	getDatabaseStats (function (err, theStats) {
		if (err) {
			alertDialog (err.message);
			}
		else {
			const htmltext = "<pre>" + jsonStringify (theStats) + "</pre>";
			alertDialog (htmltext);
			}
		});
	}

function signOnButtonClick () {
	assureCanAddNewAccounts (); //12/12/22 by DW -- doesn't return if it can't accept a new account
	$("#idNotLoggedOnTwitterButton").blur ();
	$("#idSignedOff").css ("display", "none");
	twConnectToTwitter ();
	}

function signUpCommand () { //1/10/23 by DW
	if (isWordPressIdentity ()) { //11/13/23 by DW
		connectWithWordpress ();
		}
	else {
		signupDialog ();
		}
	}
function signOnCommand () { //1/10/23 by DW
	if (isWordPressIdentity ()) { //11/13/23 by DW
		connectWithWordpress ();
		}
	else {
		userConnectWithEmail ();
		}
	}
function signOffCommand () { //1/10/23 by DW
	if (window.feedlandApp === undefined) { //12/2/26 by CC -- only the desktop app gives the page window.feedlandApp
		confirmDialog ("Sign off FeedLand?", function () {
			delete localStorage.emailMemory;
			openSigninScreen ();
			});
		}
	}
function flSavedSigninNotValid (err) { //12/19/26 by CC -- true if the server refused a call because the email address and code this browser saved aren't a user's
	var flNotValid = false;
	if ((globals.emailMemory !== undefined) && (err.message !== undefined)) {
		const messagesFromServer = [ //what the server says when the saved sign-in is no good
			"the accessToken is not valid", //FeedLand's answer, from getScreenname in feedland.js
			"the correct email authentication wasn't provided", //daveappserver's, the code isn't the one the user has
			"the email address isn't in the database" //daveappserver's
			];
		messagesFromServer.forEach (function (theMessage) {
			if (err.message.indexOf (theMessage) >= 0) {
				flNotValid = true;
				}
			});
		}
	return (flNotValid);
	}
function forgetSavedSignin () { //12/19/26 by CC -- the browser forgets the sign-in it saved, and the page starts over, signed off
	delete localStorage.emailMemory;
	location.reload ();
	}

function updateIdentityMenuItems () { //12/23/22 by DW
	function setHtml (id, htmltext) {
		var obj = $("#" + id);
		if (obj.html () != htmltext) {
			obj.html (htmltext);
			}
		}
	function setDisplay (id, value) {
		var obj = $("#" + id);
		if (obj.css ("display") != value) {
			obj.css ("display", value);
			}
		}
	function setUserNameDisplay (theString, toolTipString, iconHtml) {
		const theClass = (theString.length <= 10) ? "spShortUserName" : "spLongUserName";
		const supervisorClass = (isSupervisorMode ()) ? " spSupervisorName" : "";
		setHtml ("idTwitterUsername", "<span class=\"" + theClass + supervisorClass + " notDisplayedOnMobile \">" + theString + "</span>");
		addToolTip ($("#idTwitterUsername"), toolTipString);
		setHtml ("idTwitterIcon", iconHtml + "&nbsp;");
		}
	function initTwitterMenuItems () {
		twUpdateTwitterMenuItem ("idTwitterConnectMenuItem");
		twUpdateTwitterUsername ("idTwitterUsername");
		$("#idTwitterIcon").html (twittericon);
		}
	
	if (appConsts.flUseTwitterIdentity) { //1/10/23 by DW
		if (userIsSignedIn ()) {
			if (twGetScreenName () === undefined) { //logged in with email
				var theName = stringNthField (globals.emailMemory.emailaddress, "@", 1);
				setUserNameDisplay (theName, globals.emailMemory.emailaddress, "<i class=\"fa fa-envelope\"></i>");
				twUpdateTwitterMenuItem ("idTwitterConnectMenuItem");
				}
			else {
				initTwitterMenuItems ();
				}
			}
		else {
			initTwitterMenuItems ();
			}
		}
	else {
		$("#idTwitterConnectMenuItem").css ("display", "none");
		const userIcon = "<i class=\"fa fa-user\" style=\"color: cornflowerblue;\"></i>";
		if (userIsSignedIn ()) {
			setDisplay ("idSignoffMenuItem", "block");
			if (window.feedlandApp !== undefined) { //12/2/26 by CC -- the desktop app has no sign-in, so Sign off is grayed there; the id is on the link, the class goes on the menu item around it
				$("#idSignoffMenuItem").parent ().addClass ("disabled");
				}
			setDisplay ("idSignonMenuItem", "none");
			setDisplay ("idSignupMenuItem", "none");
			setUserNameDisplay (getScreenName (), "", userIcon); //11/5/23 by DW
			}
		else {
			if (isWordPressIdentity ()) { //11/14/23 by DW
				setDisplay ("idConnectWithWordPressMenuItem", "block");
				}
			else {
				setDisplay ("idSignoffMenuItem", "none");
				setDisplay ("idSignonMenuItem", "block");
				if (appConsts.flEnableNewUsers) { //11/11/23 by DW
					setDisplay ("idSignupMenuItem", "block");
					}
				}
			setUserNameDisplay ("Sign on here", "", userIcon);
			}
		}
	}

function updateTwitterLogin (flConnected) {
	var idActive, idOther;
	if (flConnected === undefined) {
		flConnected = userIsSignedIn ();
		}
	if (flConnected) {
		idActive = "#idSignedOn";
		idOther = "#idSignedOff";
		}
	else {
		idActive = "#idSignedOff";
		idOther = "#idSignedOn";
		
		//stuff that depends on whether new users are enabled -- 1/10/23 by DW
			if (isDave () || (appConsts.flEnableNewUsers)) { //11/13/23 by DW
				$(".spMembershipClosed").css ("display", "none");
				if (isWordPressIdentity ()) {
					$(".spMembershipOpen").css ("display", "none");
					$(".spMembershipWordPress").css ("display", "inline");
					$(".spNotMembershipWordPress").css ("display", "none");
					}
				else {
					$(".spMembershipOpen").css ("display", "inline");
					$(".spMembershipWordPress").css ("display", "none");
					$(".spNotMembershipWordPress").css ("display", "inline");
					}
				}
			else {
				$(".spMembershipOpen").css ("display", "none");
				$(".spMembershipWordPress").css ("display", "none");
				$(".spMembershipClosed").css ("display", "inline");
				}
		//stuff that depends on whether we're using Twitter for identity -- 1/10/23 by DW
			if (appConsts.flUseTwitterIdentity) {
				$(".spTwitterForIdentity").css ("display", "inline");
				$(".spNotTwitterForIdentity").css ("display", "none");
				}
			else {
				$(".spTwitterForIdentity").css ("display", "none");
				$(".spNotTwitterForIdentity").css ("display", "inline");
				}
		}
	if ($(idActive).css ("display") != "block") {
		$(idActive).css ("display", "block")
		}
	if ($(idOther).css ("display") != "none") {
		$(idOther).css ("display", "none")
		}
	updateIdentityMenuItems ();
	}
function viewAsRiverCommand () { //8/6/22 by DW
	window.location.href = getRiverUrl (globalFeedUrlBeingViewed);
	}
function viewAsMailboxCommand () {
	window.location.href = "?mailbox=" + encodeURIComponent (globalFeedUrlBeingViewed);
	}
function getFeedInfoCommand () {
	window.location.href = "?feedurl=" + encodeURIComponent (globalFeedUrlBeingViewed);
	}
function updateViewMenu (whichViewIsVisible, feedUrl) {
	if (appPrefs.flViewMenu) { //11/20/23 by DW
		$("#idViewMenu").css ("display", "block");
		switch (whichViewIsVisible) {
			case "river":
				$("#idViewAsRiver").addClass ("disabled");
				break;
			case "mailbox":
				$("#idViewAsMailbox").addClass ("disabled");
				break;
			case "feedinfo":
				$("#idViewFeedinfo").addClass ("disabled");
				break;
			}
		}
	globalFeedUrlBeingViewed = feedUrl;
	}


function enableMenusBasedOnLogin () { //10/28/22 by DW
	const userLoggedIn = userIsSignedIn ();
	function enable (id, flFeatureEnabled=true) {
		var theMenu = $("#" + id);
		if (userLoggedIn && flFeatureEnabled) {
			if (theMenu.hasClass ("disabled")) {
				theMenu.removeClass ("disabled");
				}
			}
		else {
			if (!theMenu.hasClass ("disabled")) {
				theMenu.addClass ("disabled");
				}
			}
		}
	function enableForDave (id) {
		var theMenu = $("#" + id);
		if (userLoggedIn && isDave ()) {
			if (theMenu.hasClass ("disabled")) {
				theMenu.removeClass ("disabled");
				}
			}
		else {
			if (!theMenu.hasClass ("disabled")) {
				theMenu.addClass ("disabled");
				}
			}
		}
	enable ("idViewMyNews"); enable ("idViewMyNewsMobile");
	enable ("idViewMyFeedlist"); enable ("idViewMyFeedlistMobile");
	enable ("idNewsproductMenuItem");
	enable ("idEditMyFeedItem", appConsts.flUserFeeds); //11/7/22 by DW
	enable ("idReadUserFeeds", appConsts.flUserFeeds); //1/22/23 by DW
	enable ("idEditMyFeedItemMobile", appConsts.flUserFeeds); 
	enable ("idSubscribeSubmenu"); enable ("idSubscribeSubmenuMobile");
	enable ("idSubOneFeed"); enable ("idSubOneFeedMobile");
	enable ("idSubOpmlFile");
	enable ("idSubOpmlUrl");
	enable ("idSettingsCommand");
	enable ("idAddAFewFeedsMenu");
	}
function addToolTipsToDocsMenuItems () {
	addToolTip ($("#idStartingUpMenu"), "How to find feeds to subscribe to, how to read the news, finding other users.");
	addToolTip ($("#idGoingDeeperMenu"), "The Feed List and Feed Info pages. Reading feeds. Settings. ");
	addToolTip ($("#idCategoriesMenu"), "The key to customization of news and presenting news to non-FeedLand users");
	addToolTip ($("#idNewsProductsMenu"), "How to make single-page public websites with news generated by FeedLand.");
	}
function feedSearchCommand () {
	askDialog ("Search feed titles for:", appPrefs.lastFeedTitleSearch, "What you'd like to search feed titles for.", function (searchfor, flcancel) {
		if (!flcancel) {
			appPrefs.lastFeedTitleSearch = searchfor;
			prefsChanged ();
			viewFeedSearch (searchfor);
			}
		});
	}

function initKeypressModule () { //12/27/22 by DW
	myCombos = [
		{ //cmd-comma to expand
			"keys": "meta ,",
			"is_ordered": true,
			"on_keydown": function (ev) {
				event.stopPropagation ();
				event.preventDefault ();
				return (false);
				}
			},
		{ //cmd-period to collapse
			"keys": "meta .",
			"is_ordered": true,
			"on_keydown": function (ev) {
				event.stopPropagation ();
				event.preventDefault ();
				return (false);
				}
			}
		];
	try { //6/28/18 by DW -- embed in a try, this was erroring in some circumstances
		keypress.register_many (myCombos);
		}
	catch (err) {
		console.log ("initKeypressModule: err.message == " + err.message);
		}
	}
function initBookmarks () { //12/30/22 by DW
	const fnameBookmarks = "bookmarks.opml";
	function saveBookmarks (opmltext) {
		uploadUserDataFile (fnameBookmarks, opmltext, "text/xml", true, function (err, data) {
			if (err) {
				console.log ("saveBookmarks: err.message == " + err.message);
				}
			});
		}
	function getBookmarkTitle () {
		var title = $("h1").text ();
		return (title);
		}
	
	getUserDataFile (fnameBookmarks, true, true, function (err, theFile) {
		if (err) {
			console.log ("initBookmarks: err.message == " + err.message);
			if (appPrefs.flBookmarksInitialized) { //8/30/23 by DW
				alertDialog ("There was an error opening bookmarks.opml.");
				theFile = undefined; 
				}
			else {
				theFile = {filedata: undefined};
				}
			}
		if (theFile !== undefined) {
			var options = {
				opmltext: theFile.filedata,
				saveBookmarks,
				idList: "idBookmarksList",
				flAddBookmarkCommand: true,
				getBookmarkTitle,
				flCanInsertStyles: false //12/8/23 by DW
				};
			globals.myBookmarksMenu = new bookMarksMenu (options);
			globals.myBookmarksMenu.start ();
			$("#idBookmarksMenu").css ("display", "block");
			}
		if (!appPrefs.flBookmarksInitialized) { //8/30/23 by DW
			appPrefs.flBookmarksInitialized = true; 
			prefsChanged ();
			}
		});
	}

function patchedNodeStorageApp (consts, prefs) { //8/15/17 by DW
	
	var myConsts = consts, myPrefs = prefs;
	var flOnlyTwtter = (myConsts.flOnlyTwtter === undefined) ? true : myConsts.flOnlyTwtter; //12/23/22 by DW
	var flPrefsChanged = false;
	var me = this;
	
	function everySecond () {
		var now = clockNow ();
		if (flOnlyTwtter) { //12/23/22 by DW
			twUpdateTwitterMenuItem ("idTwitterConnectMenuItem");
			twUpdateTwitterUsername ("idTwitterUsername");
			}
		if (flPrefsChanged) { //12/25/22 by DW
			if (flOnlyTwtter) {
				twPrefsToStorage (myPrefs);
				}
			else {
				saveAppPrefs ();
				}
			flPrefsChanged = false;
			}
		if (me.everySecond !== undefined) { //user has installed a callback
			me.everySecond ();
			}
		}
	
	this.flStartupFail = false;
	
	this.prefsChanged = function () {
		flPrefsChanged = true;
		};
	this.start = function (callback) {
		function docallback (flConnected) {
			if (callback !== undefined) {
				callback (flConnected);
				}
			}
		twStorageData.urlTwitterServer = myConsts.urlTwitterServer;
		if (localStorage.urlTwitterServer !== undefined) { 
			twStorageData.urlTwitterServer = localStorage.urlTwitterServer;
			}
		if (myConsts.pathAppPrefs !== undefined) {
			twStorageData.pathAppPrefs = myConsts.pathAppPrefs;
			}
		
		if (twGetOauthParams ()) { //redirects if OAuth params are present, returns true
			console.log ("nodeStorageApp.start: redirecting after processing OAuth params.");
			docallback (false);
			return;
			}
		
		if (twIsTwitterConnected ()) {
			twStorageStartup (myPrefs, function (flGoodStart) {
				this.flStartupFail = !flGoodStart;
				if (flGoodStart) {
					twGetTwitterConfig (function () { //twStorageData.twitterConfig will have information from twitter.com
						twGetUserInfo (twGetScreenName (), function (userInfo) {
							me.userInfo = userInfo;
							docallback (true);
							self.setInterval (everySecond, 1000); 
							});
						});
					}
				else {
					docallback (false);
					}
				});
			}
		else {
			getAppPrefs (function (err) { //sets the global appPrefs
				if (globals.emailMemory === undefined) { //1/5/23 by DW
					docallback (false);
					}
				else {
					self.setInterval (everySecond, 1000); //12/28/22 by DW
					docallback (true);
					}
				});
			}
		}
	};

function everySecond () {
	riverItemsEverySecond ();
	if (userIsSignedIn ()) { //10/30/22 by DW
		updateTwitterLogin (); 
		}
	enableMenusBasedOnLogin (); //10/29/22 by DW
	updateNewsproductMenuItem (); //12/17/22 by DW
	updateSuspendUpdatesCommand (); //12/8/22 by DW
	updateSupervisorMenuItem (); //11/5/23 by DW 
	}
function everyMinute () {
	riverItemsEveryMinute ();
	feedlistEveryMinute ();
	$(".spUpdateableTime").trigger ("update");
	}

function handleUrl () {
	function getSearchString () {
		
		if (location.search.length > 0) {
			return (location.search);
			}
		else {
			history.pushState (undefined, undefined, appPrefs.startPagePath);
			return (appPrefs.startPagePath);
			}
		
		}
	var flShowLogin = false; //10/29/22 by DW
	const searchstring = getSearchString ();
	var allparams = getAllUrlParams (searchstring); //9/7/22 by DW
	var paramval = {
		};
	var firstParam = getFirstUrlParam (paramval, searchstring);
	function defaultRedirect () {
		if (userIsSignedIn ()) {
			if (appPrefs.flRiverIsHomePage) { //8/28/22 by DW
				viewMyNews ();
				}
			else {
				viewMySubscriptions (); //6/28/22 by DW
				}
			}
		else {
			flShowLogin = true;
			}
		}
	switch (firstParam) { 
		case "feedurl": //view feed info page
			newsbox.enabled = false;
			updateViewMenu ("feedinfo", paramval.val); //the feedinfo page is visible
			viewFeedPage (paramval.val, allparams.urlreadinglist);  //10/23/23 by DW -- new param
			break;
		case "mailbox": //view a feed as a mailbox
			newsbox.enabled = false;
			updateViewMenu ("mailbox", paramval.val); //the mailbox page is visible
			viewMailbox (paramval.val);
			break;
		case "username": //view the user's subscription list
			globals.currentCatname = allparams.catname;
			viewUserPage (paramval.val, allparams.catname); //10/6/23 by DW
			buildCategoriesMenu (); //10/6/23 by DW -- do it here so we know which category to show as checked
			break;
		case "river": //view the river -- either the full river with all feeds present or a river for just one feed
			newsbox.enabled = false;
			globals.currentCatname = allparams.catname; //10/26/23 by DW
			if (allparams.screenname !== undefined) {
				displayRiver (undefined, allparams.screenname, allparams.catname);
				}
			else {
				if ((paramval.val == "true") || (paramval.val == "")) { //to see a river with everything in it, not just one feed, invoke with /?river=true
					doRedirect ("?river=true&screenname=" + getScreenName ()); //9/2/23 by DW -- doesn't return
					}
				else { //8/29/22 by DW -- the View menu is only present for single-feed rivers
					updateViewMenu ("river", paramval.val); //the river page is visible
					}
				displayRiver (paramval.val);
				}
			buildCategoriesMenu (); //10/26/23 by DW -- do it here so we know which category to show as checked
			break;
		case "newsproduct": //view a river from a subscription list -- 8/7/22 by DW 
			viewRiverFromList (paramval.val);
			break;
		case "log":
			viewSubscriptionLog ();
			break;
		case "hotlist":
			viewHotlist ();
			break;
		case "myfeed": //8/29/22 by DW
			globals.flMyfeedPage = true; //6/24/23 by DW
			displayMyFeed ();
			break;
		case "userfeedsnews": //12/4/22 by DW
			globals.flUserFeedsPage = true; //9/27/23 by DW
			displayMyFeed (true); //12/5/22 by DW
			break;
		case "category": //9/7/22 by DW
			//example -- http://feedland.org/?category=nyt&username=davewiner
			displayRiverWithCategory (undefined, allparams.username, allparams.category);
			break;
		case "everything": //10/14/22 by DW
			displayEverythingRiver ();
			break;
		case "hotlistnews": //10/15/22 by DW
			displayHotlistRiver ();
			break;
		case "userslist": //10/24/22 by DW
			viewUsersList ();
			break;
		case "likes": //11/1/22 by DW
			viewMyLikes (paramval.val);
			break;
		case "item": //11/10/22 by DW
			viewNewsItem (paramval.val);
			break;
		case "logonscreen": //12/12/22 by DW
			openSigninScreen ();
			break;
		case "signonscreen": //11/14/23; 10:58:07 AM by DW
			if (userIsSignedIn ()) { //1/10/23 by DW
				location.href = "/?username=" + getScreenName ();
				}
			twDisconnectFromTwitter ();
			flShowLogin = true;
			break;
		case "search": //12/26/22 by DW
			viewFeedSearch (paramval.val);
			flShowLogin = true;
			break;
		case "failedLogin": //1/12/23 by DW
			myAlertDialog (decodeURIComponent (allparams.message), function () {
				openSigninScreen ();
				});
			break;
		case "linkblog": //3/31/23 by DW
			displayMyFeed (false, allparams);
			break;
		case "subscriptionlist": //6/2/23 by DW
			viewSubscriptionList (paramval.val);
			break;
		case "readinglists": //10/16/23 by DW
			if (paramval.val == "true") { //10/17/23 by DW
				doRedirect ("?readinglists=" + getScreenName ()); //10/17/23 by DW -- doesn't return
				}
			viewUserReadingLists (paramval.val);
			break;
		case "newsproducts": //11/8/26 by CC -- the page with your news products, see newsproducts.js
			viewNewsProductsPage ();
			break;
		case "feedcorps": //10/18/23 by DW
			viewFeedCorpsReadingLists ();
			break;
		case "readinglist": //10/28/23 by DW
			viewReadingList (paramval.val);
			break;
		case "readinglistnews": //10/28/23 by DW
			viewReadingListNews (paramval.val);
			break;
		case "subscribe": //10/20/23 by DW -- called from the bookmarklet
			subscribeForBookmarklet (allparams.link);
			break;
		case "userinfo": //11/10/23 by DW
			viewUserInfoPage (paramval.val);
			break;
		
		default:
			defaultRedirect ();
			break;
		}
	if (flShowLogin) {
		updateTwitterLogin (); 
		}
	else {
		startNewsBox (); 
		$("#idSignedOn").css ("display", "block");
		$("#idSignedOff").css ("display", "none");
		}
	
	feedlandPrefsUpload (); //9/15/22 by DW
	}

function startup () {
	
	function installCustomMembershipMessagesIfPresent () { //5/27/24 by DW
		if (appConsts.membershipClosedHeadline !== undefined) {
			if (!beginsWith (appConsts.membershipClosedHeadline, "[%")) { //was specified on the server
				$(".spSignonDialogPromptText .spMembershipClosed").html (appConsts.membershipClosedHeadline);
				}
			}
		if (appConsts.membershipClosedExplanation !== undefined) {
			if (!beginsWith (appConsts.membershipClosedExplanation, "[%")) { //was specified on the server
				$(".spSignonExplanationText .spMembershipClosed").html (appConsts.membershipClosedExplanation);
				}
			}
		}
	function viewVersions () { //9/21/23 by DW
		}
	
	console.log ("startup"); //6/18/26 by DW
	console.log ("startup v" + feedlandHomeVersion);
	console.log ("startup: appConsts == " + jsonStringify (appConsts)); //1/13/23 by DW
	console.log ("startup: location == " + jsonStringify (location)); //3/16/23 by DW
	
	useStartupStylesheet (); //11/6/23 by DW
	
	if (!beginsWith (appConsts.serverConfig.myDomain, "localhost:")) { //12/4/26 by CC -- any port on localhost is a local server, it was only 1452; a local server has no https to go to
		if (location.protocol == "http:") { //3/16/23 by DW
			let newhref = "https" + stringDelete (location.href, 1, 4);
			location.href = newhref;
			}
		}
	
	handleEmailConfirmation (); //doesn't return if it's a confirmation -- 3/24/23 by DW
	checkWordpressOauth (); //10/30/23 by DW
	
	getEmailMemoryFromLocalStorage (); //12/22/22 by DW
	initKeypressModule (); //12/27/22 by DW
	$("#idTwitterIcon").html (twStorageConsts.fontAwesomeIcon);
	$(".divFeedlandVersionNumber").text ("v" + feedlandHomeVersion); //5/14/26 by DW
	viewVersions (); //9/21/23 by DW
	installCustomMembershipMessagesIfPresent (); //5/27/24 by DW
	
	const nameIdentityService = (isWordPressIdentity ()) ? "WordPress" : "email"; //11/13/23 by DW
	$(".spNameIdentityService").text (nameIdentityService);
	
	function noSoup () {
		const prompt = "Sorry, @" + getScreenName () + " is not authorized to use " + appConsts.productnameForDisplay + " at this time.";
		$("body").empty ();
		console.log ("No soup for you!");
		myAlertDialog (prompt, function () {
			twDisconnectFromTwitter ();
			window.location.href = "http://docs.feedland.org/hello.opml";
			});
		}
	function checkWhitelist (callback) {
		userIsWhitelisted (function (err, flWhitelisted) {
			if (err) {
				noSoup ();
				}
			else {
				if (!flWhitelisted) {
					noSoup ();
					}
				}
			callback (flWhitelisted);
			});
		}
	if (!appConsts.flEnableLogin) { //7/21/22 by DW
		noSoup ();
		return;
		}
	
	function startAppPrefs (callback) { //10/29/22 by DW
		const whenstart = new Date ();
		if (userIsSignedIn ()) {
			getUserPrefs (function (err, userPrefs) { //11/24/25 by DW
				if (err) {
					if (flSavedSigninNotValid (err)) { //12/19/26 by CC -- the server doesn't know this browser's saved sign-in, so forget it and start over signed off, without a message
						forgetSavedSignin ();
						return;
						}
					if (err.code !== undefined) {
						if (err.code == 404) { //special case, not treated as an error
							callback ();
							}
						else {
							callback (err);
							}
						}
					else {
						callback (err);
						}
					}
				else {
					for (var x in userPrefs) {
						appPrefs [x] = userPrefs [x];
						}
					if (userPrefs.myFeedTitle !== undefined) { //12/1/23 by DW
						appPrefs.myFeedTitle = userPrefs.myFeedTitle; //11/8/22 by DW & 11/30/22 by DW
						}
					if (userPrefs.myFeedDescription !== undefined) { //12/1/23 by DW
						appPrefs.myFeedDescription = userPrefs.myFeedDescription;
						}
					patchAppPrefs ();
					bumpStartupCount (); //11/12/22 by DW
					console.log ("startAppPrefs: " + secondsSince (whenstart) + " secs."); //11/10/22 by DW
					callback ();
					}
				});
			}
		else {
			callback ();
			}
		}
	
	appConsts.flOnlyTwtter = false; //12/23/22 by DW
	
	concord.handleEvents = false; //9/30/23 by DW
	
	initFeedInfoCache (); //11/21/23 by DW
	
	myNodeStorageApp = new patchedNodeStorageApp (appConsts, appPrefs);
	myNodeStorageApp.start (function (flConnected) {
		startAppPrefs (function (err) { //if no err, the user prefs are in appPrefs global -- 11/24/25 by DW
			if (err) { //11/24/25 by DW
				alertDialog ("Can't run the app because there was an error loading your preferences."); 
				}
			else {
				console.log ("startup: appPrefs == " + jsonStringify (appPrefs)); //1/13/23 by DW
				if (flConnected) {
					$("#idLinkToHome").attr ("href", "/?username=" + getScreenName ()); //7/29/22 by DW
					}
				flBuildFeedsMenu = false; //5/29/22 by DW -- feeds menu is turned off
				initSocketsForFeedland (); //5/28/25 by DW
				getUsersSubscriptionList (function (err) {
					addToolTipsToDocsMenuItems ();
					buildCategoriesMenu (); //10/6/23 by DW
					enableMenusBasedOnLogin (); //10/28/22 by DW
					handleUrl ();
					runEveryMinute (everyMinute);
					self.setInterval (everySecond, 1000); //10/30/22 by DW -- now runs whether or not you're logged in
					});
				if (userIsSignedIn ()) { //12/30/22 by DW
					initBookmarks (); 
					}
				updateIdentityMenuItems ();
				
				updateSupervisorMenuItem (); //11/8/23 by DW
				
				watchForInfiniteScroll (); //2/21/24 by DW
				
				hitCounter ();
				}
			});
		});
	}
