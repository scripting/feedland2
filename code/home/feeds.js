//feeds menu, editing and subscribing, viewing feeds

var theFeedMenuOutline; 

const addFeedCommandString = "Add feed";
const editFeedlistCommandString = "Edit feed list";

function getDefaultOutline () { //could go into opml package
	const nowstring = new Date ().toGMTString ();
	var defaultOutline = {
		opml: {
			head: {
				dateCreated: nowstring,
				dateModified: nowstring
				},
			body: {
				subs: [
					]
				}
			}
		};
	return (defaultOutline)
	}

function uploadFeedsOpml (opmltext, callback) {
	uploadFile ("feeds.opml", opmltext, "text/xml", true, function (err, data) {
		theFeedMenuOutline = opml.parse (opmltext); //set global
		if (callback !== undefined) {
			callback (err, data);
			}
		});
	}
function getFeedsMenuStruct (opmltext) {
	var theOutline = getDefaultOutline ();
	try { 
		theOutline = opml.parse (opmltext);
		}
	catch (err) {
		}
	return (theOutline);
	}
function findInFeedMenuOutline (url) {
	var item = undefined;
	url = stringLower (url);
	opml.visitAll (theFeedMenuOutline, function (sub) {
		if (stringLower (sub.xmlUrl) == url) {
			item = sub;
			return (false); //stop searching
			}
		return (true); //keep searching
		});
	return (item);
	}

function editFeedsMenu () {
	if (theFeedMenuOutline.opml.body.subs.length == 0) {
		alertDialog ("The Feeds menu is empty. You can use the \"" + addFeedCommandString + "\" command to add a feed to the menu.")
		}
	else {
		var opmltext = opml.stringify (theFeedMenuOutline);
		flEnableBackgroundTasks = false;
		appPrefs.outlineFontSize = 15;
		appPrefs.outlineLineHeight = 22;
		outlineDialog ("Edit feed list...", opmltext, false, function (flSave, opmltext) {
			flEnableBackgroundTasks = true;
			if (flSave) {
				theFeedMenuOutline = getFeedsMenuStruct (opmltext); //set global
				buildFeedsMenu (); 
				uploadFeedsOpml (opmltext);
				}
			});
		}
	}
function getFeedUrlCommand () { //you can change the URL of the feed here
	myAskDialog ("The URL for the current feed:", appPrefs.urlCurrentFeed, "", function (url, flcancel) {
		if (!flcancel) {
			var feedInArray = findInFeedMenuOutline (appPrefs.urlCurrentFeed);
			feedInArray.xmlUrl = url;
			appPrefs.urlCurrentFeed = url;
			prefsChanged ();
			uploadFeedsOpml (opml.stringify (theFeedMenuOutline));
			}
		});
	}
function addToFeedsMenu () {
	myAskDialog ("The URL for the feed is:", appPrefs.lastFeedUrl, "", function (feedUrl, flcancel) {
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
function clickFeedsMenu (item) {
	console.log ("Link you chose == " + item.text + ", url == " + item.xmlUrl);
	displayRiver (item.xmlUrl);
	appPrefs.urlCurrentFeed = item.xmlUrl;
	prefsChanged ();
	buildFeedsMenu ();
	}
function clickViewAllFeeds () {
	displayRiver (undefined);
	appPrefs.urlCurrentFeed = "";
	prefsChanged ();
	buildFeedsMenu ();
	}
function buildFeedsMenu (urlCurrentFeed) { 
	const liDivider = "<li class=\"divider\"></li>";
	const check = "<i class=\"fa fa-check iMenuCheck\"></i>";
	if (urlCurrentFeed === undefined) {
		urlCurrentFeed = appPrefs.urlCurrentFeed;
		}
	function addViewAllFeedsCommand () {
		var myCheck = "";
		if ((urlCurrentFeed === undefined) || (urlCurrentFeed === "")) {
			myCheck = check;
			}
		$("#idFeedsMenuList").append ("<li><a onclick=\"clickViewAllFeeds ()\">" + myCheck + "View all feeds...</a></li>");
		}
	$("#idFeedsMenuList").empty ();
	addViewAllFeedsCommand ();
	$("#idFeedsMenuList").append (liDivider);
	$("#idFeedsMenuList").append ("<li><a onclick=\"addToFeedsMenu ();\">" + addFeedCommandString + "...</a></li>");
	$("#idFeedsMenuList").append ("<li><a onclick=\"editFeedsMenu ();\">" + editFeedlistCommandString + "...</a></li>");
	$("#idFeedsMenuList").append (liDivider);
	function appendSubmenuTo (item, whereToAttach) {
		if (item.subs !== undefined) {
			item.subs.forEach (function (sub) {
				if (notComment (sub)) {
					var li = $("<li></li>"), theText = sub.text;
					if (theText == "-") {
						li.addClass ("divider");
						}
					else {
						if (sub.subs !== undefined) {
							var liMenuItem = $("<li class=\"dropdown-submenu\"><a href=\"#\">" + theText + "</a></li>");
							var ulSubMenu = $("<ul class=\"dropdown-menu\"></ul>");
							appendSubmenuTo (sub, ulSubMenu);
							liMenuItem.append (ulSubMenu);
							whereToAttach.append (liMenuItem);
							}
						else {
							if (sub.xmlUrl == urlCurrentFeed) {
								theText = check + theText;
								}
							var link = $("<a>" + theText + "</a>");
							li.append (link);
							$(link).click (function (ev) {
								clickFeedsMenu (sub);
								});
							}
						}
					whereToAttach.append (li);
					}
				});
			}
		}
	appendSubmenuTo (theFeedMenuOutline.opml.body, $("#idFeedsMenuList"));
	}
function readFeedsOpml (callback) {
	downloadFile ("feeds.opml", function (err, opmltext) {
		var theOutline;
		if (err) {
			theOutline = getDefaultOutline ();
			}
		else {
			theOutline = getFeedsMenuStruct (opmltext);
			}
		callback (undefined, theOutline);
		});
	}
function buildFeedsMenuFromOpmlFile () {
	console.log ("buildFeedsMenuFromOpmlFile");
	readFeedsOpml (function (err, theOutline) {
		if (err) {
			console.log ("buildFeedsMenuFromOpmlFile: err.message == " + err.message);
			}
		else {
			theFeedMenuOutline = theOutline;
			buildFeedsMenu ();
			}
		});
	}
