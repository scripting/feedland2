var myProductName = "feedlandDatabase", myVersion = "1.9.10";  

exports.start = start; 
exports.addSubscription = addSubscription;
exports.deleteSubscription = deleteSubscription;
exports.getUserSubcriptions = getUserSubcriptions;
exports.checkFeedAndItems = checkFeedAndItems;
exports.checkOneFeed = checkOneFeed;
exports.checkFeedAfterCloudPing = checkFeedAfterCloudPing; //12/19/26 by CC
exports.processSubscriptionList = processSubscriptionList;
exports.updateNextFeedIfReady = updateNextFeedIfReady;
exports.getUpdatedFeed = getUpdatedFeed;
exports.getDatabaseFeed = getDatabaseFeed;
exports.getFeed = getFeed;
exports.getRiver = getRiver2;
exports.deleteItem = deleteItem; //4/22/22 by DW
exports.saveFeed = saveFeed; //4/28/22 by DW
exports.saveItem = saveItem; 
exports.convertDatabaseFeed = convertDatabaseFeed;
exports.convertDatabaseItem = convertDatabaseItem;
exports.convertItemList = convertItemList; //9/26/23 by DW
exports.isFeedInDatabase = isFeedInDatabase;
exports.isItemInDatabase = isItemInDatabase;
exports.updateSocketSubscribers = updateSocketSubscribers;
exports.getNexItemtId = getNexItemtId;
exports.getItemFromDatabase = getItemFromDatabase; //5/7/22 by DW
exports.getFollowers = getFollowers; //5/18/22 by DW
exports.isUserSubscribed = isUserSubscribed; //5/18/22 by DW
exports.setFeedSubsCount = setFeedSubsCount; //5/21/22 by DW
exports.subscribeToFeed = subscribeToFeed; //5/27/22 by DW
exports.getRecentSubscriptions = getRecentSubscriptions; //7/23/22 by DW
exports.getRiverFromList = getRiverFromList; //8/3/22 by DW
exports.getRiverFromOpml = getRiverFromOpml; //8/21/22 by DW
exports.getRiverFromScreenname = getRiverFromScreenname; //4/25/23 by DW
exports.getRiverFromReadingList = getRiverFromReadingList; //11/12/23 by DW

exports.backupDatabase = backupDatabase; //8/22/22 by DW
exports.getFeedItems = getFeedItems; //8/31/22 by DW
exports.setCategoriesForSubscription = setCategoriesForSubscription; //9/4/22 by DW

exports.getSubscriptions = getSubscriptions; //moved from viewers.js -- 9/6/22 by DW
exports.getUsersOpmlUrl = getUsersOpmlUrl; //moved from viewers.js -- 9/6/22 by DW
exports.getUserOpmlSubscriptions = getUserOpmlSubscriptions; //moved from viewers.js -- 9/6/22 by DW
exports.getHotlist = getHotlist; //moved from viewers.js -- 9/6/22 by DW
exports.getHotlistOpml = getHotlistOpml; //moved from viewers.js -- 9/6/22 by DW
exports.getFeedSearch = getFeedSearch; //12/26/22 by DW

exports.findUserWithScreenname = findUserWithScreenname; //9/16/22 by DW
exports.findUserWithEmail = findUserWithEmail; //11/4/23 by DW

exports.setUserPrefs = setUserPrefs; //9/16/22 by DW
exports.getAllUsers = getAllUsers; //9/16/22 by DW
exports.getUserCategories = getUserCategories; //9/19/22 by DW
exports.getUserPrefs = getUserPrefs; //9/26/22 by DW
exports.getUserInfo = getUserInfo; //11/10/23 by DW

exports.getRiverFromCategory = getRiverFromCategory; //9/15/22 by DW
exports.getFeedsInCategory = getFeedsInCategory; //9/19/22 by DW
exports.getRiverFromEverything = getRiverFromEverything; //10/14/22 by DW
exports.getRiverFromHotlist = getRiverFromHotlist; //10/15/22 by DW
exports.getRiverFromUserFeeds = getRiverFromUserFeeds; //12/3/22 by DW
exports.clearCachedRivers = clearCachedRivers; //10/1/23 by DW

exports.isLiked = isLiked; //9/17/22 by DW
exports.toggleItemLike = toggleItemLike; //9/17/22 by DW
exports.getLikes = getLikes; //9/17/22 by DW
exports.buildLikesFeed = buildLikesFeed; //9/17/22 by DW

exports.renewNextSubscriptionIfReady = renewNextSubscriptionIfReady; //10/9/22 by DW
exports.renewFeedNow = renewFeedNow; //10/9/22 by DW

exports.getCurrentRiverBuildLog = getCurrentRiverBuildLog; //10/10/22 by DW
exports.isFeedInRiver = isFeedInRiver; //2/1/23 by DW
exports.getFeedlistFromOpml = getFeedlistFromOpml; //6/1/23 by DW
exports.checkReadingList = checkReadingList; //10/9/23 by DW
exports.subscribeToReadingList = subscribeToReadingList; //10/9/23 by DW
exports.checkNextReadingListfReady = checkNextReadingListfReady; //10/10/23 by DW
exports.getReadingListSubscriptions = getReadingListSubscriptions; //10/13/23 by DW
exports.deleteReadingListSubscription = deleteReadingListSubscription; //10/13/23 by DW
exports.getReadingListsInfo = getReadingListsInfo; //10/19/23 by DW
exports.getReadingListFollowers = getReadingListFollowers; //10/28/23 by DW
exports.checkSubsForOneUserAndOneReadingList = checkSubsForOneUserAndOneReadingList; //12/13/23 by DW
exports.addMacroToPagetable = addMacroToPagetable; //12/1/23 by DW
exports.nightlyDeleteItems = nightlyDeleteItems; //11/23/25 by DW
exports.initNewDatabase = initNewDatabase; //10/23/26 by CC
exports.exportDatabase = exportDatabase; //10/23/26 by CC
exports.importDatabase = importDatabase; //10/23/26 by CC
exports.renameUser = renameUser; //10/25/26 by CC
exports.getDatabaseStats = getDatabaseStats; //10/25/26 by CC
exports.getUserNewsProducts = getUserNewsProducts; //11/1/26 by CC -- news products, the 11/1/26 redesign
exports.getAllNewsProducts = getAllNewsProducts; //11/1/26 by CC
exports.getNewsProduct = getNewsProduct; //11/1/26 by CC
exports.addNewsProduct = addNewsProduct; //11/1/26 by CC
exports.updateNewsProduct = updateNewsProduct; //11/1/26 by CC
exports.setNewsProductRendered = setNewsProductRendered; //11/1/26 by CC
exports.deleteNewsProduct = deleteNewsProduct; //11/1/26 by CC
exports.getFeedUrlsInCategory = getFeedUrlsInCategory; //11/1/26 by CC
exports.getFeedsFromUrls = getFeedsFromUrls; //11/1/26 by CC
exports.getNewestItemIdForFeeds = getNewestItemIdForFeeds; //11/1/26 by CC
exports.getRecentPosts = getRecentPosts; //12/11/25 by DW
exports.getItemFromFeed = getItemFromFeed; //2/19/26 by DW

exports.renewNextReadingListIfReady = renewNextReadingListIfReady; //8/1/26 by CC
exports.getReadingList = getReadingList; //8/1/26 by CC

const fs = require ("fs");
const md5 = require ("md5");
const marked = require ("marked"); //8/25/22 by DW
const sanitizeHtml = require ("sanitize-html"); //9/11/22 by DW
const utils = require ("daveutils");
const davesql = require ("davesql");
const opml = require ("opml");
const reallysimple = require ("reallysimple");
const request = require ("request"); //8/21/22 by DW
const rss = require ("daverss"); //9/17/22 by DW
const s3 = require ("daves3");
const davegithub = require ("davegithub"); //9/30/22 by DW
const feedhunter = require ("feedhunter"); //11/8/23 by DW
const xml2js = require ("xml2js"); //11/17/23 by DW

var config = {
	flEnableNewUsers: true, //12/12/22 by DW
	maxRiverItems: 100,
	maxFeedUrlLength: 512,
	flUpdateFeedsInBackground: true,
	minSecsBetwIndividualFeedCheck: 60 * 5, //7/7/22 by DW
	maxLengthFeedTitle: 255,
	maxLengthFeedDescription: 512, 
	maxFeedMetadata: 255, //copyright, generator, language, managingEditor, etc
	maxGuidLength: 255,
	maxListNameLength: 255,
	flSkipDuplicateTitles: true,
	flMaintainFeedsOpml: false, //7/3/22 by DW
	maxNewFeedSubscriptions: 100, //7/20/22 by DW
	maxRecentSubscriptions: 250, //7/23/22 by DW
	backupFolder: "data/backups/", //8/22/22 by DW
	
	flCheckZeroSubsFeeds: true, //8/31/22 by DW
	
	maxRssItems: 25, //9/17/22 by DW
	
	s3LikesPath: "/data.feedland.org/likes/", //10/27/22 by DW
	
	githubBackup: { //9/30/22 by DW
		enabled: false, //4/25/23 by DW
		username: "scripting",
		repo: "test1",
		basepath: "server/",
		password: "", //overwritten when we load config.json
		committer: {
			name: "Dave Winer",
			email: "dave.winer@gmail.com"
			},
		message: "Backup of FeedLand server",
		userAgent: ""
		},
	flRiverBuildLogEnabled: false, //4/29/24 by DW
	riverBuildLogFolder: "data/riverBuildLogs/",
	
	blockedUsers: [
		],
	
	maxGetAllUsers: 100, //7/14/23 by DW
	
	flUseRiverCache: true, //9/13/23 by DW
	ctSecsLifeRiverCache: 5 * 60, //9/13/23 by DW
	
	flCheckForDeleted: false, //11/20/23 by DW
	ctRiverCutoffDays: 365, //2/7/24 by DW
	flLogCheckFeed: true, //2/28/24 by DW
	legalTags: { //5/31/25 by DW
		allowedTags: [
			"p", "br"
			],
		allowedAttributes: {
			}
		},
	flMarkdownReplacesDescription: false, //11/18/25 by DW
	flDeleteOldItems: false, //11/23/25 by DW
	ctDaysToKeep: 365, //11/23/25 by DW
	
	maxConcurrentFeedChecks: 10, //5/7/26 by DW
	minFeedsForForceIndex: 50, //5/8/26 by DW
	
	getUserOpmlSubscriptions: function (username, catname, callback) { //6/27/22 by DW
		},
	getStats: function () { //6/27/22 by DW
		return ({});
		},
	notifySocketSubscribers: function (verb, payload, flPayloadIsString, callbackToQualify) { //6/27/22 by DW
		},
	saveStats: function (theStats) { //6/27/22 by DW
		},
	writeWholeFile: function (screenname, relpath, filetext, callback) { //6/27/22 by DW
		callback ();
		},
	readWholeFile: function (screenname, relpath, callback) { //7/3/22 by DW
		callback ({message: "The file was not read."});
		},
	buildUsersFeed: function (screenname, callback) { //11/6/22 by DW
		if (callback !== undefined) {
			callback (undefined);
			}
		}
	};
var stats = {
	itemSerialNum: 1
	};


function initStats () {
	const appStats = config.getStats ();
	if (appStats.itemSerialNum !== undefined) {
		stats.itemSerialNum = appStats.itemSerialNum;
		}
	}
function myConsoleLog (theLogMessage) { //10/11/23 by DW
	const whenstring = new Date ().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}); //6/28/24 by DW
	console.log (whenstring + ": " + theLogMessage);
	}
function notNull (val) {
	if (val === undefined) {
		return (false);
		}
	if (val == null) {
		return (false);
		}
	return (true);
	}
function checkNull (val) {
	if (notNull (val)) {
		return (val);
		}
	return (undefined);
	}
function removeNullValuesFromObject (obj) { //9/26/22 by DW
	for (var x in obj) { 
		if (obj [x] == null) {
			obj [x] = undefined;
			}
		}
	return (obj);
	}
function removeNullValues (result) { //9/6/22 by DW
	result.forEach (function (sub) {
		for (var x in sub) { 
			if (sub [x] == null) {
				sub [x] = undefined;
				}
			}
		});
	return (result); //10/13/23 by DW
	}
function buildParamList (paramtable) { //12/10/22 by DW
	if (paramtable === undefined) {
		return ("");
		}
	else {
		var s = "";
		for (var x in paramtable) {
			if (paramtable [x] !== undefined) { //8/4/21 by DW
				if (s.length > 0) {
					s += "&";
					}
				s += x + "=" + encodeURIComponent (paramtable [x]);
				}
			}
		return (s);
		}
	}
function convertCategories (sub) { //9/6/22 by DW
	if ((sub.categories === undefined) || (sub.categories === null)) { 
		sub.categories = JSON.stringify ([]);
		}
	else {
		var splits = sub.categories.split (","), catsarray = new Array ();
		splits.forEach (function (cat) {
			if (cat.length > 0) {
				catsarray.push (cat);
				}
			});
		sub.categories = JSON.stringify (catsarray);
		}
	return (sub);
	}
function markdownProcess (markdowntext) { //8/25/22 by DW
	var htmltext = marked.parse (markdowntext);
	return (htmltext);
	}
function dateDaysBefore (ctDays, d) { //2/7/24 by DW
	//return a date ctDays days before d
	if (d === undefined) {
		d = new Date ();
		}
	else {
		d = new Date (d);
		}
	const thePastDate = new Date (d - (ctDays * 24 * 60 * 60 * 1000));
	return (thePastDate);
	}
function addMacroToPagetable (pagetable) { //12/1/23 by DW
	pagetable.feedlandDatabaseVersion = myVersion; //allows it to appear in About dialog in feedlandHome.
	}
function httpReadUrl (url, callback) { //8/21/22 by DW
	request (url, function (err, response, data) {
		if (err) {
			callback (err);
			}
		else {
			if (response.statusCode != 200) {
				const errstruct = {
					message: "Can't read the URL, \"" + url + "\" because we received a status code of " + response.statusCode + ".",
					statusCode: response.statusCode
					};
				callback (errstruct);
				}
			else {
				callback (undefined, data);
				}
			}
		});
	}
function requestWithRedirect (theRequest, callback) { //12/11/22 by DW
	var myRequest = new Object ();
	for (var x in theRequest) {
		myRequest [x] = theRequest [x];
		}
	myRequest.followAllRedirects = false; //we're doing this ourselves
	myRequest.maxRedirects = (myRequest.maxRedirects === undefined) ? 0 : myRequest.maxRedirects;
	request (myRequest, function (err, response, body) {
		if (err) { //1/1/23 by DW
			callback (err, response, body);
			}
		else {
			const code = response.statusCode;
			if ((code == 301) || (code == 302)) { //redirect
				if (myRequest.maxRedirects == 0) {
					callback (err, response, body);
					}
				else {
					myRequest.maxRedirects--;
					myRequest.url = response.headers.location;
					requestWithRedirect (myRequest, callback);
					}
				}
			else {
				callback (err, response, body);
				}
			}
		});
	}
function getOutlineFromOpml (urlOpml, callback) { //8/21/22 by DW
	httpReadUrl (urlOpml, function (err, opmltext) {
		if (err) {
			callback (err);
			}
		else {
			opml.parse (opmltext, function (err, theOutline) {
				if (err) {
					callback (err);
					}
				else {
					callback (undefined, theOutline);
					}
				});
			}
		});
	}
function getNodeArrayFromOpml (urlOpml, callback) { //10/11/23 by DW
	getOutlineFromOpml (urlOpml, function (err, theOutline) {
		if (err) {
			callback (err);
			}
		else {
			var nodeList = new Array ();
			opml.visitAll (theOutline, function (node) {
				if (notComment (node)) {
					if (node.type == "rss") {
						if (node.xmlUrl !== undefined) {
							nodeList.push (node);
							}
						}
					}
				return (true); //keep visiting
				});
			callback (undefined, nodeList, theOutline);
			}
		});
	}
function getUrlArrayFromOutline (theOutline) { //10/28/23 by DW
	var feedUrlList = new Array ();
	opml.visitAll (theOutline, function (node) {
		if (notComment (node)) {
			if (node.type == "rss") {
				if (node.xmlUrl !== undefined) {
					feedUrlList.push (node.xmlUrl);
					}
				}
			}
		return (true); //keep visiting
		});
	return (feedUrlList);
	}
function getUrlArrayFromOpml (urlOpml, callback) { //6/1/23 by DW
	getOutlineFromOpml (urlOpml, function (err, theOutline) {
		if (err) {
			callback (err);
			}
		else {
			var feedUrlList = getUrlArrayFromOutline (theOutline);
			callback (undefined, feedUrlList, theOutline);
			}
		});
	}
function notComment (item) { //8/21/22 by DW
	return (!utils.getBoolean (item.isComment));
	}
function maxStringLength (theString, max) {
	if ((theString === undefined) || (theString === null)) {
		theString = "";
		}
	if (theString.length > max) { //1/27/19 by DW
		theString = utils.stringMid (theString, 1, max);
		}
	return (theString);
	}
function updateSocketSubscribers (verb, jstruct, callback) {
	const jsontext = utils.jsonStringify (jstruct);
	config.notifySocketSubscribers (verb, jsontext, true, function (conn) {
		return (true); //we're sending every update to every user, later we could narrow this to users who are subscribed
		});
	}
function nowstring () { //11/23/25 by DW
	var now = new Date ();
	var theString = now.toLocaleTimeString([], {hour: "2-digit", minute: "2-digit", second: "2-digit"}); //1/9/26 -- added second param
	theString = utils.replaceAll  (theString, " ", "");
	return (theString);
	}

function getItemGuid (item) { //brent's algorithm -- 11/21/25 by DW
	var guid = "";
	function ok (val) {
		if (val !== undefined) {
			if (val != "null") {
				if (val.length > 0) { //11/21/25 by DW
					return (true);
					}
				}
			}
		return (false);
		}
	if (ok (item.guid)) {
		guid = item.guid;
		}
	else {
		if (ok (item.link) && ok (item.pubDate)) {
			guid = item.link + item.pubDate;
			}
		else {
			if (ok (item.title) && ok (item.pubDate)) {
				guid = item.title + item.pubDate;
				}
			else {
				if (ok (item.pubDate)) {
					guid = item.pubDate;
					}
				else {
					if (ok (item.link)) {
						guid = item.link;
						}
					else {
						if (ok (item.title)) {
							guid = item.title;
							}
						else {
							if (ok (item.description)) {
								guid = item.description;
								}
							}
						}
					}
				}
			}
		if (guid.length > 0) {
			guid = md5 (guid);
			}
		}
	if (guid.length == 0) {
		guid = undefined;
		}
	else {
		guid = maxStringLength (guid, config.maxGuidLength);
		}
	return (guid);
	}

function stripMarkup (s) { //9/11/22 by DW
	if ((s === undefined) || (s == null) || (s.length == 0)) {
		return ("");
		}
	return (sanitizeHtml (s, config.legalTags));
	}
function getItemDescription (item) { //5/28/22 by DW
	var description;
	if (config.flMarkdownReplacesDescription && (item.markdowntext !== undefined)) {
		description = markdownProcess (item.markdowntext); //11/8/22 by DW
		}
	else {
		description = item.description;
		description = stripMarkup (description); //9/11/22 by DW -- it checks for undefined, returns empty string
		description = utils.trimWhitespace (description);
		}
	return (description);
	}
function getItemPubdate (pubDate) { //8/26/22 by DW
	if (pubDate !== undefined) { //11/18/25 by DW
		var now = new Date ();
		pubDate = new Date (pubDate);
		if (pubDate > now) {
			pubDate = now;
			}
		}
	return (pubDate);
	}
function getDatabaseFeed (feedUrl, callback) {
	var sqltext = "select * from feeds where feedUrl=" + davesql.encode (feedUrl) + ";";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			if (result.length == 0) {
				callback ({"message": "The feed is not in the database."});
				}
			else {
				callback (undefined, result [0]);
				}
			}
		});
	}
function changeDatabaseFeed (feedRec, callback) {
	const sqltext = "replace into feeds " + davesql.encodeValues (feedRec);
	davesql.runSqltext (sqltext, callback);
	}
function isItemInDatabase (feedUrl, guid, callback) {
	var sqltext = "select * from items where guid=" + davesql.encode (guid) + " and feedUrl=" + davesql.encode (feedUrl) + ";";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (false);
			}
		else {
			if (result.length == 0) {
				callback (false);
				}
			else {
				callback (true, result [0]);
				}
			}
		});
	}
function isFeedInDatabase (feedUrl, callback) {
	var sqltext = "select * from feeds where feedUrl=" + davesql.encode (feedUrl) + ";";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (false);
			}
		else {
			if (result.length == 0) {
				callback (false);
				}
			else {
				callback (true, result [0]);
				}
			}
		});
	}
function addSubscription (screenname, feedUrl, feedId, callback) {
	var subsRec = {
		listName: maxStringLength (screenname, config.maxListNameLength),
		feedUrl: maxStringLength (feedUrl, config.maxFeedUrlLength),
		categories: ",all,", //9/11/22 by DW
		whenUpdated: new Date ()
		};
	
	if (notNull (feedId)) { //3/9/24 by DW
		subsRec.feedId = feedId;
		}
	
	var sqltext = "replace into subscriptions " + davesql.encodeValues (subsRec);
	davesql.runSqltext (sqltext, function (err, result) {
		setFeedSubsCount (feedUrl, function (err, ctSubs) {
			if (callback !== undefined) {
				if (err) {
					callback (err);
					}
				else {
					myConsoleLog ("addSubscription: screenname == " + screenname + ", feedUrl == " + feedUrl);
					callback (undefined, result [0]);
					}
				}
			});
		});
	}
function deleteSubscription (screenname, feedUrl, callback) {
	var sqltext = "delete from subscriptions where listName=" + davesql.encode (screenname) + " and feedUrl=" + davesql.encode (feedUrl) + ";";
	davesql.runSqltext (sqltext, function (err, result) {
		setFeedSubsCount (feedUrl, function (err, ctSubs) {
			if (callback !== undefined) {
				if (err) {
					callback (err);
					}
				else {
					callback (undefined, true);
					}
				}
			});
		});
	}
function getUserSubcriptions (screenname, callback) {
	var sqltext = "select * from subscriptions where listName=" + davesql.encode (screenname) + ";";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			console.log ("getUserSubcriptions: err.message == " + err.message);
			if (callback !== undefined) {
				callback (err);
				}
			}
		else {
			callback (undefined, result);
			}
		});
	}
function getNexItemtId () { //5/3/22 by DW
	var theId = stats.itemSerialNum++;
	config.saveStats (stats);
	return (theId);
	}
function saveItem (itemRec, callback) { 
	itemRec = removeNullValuesFromObject (itemRec); //5/27/23 by DW
	
	if (itemRec.feedId === undefined) { //3/2/24 by DW
		delete itemRec.feedId;
		}
	
	if (itemRec.enclosureLength !== undefined) { //1/10/23 by DW
		if (typeof itemRec.enclosureLength == "string") {
			if (itemRec.enclosureLength.length == 0) {
				itemRec.enclosureLength = 0;
				}
			}
		}
	
	var sqltext = "replace into items " + davesql.encodeValues (itemRec);
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			itemRec.id = result.insertId; //7/12/22 by DW
			if (!config.flUseSqlForSockets) { //10/4/23 by DW
				clearCachedRivers (itemRec.feedUrl); //10/16/22 by DW
				}
			callback (undefined, result);
			}
		});
	}
function getItemFromDatabase (id, callback) { //5/7/22 by DW
	var sqltext = "select * from items where id=" + davesql.encode (id) + ";";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			if (result.length == 0) {
				let err = {message: "Can't find the item with id == " + id + "."};
				callback (err);
				}
			else {
				callback (undefined, result [0]);
				}
			}
		});
	}
function deleteItem (id, callback) { //4/22/22 by DW
	const message = "This function has been disabled.";
	callback ({message}); //12/16/23 by DW
	return;
	}
function objectsEqual (a, b) { //8/22/25 by DW
	const aKeys = Object.keys (a);
	const bKeys = Object.keys (b);
	if (aKeys.length !== bKeys.length) {
		return (false);
		}
	else {
		for (var i = 0; i < aKeys.length; i++) {
			const key = aKeys [i];
			if (a [key] !== b [key]) {
				return (false);
				}
			}
		return (true);
		}
	}
function jsonObjectsEqual (json1, json2) {
	try {
		const obj1 = JSON.parse (json1);
		const obj2 = JSON.parse (json2);
		return (objectsEqual (obj1, obj2));
		}
	catch (err) {
		return (false);
		}
	}
function removeArrayDuplicates (theArray) { //10/24/25 by DW
	var newArray = new Array ();
	theArray.forEach (function (item) {
		if (!newArray.includes (item)) {
			newArray.push (item);
			}
		});
	return (newArray);
	}
function parseJsontext (jsontext) { //10/25/25 by DW
	var jstruct;
	try {
		jstruct = JSON.parse (jsontext)
		}
	catch (err) {
		jstruct = new Object ();
		}
	return (jstruct);
	}


function saveFeed (feedRec, callback) {
	isFeedInDatabase (feedRec.feedUrl, function (flInDatabase, feedRecFromDatabase) {
		var sqltext;
		if (flInDatabase && (feedRecFromDatabase.feedId !== undefined)) {
			const whereclause = " where feedId = " + feedRecFromDatabase.feedId;
			const newFeedRec = removeNullValuesFromObject (feedRec);
			if (newFeedRec.feedId !== undefined) { //don't try to update the feedId
				delete newFeedRec.feedId; 
				}
			
			var valuestext = "";
			for (var x in newFeedRec) {
				var val = newFeedRec [x];
				if (notNull (val)) {
					if (valuestext.length > 0) {
						valuestext += ", ";
						}
					valuestext += x + " = " + davesql.encode (val);
					}
				}
			sqltext = "update feeds set " + valuestext + whereclause;
			}
		else {
			sqltext = "insert into feeds " + davesql.encodeValues (removeNullValuesFromObject (feedRec));
			}
		davesql.runSqltext (sqltext, function (err, result) {
			if (err) {
				console.log ("saveFeed error: sqltext == " + sqltext);
				if (callback !== undefined) {
					callback (err);
					}
				}
			else {
				if ((feedRec.feedId !== undefined) && (result.insertId !== undefined)) { 
					feedRec.feedId = result.insertId; 
					}
				if (callback !== undefined) {
					callback (undefined, feedRec);
					}
				}
			});
		});
	}


function convertDatabaseItem (itemRec) { //convert database item to the item struct defined by the API
	function convertDate (d) {
		if ((d === undefined) || (d == null)) {
			return (undefined);
			}
		else {
			return (new Date (d).toUTCString ());
			}
		}
	var apiRec = {
		feedUrl: itemRec.feedUrl,
		guid: checkNull (itemRec.guid),
		title: checkNull (itemRec.title),
		link: checkNull (itemRec.link),
		description: checkNull (itemRec.description),
		id: itemRec.id,
		pubDate: convertDate (itemRec.pubDate),
		whenReceived: convertDate (itemRec.whenCreated), //when the database item was created
		whenUpdated: convertDate (itemRec.whenUpdated), //when the database item last changed
		likes: convertLikesToArray (itemRec.likes), //10/15/22 by DW
		metadata: parseJsontext (itemRec.metadata), //8/22/25 by DW
		}
	apiRec.ctLikes = apiRec.likes.length; //10/15/22 by DW
	if (notNull (itemRec.enclosureUrl)) {
		var length = undefined, type = undefined;
		if (itemRec.enclosureLength != null) {
			try {
				length = Number (itemRec.enclosureLength);
				}
			catch (err) {
				}
			}
		if (itemRec.enclosureType != null) {
			type = itemRec.enclosureType;
			}
		apiRec.enclosure = {
			url: itemRec.enclosureUrl,
			type,
			length
			};
		}
	if (notNull (itemRec.outlineJsontext)) {
		try {
			apiRec.outline = JSON.parse (itemRec.outlineJsontext);
			}
		catch (err) {
			}
		}
	if (notNull (itemRec.markdowntext)) { //5/5/22 by DW
		apiRec.markdowntext = itemRec.markdowntext;
		}
	if (apiRec.ctLikes === undefined) { //5/7/22 by DW
		apiRec.ctLikes = 0;
		}
	return (apiRec);
	}
function convertDatabaseFeed (feedRec) {
	function notNull (val) {
		if (val === undefined) {
			return (false);
			}
		if (val == null) {
			return (false);
			}
		return (true);
		}
	function checkNull (val) {
		if (notNull (val)) {
			return (val);
			}
		return (undefined);
		}
	function convertDate (d) {
		if ((d === undefined) || (d == null)) {
			return (undefined);
			}
		else {
			return (new Date (d).toUTCString ());
			}
		}
	var apiRec = {
		feedUrl: feedRec.feedUrl,
		feedId: feedRec.feedId, //2/3/24 by DW
		title: checkNull (feedRec.title),
		link: checkNull (feedRec.htmlUrl),
		description: checkNull (feedRec.description),
		pubDate: convertDate (feedRec.pubDate),
		whenCreated: convertDate (feedRec.whenCreated),
		whenUpdated: convertDate (feedRec.whenUpdated),
		ctItems: checkNull (feedRec.ctItems), //5/22/22 by DW
		whoFirstSubscribed: checkNull (feedRec.whoFirstSubscribed), //7/20/22 by DW
		ctSubs: checkNull (feedRec.ctSubs),
		ctSecs: checkNull (feedRec.ctSecs),
		ctErrors: checkNull (feedRec.ctErrors),
		ctConsecutiveErrors: checkNull (feedRec.ctConsecutiveErrors),
		errorString: checkNull (feedRec.errorString),
		whenChecked: convertDate (feedRec.whenChecked), //4/3/22 by DW
		ctChecks: checkNull (feedRec.ctChecks),
		whenLastError: convertDate (feedRec.whenLastError),
		urlCloudServer: checkNull (feedRec.urlCloudServer),
		whenLastCloudRenew: convertDate (feedRec.whenLastCloudRenew),
		ctCloudRenews: checkNull (feedRec.ctCloudRenews),
		copyright: checkNull (feedRec.copyright),
		generator: checkNull (feedRec.generator),
		language: checkNull (feedRec.language),
		twitterAccount: checkNull (feedRec.twitterAccount),
		managingEditor: checkNull (feedRec.managingEditor),
		webMaster: checkNull (feedRec.webMaster),
		lastBuildDate: convertDate (feedRec.lastBuildDate),
		docs: checkNull (feedRec.docs),
		ttl: checkNull (feedRec.ttl),
		imageUrl: checkNull (feedRec.imageUrl),
		imageTitle: checkNull (feedRec.imageTitle),
		imageLink: checkNull (feedRec.imageLink),
		imageWidth: checkNull (feedRec.imageWidth),
		imageHeight: checkNull (feedRec.imageHeight),
		imageDescription: checkNull (feedRec.imageDescription)
		};
	return (apiRec);
	}
function convertItemList (queryResult) {
	var itemList = new Array ();
	queryResult.forEach (function (item) {
		itemList.push (convertDatabaseItem (item));
		});
	return (itemList);
	}
function getUpdatedFeed (feedUrl, callback) {
	checkFeedAndItems (feedUrl, function (err, theFeed, feedRec) {
		if (err) {
			callback (err);
			}
		else {
			const deleteCheck = (config.flCheckForDeleted) ? " flDeleted=false and " : ""; //11/20/23 by DW
			const sqltext = "select * from items where " + deleteCheck + " and feedUrl=" + davesql.encode (feedUrl) + " order by pubDate desc limit " + config.maxRiverItems + ";";
			davesql.runSqltext (sqltext, function (err, result) {
				if (err) {
					callback (err);
					}
				else {
					theFeed.items = convertItemList (result);
					callback (undefined, convertDatabaseFeed (theFeed));
					}
				});
			}
		});
	}
function recordFeedError (feedUrl, err) { //4/28/22 by DW
	isFeedInDatabase (feedUrl, function (flInDatabase, feedRec) {
		if (flInDatabase) {
			const now = new Date ();
			feedRec.whenChecked = now;
			feedRec.ctChecks++;
			feedRec.whenLastError = now; //7/1/22 by DW
			feedRec.ctErrors++;
			feedRec.ctConsecutiveErrors++;
			feedRec.errorString = err.message;
			saveFeed (feedRec);
			}
		});
	}
function countSubsForFeed (feedUrl, callback) {
	var sqltext = "select count(*) as theCount from subscriptions where feedUrl = " + davesql.encode (feedUrl) + ";";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined, result [0].theCount);
			}
		});
	}
function setFeedSubsCount (feedUrl, callback) { //5/21/22 by DW
	isFeedInDatabase (feedUrl, function (flInDatabase, feedRec) {
		if (flInDatabase) {
			countSubsForFeed (feedUrl, function (err, ctSubs) {
				if (err) {
					if (callback !== undefined) {
						callback (err);
						}
					}
				else {
					if (ctSubs == feedRec.ctSubs) { //unchanged, no need to save
						if (callback !== undefined) {
							callback (undefined, ctSubs);
							}
						}
					else {
						feedRec.ctSubs = ctSubs;
						saveFeed (feedRec, function (err, data) { 
							if (err) {
								if (callback !== undefined) {
									callback (err);
									}
								}
							else {
								if (callback !== undefined) {
									callback (undefined, ctSubs);
									}
								}
							});
						}
					}
				});
			}
		});
	}
function countItemsForFeed (feedUrl, callback) {
	var sqltext = "select count(*) as theCount from items where feedUrl = " + davesql.encode (feedUrl) + ";";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined, result [0].theCount);
			}
		});
	}
function setFeedItemsCount (feedUrl, callback) { //5/21/22 by DW
	isFeedInDatabase (feedUrl, function (flInDatabase, feedRec) {
		if (flInDatabase) {
			countItemsForFeed (feedUrl, function (err, ctItems) {
				if (err) {
					if (callback !== undefined) {
						callback (err);
						}
					}
				else {
					if (ctItems == feedRec.ctItems) { //unchanged, no need to save
						if (callback !== undefined) {
							callback (undefined, ctItems);
							}
						}
					else {
						feedRec.ctItems = ctItems;
						saveFeed (feedRec, function (err, data) { 
							if (err) {
								if (callback !== undefined) {
									callback (err);
									}
								}
							else {
								if (callback !== undefined) {
									callback (undefined, ctItems);
									}
								}
							});
						}
					}
				});
			}
		});
	}
function setFeedCounts (feedUrl, callback) { //7/13/22 by DW
	setFeedItemsCount (feedUrl, function () {
		setFeedSubsCount (feedUrl, callback);
		});
	}
function setupNewFeedRec (feedUrl, theFeed) {
	const whenstart = new Date ();
	const titlestring = maxStringLength (theFeed.title, config.maxLengthFeedTitle);
	const descriptionstring = maxStringLength (theFeed.description, config.maxLengthFeedDescription);
	
	function convertImageFormat (theFeed) { //6/2/25 by DW
		if (theFeed.image !== undefined) {
			if (theFeed.image.url !== undefined) {
				theFeed.imageUrl = theFeed.image.url;
				}
			if (theFeed.image.title !== undefined) {
				theFeed.imageTitle = theFeed.image.title;
				}
			if (theFeed.image.link !== undefined) {
				theFeed.imageLink = theFeed.image.link;
				}
			if (theFeed.image.width !== undefined) {
				theFeed.imageWidth = theFeed.image.width;
				}
			if (theFeed.image.height !== undefined) {
				theFeed.imageHeight = theFeed.image.height;
				}
			if (theFeed.image.description !== undefined) {
				theFeed.imageDescription = theFeed.image.description;
				}
			}
		}
	function getUrlCloudServer (theFeed) {
		var url = undefined;
		if (theFeed.cloudUrl === undefined) {
			if ((theFeed.cloud !== undefined) && (theFeed.cloud.type == "rsscloud")) {
				const theScheme = ((Number (theFeed.cloud.port) === 443) || (theFeed.cloud.protocol === "https-post")) ? "https://" : "http://"; //8/5/26 by DW
				url = theScheme + theFeed.cloud.domain + ":" + theFeed.cloud.port + theFeed.cloud.path;
				}
			}
		else { //11/28/23 by DW -- use the value provided by source:cloud element
			url = theFeed.cloudUrl;
			}
		return (url);
		}
	function getTwitterScreenname () {
		var screenname = undefined;
		if (theFeed.accounts !== undefined) {
			if (theFeed.accounts.twitter !== undefined) {
				screenname = theFeed.accounts.twitter;
				}
			}
		return (screenname);
		}
	function getFeedMetadataString (theString) {
		if (theString === undefined) {
			return (undefined);
			}
		else {
			return (maxStringLength (theString, config.maxFeedMetadata));
			}
		}
	function getFeedMetadataLink (url) {
		if (url === undefined) {
			return (undefined);
			}
		else {
			return (maxStringLength (url, config.maxFeedUrlLength));
			}
		}
	function getFeedDate (theDate) {
		var d = new Date (theDate);
		if (d == "Invalid Date") {
			d = undefined;
			}
		return (d);
		}
	function getFeedMetadataNumber (theNumber) {
		var n = Number (theNumber);
		if (isNaN (n)) {
			n = undefined;
			}
		return (n);
		}
	
	convertImageFormat (theFeed); //6/2/25 by DW
	
	var feedRec = {
		feedUrl: feedUrl,
		
		title: getFeedMetadataString (theFeed.title),
		htmlUrl: getFeedMetadataLink (theFeed.link),
		description: getFeedMetadataString (theFeed.description),
		
		pubDate: getFeedDate (theFeed.pubDate),
		
		whenCreated: whenstart,
		whenUpdated: whenstart,
		
		ctSubs: 0,
		ctSecs: theFeed.reader.ctSecsToRead, //7/2/22 by DW
		
		ctErrors: 0,
		ctConsecutiveErrors: 0,
		errorString: "",
		whenChecked: whenstart, //4/3/22 by DW
		ctChecks: 1, 
		whenLastError: new Date (0),
		
		urlCloudServer: getUrlCloudServer (theFeed),
		whenLastCloudRenew: new Date (0), //10/13/22 by DW
		ctCloudRenews: 0,
		
		copyright: getFeedMetadataString (theFeed.copyright),
		generator: getFeedMetadataString (theFeed.generator),
		language: getFeedMetadataString (theFeed.language),
		managingEditor: getFeedMetadataString (theFeed.managingEditor),
		webMaster: getFeedMetadataString (theFeed.webMaster),
		twitterAccount: getTwitterScreenname (), //4/3/22 by DW
		docs: getFeedMetadataString (theFeed.docs),
		
		imageUrl: getFeedMetadataLink (theFeed.imageUrl), //points to the img
		imageTitle: getFeedMetadataString (theFeed.imageTitle),
		imageLink: getFeedMetadataLink (theFeed.imageLink),
		imageWidth: getFeedMetadataNumber (theFeed.imageWidth),
		imageHeight: getFeedMetadataNumber (theFeed.imageHeight),
		imageDescription: getFeedMetadataString (theFeed.imageDescription),
		};
	return (feedRec);
	}

function addFeedIfNecessary (feedUrl, callback) { //6/27/24 by DW
	isFeedInDatabase (feedUrl, function (flInDatabase) {
		if (flInDatabase) {
			callback (undefined);
			}
		else {
			checkFeedAndItems (feedUrl, callback, true);
			}
		});
	}

function checkFeed (feedUrl, callback) { 
	function callbackWithError (message) {
		if (callback !== undefined) {
			callback ({message});
			}
		}
	const whenstart = new Date ();
	if (feedUrl === undefined) {
		callbackWithError ("Can't check the feed because the URL is undefined.");
		return;
		}
	if (feedUrl.length > config.maxFeedUrlLength) {
		callbackWithError ("Can't check the feed because the URL is too long, max length is " + config.maxFeedUrlLength + ".");
		return;
		}
	reallysimple.readFeed (feedUrl, function (err, theFeed) {
		if (err) {
			if (callback !== undefined) {
				recordFeedError (feedUrl, err); //4/28/22 by DW
				callback (err);
				}
			}
		else {
			var feedRec = setupNewFeedRec (feedUrl, theFeed); //5/27/22 by DW
			isFeedInDatabase (feedUrl, function (flInDatabase, feedRec2) {
				var flChanged = !flInDatabase;
				if (flInDatabase) { 
					feedRec.whenCreated = feedRec2.whenCreated;
					feedRec.whenUpdated = feedRec2.whenUpdated;
					feedRec.ctErrors = feedRec2.ctErrors;
					feedRec.ctConsecutiveErrors = 0; //7/1/22 by DW
					feedRec.errorString = feedRec2.errorString;
					feedRec.ctChecks = feedRec2.ctChecks;
					feedRec.whenLastError = feedRec2.whenLastError;
					feedRec.whenLastCloudRenew = feedRec2.whenLastCloudRenew;
					feedRec.ctCloudRenews = feedRec2.ctCloudRenews;
					feedRec.ctSubs = feedRec2.ctSubs; //7/8/22 by DW
					feedRec.ctItems = feedRec2.ctItems; //7/10/22 by DW
					feedRec.whoFirstSubscribed = feedRec2.whoFirstSubscribed; //7/20/22 by DW
					
					function checkChange (name, flDateType=false) {
						if (flDateType) {
							function convert (d) {
								return (new Date (d).toUTCString ());
								}
							if (convert (feedRec [name]) != convert (feedRec2 [name])) {
								flChanged = true;
								}
							}
						else {
							try { //10/23/23 by DW
								if (feedRec [name] != feedRec2 [name]) {
									flChanged = true;
									}
								}
							catch (err) {
								}
							}
						}
					checkChange ("title");
					checkChange ("htmlUrl");
					checkChange ("description");
					checkChange ("pubDate", true);
					checkChange ("urlCloudServer");
					checkChange ("copyright");
					checkChange ("generator");
					checkChange ("language");
					checkChange ("managingEditor");
					checkChange ("webMaster");
					checkChange ("docs");
					checkChange ("imageUrl");
					checkChange ("imageTitle");
					checkChange ("imageLink");
					checkChange ("imageWidth");
					checkChange ("imageHeight");
					checkChange ("imageDescription");
					}
				feedRec.whenChecked = whenstart;
				feedRec.ctChecks++;
				saveFeed (feedRec, function (err, feedRec) { //2/3/24 by DW
					if (callback !== undefined) {
						if (err) {
							callback (err);
							}
						else {
							callback (undefined, theFeed, feedRec);
							}
						}
					});
				});
			}
		});
	}
function logNewitem (itemRec) { //5/23/22 by DW
	var now = new Date ();
	var nowstring = now.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});
	nowstring = utils.replaceAll  (nowstring, " ", "");
	var textstring = (itemRec.title === undefined) ? utils.maxStringLength (utils.stripMarkup (itemRec.description), 50) : itemRec.title;
	console.log (nowstring + ": " + textstring);
	}


function checkFeedItems (feedRec, theFeed, flNewFeed, callback) {
	const feedUrl = feedRec.feedUrl;
	const feedId = feedRec.feedId; //2/3/24 by DW
	const itemsArray = theFeed.items; //8/22/25 by DW
	const whenstart = new Date ();
	var ctNewItems = 0;
	
	function checkOneItem (item, callback) {
		const whenstart = new Date ();
		var guid = getItemGuid (item);
		var outlineJsontext = undefined, markdowntext = undefined;
		var enclosureUrl = undefined, enclosureType = undefined, enclosureLength = undefined;
		if (item.enclosure !== undefined) {
			enclosureUrl = item.enclosure.url;
			enclosureType = item.enclosure.type;
			enclosureLength = item.enclosure.length;
			}
		if (item.outline !== undefined) {
			outlineJsontext = utils.jsonStringify (item.outline);
			}
		//new metadata element -- 8/22/25 by DW
			var metadata = new Object (); 
			if (theFeed.wpSiteId !== undefined) {
				metadata.wpSiteId = theFeed.wpSiteId;
				}
			if (item.wpPostId !== undefined) {
				metadata.wpPostId = item.wpPostId;
				}
			if (item.inReplyTo !== undefined) { //12/2/26 by CC -- the address of the post this item is a reply to
				metadata.inReplyTo = item.inReplyTo;
				}
			if (item.inReplyToFeedUrl !== undefined) { //12/2/26 by CC -- the address of the feed that post is in
				metadata.inReplyToFeedUrl = item.inReplyToFeedUrl;
				}
			if (item.inReplyToFeedTitle !== undefined) { //12/2/26 by CC -- and that feed's title
				metadata.inReplyToFeedTitle = item.inReplyToFeedTitle;
				}
		if (item.markdowntext !== undefined) { //8/25/22 by DW
			markdowntext = item.markdowntext;
			}
		var itemRec = {
			feedUrl,
			feedId, //2/3/24 by DW
			guid,
			title: item.title,
			link: item.link,
			description: getItemDescription (item),
			pubDate: getItemPubdate (item.pubDate), //8/26/22 by DW
			enclosureUrl, 
			enclosureType, 
			enclosureLength, 
			id: undefined, //will be defined when saving
			whenCreated: whenstart,
			whenUpdated: whenstart,
			flDeleted: false,
			outlineJsontext,
			markdowntext, //8/25/22 by DW
			metadata: utils.jsonStringify (metadata) //8/22/25 by DW
			};
		isItemInDatabase (feedUrl, guid, function (flThere, dbItem) {
			var flChanged = !flThere;
			
			
			if (flThere) {
				function checkChange (name) {
					if (itemRec [name] != dbItem [name]) {
						function shortText (theText) {
							if (name == "description") {
								return (theText.length + " chars");
								}
							else {
								var s;
								if (theText == null) {
									s = "null";
									}
								else {
									s = utils.maxStringLength (utils.stringNthField (theText, "\n", 1), 100);
									}
								return (s);
								}
							}
						flChanged = true;
						}
					}
				function checkPubdateChange () { //11/18/25 by DW
					return; //11/20/25 by DW -- we don't consider a change to pubDate a change to the item
					const d1 = itemRec.pubDate, d2 = dbItem.pubDate;
					if ((d1 == undefined) && (d2 == null)) {
						//no change, the pubDate wasn't specified in item
						}
					else {
						function convert (d) {
							return (new Date (d).toUTCString ());
							}
						if (convert (d1) != convert (d2)) {
							console.log ("checkPubdateChange: d1 == " + d1 + ", d2 == " + d2 + ", feedUrl == " + feedUrl);
							flChanged = true;
							}
						}
					}
				function checkJsonChange (name) { //8/22/25 by DW
					const json1 = itemRec [name]; //new value
					const json2 = dbItem [name]; //old value
					if (!jsonObjectsEqual (json1, json2)) {
						flChanged = true;
						}
					}
				checkChange ("title");
				checkChange ("link");
				checkChange ("description");
				checkPubdateChange (); //11/18/25 by DW
				checkChange ("enclosureUrl"); 
				checkChange ("flDeleted"); //4/22/22 by DW
				checkChange ("outlineJsontext"); //6/6/25 by DW
				checkJsonChange ("metadata"); //8/22/25 by DW
				itemRec.id = dbItem.id; //must preserve this value
				itemRec.whenCreated = dbItem.whenCreated; //must preserve this value
				}
			if (flChanged) {
				saveItem (itemRec, function (err) {
					if (!flThere) {
						logNewitem (itemRec);
						ctNewItems++;  //7/9/22 by DW
						}
					if (!flNewFeed) { //5/17/22 by DW & 7/13/22 by DW
						const verb = ((flThere) ? "updated" : "new") + "Item";
						var jstruct = {
							item: convertDatabaseItem (itemRec),
							theFeed: convertDatabaseFeed (feedRec)
							}
						updateSocketSubscribers (verb, jstruct);
						}
					callback ();
					});
				}
			else {
				callback ();
				}
			});
		}
	function checkNextItem (ix) {
		if (ix >= itemsArray.length) { //we're done checking
			if (ctNewItems > 0) {
				feedRec.whenUpdated = whenstart;  //7/10/22 by DW
				updateSocketSubscribers ("updatedFeed", convertDatabaseFeed (feedRec));
				if (!config.flUseSqlForSockets) { //10/4/23 by DW
					clearCachedRivers (feedUrl); //8/22/22 by DW
					}
				saveFeed (feedRec, function () {  //7/10/22 by DW
					callback (undefined);
					});
				}
			else {
				callback (undefined);
				}
			}
		else {
			checkOneItem (itemsArray [ix], function () {
				checkNextItem (ix + 1);
				});
			}
		}
	checkNextItem (0);
	}


function checkFeedAndItems (feedUrl, callback, flNewFeed=false) {
	const whenstart = new Date ();
	checkFeed (feedUrl, function (err, theFeed, feedRec) {
		if (err) {
			if (callback !== undefined) {
				callback (err);
				}
			}
		else {
			checkFeedItems (feedRec, theFeed, false, function (err) { //5/27/22 by DW
				if (callback !== undefined) {
					callback (undefined, theFeed, feedRec); 
					}
				});
			}
		});
	}
function checkOneFeed (feedUrl, callback) {
	const whenstart = new Date ();
	checkFeedAndItems (feedUrl, function (err, theFeed, feedRec) {
		if (err) {
			if (config.flLogCheckFeed) { //3/17/24 by DW
				myConsoleLog ("checkOneFeed: feedUrl == " + feedUrl + ", err.message == " + err.message);
				}
			if (callback !== undefined) {
				callback (err);
				}
			}
		else {
			if (config.flLogCheckFeed) { //3/17/24 by DW
				myConsoleLog ("checkOneFeed: " + utils.secondsSince (whenstart) + " secs, feedUrl == " + feedUrl);
				}
			if (callback !== undefined) {
				callback (undefined, convertDatabaseFeed (feedRec));
				}
			}
		});
	}
function checkFeedAfterCloudPing (feedUrl, callback) { //12/19/26 by CC -- an rssCloud ping came in for the feed, read it, unless nobody is subscribed and we don't check such feeds
	if (config.flCheckZeroSubsFeeds) {
		checkOneFeed (feedUrl, callback);
		}
	else {
		const sqltext = "select ctSubs from feeds where feedUrl = " + davesql.encode (feedUrl) + ";";
		davesql.runSqltext (sqltext, function (err, result) {
			if (err) {
				callback (err);
				}
			else {
				var ctSubs = 0;
				if (result.length > 0) {
					ctSubs = result [0].ctSubs;
					}
				if (ctSubs > 0) {
					checkOneFeed (feedUrl, callback);
					}
				else {
					myConsoleLog ("checkFeedAfterCloudPing: not reading " + feedUrl + " because nobody is subscribed to it.");
					callback (undefined);
					}
				}
			});
		}
	}
function subsCountFixer () { //8/29/22 by DW
	const sqltext = "select * from feeds where ctSubs = 0 order by whenChecked asc limit 1;"; 
	davesql.runSqltext (sqltext, function (err, result) {
		if (!err) {
			if (result.length > 0) {
				var feedRec = result [0];
				countSubsForFeed (feedRec.feedUrl, function (err, ctSubs) {
					if (ctSubs > 0) {
						feedRec.whenChecked = new Date ();
						feedRec.ctChecks++;
						feedRec.ctSubs = ctSubs;
						console.log ("subsCountFixer: feedRec.feedUrl == " + feedRec.feedUrl + ", feedRec.ctSubs == " + feedRec.ctSubs);
						saveFeed (feedRec);
						}
					});
				}
			}
		});
	}
function findLeastRecentlyCheckedFeed (callback) { 
	var sqltext;
	const randomFactor = 10; //9/1/22 by DW
	if (config.flCheckZeroSubsFeeds) {
		if (utils.random (0, 6) == 3) { //9/2/22 by DW
			const randomVerb = (flUseSqlite ()) ? "random ()" : "rand ()"; //10/23/26 by CC
			sqltext = "select * from feeds order by " + randomVerb + " limit 1;"
			}
		else {
			sqltext = "select * from feeds order by whenChecked asc limit " + randomFactor + ";"; 
			}
		}
	else {
		sqltext = "select * from feeds where ctSubs > 0 order by whenChecked asc limit  " + randomFactor + ";"; 
		}
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			if (result.length > 0) {
				var ix = utils.random (0, result.length - 1);
				callback (undefined, result [ix]);
				}
			}
		});
	}
function updateNextFeedIfReady () { 
	if (config.flUpdateFeedsInBackground) {
		var whenstart = new Date ();
		findLeastRecentlyCheckedFeed (function (err, feedRec) {
			if (!err) {
				if (utils.secondsSince (feedRec.whenChecked) > config.minSecsBetwIndividualFeedCheck) {
					feedRec.whenChecked = new Date (); //8/31/22 by DW
					saveFeed (feedRec);
					checkOneFeed (feedRec.feedUrl, function () {
						setFeedCounts (feedRec.feedUrl); 
						});
					}
				}
			});
		}
	}
function getFeed (feedUrl, callback) {
	getDatabaseFeed (feedUrl, function (err, feedRec) {
		if (err) {
			if (callback !== undefined) {
				callback (err);
				}
			}
		else {
			callback (undefined, convertDatabaseFeed (feedRec));
			}
		});
	}
function getFeedItems (feedUrl, ctItems, callback) { //8/31/22 by DW
	ctItems = (ctItems === undefined) ? config.maxRiverItems : ctItems;
	ctItems = Number (ctItems); //12/23/26 by CC -- it comes from the url, only a number can go into the query
	if (isNaN (ctItems)) {
		ctItems = config.maxRiverItems;
		}
	const deleteCheck = (config.flCheckForDeleted) ? " flDeleted=false and " : ""; //11/20/23 by DW
	const sqltext = "select * from items where " + deleteCheck + " feedurl=" + davesql.encode (feedUrl) + " order by pubDate desc limit " + ctItems + ";"; 
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined, convertItemList (result));
			}
		});
	}

function getFollowers (feedUrl, callback) { //users who follow the feed -- 5/18/22 by DW
	const sqltext = "select listName from subscriptions where feedUrl=" + davesql.encode (feedUrl) + ";";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			var userarray = new Array ();
			if (result !== undefined) { //4/17/18 by DW
				result.forEach (function (item) {
					userarray.push (item.listName);
					});
				}
			callback (undefined, userarray);
			}
		});
	}
function isUserSubscribed (feedUrl, screenname, urlReadingList, callback) { //5/18/22 by DW
	if (urlReadingList === undefined) { 
		urlReadingList = "";
		}
	var readingListClause = "";
	if (urlReadingList.length > 0) {
		readingListClause = " and urlReadingList=" + davesql.encode (urlReadingList);
		}
	const sqltext = "select * from subscriptions where listName=" + davesql.encode (screenname) + " and feedUrl=" + davesql.encode (feedUrl) + readingListClause + ";";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (false);
			}
		else {
			const jstruct = {
				flSubscribed: false
				}
			if (result.length > 0) {
				jstruct.flSubscribed = true;
				jstruct.theSubscription = convertCategories (result [0]);
				}
			callback (undefined, jstruct);
			}
		});
	}
function addFeedToUserFeedsOpmlFile (screenname, feedRec, callback) {
	if (config.flMaintainFeedsOpml) {
		const relpath = "feeds.opml";
		const nowstring = new Date ().toGMTString ();
		function saveOutline (theOutline) {
			var opmltext = opml.stringify (theOutline);
			config.writeWholeFile (screenname, relpath, opmltext, callback);
			}
		function createOutline () {
			config.getUserOpmlSubscriptions (screenname, undefined, function (err, opmltext) {
				if (err) {
					callback (err);
					}
				else {
					config.writeWholeFile (screenname, relpath, opmltext, callback);
					}
				});
			}
		config.readWholeFile (screenname, relpath, function (err, data) {
			if (err) { //it doesn't exist
				createOutline ();
				}
			else {
				opml.parse (data.filetext, function (err, theOutline) {
					if (err) {
						createOutline ();
						}
					else {
						theOutline.opml.body.subs.unshift ({ //insert as new first item
							text: feedRec.title,
							type: "rss",
							created: nowstring,
							xmlUrl: feedRec.feedUrl,
							htmlUrl: feedRec.link,
							description: feedRec.description
							});
						saveOutline (theOutline);
						}
					});
				}
			});
		}
	else {
		callback (); //7/3/22 by DW
		}
	}
function countNewSubscriptions (screenname, callback) { //7/20/22 by DW
	const sqltext = "select count(*) as theCount from feeds where whoFirstSubscribed = " + davesql.encode (screenname) + ";";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined, result [0].theCount);
			}
		});
	}
function subscribeToFeed (screenname, feedUrl, callback) {
	function checkFeedUrl (feedUrl, callback) { //10/20/23 by DW
		function findFeedsFromHTML (html) {
			const regex = /<link[^>]+type="application\/(?:rss\+xml|atom\+xml)"[^>]+href="([^"]+)"[^>]*>/g;
			let match;
			const feeds = [];
			while ((match = regex.exec(html)) !== null) {
				feeds.push(match[1]);
				}
			return feeds;
			}
		reallysimple.readFeed (feedUrl, function (err, theFeed) {
			if (err) {
				feedhunter.huntForFeed (feedUrl, undefined, function (foundFeedUrl) {
					if (foundFeedUrl === undefined) { //no feed found -- 11/8/23 by DW
						const message = "Can't subscribe because no feed was found.";
						callback ({message});
						}
					else {
						callback (undefined, foundFeedUrl);
						}
					});
				}
			else {
				callback (undefined, feedUrl);
				}
			});
		}
	function checkMaxSubs (theCount, callback) { //10/14/22 by DW
		if (theCount < config.maxNewFeedSubscriptions) {
			callback (true, config.maxNewFeedSubscriptions); 
			}
		else {
			let flcalledback = false;
			if (config.maxSubsExceptions !== undefined) {
				if (config.maxSubsExceptions [screenname] !== undefined) {
					let usermax = config.maxSubsExceptions [screenname];
					callback (theCount < usermax, usermax); 
					flcalledback = true;
					}
				}
			if (!flcalledback) {
				callback (false, config.maxNewFeedSubscriptions); 
				}
			}
		}
	checkFeedUrl (feedUrl, function (err, feedUrl) { //10/20/23 by DW
		isFeedInDatabase (feedUrl, function (flInDatabase, feedRec) {
			if (flInDatabase) {
				isUserSubscribed (feedUrl, screenname, undefined, function (err, jstruct) {
					if (err) {
						callback (err);
						}
					else {
						if (jstruct.flSubscribed) {
							callback (undefined, convertDatabaseFeed (feedRec));
							}
						else {
							let feedId = feedRec.feedId; //2/3/24 by DW
							addSubscription (screenname, feedUrl, feedId, function (err, result) { //2/3/24 by DW
								if (err) {
									callback (err);
									}
								else {
									addFeedToUserFeedsOpmlFile (screenname, feedRec, function (err) {
										if (err) {
											callback (err);
											}
										else {
											callback (undefined, convertDatabaseFeed (feedRec));
											}
										});
									}
								});
							}
						}
					});
				}
			else {
				countNewSubscriptions (screenname, function (err, theCount) { //7/20/22 by DW
					if (err) {
						callback (err);
						}
					else {
						checkMaxSubs (theCount, function (flAllowNewSub, actualMax) {
							if (flAllowNewSub) {
								reallysimple.readFeed (feedUrl, function (err, theFeed) {
									if (err) {
										let message = "Can't subscribe because there was an error reading the feed."; //9/25/22 by DW
										callback ({message});
										}
									else {
										var feedRec = setupNewFeedRec (feedUrl, theFeed);
										feedRec.ctItems = theFeed.items.length; //7/13/22 by DW
										feedRec.whoFirstSubscribed = screenname; //7/20/22 by DW
										feedRec.ctSubs = 1; //8/31/22 by DW
										saveFeed (feedRec, function (err, feedRec) {
											if (err) {
												callback (err);
												}
											else {
												let feedId = feedRec.feedId; //2/3/24 by DW
												addSubscription (screenname, feedUrl, feedId, function (err, result) {
													if (err) {
														callback (err);
														}
													else {
														addFeedToUserFeedsOpmlFile (screenname, feedRec, function (err) {
															if (err) {
																callback (err);
																}
															else { //8/19/22 by DW -- return before we check in all the new feed items
																let whenstart = new Date ();
																checkFeedItems (feedRec, theFeed, true, function () {
																	myConsoleLog ("subscribeToFeed: checkFeedItems returned after " + utils.secondsSince (whenstart) + " seconds");
																	});
																myConsoleLog ("subscribeToFeed: returning before all the feed items are checked. " + whenstart.toLocaleTimeString ());
																callback (undefined, convertDatabaseFeed (feedRec));
																}
															});
														}
													});
												}
											});
										}
									});
								}
							else {
								const message = "Can't add the new subscription because you've already created " + actualMax + " new subs.";
								callback ({message});
								}
							});
						}
					});
				}
			});
		});
	}
function getRecentSubscriptions (callback) { //7/23/22 by DW
	const sqltext = "select s.listName, s.feedUrl, f.title, f.description, s.whenUpdated from subscriptions as s, feeds as f where s.feedUrl = f.feedUrl and f.whoFirstSubscribed = s.listName order by s.whenUpdated desc limit " + config.maxRecentSubscriptions + ";";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			var log = new Array ();
			result.forEach (function (item) {
				log.push ({
					subscriber: item.listName,
					title: item.title,
					description: item.description,
					feedUrl: item.feedUrl,
					when: item.whenUpdated
					});
				});
			callback (undefined, log);
			}
		});
	}
function setCategoriesForSubscription (screenname, feedUrl, jsontext, callback) {
	function normalizeCatString (jsontext) { //set up so we can query with LIKE verb -- 1/3/21 by DW
		var apiarray = JSON.parse (jsontext), newcatstring = "";
		apiarray.forEach (function (item) {
			if (item != null) { //9/6/22 by DW
				newcatstring += "," + utils.stringLower (utils.trimWhitespace (item));
				}
			});
		if (newcatstring.length == 0) {
			return (undefined);
			}
		else {
			return (newcatstring + ",");
			}
		}
	const sqltext = "select * from subscriptions where listName = " + davesql.encode (screenname) + " and feedurl = " + davesql.encode (feedUrl) + ";";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			var theSubscription = result [0];
			if (theSubscription === undefined) {
				callback ({message: "Can't set the categories because the user isn't subscribed to the feed."});
				}
			else {
				theSubscription.categories = normalizeCatString (jsontext);
				theSubscription.whenUpdated = new Date ();
				const sqltext = "replace into subscriptions " + davesql.encodeValues (theSubscription);
				davesql.runSqltext (sqltext, function (err, result) {
					callback (undefined, theSubscription);
					});
				}
			}
		});
	}

function getStandardFeedElements () { //12/26/22 by DW
	const askForFeedId = (config.flFeedsHaveIds) ? ", f.feedId " : ""; //1/31/24 by DW
	const sqltext = "s.feedUrl, f.title, f.htmlUrl, f.ctSubs, f.ctItems, f.whenCreated, f.whenUpdated, f.whenChecked, f.ctChecks, f.ctSecs, f.ctErrors, f.ctConsecutiveErrors, f.whenLastError, f.whoFirstSubscribed, count(s.feedUrl) as ct, f.whenUpdated" + askForFeedId;
	console.log ("getStandardFeedElements: sqltext == " + sqltext);
	return (sqltext);
	}
function getUsersOpmlUrl (screenname) {
	return ("xxx");
	}
function getFeedsInCategory (screenname, catname, callback) {
	var likeclause = (catname === undefined) ? "" : " and categories like " + davesql.encode ("%," + catname + ",%"); //12/23/26 by CC -- the name is encoded
	
	const askForFeedId = (config.flFeedsHaveIds) ? ", f.feedId " : ""; //1/31/24 by DW
	const sqltext = "select s.feedUrl, f.title, f.description, f.htmlUrl, f.ctSubs, f.ctItems, f.whenCreated, f.whenUpdated, f.whenChecked, f.ctChecks, f.ctSecs, f.ctErrors, f.ctConsecutiveErrors, f.whenLastError, s.categories, f.whoFirstSubscribed, s.urlReadingList " + askForFeedId + " from subscriptions as s, feeds as f where s.feedUrl = f.feedUrl and f.title is not null and s.listName = " + davesql.encode (screenname) + likeclause + " order by s.whenUpdated desc;";
	
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			if (false) { // (result.length == 0) { //9/9/22 PM by DW
				let message = "There are no feeds in the \"" + catname + "\" category.";
				callback ({message});
				}
			else {
				var returnedArray = new Array (); //9/5/22 by DW
				removeNullValues (result); 
				result.forEach (function (sub) {
					if (sub.urlReadingList !== undefined) { //10/16/23 by DW
						if (sub.urlReadingList.length == 0) { //10/13/23 by DW
							sub.urlReadingList = undefined;
							}
						}
					returnedArray.push (convertCategories (sub));
					});
				callback (undefined, returnedArray);
				}
			}
		});
	}
function getSubscriptions (screenname, callback) {
	getFeedsInCategory (screenname, undefined, callback);
	}
function getOpmlFromArray (metadata, feedsArray, flIncludeFeedsFromReadingLists=false, readingLists) {
	var opmltext = "", indentlevel = 0, now = new Date ();
	function add (s) {
		opmltext += utils.filledString ("\t", indentlevel) + s + "\n";
		}
	function encode (s) {
		if ((s === undefined) || (s === null)) {
			return ("");
			}
		return (utils.encodeXml (s));
		}
	add ("<?xml version=\"1.0\"?>");
	add ("<!-- OPML generated by FeedLand v" + myVersion + " on " + now.toUTCString () + " -->"); //12/22/26 by CC -- how fresh the file is
	add ("<opml version=\"2.0\">"); indentlevel++;
	//add head
		add ("<head>"); indentlevel++;
		
		if (metadata.dateCreated !== undefined) {
			metadata.dateCreated = new Date (metadata.dateCreated).toUTCString ();
			}
		for (var x in metadata) {
			if (x !== "name") {
				var s = metadata [x];
				if (s !== undefined) { //12/21/20 AM by DW -- the app actually got this error, go figure
					if (s.length > 0) {
						add ("<" + x + ">" + encode (s) + "</" + x + ">");
						}
					}
				}
			}
		
		add ("</head>"); indentlevel--;
	add ("<body>"); indentlevel++;
	//add the <outline> elements
		function att (name, val) {
			if ((val === undefined) || (val === null)) {
				return ("");
				}
			else {
				return (" " + name + "=\"" + utils.encodeXml (val) + "\"");
				}
			}
		function addOneSub (theSub) {
			function getCatsAtt () {
				var catsatt = "", catstring = theSub.categories;
				if (catstring !== undefined) {
					catsatt = utils.stringMid (catstring, 2, catstring.length - 2); //something like ["all","nyt","tech"]
					if (catsatt.length > 0) {
						catsatt = utils.replaceAll (catsatt, "\"", "");
						catsatt = att ("category", catsatt);
						}
					}
				return (catsatt);
				}
			add ("<outline type=\"rss\"" + att ("text", theSub.title) + att ("xmlUrl", theSub.feedUrl) + att ("htmlUrl", theSub.htmlUrl) +  getCatsAtt () + " />");
			}
		function addSubs (subs) {
			if (subs !== undefined) {
				for (var i = 0; i < subs.length; i++) {
					var feed = subs [i];
					if (feed.subs !== undefined) {
						add ("<outline" + att ("text", feed.text) + ">"); indentlevel++;
						addSubs (feed.subs);
						add ("</outline>"); indentlevel--;
						}
					else {
						if (flIncludeFeedsFromReadingLists) { //3/17/24 by DW
							addOneSub (feed);
							}
						else {
							if (feed.urlReadingList === undefined) {
								addOneSub (feed);
								}
							}
						}
					}
				}
			}
		addSubs (feedsArray);
		if (readingLists !== undefined) { //12/22/26 by CC -- one line for each reading list the user is subscribed to
			readingLists.forEach (function (theList) {
				var theText = theList.title;
				if ((theText === undefined) || (theText.length == 0)) { //a node has to have text
					theText = theList.opmlUrl;
					}
				add ("<outline type=\"include\"" + att ("text", theText) + att ("url", theList.opmlUrl) + " />");
				});
			}
	add ("</body>"); indentlevel--;
	add ("</opml>"); indentlevel--;
	return (opmltext);
	}
function getUserOpmlSubscriptions (screenname, catname, callback) {
	const whenFirstStartup = new Date ("5/23/22; 11:27:12 AM");
	
	function getTheList (callback) {
		if (catname === undefined) {
			getSubscriptions (screenname, callback);
			}
		else {
			getFeedsInCategory (screenname, catname, callback);
			}
		}
	function getTheReadingLists (callback) { //12/22/26 by CC -- only the whole list has the reading lists
		if (catname === undefined) {
			getReadingListSubscriptions (screenname, callback);
			}
		else {
			callback (undefined, undefined);
			}
		}
	getTheList (function (err, feedsArray) {
		if (err) {
			callback (err);
			}
		else {
			const title = (catname === undefined) ? screenname + " > feeds" : screenname + " > feeds > " + catname; //12/22/26 by CC -- like the heading of the page
			const whereInfo = (config.myDomain === undefined) ? "" : " on " + config.myDomain; //12/22/26 by CC -- which server the list is from
			const publishedBy = " Published by FeedLand v" + myVersion + "."; //12/22/26 by CC
			function getDescription () { //12/22/26 by CC
				if (catname === undefined) {
					return ("A list of feeds and reading lists subscribed to by user \"" + screenname + "\"" + whereInfo + "." + publishedBy);
					}
				else {
					return ("A list of feeds subscribed to by user \"" + screenname + "\" in the \"" + catname + "\" category" + whereInfo + "." + publishedBy);
					}
				}
			var metadata = {
				title,
				
				description: getDescription () //12/22/26 by CC
				
				};
			getTheReadingLists (function (err, readingLists) { //12/22/26 by CC
				if (err) {
					callback (err);
					}
				else {
					const opmltext = getOpmlFromArray (metadata, feedsArray, false, readingLists);
					callback (undefined, opmltext);
					}
				});
			}
		});
	}
function getHotlist (callback) { //7/26/22 by DW
	const sqltext = "select " + getStandardFeedElements () + " from subscriptions as s, feeds as f where s.feedUrl = f.feedUrl and f.title is not null group by s.feedUrl order by ct desc limit 100;"; //12/19/26 by CC
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			removeNullValues (result);
			callback (undefined, result);
			}
		});
	}

function getFeedlistFromOpml (urlOpml, callback) { //6/1/23 by DW
	getUrlArrayFromOpml (urlOpml, function (err, urlArray, theOutline) {
		if (err) {
			callback (err);
			}
		else {
			if (urlArray.length == 0) { //6/8/23 by DW
				const message = "Can't get the feed list because there are no feeds in the OPML file.";
				callback ({message});
				}
			else {
				var listtext = "";
				urlArray.forEach (function (url) {
					listtext += davesql.encode (url) + ",";
					});
				if (listtext.length > 0) {
					listtext = utils.stringMid (listtext, 1, listtext.length - 1);
					}
				const sqltext = "select * from feeds where feedUrl in (" + listtext + ");";
				davesql.runSqltext (sqltext, function (err, result) {
					if (err) {
						callback (err);
						}
					else {
						var theFeedlist = new Array ();
						result.forEach (function (item) {
							var newItem = new Object ();
							for (var x in item) {
								var val = item [x];
								if (val != null) {
									newItem [x] = val;
									}
								}
							theFeedlist.push (newItem);
							});
						
						function getOutlineElementsNotSubscribedTo () {
							var subscribedToStruct = new Object ();
							result.forEach (function (item) {
								subscribedToStruct [item.feedUrl] = item;
								});
							
							var elementsNotSubscribedTo = new Array ();
							opml.visitAll (theOutline, function (node) {
								if (notComment (node)) {
									if (node.type == "rss") {
										if (node.xmlUrl !== undefined) {
											if (subscribedToStruct [node.xmlUrl] === undefined) {
												var item = {
													title: node.text,
													feedUrl: node.xmlUrl,
													htmlUrl: node.htmlUrl,
													description: node.description
													};
												elementsNotSubscribedTo.push (item);
												}
											}
										}
									}
								return (true); //keep visiting
								});
							return (elementsNotSubscribedTo)
							}
						var elementsNotSubscribedTo = getOutlineElementsNotSubscribedTo ();
						elementsNotSubscribedTo.forEach (function (item) {
							theFeedlist.push (item);
							});
						
						const thePackage = { //6/3/23 by DW
							head: theOutline.opml.head,
							feedlist: theFeedlist
							}
						callback (undefined, thePackage);
						}
					});
				}
			}
		});
	}

function getHotlistOpml (callback) { //7/26/22 by DW
	getHotlist (function (err, theHotlistArray) {
		if (err) {
			callback (err);
			}
		else {
			var metadata = {
				title: "FeedLand hotlist in OPML",
				description: "The most popular feeds on FeedLand, as an OPML subscription list.",
				dateCreated: new Date ("7/30/22; 6:02:31 PM")
				};
			var opmltext = getOpmlFromArray (metadata, theHotlistArray);
			callback (undefined, opmltext);
			}
		});
	}
function getFeedSearch (theSearchString, callback) { //12/26/22 by DW
	const pattern = davesql.encode ("%" + theSearchString + "%");
	const sqltext = "select " + getStandardFeedElements () + " from subscriptions as s, feeds as f where s.feedUrl = f.feedUrl and f.title like " + pattern + " group by s.feedUrl order by ct desc limit 100;"; //12/19/26 by CC
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			removeNullValues (result);
			callback (undefined, result);
			}
		});
	}


function findUserWithScreenname (screenname, callback) { //9/17/22 by DW
	const sqltext = "select * from users where screenname=" + davesql.encode (screenname) + ";";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (false, undefined, err); //11/24/25 by DW
			}
		else {
			if (result.length == 0) {
				callback (false);
				}
			else {
				callback (true, removeNullValuesFromObject (result [0]));
				}
			}
		});
	}
function findUserWithEmail (emailaddress, callback) { //2/15/23 by DW
	const sqltext = "select * from users where emailAddress = " + davesql.encode (emailaddress) + ";";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (false);
			}
		else {
			if (result.length == 0) {
				callback (false);
				}
			else {
				callback (true, removeNullValuesFromObject (result [0]));
				}
			}
		});
	}

function setUserPrefs (screenname, jsontext, callback) { //9/15/22 by DW
	const now = new Date ();
	function normalizeCatString (s) {
		if (s == ",all,") {
			s = "All";
			}
		return (s);
		}
	
	var prefs;
	try {
		prefs = JSON.parse (jsontext);
		}
	catch (err) {
		callback (err);
		return;
		}
	
	function setupUserRec () { //5/7/23 by DW
		var userRec = {
			screenname: maxStringLength (screenname, config.maxListNameLength),
			whenCreated: now,
			whenUpdated: now,
			};
		function addDateToUserRec (name) { //5/11/23 by DW
			const value = new Date (prefs [name]);
			if (!isNaN (value)) {
				if (value !== undefined) {
					userRec [name] = value;
					}
				}
			}
		function addCategoriesToUserRec (name) { //5/11/23 by DW
			const value = prefs [name];
			if (value !== undefined) {
				userRec [name] = normalizeCatString (value);
				}
			}
		function addAppsToUserRec () { //5/25/23 by DW
			if (prefs.apps !== undefined) {
				userRec.apps = prefs.apps;
				}
			}
		function addToUserRec (name) {
			const value = prefs [name];
			if (value !== undefined) {
				userRec [name] = value;
				}
			}
		
		if (prefs.usersCategoryList !== undefined) { //5/11/23 by DW
			prefs.categories = prefs.usersCategoryList;
			}
		if (prefs.homePageCategoryList !== undefined) { //5/11/23 by DW
			prefs.homePageCategories = prefs.homePageCategoryList;
			}
		
		addToUserRec ("ctStartups");
		addDateToUserRec ("whenLastStartup");
		addCategoriesToUserRec ("categories"); //5/11/23 by DW
		addCategoriesToUserRec ("homePageCategories"); //5/11/23 by DW
		addCategoriesToUserRec ("newsproductCategoryList"); //5/11/23 by DW
		addToUserRec ("newsproductTitle");
		addToUserRec ("newsproductDescription");
		addToUserRec ("newsproductImage");
		addToUserRec ("newsproductStyle");
		addToUserRec ("newsproductScript");
		addToUserRec ("myFeedTitle");
		addToUserRec ("myFeedDescription");
		addAppsToUserRec (); //5/25/23 by DW
		return (userRec);
		}
	var userRec = setupUserRec ();
	
	findUserWithScreenname (screenname, function (flInDatabase, userRecFromDatabase) {
		if (flInDatabase) {
			if (userRecFromDatabase.whenCreated != null) {
				userRec.whenCreated = userRecFromDatabase.whenCreated
				}
			userRec.emailAddress = userRecFromDatabase.emailAddress; //12/8/22 by DW
			userRec.emailSecret = userRecFromDatabase.emailSecret;
			userRec.role = userRecFromDatabase.role; //11/5/23 by DW
			}
		else { //12/12/22 by DW 
			if (!config.flEnableNewUsers) {
				const message = "Could not set the user's prefs because new users are not being accepted here at this time.";
				callback ({message});
				return;
				}
			}
		const sqltext = "replace into users " + davesql.encodeValues (userRec);
		davesql.runSqltext (sqltext, function (err, result) {
			if (err) {
				callback (err);
				}
			else {
				if (userRecFromDatabase !== undefined) { //11/15/22 by DW
					if ((userRecFromDatabase.myFeedTitle != prefs.myFeedTitle) || (userRecFromDatabase.myFeedDescription != prefs.myFeedDescription)) { //11/6/22 by DW
						config.buildUsersFeed (screenname); 
						}
					}
				
				if (userRec.emailSecret !== undefined) { //5/7/23 by DW
					delete userRec.emailSecret;
					}
				
				callback (undefined, userRec);
				}
			});
		});
	}
function getAllUsers (callback) { //9/15/22 by DW
	const sqltext = "select users.screenname, users.ctStartups, users.whenLastStartup, users.whenCreated, users.whenUpdated, users.categories, users.homePageCategories, users.newsproductCategoryList, users.newsproductTitle, users.newsproductDescription, users.newsproductImage, users.newsproductStyle, count(*) as ctSubs from users inner join subscriptions on subscriptions.listname = users.screenname group by users.screenname order by users.whenLastStartup desc limit " + davesql.encode (config.maxGetAllUsers) + ";"
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			removeNullValues (result); //10/6/22 by DW
			callback (undefined, result); 
			}
		});
	}
function getUserCategories (screenname, callback) { //9/19/22 by DW
	findUserWithScreenname (screenname, function (flInDatabase, userRec) {
		if (flInDatabase) {
			const catsRec = {
				screenname,
				categories: userRec.categories,
				homePageCategories: userRec.homePageCategories
				};
			callback (undefined, catsRec);
			}
		else {
			callback ({message: "Can't get the categories because there is no user named \"" + screenname + "\"."});
			}
		});
	}
function getUserPrefs (screenname, callback) { //9/26/22 by DW
	findUserWithScreenname (screenname, function (flInDatabase, userRec, err) {
		if (err) { //11/24/25 by DW
			err.code = 500;
			callback (err);
			}
		else {
			if (flInDatabase) {
				if (userRec.emailSecret !== undefined) { //12/16/22 by DW
					delete userRec.emailSecret;
					}
				if (userRec.apps !== undefined) { //5/25/23 by DW
					var flError = false;
					try {
						userRec.apps = JSON.parse (userRec.apps);
						}
					catch (err) {
						let message = "Can't get user prefs because the apps object is not valid JSON.";
						let code = 500; //internal error
						console.log ("getUserPrefs: message == " + message);
						flError = true;
						callback ({code, message});
						}
					}
				if (!flError) {
					callback (undefined, removeNullValuesFromObject (userRec));
					}
				}
			else {
				let message = "Can't get the info because there is no user named \"" + screenname + "\".";
				let code = 404;
				callback ({code, message});
				}
			}
		});
	}

function getUserInfo (screenname, callback) { //11/10/23 by DW
	getUserPrefs (screenname, function (err, userRec) {
		if (err) {
			callback (err);
			}
		else {
			delete userRec.apps;
			delete userRec.emailAddress;
			delete userRec.role;
			callback (undefined, userRec);
			}
		});
	}


function addToLikesTable (screenname, itemId, callback) { //10/16/22 by DW
	const likesRec = {
		listName: screenname,
		itemId,
		emotion: 1, //the default, just plain like
		whenCreated: new Date ()
		};
	const sqltext = "replace into likes " + davesql.encodeValues (likesRec);
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			if (callback !== undefined) {
				callback (err);
				}
			}
		else {
			if (callback !== undefined) {
				callback (undefined, likesRec);
				}
			buildLikesFeed (screenname); //9/17/22 by DW
			}
		});
	}
function removeFromLikesTable (screenname, itemId, callback) { //10/16/22 by DW
	const sqltext = "delete from likes where listName=" + davesql.encode (screenname) + " and itemId=" + davesql.encode (itemId) + ";";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			if (callback !== undefined) {
				callback (err);
				}
			}
		else {
			if (callback !== undefined) {
				const likesRec = new Object (); //return an empty object
				callback (undefined, likesRec);
				}
			}
		});
	}
function convertLikesToArray (likesString) { //10/15/22 by DW
	var likesArray = new Array ();
	if ((likesString !== undefined) && (likesString !== null) && (likesString.length > 0)) { 
		var splits = likesString.split (",");
		splits.forEach (function (name) {
			if (name.length > 0) {
				likesArray.push (name);
				}
			});
		}
	return (likesArray);
	}
function convertLikesarrayToString (likesArray) {
	var likesString = "";
	likesArray.forEach (function (name) {
		likesString += "," + name;
		});
	if (likesString.length > 0) {
		likesString += ",";
		}
	return (likesString);
	}
function isLiked (screenname, itemId, callback) {
	getItemFromDatabase (itemId, function (err, itemRec) {
		if (err) {
			callback (err);
			}
		else {
			let likesArray = convertLikesToArray (itemRec.likes), flLiked = false;
			likesArray.forEach (function (name) {
				if (name == screenname) {
					flLiked = true;
					}
				});
			callback (undefined, flLiked, itemRec);
			}
		});
	}
function toggleItemLike (screenname, itemId, callback) {
	function updateLikesTable (flLiked) {
		if (flLiked) {
			removeFromLikesTable (screenname, itemId);
			}
		else {
			addToLikesTable (screenname, itemId);
			}
		}
	isLiked (screenname, itemId, function (err, flLiked, itemRec) {
		if (err) {
			callback (err);
			}
		else {
			let likesArray = convertLikesToArray (itemRec.likes), likesString = "";
			if (flLiked) { //remove from array
				likesArray.forEach (function (name) {
					if (name != screenname) {
						likesString += "," + name;
						}
					});
				if (likesString.length > 0) {
					likesString += ",";
					}
				}
			else { //add to array
				likesArray.push (screenname);
				likesString = convertLikesarrayToString (likesArray);
				}
			itemRec.likes = likesString;
			itemRec.ctLikes = likesArray.length;
			saveItem (itemRec, function (err, data) {
				if (err) {
					if (callback !== undefined) {
						callback (err);
						}
					}
				else {
					var convertedRec = convertDatabaseItem (itemRec);
					var jstruct = {
						item: convertedRec,
						theFeed: undefined
						}
					updateSocketSubscribers ("updatedItem", jstruct);
					updateLikesTable (flLiked);
					if (callback !== undefined) {
						callback (undefined, convertedRec);
						}
					}
				});
			}
		});
	}
function getLikes (itemId, callback) {
	getItemFromDatabase (itemId, function (err, itemRec) {
		if (err) {
			callback (err);
			}
		else {
			let likesArray = convertLikesToArray (itemRec.likes), returnedArray = new Array ();
			likesArray.forEach (function (name) {
				returnedArray.push ({
					who: name
					});
				});
			callback (undefined, returnedArray);
			}
		});
	}

function buildLikesFeed (screenname, callback) { //10/19/22 by DW
	if (config.flLikesFeeds) { //1/22/23 by DW
		function buildOne (flForAll, callback) {
			const whenstart = new Date ();
			const whereClause = (flForAll) ? "" : " where likes.listName=" + davesql.encode (screenname) + " ";
			const sqltext = "select likes.listName, likes.itemId, likes.whenCreated, items.title, items.link, items.description, items.pubDate, items.guid, items.enclosureUrl, items.enclosureType, items.enclosureLength from likes inner join items on likes.itemId = items.id " + whereClause + " order by likes.whenCreated desc limit " + config.maxRssItems + ";"
			davesql.runSqltext (sqltext, function (err, likedRecs) {
				if (err) {
					callback (err);
					}
				else {
					let title = (flForAll) ? "FeedLand likes for all users" : "FeedLand likes for " + screenname;
					let description = (flForAll) ? "Recent liked items from the people of FeedLand" : "Recent FeedLand likes for " + screenname;
					let headElements = {
						title,
						link: "http://feedland.org/?likes",
						description,
						language: "en-us",
						generator: myProductName + " v" + myVersion,
						flRssCloudEnabled: true, 
						rssCloudDomain: "rpc.rsscloud.io",
						rssCloudPort: 5337,
						rssCloudPath: "/pleaseNotify",
						rssCloudRegisterProcedure: "",
						rssCloudProtocol: "http-post",
						rssCloudUrl: "http://rpc.rsscloud.io:5337/pleaseNotify", //11/28/23 by DW
						maxFeedItems: 25
						};
					let historyArray = new Array ();
					likedRecs.forEach (function (likedRec) {
						var rssItem = {
							title: checkNull (likedRec.title),
							link: checkNull (likedRec.link),
							text: checkNull (likedRec.description),
							when: checkNull (likedRec.whenCreated),
							guid: {
								flPermalink: false,
								value: likedRec.itemId
								}
							};
						if (notNull (likedRec.enclosureUrl) && notNull (likedRec.enclosureType)) {
							if (!utils.beginsWith (likedRec.enclosureType.toLowerCase (), "image")) {
								rssItem.enclosure = {
									url: checkNull (likedRec.enclosureUrl),
									type: checkNull (likedRec.enclosureType),
									length: checkNull (likedRec.enclosureLength)
									}
								}
							}
						
						if (notNull (likedRec.listName)) { //3/21/23 by DW
							rssItem.account = {
								service: config.myDomain,
								name: likedRec.listName
								};
							}
						
						historyArray.push (rssItem);
						});
					let xmltext = rss.buildRssFeed (headElements, historyArray); 
					let s3path = config.s3LikesPath + ((flForAll) ? "all.xml" : screenname + ".xml");
					let urlFeed = "http:/" + s3path;
					s3.newObject (s3path, xmltext, "text/xml", "public-read", function (err, data) {
						if (err) {
							console.log ("buildLikesFeed: err.message == " + err.message);
							callback (err);
							}
						else {
							console.log ("buildLikesFeed: " + utils.secondsSince (whenstart) + " secs.");
							checkOneFeed (urlFeed, function () { //10/17/22 by DW
								rss.cloudPing (undefined, urlFeed);
								});
							callback (undefined, urlFeed);
							}
						});
					}
				});
			}
		buildOne (true, function (err, data) {
			buildOne (false, function (err, data) {
				if (callback !== undefined) {
					callback (err, data);
					}
				});
			});
		}
	else {
		if (callback !== undefined) { //1/22/23 by DW
			callback (undefined, undefined);
			}
		}
	}

function backupDatabase () { //8/22/22 by DW
	function uploadToGithub (path, data, type, callback) {
		const options = {
			flUseQueue: true, //10/1/22 by DW
			username: config.githubBackup.username,
			repo: config.githubBackup.repo,
			password: config.githubBackup.password,
			repoPath: config.githubBackup.basepath + path,
			data: data,
			type,
			committer: config.githubBackup.committer,
			message: config.githubBackup.message,
			userAgent: myProductName + " v" + myVersion
			};
		davegithub.uploadFile (options, function (err, response, body) {
			console.log ("uploadToGithub: path == " + options.username + "/" + options.repo + "/" + options.repoPath + ", status == " + response.statusCode);
			if (callback !== undefined) {
				callback ();
				}
			});
		}
	function backupToFile (fname, result) {
		var f = config.backupFolder + fname;
		utils.sureFilePath (f, function () {
			var jsontext = utils.jsonStringify (result);
			fs.writeFile (f, jsontext, function (err) {
				if (err) {
					console.log ("backupToFile: f == " + f + ", err.message == " + err.message);
					}
				else {
					console.log ("backupToFile: f == " + f + ", size == " + utils.gigabyteString (jsontext.length));
					}
				});
			if (config.githubBackup.enabled) {
				uploadToGithub (fname, jsontext, "application/json"); //9/30/22 by DW
				}
			});
		}
	function backupQuery (sqltext, fname) {
		davesql.runSqltext (sqltext, function (err, result) {
			if (err) {
				console.log ("backupQuery: fname == " + fname + ", err.message == " + err.message);
				}
			else {
				result.forEach (function (item) {
					for (var x in item) {
						if (item [x] == null) {
							item [x] = undefined;
							}
						}
					});
				backupToFile (fname, result);
				}
			});
		}
	backupQuery ("select * from feeds;", "feeds.json");
	backupQuery ("select * from subscriptions;", "subscriptions.json");
	backupQuery ("select * from likes;", "likes.json");
	backupQuery ("select * from users;", "users.json"); //9/30/22 by DW
	
	var when = utils.dateYesterday (new Date ());
	var year = when.getFullYear ();
	var month = utils.padWithZeros (when.getMonth () + 1, 2);
	var day = utils.padWithZeros (when.getDate (), 2);
	var datestring = year + "-" + month + "-" + day;
	backupQuery ("select * from items where date (whenCreated) = '" + datestring + "';", "items/" + year + "/" + month + "/" + day + ".json")
	getHotlist (function (err, theHotlistArray) { //9/23/22 by DW
		if (err) {
			console.log ("backupDatabase: error backing up hotlist == " + err.message);
			}
		else {
			let f = "hotlist/" + year + "/" + month + "/" + day + ".json";
			backupToFile (f, theHotlistArray);
			}
		});
	}

function rssCloudRenew (urlServer, port, path, feedUrl, domain, callback) {
	var now = new Date ();
	const theRequest = {
		url: urlServer,
		method: "POST",
		followAllRedirects: true, 
		maxRedirects: 5,
		headers: {
			"Content-Type": "application/x-www-form-urlencoded"
			},
		body: buildParamList ({
			domain, //12/12/22 by DW
			port,
			path,
			url1: feedUrl,
			protocol: "http-post"
			})
		};
	myConsoleLog ("rssCloudRenew: feedUrl == " + utils.jsonStringify (feedUrl)); //8/18/23 by DW
	myConsoleLog ("rssCloudRenew: theRequest == " + utils.jsonStringify (theRequest)); //11/21/23 by DW
	requestWithRedirect (theRequest, function (err, response, body) {
		if (err) {
			callback (err);
			}
		else {
			var options = {
				explicitArray: false
				};
			xml2js.parseString (body, options, function (err, jstruct) {
				if (err) {
					myConsoleLog ("rssCloudRenew: err.message == " + err.message); 
					callback (err);
					}
				else {
					myConsoleLog ("rssCloudRenew: response from server == " + utils.jsonStringify (jstruct)); 
					callback (undefined, jstruct);
					}
				});
			}
		});
	}
function renewNextSubscriptionIfReady (options) { //rssCloud support
	if (options.enabled && options.flRequestNotify) {
		if (options.port !== undefined) { //http is enabled
			const subsClause = (config.flCheckZeroSubsFeeds) ? "" : " and ctSubs > 0"; //12/19/26 by CC -- if we don't check feeds nobody is subscribed to, we don't ask to be pinged about them either
			var sqltext = "select * from feeds where urlCloudServer != ''" + subsClause + " order by whenLastCloudRenew asc limit 1;"; //10/29/19 by DW
			davesql.runSqltext (sqltext, function (err, result) {
				if (err) {
					console.log ("renewNextSubscriptionIfReady: err.message == " + err.message);
					}
				else {
					if (result.length > 0) { 
						var feedRec = result [0];
						if (utils.secondsSince (feedRec.whenLastCloudRenew) > options.ctSecsBetwRenews) { //ready to be renewed
							rssCloudRenew (feedRec.urlCloudServer, options.port, options.feedUpdatedCallback, feedRec.feedUrl, options.domain, function (err, data) {
								if (err) {
									console.log ("renewNextSubscriptionIfReady: err.message == " + err.message + ", feedRec.urlCloudServer == " + feedRec.urlCloudServer + ", feedRec.feedUrl == " + feedRec.feedUrl);
									}
								else {
									console.log ("renewNextSubscriptionIfReady: feedRec.feedUrl == " + feedRec.feedUrl);
									}
								feedRec.whenLastCloudRenew = new Date ();
								feedRec.ctCloudRenews++;
								saveFeed (feedRec);
								});
							}
						}
					}
				});
			}
		}
	}
function renewNextReadingListIfReady (options) { //rssCloud support for reading lists -- 8/1/26 by CC
	if (options.enabled && options.flRequestNotify) {
		if (options.port !== undefined) { //http is enabled
			var sqltext = "select * from readinglists where urlCloudServer != '' order by whenLastCloudRenew asc limit 1;"; 
			davesql.runSqltext (sqltext, function (err, result) {
				if (err) {
					console.log ("renewNextReadingListIfReady: err.message == " + err.message);
					}
				else {
					if (result.length > 0) { 
						var listRec = result [0];
						if (utils.secondsSince (listRec.whenLastCloudRenew) > options.ctSecsBetwRenews) { //ready to be renewed
							rssCloudRenew (listRec.urlCloudServer, options.port, options.feedUpdatedCallback, listRec.opmlUrl, options.domain, function (err, data) {
								if (err) {
									console.log ("renewNextReadingListIfReady: err.message == " + err.message + ", listRec.opmlUrl == " + listRec.opmlUrl);
									}
								else {
									console.log ("renewNextReadingListIfReady: listRec.opmlUrl == " + listRec.opmlUrl);
									}
								listRec.whenLastCloudRenew = new Date ();
								listRec.ctCloudRenews++;
								saveReadingList (listRec, function () {
									});
								});
							}
						}
					}
				});
			}
		}
	}
function renewFeedNow (feedUrl, options, callback) { //rssCloud support
	isFeedInDatabase (feedUrl, function (flInDatabase, feedRec) {
		if (flInDatabase) {
			rssCloudRenew (feedRec.urlCloudServer, options.port, options.feedUpdatedCallback, feedRec.feedUrl, options.domain, function (err, data) {
				if (err) {
					console.log ("renewFeedNow: err.message == " + err.message + ", feedRec.urlCloudServer == " + feedRec.urlCloudServer + ", feedRec.feedUrl == " + feedRec.feedUrl);
					}
				else {
					console.log ("renewFeedNow: feedRec.feedUrl == " + feedRec.feedUrl);
					}
				feedRec.whenLastCloudRenew = new Date ();
				feedRec.ctCloudRenews++;
				saveFeed (feedRec);
				callback (err, data);
				});
			}
		else {
			const message = "Can't renew the feed because it's not in the database.";
			callback ({message});
			}
		});
	}

function processSubscriptionList (screenname, theList, flDeleteEnabled=true, callback) { //old code -- not doing it this way -- 10/9/23 by DW 
	getUserSubcriptions (screenname, function (err, subs) {
		function deleteFromSubs (feedUrl) {
			var newsubs = new Array (), fldeleted = false;
			subs.forEach (function (item) {
				if (item.feedUrl == feedUrl) {
					fldeleted = true;
					}
				else {
					newsubs.push (item);
					}
				});
			subs = newsubs;
			return (fldeleted); //if true, you don't need to sub
			}
		theList.forEach (function (item) {
			if (!deleteFromSubs (item.xmlUrl)) {
				checkFeedAndItems (item.xmlUrl, function (err, theFeed, feedRec) { //2/3/24 by DW
					addSubscription (screenname, item.xmlUrl, feedRec.feedId, function (err, result) {
						});
					});
				}
			});
		subs.forEach (function (item) { //each of the subscriptions that were not deleted
			if (flDeleteEnabled) {
				deleteSubscription (screenname, item.feedUrl, function (err, result) {
					});
				}
			});
		});
	theList.forEach (function (item) { //3/29/22 by DW
		isFeedInDatabase (item.xmlUrl, function (flInDatabase, feedRec2) {
			if (!flInDatabase) {
				const flNewFeed = true;
				checkFeedAndItems (item.xmlUrl, undefined, flNewFeed);  //5/17/22 by DW
				}
			});
		});
	}


//reading lists -- 10/9/23 by DW
	function createFeedRecordForReadingList (screenname, feedUrl, callback) { //11/28/23 by DW
		isFeedInDatabase (feedUrl, function (flInDatabase, feedRec) {
			if (flInDatabase) { //nothing to do
				callback (); 
				}
			else {
				myConsoleLog ("createFeedRecordForReadingList: feedUrl == " + feedUrl);
				reallysimple.readFeed (feedUrl, function (err, theFeed) {
					if (err) {
						myConsoleLog ("createFeedRecordForReadingList: err.message == " + err.message);
						callback (err);
						}
					else {
						var feedRec = setupNewFeedRec (feedUrl, theFeed);
						feedRec.ctItems = theFeed.items.length; 
						feedRec.whoFirstSubscribed = screenname; 
						feedRec.ctSubs = 1;
						saveFeed (feedRec, function (err) {
							if (err) {
								myConsoleLog ("createFeedRecordForReadingList: err.message == " + err.message);
								callback ();
								}
							else {
								checkFeedAndItems (feedUrl, function () { //12/24/26 by CC -- read the feed and store its items now, don't wait for its turn in the rotation
									callback ();
									});
								}
							});
						}
					});
				}
			});
		}
	function addReadingListFeedsToDatabase (screenname, opmlUrl, callback) { //12/1/23 by DW
		getNodeArrayFromOpml (opmlUrl, function (err, theNodeArray) { //10/25/23 by DW
			if (err) {
				if (callback !== undefined) {
					callback (err);
					}
				}
			else {
				function doNextSub (ix) {
					if (ix < theNodeArray.length) {
						const item = theNodeArray [ix];
						createFeedRecordForReadingList (screenname, item.xmlUrl, function (err) {
							doNextSub (ix + 1);
							});
						}
					else {
						if (callback !== undefined) {
							callback (undefined, theNodeArray);
							}
						}
					}
				doNextSub (0);
				}
			});
		}
	function checkSubsForOneUserAndOneReadingList (screenname, opmlUrl, callback) {
		getSubscriptions (screenname, function (err, theSubscriptions) {
			if (err) {
				callback (err);
				}
			else {
				getReadingList (opmlUrl, function (err, listRec) {
					if (err) {
						callback (err);
						}
					else {
						getNodeArrayFromOpml (opmlUrl, function (err, theNodeArray) { //10/25/23 by DW
							if (err) {
								callback (err);
								}
							else {
								var urlsToSubscribeTo = new Array ();
								function notFindSubscription (feedUrl, opmlUrl) {
									var notfound = true;
									theSubscriptions.forEach (function (item) {
										if ((item.feedUrl == feedUrl) && (item.urlReadingList == opmlUrl)) {
											notfound = false;
											}
										});
									return (notfound);
									}
								function getCategoriesFor (feedUrl) { //10/25/23 by DW
									var categories = undefined;
									theNodeArray.forEach (function (item) {
										if (item.xmlUrl == feedUrl) {
											categories = item.category;
											}
										});
									
									if (categories === undefined) { //11/30/23 by DW
										return (undefined);
										}
									else {
										return ("," + categories + ","); //11/19/23 by DW
										}
									
									}
								listRec.feedUrls.forEach (function (feedUrl) {
									if (notFindSubscription (feedUrl, opmlUrl)) {
										urlsToSubscribeTo.push (feedUrl);
										}
									});
								console.log ("checkSubsForOneUserAndOneReadingList: urlsToSubscribeTo == " + utils.jsonStringify (urlsToSubscribeTo));
								
								function doNextSub (ix) {
									if (ix < urlsToSubscribeTo.length) {
										const theFeedUrl = urlsToSubscribeTo [ix];
										const subRec = {
											listName: screenname, 
											feedUrl: theFeedUrl,
											categories: getCategoriesFor (theFeedUrl),
											whenUpdated: new Date (),
											urlReadingList: opmlUrl
											};
										const sqltext = "replace into subscriptions " + davesql.encodeValues (subRec);
										davesql.runSqltext (sqltext, function (err, result) {
											if (err) {
												myConsoleLog ("checkSubsForOneUserAndOneReadingList: err.message == " + err.message);
												doNextSub (ix + 1);
												}
											else {
												myConsoleLog ("checkSubsForOneUserAndOneReadingList: subscribed " + screenname + " to " + utils.jsonStringify (subRec));
												createFeedRecordForReadingList (screenname, theFeedUrl, function (err) {
													doNextSub (ix + 1);
													});
												}
											});
										}
									else {
										callback (undefined, urlsToSubscribeTo);
										}
									}
								doNextSub (0);
								}
							});
						}
					});
				}
			});
		}
	
	function parseFeedUrls (result) {
		result.forEach (function (item) { //10/23/23 by DW
			try {
				item.feedUrls = JSON.parse (item.feedUrls);
				}
			catch (err) {
				}
			});
		return (result);
		}
	function isReadingListInDatabase (opmlUrl, callback) { //10/9/23 by DW
		const sqltext = "select * from readinglists where opmlUrl = " + davesql.encode (opmlUrl) + ";";
		davesql.runSqltext (sqltext, function (err, result) {
			if (err) {
				callback (false);
				}
			else {
				if (result.length == 0) {
					callback (false);
					}
				else {
					callback (true, result [0]);
					}
				}
			});
		}
	function isUserSubscribedToReadingList (opmlUrl, screenname, callback) { //10/8/23 by DW
		var sqltext = "select * from readinglistsubscriptions where screenname=" + davesql.encode (screenname) + " and opmlUrl=" + davesql.encode (opmlUrl) + ";";
		davesql.runSqltext (sqltext, function (err, result) {
			if (err) {
				callback (false);
				}
			else {
				const jstruct = {
					flSubscribed: false
					}
				if (result.length > 0) {
					jstruct.flSubscribed = true;
					jstruct.theSubscription = result [0];
					}
				callback (undefined, jstruct);
				}
			});
		}
	function addReadingListSubscription (screenname, opmlUrl, callback) { //10/8/23 by DW
		var subsRec = {
			opmlUrl,
			screenname,
			whenCreated: new Date ()
			};
		var sqltext = "replace into readinglistsubscriptions " + davesql.encodeValues (subsRec);
		davesql.runSqltext (sqltext, function (err, result) {
			if (err) {
				callback (err);
				}
			else {
				callback (undefined, subsRec);
				}
			});
		}
	function addReadingListToDatabase (opmlUrl, whoFirstSubscribed, callback) { //10/8/23 by DW
		getOutlineFromOpml (opmlUrl, function (err, theOutline) { //10/12/23 by DW
			if (err) {
				callback (err);
				}
			else {
				var title, description;
				if (theOutline.opml.head !== undefined) {
					title = theOutline.opml.head.title;
					description = theOutline.opml.head.description;
					}
				const listRec = {
					opmlUrl,
					title, description, //10/12/23 by DW
					whenCreated: new Date (),
					whenChecked: new Date (0),
					whoFirstSubscribed, 
					feedUrls: getUrlArrayFromOutline (theOutline) //10/28/23 by DW
					};
				var sqltext = "replace into readinglists " + davesql.encodeValues (listRec) + ";";
				davesql.runSqltext (sqltext, function (err, result) {
					if (err) {
						callback (err);
						}
					else {
						callback (undefined, listRec);
						}
					});
				}
			});
		}
	
	function subscribeToReadingList (screenname, opmlUrl, callback) { //10/8/23 by DW
		isReadingListInDatabase (opmlUrl, function (flInDatabase, listRec) {
			function subscribeUserToReadingList () {
				addReadingListSubscription (screenname, opmlUrl, function (err, theSubscription) {
					if (err) {
						callback (err);
						}
					else {
						callback (undefined, theSubscription);
						addReadingListFeedsToDatabase (screenname, opmlUrl, function (err) {
							if (!err) {
								checkSubsForOneUserAndOneReadingList (screenname, opmlUrl, function (err, urlsToSubscribeTo) { //6/20/24 by DW
									if (err) {
										console.log ("subscribeToReadingList: err.message == " + err.message);
										}
									});
								}
							});
						}
					});
				}
			if (flInDatabase) {
				isUserSubscribedToReadingList (opmlUrl, screenname, function (err, jstruct) {
					if (err) {
						callback (err);
						}
					else {
						if (jstruct.flSubscribed) {
							callback (undefined, listRec, jstruct.theSubscription);
							}
						else {
							subscribeUserToReadingList (); //12/1/23 by DW
							}
						}
					});
				}
			else {
				const whoFirstSubscribed = screenname;
				addReadingListToDatabase (opmlUrl, whoFirstSubscribed, function (err, listRec) {
					if (err) {
						callback (err);
						}
					else {
						subscribeUserToReadingList (); //12/1/23 by DW
						}
					});
				}
			});
		}
	
	function getReadingList (opmlUrl, callback) { //10/8/23 by DW
		const sqltext = "select * from readinglists where opmlurl=" + davesql.encode (opmlUrl) + ";";
		davesql.runSqltext (sqltext, function (err, result) {
			if (err) {
				callback (err);
				}
			else {
				if (result.length == 0) {
					const message = "There is no readling list with that URL.";
					callback ({message});
					}
				else {
					var feedUrls = undefined;
					try {
						feedUrls = JSON.parse (result [0].feedUrls);
						}
					catch (err) {
						const message = "Couldn't parse the feedUrls value for the reading list record.";
						callback ({message});
						}
					
					if (feedUrls !== undefined) {
						const listRec = {
							opmlUrl, 
							title: result [0].title,
							description: result [0].description,
							whenCreated: result [0].whenCreated,
							whenChecked: result [0].whenChecked,
							ctChecks: result [0].ctChecks,
							feedUrls
							}
						callback (undefined, listRec);
						}
					}
				}
			});
		}
	function saveReadingList (listRec, callback) { //10/10/23 by DW
		var sqltext = "replace into readinglists " + davesql.encodeValues (listRec) + ";";
		davesql.runSqltext (sqltext, function (err, result) {
			if (err) {
				callback (err);
				}
			else {
				callback (undefined, listRec);
				}
			});
		}
	function saveReadingListFeedUrls (opmlUrl, feedUrls, callback) { //10/9/23 by DW
		getReadingList (opmlUrl, function (err, listRec) {
			if (err) {
				callback (err);
				}
			else {
				listRec.feedUrls = utils.jsonStringify (feedUrls);
				listRec.whenChecked = new Date ();
				listRec.ctChecks++;
				
				const sqltext = "replace into readinglists " + davesql.encodeValues (listRec) + ";";
				davesql.runSqltext (sqltext, function (err, result) {
					if (err) {
						callback (err);
						}
					else {
						callback (undefined, listRec);
						}
					});
				}
			});
		}
	function getReadingListSubscribers (opmlUrl, callback) { //10/9/23 by DW
		const sqltext = "select screenname from readinglistsubscriptions where opmlUrl = " + davesql.encode (opmlUrl) + ";";
		davesql.runSqltext (sqltext, function (err, result) {
			if (err) {
				callback (err);
				}
			else {
				var subslist = new Array ();
				result.forEach (function (item) {
					subslist.push (item.screenname);
					});
				callback (undefined, subslist);
				}
			});
		}
	function batchSubscribe (urls, users, flSubscribe, urlReadingList, newNodeArray, callback) { //10/9/23 by DW
		
		var cats = new Object ();
		if (newNodeArray !== undefined) {
			newNodeArray.forEach (function (item) {
				if (item.category !== undefined) { //12/14/23 by DW
					cats [item.xmlUrl] = "," + item.category + ",";
					}
				});
			}
		
		var queue = new Array ();
		urls.forEach (function (url) {
			users.forEach (function (user) {
				queue.push ({url, user, fl: flSubscribe});
				});
			});
		
		function getSub (screenname, feedUrl, callback) { //10/10/23 by DW
			const sqltext = "select * from subscriptions where listname = " + davesql.encode (screenname) + " and feedUrl = " + davesql.encode (feedUrl) + " and urlReadingList = " + davesql.encode (urlReadingList) + ";";
			davesql.runSqltext (sqltext, function (err, result) {
				if (err) {
					callback (err);
					}
				else {
					if (result.length == 0) {
						callback (undefined, undefined);
						}
					else {
						callback (undefined, result [0]);
						}
					}
				});
			}
		function addSub (screenname, feedUrl, callback) { //10/10/23 by DW
			getSub (screenname, feedUrl, function (err, subRec) {
				if (err) {
					callback (err);
					}
				else {
					if (subRec === undefined) { //the sub isn't there, create it
						const subRec = {
							listName: screenname, 
							feedUrl,
							categories: cats [feedUrl],
							whenUpdated: new Date (),
							urlReadingList
							};
						const sqltext = "insert into subscriptions " + davesql.encodeValues (subRec);
						davesql.runSqltext (sqltext, function (err, result) {
							if (err) {
								callback (err);
								}
							else {
								myConsoleLog ("batchSubscribe: added subscription, subRec == " + utils.jsonStringify (subRec));
								callback (undefined, subRec);
								}
							});
						}
					else {
						callback (undefined, subRec);
						}
					}
				});
			}
		function deleteSub (screenname, feedUrl, callback) { //10/10/23 by DW
			getSub (screenname, feedUrl, function (err, subRec) {
				if (err) {
					callback (err);
					}
				else {
					if (subRec === undefined) { //the sub isn't there, nothing to do
						callback (undefined, undefined);
						}
					else {
						const sqltext = "delete from subscriptions where listname = " + davesql.encode (screenname) + " and feedUrl = " + davesql.encode (feedUrl) + " and urlReadingList = " + davesql.encode (urlReadingList) + ";";
						davesql.runSqltext (sqltext, function (err, result) {
							if (err) {
								callback (err);
								}
							else {
								myConsoleLog ("batchSubscribe: deleted subscription, screenname == " + screenname + ", feedUrl == " + feedUrl + ", urlReadingList == " + urlReadingList);
								callback (undefined, result [0]);
								}
							});
						}
					}
				});
			}
		
		function doNextSub (ix) {
			if (ix < queue.length) {
				const task = queue [ix];
				if (task.fl) {
					addSub (task.user, task.url, function (err) {
						doNextSub (ix + 1);
						});
					}
				else {
					deleteSub (task.user, task.url, function (err) {
						doNextSub (ix + 1);
						});
					}
				}
			else {
				callback ();
				}
			}
		doNextSub (0);
		}
	function getReadingListSubscriptions (screenname, callback) { //10/13/23 by DW
		const sqltext = "select s.opmlUrl, s.whenCreated, r.title, r.description, r.ctChecks, r.whenChecked, r.whoFirstSubscribed, r.feedUrls from readinglistsubscriptions as s, readinglists as r where s.opmlUrl = r.opmlUrl and s.screenname = " + davesql.encode (screenname) + ";";
		davesql.runSqltext (sqltext, function (err, result) {
			if (err) {
				callback (err);
				}
			else {
				result = removeNullValues (result);
				result = parseFeedUrls (result);
				callback (undefined, result);
				}
			});
		}
	function getReadingListsInfo (jsontext, callback) { //10/19/23 by DW
		var theList, flerror = false;
		try {
			theList = JSON.parse (jsontext);
			}
		catch (err) {
			callback (err);
			flerror = true;
			}
		if (!flerror) {
			function getWhereClause () {
				var listtext = "";
				theList.forEach (function (url) {
					if (listtext.length > 0) {
						listtext += ",";
						}
					listtext += davesql.encode (url);
					});
				return ("opmlUrl in (" + listtext + ")");
				}
			const sqltext = "select * from readinglists where " + getWhereClause () + ";";
			davesql.runSqltext (sqltext, function (err, result) {
				if (err) {
					callback (err);
					}
				else {
					result = removeNullValues (result);
					result = parseFeedUrls (result);
					callback (undefined, result);
					}
				});
			}
		}
	function deleteFeedSubscriptionsFromReadingList (screenname, opmlUrl, callback) { //10/13/23 by DW
		const sqltext = "delete from subscriptions where listname = " + davesql.encode (screenname) + " and urlReadingList = " + davesql.encode (opmlUrl) + ";";
		davesql.runSqltext (sqltext, function (err, result) {
			if (err) {
				callback (err);
				}
			else {
				callback (undefined, result);
				}
			});
		}
	function deleteReadingListSubscription (screenname, opmlUrl, callback) { //10/13/23 by DW
		const sqltext = "delete from readinglistsubscriptions where screenname = " + davesql.encode (screenname) + " and opmlUrl = " + davesql.encode (opmlUrl) + ";";
		davesql.runSqltext (sqltext, function (err, result) {
			if (err) {
				callback (err);
				}
			else {
				deleteFeedSubscriptionsFromReadingList (screenname, opmlUrl, function (err, result) {
					if (err) {
						callback (err);
						}
					else {
						callback (undefined, result);
						}
					});
				}
			});
		}
	function getReadingListFollowers (opmlUrl, callback) { //10/28/23 by DW
		const sqltext = "select * from readinglistsubscriptions where opmlUrl=" + davesql.encode (opmlUrl) + ";";
		davesql.runSqltext (sqltext, function (err, result) {
			if (err) {
				callback (err);
				}
			else {
				callback (undefined, result);
				}
			});
		}
	function checkReadingList (opmlUrl, callback) { //10/8/23 by DW
		myConsoleLog ("checkReadingList: opmlUrl == " + opmlUrl + ", hello");
		function addFeedsIfNecessary (urlsToCheck, callback) {
			var ixNext = 0, ctInFlight = 0, ctDone = 0;
			const maxConcurrent = config.maxConcurrentFeedChecks;
			const ctTotalFeeds = urlsToCheck.length;
			if (ctTotalFeeds > 0) {
				function startMore () {
					while ((ctInFlight < maxConcurrent) && (ixNext < ctTotalFeeds)) {
						const ix = ixNext++;
						ctInFlight++;
						myConsoleLog ("addFeedsIfNecessary: urlsToCheck [ix] == " + urlsToCheck [ix]);
						addFeedIfNecessary (urlsToCheck [ix], function (err) { //6/28/24 by DW
							ctInFlight--;
							ctDone++;
							if (ctDone === ctTotalFeeds) {
								callback ();
								}
							else {
								startMore ();
								}
							});
						}
					}
				startMore ();
				}
			else {
				callback ();
				}
			}
		function getTwoArrays (callback) {
			getReadingList (opmlUrl, function (err, listRec) {
				if (err) {
					callback (err);
					}
				else {
					getNodeArrayFromOpml (opmlUrl, function (err, newNodeArray, theOutline) {
						if (err) {
							callback (err);
							}
						else {
							callback (err, listRec.feedUrls, newNodeArray);
							}
						});
					}
				});
			}
		getTwoArrays (function (err, oldlist, newNodeArray) {
			if (err) {
				myConsoleLog ("checkReadingList: err.message == " + err.message);
				callback (err);
				}
			else {
				var newlist = new Array ();
				newNodeArray.forEach (function (item) {
					newlist.push (item.xmlUrl);
					});
				
				function isUrlInArray (url, theArray) {
					var flfound = false;
					theArray.forEach (function (item) {
						if (item == url) {
							flfound = true;
							}
						});
					return (flfound);
					}
				
				var urlsToRemove = [];
				oldlist.forEach (function (item) {
					if (!isUrlInArray (item, newlist)) {
						urlsToRemove.push (item);
						}
					});
				
				var urlsToAdd = [];
				newlist.forEach (function (item) {
					if (!isUrlInArray (item, oldlist)) {
						urlsToAdd.push (item);
						}
					});
				
				if (urlsToAdd.length > 0) {
					myConsoleLog ("checkReadingList: urlsToAdd == " + utils.jsonStringify (urlsToAdd));
					}
				if (urlsToRemove.length > 0) {
					myConsoleLog ("checkReadingList: urlsToRemove == " + utils.jsonStringify (urlsToRemove));
					}
				
				getReadingListSubscribers (opmlUrl, function (err, usersList) {
					if (err) {
						callback (err);
						}
					else {
						addFeedsIfNecessary (urlsToAdd, function () {
							batchSubscribe (urlsToAdd, usersList, true, opmlUrl, newNodeArray, function (err) {
								batchSubscribe (urlsToRemove, usersList, false, opmlUrl, undefined, function (err) {
									saveReadingListFeedUrls (opmlUrl, newlist, callback);
									});
								});
							});
						}
					});
				}
			});
		}
	function checkNextReadingListfReady (callback) { //10/10/23 by DW
		function updateReadingListMetadata (opmlUrl, callback) {
			getOutlineFromOpml (opmlUrl, function (err, theOutline) {
				if (err) {
					callback (err);
					}
				else {
					var title, description;
					if (theOutline.opml.head !== undefined) {
						const title = theOutline.opml.head.title;
						const description = theOutline.opml.head.description;
						
						var urlCloudServer = theOutline.opml.head ["source:cloud"]; //8/1/26 by CC
						if (urlCloudServer === undefined) {
							urlCloudServer = "";
							}
						const sqltext = "update readinglists set title = " + davesql.encode (title) + ", description = " + davesql.encode (description) + ", urlCloudServer = " + davesql.encode (urlCloudServer) + " where opmlUrl = " + davesql.encode (opmlUrl); 
						davesql.runSqltext (sqltext, function (err, result) {
							if (err) {
								callback (err);
								}
							else {
								callback ();
								}
							});
						}
					}
				});
			}
		function findLeastRecentlyCheckedReadingList (callback) { 
			const sqltext = "select * from readinglists order by whenChecked asc limit 1;";
			davesql.runSqltext (sqltext, function (err, result) {
				if (err) {
					callback (err);
					}
				else {
					if (result.length > 0) {
						callback (undefined, result [0]);
						}
					else {
						callback (undefined, undefined);
						}
					}
				});
			}
		findLeastRecentlyCheckedReadingList (function (err, listRec) {
			if (!err) {
				if (listRec !== undefined) {
					if (utils.secondsSince (listRec.whenChecked) > config.minSecsBetwIndividualReadingListCheck) {
						listRec.whenChecked = new Date (); //8/31/22 by DW
						saveReadingList (listRec, function (err) {
							if (err) {
								callback (err);
								}
							else {
								checkReadingList (listRec.opmlUrl, function (err) {
									updateReadingListMetadata (listRec.opmlUrl, function (err) { //10/12/23 by DW
										if (callback !== undefined) {
											callback (err);
											}
										});
									});
								}
							});
						}
					}
				}
			});
		}
	
//rivers -- 10/24/25 by DW
	var riverCache = new Object (); //8/22/22 by DW
	
	var riverBuildLog = new Array (); //10/10/22 by DW
	var flRiverBuildLogChanged = false;
	
	function startBuildLog () { //10/10/22 by DW
		if (config.flRiverBuildLogEnabled) {
			var f = config.riverBuildLogFolder + utils.getDatePath (undefined, false) + ".json";
			fs.readFile (f, function (err, jsontext) {
				if (!err) {
					try {
						riverBuildLog = JSON.parse (jsontext);
						}
					catch (err) {
						}
					}
				});
			}
		}
	function addToRiverBuildLog (whenstart, sqltext) {
		if (config.flRiverBuildLogEnabled) {
			riverBuildLog.unshift ({
				when: whenstart.toLocaleTimeString (), 
				ctSecs: utils.secondsSince (whenstart),
				sqltext
				});
			flRiverBuildLogChanged = true;
			}
		}
	function getCurrentRiverBuildLog (callback) {
		callback (undefined, utils.jsonStringify (riverBuildLog));
		}
	function saveCurrentBuildLog () {
		if (config.flRiverBuildLogEnabled) {
			var f = config.riverBuildLogFolder + utils.getDatePath (undefined, false) + ".json";
			utils.sureFilePath (f, function () {
				fs.writeFile (f, utils.jsonStringify (riverBuildLog), function (err) {
					});
				});
			}
		}
	
	function addToRiverCache (cachekey, feedUrlList, theRiver) { //9/15/22 by DW
		if (config.flUseRiverCache) { 
			myConsoleLog ("addToRiverCache: cachekey == " + cachekey); //10/3/23 by DW
			riverCache [cachekey] = {
				feedUrlList, 
				river: theRiver,
				when: new Date ()
				};
			}
		}
	function clearCachedRivers (feedUrl) { //8/22/22 by DW
		function logit () { //10/3/23 by DW
			myConsoleLog ("clearCachedRivers: deleting cache for the river whose key is " + cachekey + ". feedUrl == " + feedUrl);
			}
		for (var cachekey in riverCache) {
			var feedUrlList = riverCache [cachekey].feedUrlList;
			if (feedUrlList === undefined) { //the "everything" river -- 10/14/22 by DW
				logit (); //10/3/23 by DW
				delete riverCache [cachekey];
				}
			else {
				for (var i = 0; i < feedUrlList.length; i++) {
					if (feedUrlList [i] == feedUrl) {
						logit (); //10/3/23 by DW
						delete riverCache [cachekey];
						break;
						}
					}
				}
			}
		}
	function clearOldCachedRivers () { //9/15/22 by DW
		for (var cachekey in riverCache) {
			if (utils.secondsSince (riverCache [cachekey].when) > config.ctSecsLifeRiverCache) {
				myConsoleLog ("clearOldCachedRivers: deleting cache for the river whose key is " + cachekey); //10/3/23 by DW
				delete riverCache [cachekey];
				}
			}
		}
	
	function getListOfFeedIds (theSubscriptions) { //2/3/24 by DW
		var theList = new Array ();
		theSubscriptions.forEach (function (sub) {
			if (config.flFeedsHaveIds && config.flCanUseFeedIds) {
				theList.push (sub.feedId);
				}
			else {
				theList.push (sub.feedUrl);
				}
			});
		return (theList);
		}
	function isFeedInRiver (feedUrl, cachekey, callback) { //2/1/23 by DW
		var flInRiver = false;
		if (riverCache [cachekey] !== undefined) {
			var feedUrlList = riverCache [urlOpml].feedUrlList;
			if (feedUrlList !== undefined) {
				feedUrlList.forEach (function (url) {
					if (url == feedUrl) {
						flInRiver = true;
						}
					});
				}
			}
		callback (undefined, flInRiver);
		}
	
	function getRiverFromCategory (screenname, catname, callback) {
		const cachekey = "category:" + screenname + "/" + catname, whenstart = new Date ();
		function getTheFeeds (screenname, catname, callback) {
			const catnameparam = davesql.encode ("%," + catname + ",%"); //11/21/23 by DW
			const sqltext =  "select * from subscriptions where listname=" + davesql.encode (screenname) + " and categories like " + catnameparam + ";";
			davesql.runSqltext (sqltext, function (err, result) {
				if (err) {
					callback (err);
					}
				else {
					callback (undefined, result);
					}
				});
			}
		if (riverCache [cachekey] !== undefined) { //serve from cache
			myConsoleLog ("getRiverFromCategory (serving from cache): cachekey == " + cachekey);
			callback (undefined, riverCache [cachekey].river);
			}
		else {
			getTheFeeds (screenname, catname, function (err, theSubscriptions) {
				if (err) {
					callback (err);
					}
				else {
					const feedUrlList = getListOfFeedIds (theSubscriptions);
					if (feedUrlList.length == 0) {
						let message = "Can't get the river because there are no feeds in the \"" + catname + "\" category";
						callback ({message});
						}
					else {
						const metadata = {cachekey, feedUrlList}; //2/1/23 by DW
						getRiver2 (feedUrlList, undefined, function (err, river) {
							if (!err) {
								addToRiverCache (cachekey, feedUrlList, river); //9/15/22 by DW
								}
							myConsoleLog ("getRiverFromCategory: cachekey == " + cachekey + ", " + utils.secondsSince (whenstart) + " secs.");
							callback (err, river);
							}, metadata);
						}
					}
				});
			}
		}
	function getRiverFromHotlist (callback) { //10/15/22 by DW
		const cachekey = "hotlist";
		if (riverCache [cachekey] !== undefined) { //serve from cache
			callback (undefined, riverCache [cachekey].river);
			}
		else {
			getHotlist (function (err, theHotlist) {
				if (err) {
					callback (err);
					}
				else {
					var feedUrlList = new Array ();
					theHotlist.forEach (function (item) {
						feedUrlList.push (item.feedUrl);
						});
					if (feedUrlList.length == 0) {
						let message = "Can't get the river because there are no feeds in the hotlist.";
						callback ({message});
						}
					else {
						const metadata = {cachekey, feedUrlList}; //2/1/23 by DW
						getRiver2 (feedUrlList, undefined, function (err, river) {
							if (!err) {
								addToRiverCache (cachekey, feedUrlList, river); 
								}
							callback (err, river);
							}, metadata);
						}
					}
				});
			}
		}
	function getRiverFromUserFeeds (callback) { //12/3/22 by DW
		const cachekey = "userfeeds";
		function notBlockedUser (feedUrl) { //12/9/22 by DW
			var flblocked = false;
			config.blockedUsers.forEach (function (screenname) {
				if (utils.endsWith (feedUrl, screenname)) {
					flblocked = true;
					}
				});
			return (!flblocked);
			}
		if (riverCache [cachekey] !== undefined) { //serve from cache
			callback (undefined, riverCache [cachekey].river);
			}
		else {
			const sqltext = "select feedUrl from feeds where feedurl like '" + config.urlForFeeds + "%'"; //1/13/23 by DW
			davesql.runSqltext (sqltext, function (err, result) {
				if (err) {
					callback (err);
					}
				else {
					var feedUrlList = new Array ();
					result.forEach (function (item) {
						if (notBlockedUser (item.feedUrl)) { //12/9/22 by DW
							feedUrlList.push (item.feedUrl);
							}
						});
					if (feedUrlList.length == 0) {
						let message = "Can't get the river because there are no users with feeds in the database."; //not likely! ;-)
						callback ({message});
						}
					else {
						const metadata = {cachekey, feedUrlList}; //2/1/23 by DW
						getRiver2 (feedUrlList, undefined, function (err, river) {
							if (!err) {
								addToRiverCache (cachekey, feedUrlList, river); 
								}
							callback (err, river);
							}, metadata);
						}
					}
				});
			}
		}
	function getRiverFromEverything (callback) { //10/14/22 by DW
		const cachekey = "everything";
		if (riverCache [cachekey] !== undefined) { //serve from cache
			callback (undefined, riverCache [cachekey].river);
			}
		else {
			const metadata = {cachekey: "everything"}; //2/1/23 by DW
			getRiver2 (undefined, undefined, function (err, river) {
				if (!err) {
					addToRiverCache (cachekey, undefined, river); 
					}
				callback (err, river);
				}, metadata);
			}
		}
	function getRiverFromScreenname (screenname, callback) { //4/25/23 by DW
		const cachekey = "screenname:" + screenname, whenstart = new Date ();
		function getTheFeeds (screenname, callback) {
			const sqltext =  "select * from subscriptions where listname=" + davesql.encode (screenname) + ";";
			davesql.runSqltext (sqltext, function (err, result) {
				if (err) {
					callback (err);
					}
				else {
					callback (undefined, result);
					}
				});
			}
		if (riverCache [cachekey] !== undefined) { //serve from cache
			myConsoleLog ("getRiverFromScreenname (serving from cache): cachekey == " + cachekey);
			callback (undefined, riverCache [cachekey].river);
			}
		else {
			getTheFeeds (screenname, function (err, theSubscriptions) {
				if (err) {
					callback (err);
					}
				else {
					var feedUrlList = new Array ();
					theSubscriptions.forEach (function (sub) {
						feedUrlList.push (sub.feedUrl);
						});
					if (feedUrlList.length == 0) {
						let message = "Can't get the river because the user \"" + screenname + "\" isn't subscribed to any feeds.";
						callback ({message});
						}
					else {
						const metadata = {cachekey, feedUrlList}; //2/1/23 by DW
						getRiver2 (feedUrlList, undefined, function (err, river) {
							if (!err) {
								addToRiverCache (cachekey, feedUrlList, river); //9/15/22 by DW
								}
							myConsoleLog ("getRiverFromCategory: cachekey == " + cachekey + ", " + utils.secondsSince (whenstart) + " secs.");
							callback (err, river);
							}, metadata);
						}
					}
				});
			}
		}
	
	function getRiverFromReadingList (opmlUrl, callback) { //11/12/23 by DW
		isReadingListInDatabase (opmlUrl, function (flInDatabase, listRec) {
			if (flInDatabase) {
				getRiverFromList (listRec.feedUrls, callback);
				}
			else {
				const message = "Can't get river from the reading list because it isn't in our database.";
				callback ({message});
				}
			});
		}
	function getRiverFromList (jsontext, callback) {
		var feedUrlList;
		try {
			feedUrlList = JSON.parse (jsontext);
			}
		catch (err) {
			callback (err);
			return; //2/1/23 by DW
			}
		const metadata = {cachekey: ""}; //2/1/23 by DW
		getRiver2 (feedUrlList, undefined, callback, metadata);
		}
	function getRiverFromOpml (urlOpml, callback) { //8/21/22 by DW
		const whenstart = new Date ();
		if (riverCache [urlOpml] !== undefined) { //serve from cache
			myConsoleLog ("getRiverFromOpml (serving from cache): urlOpml == " + urlOpml + ", " + utils.secondsSince (whenstart) + " secs.");
			callback (undefined, riverCache [urlOpml].river);
			}
		else {
			getOutlineFromOpml (urlOpml, function (err, theOutline) {
				if (err) {
					callback (err);
					}
				else {
					const metadata = {cachekey: urlOpml}; //2/1/23 by DW
					var feedUrlList = new Array ();
					opml.visitAll (theOutline, function (node) {
						if (notComment (node)) {
							if (node.type == "rss") {
								if (node.xmlUrl !== undefined) {
									feedUrlList.push (node.xmlUrl);
									}
								}
							}
						return (true); //keep visiting
						});
					metadata.feedUrlList = feedUrlList; 
					getRiver2 (feedUrlList, undefined, function (err, river) {
						if (!err) {
							addToRiverCache (urlOpml, feedUrlList, river); //9/15/22 by DW
							}
						myConsoleLog ("getRiverFromOpml: urlOpml == " + urlOpml + ", " + utils.secondsSince (whenstart) + " secs.");
						callback (err, river);
						}, metadata);
					}
				});
			}
		}
	
	function getRiver2 (feedUrl, screenname, callback, metadata=undefined) {
		const whenstart = new Date ();
		var sizeUrlList = undefined; //5/8/26 by DW
		
		function sortRiver (theFlatArray) {
			var titles = new Object (), ctDuplicatesSkipped = 0;
			var theRiver = {
				feeds: new Array ()
				};
			var lastFeedUrl = undefined, itemsForThisFeed;
			theFlatArray.forEach (function (item) {
				var flskip = false;
				if (config.flSkipDuplicateTitles) {
					function checkForNull (value) {
						if (value == null) {
							value = "";
							}
						return (value);
						}
					var reducedtitle = utils.trimWhitespace (utils.stringLower (checkForNull (item.title)));
					if (reducedtitle.length > 0) {
						if (titles [reducedtitle] !== undefined) { //duplicate
							ctDuplicatesSkipped++;
							titles [reducedtitle]++;
							flskip = true;
							}
						else {
							titles [reducedtitle] = 1;
							}
						}
					}
				if (!flskip) {
					if (item.feedUrl !== lastFeedUrl) {
						itemsForThisFeed = {
							feedUrl: item.feedUrl,
							whenReceived: item.whenReceived, //8/26/22 by DW
							items: new Array ()
							};
						theRiver.feeds.push (itemsForThisFeed);
						lastFeedUrl = item.feedUrl;
						}
					itemsForThisFeed.items.push (item);
					}
				});
			
			
			return (theRiver);
			}
		
		function getSqlForListofUrls (urlList) { //10/24/25 by DW
			urlList = removeArrayDuplicates (urlList); 
			sizeUrlList = urlList.length; //5/8/26 by DW -- for debugging
			const firstUrlInList = davesql.encode (urlList [0]);
			var restOfList = "";
			for (var i = 1; i < urlList.length; i++) {
				restOfList += "UNION ALL SELECT " + davesql.encode (urlList [i]) + "\n";
				}
			var feedsTable = "SELECT " + firstUrlInList + " AS feedUrl\n" + restOfList; //12/19/26 by CC -- the list of feeds as a table to join with, in the form MySQL gets
			if (flUseSqlite () && (urlList.length > 0)) { //12/19/26 by CC -- SQLite refuses more than 500 SELECTs joined by UNION ALL, so it gets the list as VALUES, which has no such limit
				var valuesList = "";
				urlList.forEach (function (url) {
					if (valuesList.length > 0) {
						valuesList += ", ";
						}
					valuesList += "(" + davesql.encode (url) + ")";
					});
				feedsTable = "SELECT column1 AS feedUrl FROM (VALUES " + valuesList + ")"; //column1 is the name SQLite gives the one column of a VALUES list
				}
			const indexHint = ((urlList.length >= config.minFeedsForForceIndex) && (!flUseSqlite ())) ? "FORCE INDEX (itemsIndex2)" : ""; //10/23/26 by CC
			sqltext = `
				SELECT i.*
				
				FROM items i ${indexHint}
				
				JOIN (
					${feedsTable}
					) 
				AS feeds ON feeds.feedUrl = i.feedUrl
				WHERE i.flDeleted = 0
				ORDER BY i.pubDate DESC
				LIMIT ${config.maxRiverItems};
				`
			return (sqltext);
			}
		function getSqlForEverythingRiver () { //10/25/25 by DW
			const indexHint = (flUseSqlite ()) ? "" : "FORCE INDEX (itemsIndex2)"; //10/23/26 by CC
			sqltext = `
				SELECT i.*
				FROM items i ${indexHint}
				WHERE i.flDeleted = 0
				ORDER BY i.pubDate DESC
				LIMIT ${config.maxRiverItems};
				`
			return (sqltext);
			}
		
		var sqltext = "", flRunSql = true;
		if (typeof feedUrl == "string") { //10/27/25 by DW
			feedUrl = [feedUrl];
			}
		if (Array.isArray (feedUrl)) { //it's a list of feed urls
			sqltext = getSqlForListofUrls (feedUrl);
			}
		else {
			if ((feedUrl === undefined) && (screenname=== undefined)) { //from everything
				sqltext = getSqlForEverythingRiver (feedUrl);
				}
			else {
				if (callback !== undefined) {
					const message = "Can't get the river because we were expecting a list of feeds.";
					callback ({message});
					}
				flRunSql = false;
				}
			}
		if (flRunSql) {
			davesql.runSqltext (sqltext, function (err, result) {
				if (err) {
					if (callback !== undefined) {
						callback (err);
						}
					}
				else {
					addToRiverBuildLog (whenstart, sqltext);
					
					if (sizeUrlList !== undefined) { //5/8/26 by DW
						console.log ("getRiver2: " + utils.secondsSince (whenstart) + " secs, " + sizeUrlList + " urls in the feed list.");
						}
					
					if (callback !== undefined) {
						let jstruct = sortRiver (convertItemList (result));
						jstruct.metadata = metadata; //2/1/23 by DW
						let jsontext = utils.jsonStringify (jstruct);
						callback (undefined, jsontext);
						}
					}
				});
			}
		}

function deleteOldItems (ctDaysCutoff, callback) { //11/23/25 by DW
	const whenstart = new Date ();
	const whenCutoff = new Date (Date.now () - (ctDaysCutoff * 24 * 60 * 60 * 1000)); //10/23/26 by CC
	const sqltext = "delete from items where whenCreated < " + davesql.encode (whenCutoff) + ";";
	console.log ("deleteOldItems: sqltext == " + sqltext);
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			if (callback !== undefined) {
				callback (err);
				}
			}
		else {
			if (callback !== undefined) {
				const ctItemsDeleted = result.affectedRows;
				callback (undefined, ctItemsDeleted);
				}
			}
		});
	}
function nightlyDeleteItems () { //11/23/25 by DW
	if (config.flDeleteOldItems) { //11/22/25 by DW
		console.log (nowstring () + ": nightlyDeleteItems starting.");
		const whenstart = new Date ();
		deleteOldItems (config.ctDaysToKeep, function (err, ctDeleted) {
			if (err) {
				console.log (nowstring ()  + ": nightlyDeleteItems: err.message == " + err.message);
				}
			else {
				console.log (nowstring ()  + ": nightlyDeleteItems: ctDeleted == " + ctDeleted + ", in " + utils.secondsSince (whenstart) + " secs.");
				}
			});
		}
	}

function getRecentPosts (feedUrl, ctPosts, callback) { //12/11/25 by DW
	ctPosts = (ctPosts === undefined) ? 50 : ctPosts;
	ctPosts = Number (ctPosts); //12/23/26 by CC -- it comes from the url, only a number can go into the query
	if (isNaN (ctPosts)) {
		ctPosts = 50;
		}
	const sqltext = "select * from items where feedurl = " + davesql.encode (feedUrl) + " order by whenCreated desc limit " + ctPosts + ";";
	console.log ("getRecentPosts: sqltext = " + sqltext);
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			const theList = convertItemList (result);
			callback (undefined, theList);
			}
		});
	}
function getItemFromFeed (feedUrl, guid, callback) { //2/19/26 by DW
	const sqltext = "select * from items where feedUrl = " + davesql.encode (feedUrl) + " and guid = " + davesql.encode (guid) + " and flDeleted = 0 limit 1";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			if (result.length == 0) {
				const message = "Can't find an item in that feed with that guid value.";
				callback ({message});
				}
			else {
				callback (undefined, convertDatabaseItem (result [0]));
				}
			}
		});
	}

function exportDatabase (f, callback) { //10/23/26 by CC
	const theTables = ["feeds", "items", "subscriptions", "users", "likes", "readinglists", "readinglistsubscriptions", "staticfiles"]; //not pendingConfirmations, they expire
	const jstruct = new Object ();
	var ixTable = 0;
	function nextTable () {
		if (ixTable >= theTables.length) {
			fs.writeFile (f, utils.jsonStringify (jstruct), function (err) {
				if (err) {
					callback (err);
					}
				else {
					callback (undefined, jstruct);
					}
				});
			}
		else {
			const tableName = theTables [ixTable++];
			davesql.runSqltext ("select * from " + tableName + ";", function (err, result) {
				if (err) {
					callback (err);
					}
				else {
					jstruct [tableName] = result;
					nextTable ();
					}
				});
			}
		}
	nextTable ();
	}
function importDatabase (f, callback) { //10/23/26 by CC
	function convertRow (row) {
		for (var x in row) {
			if (row [x] === null) {
				delete row [x];
				}
			else {
				if ((utils.beginsWith (x, "when")) || (x == "pubDate") || (x == "lastBuildDate")) {
					row [x] = davesql.formatDateTime (row [x]);
					}
				}
			}
		}
	fs.readFile (f, "utf8", function (err, filetext) {
		if (err) {
			callback (err);
			}
		else {
			var jstruct;
			try {
				jstruct = JSON.parse (filetext);
				}
			catch (err) {
				callback (err);
				return;
				}
			const theTables = ["feeds", "items", "subscriptions", "users", "likes", "readinglists", "readinglistsubscriptions", "staticfiles"]; //not pendingConfirmations, they expire
			var ixTable = 0, ctRows = 0;
			function nextTable () {
				if (ixTable >= theTables.length) {
					callback (undefined, {ctRows});
					}
				else {
					const tableName = theTables [ixTable++];
					const theRows = jstruct [tableName];
					if ((theRows === undefined) || (theRows.length === 0)) {
						nextTable ();
						}
					else {
						var ixRow = 0;
						function nextRow () {
							if (ixRow >= theRows.length) {
								nextTable ();
								}
							else {
								const row = theRows [ixRow++];
								convertRow (row);
								davesql.runSqltext ("insert into " + tableName + " " + davesql.encodeValues (row), function (err) {
									if (err) {
										callback (err);
										}
									else {
										ctRows++;
										nextRow ();
										}
									});
								}
							}
						nextRow ();
						}
					}
				}
			nextTable ();
			}
		});
	}
function renameUser (oldName, newName, callback) { //10/25/26 by CC
	function isLegalName (name) {
		if (name.length == 0) {
			return (false);
			}
		for (var i = 0; i < name.length; i++) {
			const ch = name [i];
			if (!(utils.isAlpha (ch) || utils.isNumeric (ch) || (ch == "_"))) {
				return (false);
				}
			}
		return (true);
		}
	function renameInLikes (callback) { //the likes string on an item is the names of everyone who liked it, comma-separated
		const sqltext = "select id, likes from items where likes like " + davesql.encode ("%" + oldName + "%") + ";";
		davesql.runSqltext (sqltext, function (err, result) {
			if (err) {
				callback (err);
				return;
				}
			var ixItem = 0;
			function nextItem () {
				if (ixItem >= result.length) {
					callback (undefined);
					}
				else {
					const itemRec = result [ixItem++];
					var flChanged = false;
					const likesArray = convertLikesToArray (itemRec.likes);
					likesArray.forEach (function (name, ix) {
						if (name.toLowerCase () == oldName.toLowerCase ()) {
							likesArray [ix] = newName;
							flChanged = true;
							}
						});
					if (flChanged) {
						const sqltext = "update items set likes = " + davesql.encode (convertLikesarrayToString (likesArray)) + " where id = " + davesql.encode (itemRec.id) + ";";
						davesql.runSqltext (sqltext, function (err) {
							if (err) {
								callback (err);
								}
							else {
								nextItem ();
								}
							});
						}
					else {
						nextItem ();
						}
					}
				}
			nextItem ();
			});
		}
	if (!isLegalName (newName)) {
		const message = "Can't rename the user to \"" + newName + "\" because only letters, numbers and underscores are allowed in names.";
		callback ({message});
		return;
		}
	findUserWithScreenname (newName, function (flInDatabase) {
		if (flInDatabase && (newName.toLowerCase () != oldName.toLowerCase ())) {
			const message = "Can't rename the user to \"" + newName + "\" because there already is a user with that name.";
			callback ({message});
			return;
			}
		const theStatements = [
		"update users set screenname = " + davesql.encode (newName) + " where screenname = " + davesql.encode (oldName) + ";",
		"update subscriptions set listName = " + davesql.encode (newName) + " where listName = " + davesql.encode (oldName) + ";",
		"update likes set listName = " + davesql.encode (newName) + " where listName = " + davesql.encode (oldName) + ";",
		"update readinglistsubscriptions set screenname = " + davesql.encode (newName) + " where screenname = " + davesql.encode (oldName) + ";",
		"update staticfiles set screenname = " + davesql.encode (newName) + " where screenname = " + davesql.encode (oldName) + ";"
		];
		var ixStatement = 0;
		function nextStatement () {
			if (ixStatement >= theStatements.length) {
				renameInLikes (function (err) {
					if (err) {
						callback (err);
						}
					else {
						callback (undefined, {screenname: newName});
						}
					});
				}
			else {
				davesql.runSqltext (theStatements [ixStatement++], function (err) {
					if (err) {
						callback (err);
						}
					else {
						nextStatement ();
						}
					});
				}
			}
		nextStatement ();
		});
	}
function getDatabaseStats (callback) { //10/25/26 by CC
	const stats = new Object ();
	function convertDate (d) {
		if ((d === undefined) || (d == null)) {
			return (undefined);
			}
		return (new Date (d).toUTCString ());
		}
	function getSize (callback) {
		if (flUseSqlite ()) {
			try {
				var theSize = 0; //the database is three files while the server runs: the file, its -wal and its -shm
				["", "-wal", "-shm"].forEach (function (suffix) {
					if (fs.existsSync (config.database.databaseFilePath + suffix)) {
						theSize += fs.statSync (config.database.databaseFilePath + suffix).size;
						}
					});
				callback (theSize);
				}
			catch (err) {
				callback (undefined);
				}
			}
		else {
			davesql.runSqltext ("select sum (data_length + index_length) as theSize from information_schema.tables where table_schema = database ();", function (err, result) {
				callback ((err || (result.length == 0)) ? undefined : Number (result [0].theSize));
				});
			}
		}
	function getCount (tableName, callback) {
		davesql.runSqltext ("select count (*) as theCount from " + tableName + ";", function (err, result) {
			callback ((err) ? undefined : result [0].theCount);
			});
		}
	getSize (function (databaseSize) {
		stats.databaseSize = databaseSize;
		getCount ("feeds", function (ctFeeds) {
			stats.ctFeeds = ctFeeds;
			getCount ("items", function (ctItems) {
				stats.ctItems = ctItems;
				davesql.runSqltext ("select feedUrl, title, whenChecked from feeds order by whenChecked desc limit 1;", function (err, result) {
					if (!err && (result.length > 0)) {
						stats.lastFeedChecked = {feedUrl: result [0].feedUrl, title: result [0].title, whenChecked: convertDate (result [0].whenChecked)};
						}
					davesql.runSqltext ("select i.feedUrl, f.title, i.whenCreated from items i left join feeds f on f.feedUrl = i.feedUrl order by i.whenCreated desc limit 1;", function (err, result) {
						if (!err && (result.length > 0)) {
							stats.lastFeedWithNewItem = {feedUrl: result [0].feedUrl, title: result [0].title, whenReceived: convertDate (result [0].whenCreated)};
							}
						callback (undefined, stats);
						});
					});
				});
			});
		});
	}
function flUseSqlite () { //10/23/26 by CC
	if (config.database === undefined) {
		return (false);
		}
	return (utils.getBoolean (config.database.flUseSqlite));
	}
function convertNewsProduct (productRec) { //11/1/26 by CC -- a row of the newsproducts table to the record the API and the dialog use
	function getString (val) {
		return ((val === undefined) || (val === null)) ? "" : val.toString ();
		}
	function convertDate (val) {
		return ((val === undefined) || (val === null)) ? undefined : new Date (val).toUTCString ();
		}
	var theTabs = new Array ();
	try {
		theTabs = JSON.parse (productRec.tabs);
		}
	catch (err) {
		theTabs = new Array ();
		}
	const apiRec = {
		id: productRec.id,
		screenname: productRec.screenname,
		name: productRec.name,
		title: getString (productRec.title),
		description: getString (productRec.description),
		image: getString (productRec.image),
		tabs: theTabs,
		style: getString (productRec.style),
		script: getString (productRec.script),
		flPrivate: (Number (productRec.flPrivate) === 1),
		whenCreated: convertDate (productRec.whenCreated),
		whenUpdated: convertDate (productRec.whenUpdated),
		whenRendered: convertDate (productRec.whenRendered),
		idLastItem: (productRec.idLastItem === null) ? 0 : Number (productRec.idLastItem),
		urlPublic: ((productRec.urlPublic === null) || (productRec.urlPublic === undefined)) ? undefined : productRec.urlPublic
		};
	return (apiRec);
	}
function getUserNewsProducts (screenname, callback) { //11/1/26 by CC
	const sqltext = "select * from newsproducts where screenname = " + davesql.encode (screenname) + " order by name;";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			const theProducts = new Array ();
			result.forEach (function (productRec) {
				theProducts.push (convertNewsProduct (productRec));
				});
			callback (undefined, theProducts);
			}
		});
	}
function getAllNewsProducts (callback) { //11/1/26 by CC -- every product on this server, for the re-render check
	const sqltext = "select * from newsproducts order by screenname, name;";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			const theProducts = new Array ();
			result.forEach (function (productRec) {
				theProducts.push (convertNewsProduct (productRec));
				});
			callback (undefined, theProducts);
			}
		});
	}
function getNewsProduct (screenname, name, callback) { //11/1/26 by CC
	const sqltext = "select * from newsproducts where screenname = " + davesql.encode (screenname) + " and name = " + davesql.encode (name) + ";";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			if (result.length === 0) {
				const message = "Can't find a news product named \"" + name + "\" belonging to " + screenname + ".";
				callback ({message});
				}
			else {
				callback (undefined, convertNewsProduct (result [0]));
				}
			}
		});
	}
function addNewsProduct (productRec, callback) { //11/1/26 by CC
	const now = new Date ();
	const newRec = {
		screenname: productRec.screenname,
		name: productRec.name,
		title: productRec.title,
		description: productRec.description,
		image: productRec.image,
		tabs: JSON.stringify (productRec.tabs),
		style: productRec.style,
		script: productRec.script,
		flPrivate: (productRec.flPrivate) ? 1 : 0,
		whenCreated: now,
		whenUpdated: now
		};
	const sqltext = "insert into newsproducts " + davesql.encodeValues (newRec);
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined);
			}
		});
	}
function updateNewsProduct (screenname, oldName, productRec, callback) { //11/1/26 by CC -- oldName finds the row; the name can change
	const now = new Date ();
	const sqltext = "update newsproducts set name = " + davesql.encode (productRec.name) + ", title = " + davesql.encode (productRec.title) + ", description = " + davesql.encode (productRec.description) + ", image = " + davesql.encode (productRec.image) + ", tabs = " + davesql.encode (JSON.stringify (productRec.tabs)) + ", style = " + davesql.encode (productRec.style) + ", script = " + davesql.encode (productRec.script) + ", flPrivate = " + davesql.encode ((productRec.flPrivate) ? 1 : 0) + ", whenUpdated = " + davesql.encode (now) + " where screenname = " + davesql.encode (screenname) + " and name = " + davesql.encode (oldName) + ";";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined);
			}
		});
	}
function setNewsProductRendered (screenname, name, idLastItem, urlPublic, callback) { //11/1/26 by CC -- after a render: when, the newest item we saw, and where the page went
	const sqltext = "update newsproducts set whenRendered = " + davesql.encode (new Date ()) + ", idLastItem = " + davesql.encode (idLastItem) + ", urlPublic = " + davesql.encode ((urlPublic === undefined) ? "" : urlPublic) + " where screenname = " + davesql.encode (screenname) + " and name = " + davesql.encode (name) + ";";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined);
			}
		});
	}
function deleteNewsProduct (screenname, name, callback) { //11/1/26 by CC
	const sqltext = "delete from newsproducts where screenname = " + davesql.encode (screenname) + " and name = " + davesql.encode (name) + ";";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined);
			}
		});
	}
function getFeedUrlsInCategory (screenname, catname, callback) { //11/1/26 by CC -- just the urls, with the category name encoded
	const sqltext = "select feedUrl from subscriptions where listName = " + davesql.encode (screenname) + " and categories like " + davesql.encode ("%," + catname + ",%") + ";";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			const feedUrls = new Array ();
			result.forEach (function (sub) {
				feedUrls.push (sub.feedUrl);
				});
			callback (undefined, feedUrls);
			}
		});
	}
function getSqlListOfUrls (feedUrls) { //11/1/26 by CC -- the inside of an "in (...)" clause
	var listtext = "";
	feedUrls.forEach (function (feedUrl) {
		if (listtext.length > 0) {
			listtext += ", ";
			}
		listtext += davesql.encode (feedUrl);
		});
	return (listtext);
	}
function getFeedsFromUrls (feedUrls, callback) { //11/1/26 by CC -- title, home page, pubDate and description for each feed in the list
	if (feedUrls.length === 0) {
		callback (undefined, new Array ());
		return;
		}
	const sqltext = "select feedUrl, title, htmlUrl, pubDate, description from feeds where feedUrl in (" + getSqlListOfUrls (feedUrls) + ");";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			const feedRecs = new Array ();
			result.forEach (function (feedRec) {
				feedRecs.push ({
					feedUrl: feedRec.feedUrl,
					title: (feedRec.title === null) ? undefined : feedRec.title,
					htmlUrl: (feedRec.htmlUrl === null) ? undefined : feedRec.htmlUrl,
					pubDate: (feedRec.pubDate === null) ? undefined : new Date (feedRec.pubDate).toUTCString (), //11/2/26 by CC -- for the section header on a news product page, the way My News draws it
					description: (feedRec.description === null) ? undefined : feedRec.description //11/2/26 by CC
					});
				});
			callback (undefined, feedRecs);
			}
		});
	}
function getNewestItemIdForFeeds (feedUrls, callback) { //11/1/26 by CC -- the id of the newest item in any of these feeds, 0 if none
	if (feedUrls.length === 0) {
		callback (undefined, 0);
		return;
		}
	const sqltext = "select max(id) as idNewest from items where feedUrl in (" + getSqlListOfUrls (feedUrls) + ");";
	davesql.runSqltext (sqltext, function (err, result) {
		if (err) {
			callback (err);
			}
		else {
			const idNewest = ((result.length === 0) || (result [0].idNewest === null)) ? 0 : Number (result [0].idNewest);
			callback (undefined, idNewest);
			}
		});
	}
function initNewDatabase (callback) { //10/23/26 by CC
	const theStatements = [
		"create table if not exists feeds (feedId integer primary key autoincrement, feedUrl text unique collate nocase, title text, htmlUrl text, description text, whenCreated text, whenUpdated text, whoFirstSubscribed text, ctItems integer default 0, ctSubs integer default 0, ctSecs real, ctErrors integer default 0, ctConsecutiveErrors integer default 0, errorString text, whenChecked text, ctChecks integer default 0, whenLastError text, urlCloudServer text, whenLastCloudRenew text, ctCloudRenews integer default 0, copyright text, generator text, language text, twitterAccount text, managingEditor text, webMaster text, pubDate text, lastBuildDate text, docs text, ttl integer, imageUrl text, imageTitle text, imageLink text, imageWidth integer default 0, imageHeight integer default 0, imageDescription text);",
		"create table if not exists items (feedUrl text collate nocase, feedId integer not null default 0, guid text, title text, link text, description text, pubDate text, enclosureUrl text, enclosureType text, enclosureLength integer default 0, id integer primary key autoincrement, whenCreated text, whenUpdated text, flDeleted integer, markdowntext text, outlineJsontext text, ctLikes integer default 0, likes text, metadata text not null default '{}');",
		"create table if not exists subscriptions (listName text collate nocase, feedUrl text collate nocase, feedId integer not null default 0, categories text, whenUpdated text, urlReadingList text not null default '', primary key (feedUrl, listName, urlReadingList));",
		"create table if not exists users (screenname text collate nocase, ctStartups integer default 0, whenLastStartup text, whenCreated text, whenUpdated text, categories text, homePageCategories text, newsproductCategoryList text, newsproductTitle text, newsproductDescription text, newsproductImage text, newsproductStyle text, newsproductScript text, myFeedTitle text, myFeedDescription text, emailAddress text collate nocase, emailSecret text, apps text, role text, primary key (screenname));",
		"create table if not exists likes (listName text collate nocase, itemId integer, emotion integer, whenCreated text, primary key (listName, itemId));",
		"create table if not exists pendingConfirmations (magicString text, email text, flDeleted integer, screenname text collate nocase, flNewUser integer, urlRedirect text, whenCreated text, primary key (magicString));",
		"create table if not exists staticfiles (screenname text collate nocase, relpath text, type text, filecontents text, flprivate integer, whenCreated text, whenUpdated text, ctSaves integer default 0, primary key (screenname, relpath, flprivate));",
		"create table if not exists readinglists (id integer primary key autoincrement, opmlUrl text unique, title text, description text, whenCreated text, whenChecked text, ctChecks integer default 0, whoFirstSubscribed text, feedUrls text, urlCloudServer text, whenLastCloudRenew text, ctCloudRenews integer default 0);",
		"create table if not exists readinglistsubscriptions (opmlUrl text, screenname text collate nocase, whenCreated text, primary key (opmlUrl, screenname));",
		"create table if not exists newsproducts (id integer primary key autoincrement, screenname text collate nocase, name text collate nocase, title text, description text, image text, tabs text, style text, script text, flPrivate integer default 0, whenCreated text, whenUpdated text, whenRendered text, idLastItem integer default 0, urlPublic text, unique (screenname, name));", //11/1/26 by CC -- news products, the 11/1/26 redesign
		"create index if not exists itemFeed on items (feedUrl);",
		"create index if not exists itemPubDate on items (pubDate);",
		"create index if not exists subscriptionsListname on subscriptions (listName);",
		"create index if not exists itemDeleted on items (flDeleted);",
		"create index if not exists subscriptionsFeedUrl on subscriptions (feedUrl);",
		"create index if not exists feedItemIndex on items (flDeleted, pubDate, feedUrl);",
		"create index if not exists itemGuidUrl on items (guid, feedUrl);",
		"create index if not exists itemsIndex2 on items (flDeleted, pubDate desc, feedUrl);",
		"create index if not exists itemCreated on items (whenCreated);",
		"create index if not exists itemFeedId on items (feedId);"
		];
	var ixStatement = 0;
	function nextStatement () {
		if (ixStatement >= theStatements.length) {
			callback ();
			}
		else {
			davesql.runSqltext (theStatements [ixStatement++], function (err) {
				if (err) {
					console.log ("initNewDatabase: err.message == " + err.message);
					}
				nextStatement ();
				});
			}
		}
	nextStatement ();
	}
function initNewsProductsTable (callback) { //12/6/26 by CC -- on MySQL, make the newsproducts table if it isn't there
	const sqltext = "create table if not exists newsproducts (id int auto_increment, screenname varchar (64), name varchar (128), title text, description text, image text, tabs mediumtext, style mediumtext, script mediumtext, flPrivate boolean default false, whenCreated datetime, whenUpdated datetime, whenRendered datetime, idLastItem int default 0, urlPublic text, primary key (id), unique (screenname, name));";
	davesql.runSqltext (sqltext, function (err) {
		if (err) {
			console.log ("initNewsProductsTable: err.message == " + err.message);
			}
		callback ();
		});
	}
function start (options, callback) {
	function everySecond () {
		if (flRiverBuildLogChanged) { //10/10/22 by DW
			saveCurrentBuildLog ();
			flRiverBuildLogChanged = false;
			}
		}
	function everyMinute () {
		clearOldCachedRivers (); 
		}
	function finishStart () { //10/23/26 by CC
		if (callback !== undefined) {
			callback (undefined);
			}
		setInterval (everySecond, 1000); //10/10/22 by DW
		utils.runEveryMinute (everyMinute); //9/15/22 by DW
		}
	
	initStats ();
	startBuildLog (); //10/10/22 AM by DW
	if (options !== undefined) {
		for (var x in options) {
			config [x] = options [x];
			}
		}
	
	if (flUseSqlite ()) { //10/23/26 by CC -- on SQLite the server makes its own tables
		initNewDatabase (finishStart);
		}
	else {
		initNewsProductsTable (finishStart); //12/6/26 by CC -- on MySQL the tables came from setup.sql; this adds the one that's newer than that
		}
	
	}
