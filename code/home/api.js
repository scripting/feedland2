function httpRequest (url, timeout, headers, callback) { 
	timeout = (timeout === undefined) ? 30000 : timeout;
	var jxhr = $.ajax ({ 
		url: url,
		dataType: "text", 
		headers,
		timeout
		}) 
	.success (function (data, status) { 
		callback (undefined, data);
		}) 
	.error (function (status) { 
		var message;
		try { //9/18/21 by DW
			message = JSON.parse (status.responseText).message;
			}
		catch (err) {
			message = status.responseText;
			}
		if ((message === undefined) || (message.length == 0)) { //7/22/22 by DW & 8/31/22 by DW
			message = "There was an error communicating with the server.";
			}
		var err = {
			code: status.status,
			message
			};
		callback (err);
		});
	}
function addEmailParams (params) { //12/13/22 by DW
	try { //11/26/23 by DW
		if (globals.emailMemory !== undefined) { //12/22/22 by DW
			params.emailaddress = globals.emailMemory.emailaddress;
			params.emailcode = globals.emailMemory.code;
			}
		}
	catch (err) {
		}
	}
function getFeedlandServerAddress () { //6/7/23 by DW -- transitional glue
	if (appConsts.urlFeedlandServer !== undefined) {
		return (appConsts.urlFeedlandServer);
		}
	else {
		return (appConsts.urlTwitterServer);
		}
	}
function getActingAs (params) { //11/3/23 by DW
	if (localStorage.adminActingAs !== undefined) {
		if (localStorage.adminActingAs.length > 0) { //11/3/23 by DW
			params.actingas = localStorage.adminActingAs;
			}
		}
	}
function servercall (path, params, flAuthenticated, callback, urlServer=getFeedlandServerAddress ()) {
	var whenstart = new Date ();
	if (params === undefined) {
		params = new Object ();
		}
	if (flAuthenticated) { //1/11/21 by DW
		if (localStorage.twOauthToken !== undefined) { //12/23/22 by DW
			params.oauth_token = localStorage.twOauthToken;
			params.oauth_token_secret = localStorage.twOauthTokenSecret;
			}
		addEmailParams (params); //12/13/22 by DW
		}
	getActingAs (params); //11/3/23 by DW
	var url = urlServer + path + "?" + buildParamList (params, false);
	httpRequest (url, undefined, undefined, function (err, jsontext) {
		if (err) {
			console.log ("servercall: url == " + url + ", err.message == " + err.message);
			callback (err);
			}
		else {
			callback (undefined, JSON.parse (jsontext));
			}
		});
	}
function serverpost (path, params, flAuthenticated, filedata, callback) {
	var whenstart = new Date ();
	if (!$.isPlainObject (filedata) && (typeof (filedata) != "string")) { //8/2/21 by DW
		filedata = filedata.toString ();
		}
	if (params === undefined) {
		params = new Object ();
		}
	if (flAuthenticated) { //1/11/21 by DW
		if (localStorage.twOauthToken !== undefined) { //11/1/23 by DW
			params.oauth_token = localStorage.twOauthToken;
			params.oauth_token_secret = localStorage.twOauthTokenSecret;
			}
		addEmailParams (params); //12/13/22 by DW
		}
	getActingAs (params); //11/3/23 by DW
	var url = getFeedlandServerAddress () + path + "?" + buildParamList (params, false);
	$.post (url, filedata, function (data, status) {
		if (status == "success") {
			if (callback !== undefined) {
				callback (undefined, data);
				}
			}
		else {
			var err = {
				code: status.status,
				message: JSON.parse (status.responseText).message
				};
			if (callback !== undefined) {
				callback (err);
				}
			}
		});
	}
function deleteItem (id, callback) {
	servercall ("deleteitem", {id}, true, function (err, data) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined, data); 
			}
		});
	}
function getFeedItem (id, callback) { //11/10/22 by DW
	servercall ("getitem", {id}, true, callback);
	}
function getFeed (url, callback) {
	servercall ("getfeed", {url}, true, function (err, feedRec) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined, feedRec); 
			}
		});
	}
function getFollowers (feedUrl, callback) {
	servercall ("getfollowers", {url: feedUrl}, false, callback);
	}
function getLikes (id, callback) {
	servercall ("getlikes", {id}, true, function (err, data) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined, data); 
			}
		});
	}
function toggleLike (id, callback) {
	servercall ("togglelike", {id}, true, function (err, data) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined, data); 
			}
		});
	}
function subscribe (feedUrl, callback) {
	const params = {
		url: feedUrl
		};
	servercall ("subscribe", params, true, function (err, data) {
		if (callback !== undefined) {
			callback (err, data)
			}
		});
	}
function unsubscribe (feedUrl, callback) {
	servercall ("unsubscribe", {url: feedUrl}, true, function (err, data) {
		if (callback !== undefined) {
			callback (err, data)
			}
		});
	}
function unsubList (list, callback) {
	var jsontext = jsonStringify (list);
	servercall ("unsublist", {list: jsontext}, true, function (err, data) {
		if (callback !== undefined) {
			callback (err, data)
			}
		});
	}
function checkFeedOnServer (url, callback) {
	servercall ("checkfeednow", {url}, true, function (err, data) {
		if (err) {
			if (callback !== undefined) {
				callback (err);
				}
			}
		else {
			if (callback !== undefined) {
				callback (undefined, data); 
				}
			}
		});
	}
function getUpdatedFeed (url, callback) {
	servercall ("getupdatedfeed", {url}, true, function (err, theFeed) {
		if (err) {
			if (callback !== undefined) {
				callback (err);
				}
			}
		else {
			if (callback !== undefined) {
				callback (undefined, theFeed); 
				}
			}
		});
	}
function getFeedRec (url, callback) {
	servercall ("getfeedrec", {url}, true, function (err, feedRec) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined, feedRec); 
			}
		});
	}
function getSubscription (feedUrl, urlReadingList, callback) {
	if (urlReadingList === undefined) {
		urlReadingList = "";
		}
	servercall ("isusersubscribed", {url: feedUrl, urlreadinglist: urlReadingList}, true, function (err, data) {
		if (err) {
			callback (err);
			}
		else {
			if (data.flSubscribed) {
				var sub = data.theSubscription;
				if (sub.categories !== undefined) { //9/6/22 by DW
					sub.categories = JSON.parse (sub.categories);
					}
				callback (undefined, sub);
				}
			else {
				callback (undefined, undefined);
				}
			}
		});
	}
function getSubscriptions (screenname, callback) {
	servercall ("getusersubcriptions", {screenname}, false, function (err, theSubs) {
		if (err) {
			callback (err);
			}
		else {
			theSubs.forEach (function (sub) {
				if (sub.categories !== undefined) {
					sub.categories = JSON.parse (sub.categories);
					}
				});
			callback (undefined, theSubs);
			}
		});
	}
function userIsWhitelisted (callback) { //7/21/22 by DW
	servercall ("useriswhitelisted", undefined, true, function (err, data) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined, data.flWhitelisted); 
			}
		});
	}
function getRecentSubscriptions (callback) { //7/23/22 by DW
	servercall ("getrecentsubscriptions", undefined, true, function (err, theSubs) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined, theSubs);
			}
		});
	}
function getHotlist (callback) { //7/30/22 by DW
	servercall ("gethotlist", undefined, false, callback);
	}
function getFeedSearch (searchfor, callback) { //12/26/22 by DW
	servercall ("getfeedsearch", {searchfor}, false, callback);
	}
function getTextFromWeb (url, callback) {
	readHttpFileThruProxy (url, undefined, function (theText) {
		if (theText === undefined) {
			callback ({message: "There was an error reading the file."});
			}
		else {
			callback (undefined, theText);
			}
		});
	}
function getOutlineFromWeb (url, callback) {
	httpRequest (url, undefined, undefined, function (err, opmltext) {
		if (err) {
			callback (err);
			}
		else {
			var theOutline;
			try {
				theOutline = opml.parse (opmltext);
				}
			catch (err) {
				callback (err);
				}
			callback (undefined, theOutline);
			}
		})
	}
function getOutlineFromWebThruProxy (opmlUrl, callback) { //10/30/23 by DW
	getTextFromWeb (opmlUrl, function (err, opmltext) {
		if (err) {
			callback (err);
			}
		else {
			var theOutline;
			try {
				theOutline = opml.parse (opmltext);
				}
			catch (err) {
				callback (err);
				return;
				}
			callback (undefined, theOutline);
			}
		});
	}
function getFeedItems (feedUrl, maxItems=5, callback) { //8/31/22 by DW
	const params = {
		url: feedUrl, 
		maxItems
		};
	servercall ("getfeeditems", params, false, callback);
	}
function setCategoriesForSubscription (feedUrl, categoriesArray, callback) { //9/4/22 by DW
	const params = {
		url: feedUrl, 
		jsontext: JSON.stringify (categoriesArray)
		};
	servercall ("setsubscriptioncategories", params, true, callback);
	}
function getFeedsInCategory (catname, callback) { //9/6/22 by DW
	servercall ("getfeedsincategory", {catname}, true, callback);
	}

function getRiverFromCategory (screenname, catname, callback) { //9/6/22 by DW
	servercall ("getriverfromcategory", {screenname, catname}, false, callback);
	}
function getRiverFromEverything (callback) { //10/14/22 by DW
	servercall ("getriverfromeverything", undefined, false, callback);
	}
function getRiverFromHotlist (callback) { //10/15/22 by DW
	servercall ("getriverfromhotlist", undefined, false, callback);
	}
function getRiverFromUserFeeds (callback) { //12/3/22 by DW
	servercall ("getriverfromuserfeeds", undefined, false, callback);
	}
function getRiverFromList (feedUrlList, callback) { //8/4/22 by DW
	var jsontext = JSON.stringify (feedUrlList);
	servercall ("getriverfromlist", {list: jsontext}, true, callback);
	}
function getRiver (feedUrl, screenname, callback) {
	if (Array.isArray (feedUrl)) { //it's a list of feed urls -- 8/4/22 by DW
		getRiverFromList (feedUrl, callback);
		}
	else {
		if (typeof feedUrl == "object") { //9/7/22 by DW
			if (feedUrl.screenname !== undefined) {
				getRiverFromCategory (feedUrl.screenname, feedUrl.catname, callback);
				}
			else {
				if (feedUrl.hotlist !== undefined) {
					getRiverFromHotlist (callback); //10/15/22 by DW
					}
				else {
					if (feedUrl.everything !== undefined) {
						getRiverFromEverything (callback); //10/14/22 by DW
						}
					else {
						if (feedUrl.userfeeds) { //12/3/22 by DW
							getRiverFromUserFeeds (callback); 
							}
						else {
							let message = "Internal error: Unknown river type.";
							callback ({message});
							}
						}
					}
				}
			}
		else {
			if (endsWith (stringLower (feedUrl), ".opml")) { //8/21/22 by DW
				servercall ("getriverfromopml", {url: feedUrl}, false, callback);
				}
			else {
				var params = {
					screenname
					}
				if (feedUrl !== undefined) {
					params.url = feedUrl;
					}
				
				
				servercall ("getriver", params, true, function (err, theRiver) {
					if (err) {
						callback (err);
						}
					else {
						callback (undefined, theRiver); 
						}
					});
				}
			}
		}
	}

function getUserCategories (screenname, callback) { //9/13/22 by DW
	if (screenname === undefined) { //10/29/22 by DW
		let message = "Can't get the categories because the name is not specified.";
		callback ({message});
		}
	else {
		servercall ("getusercategories", {screenname}, false, callback);
		}
	}
function getOneUserCategory (screenname, catname, callback) { //9/13/22 by DW
	servercall ("getfeedsincategory", {screenname, catname}, true, callback);
	}
function getAllUsers (callback) { //9/15/22 by DW
	const whenstart = new Date ();
	servercall ("getallusers", undefined, false, function (err, theUsers) {
		console.log ("getAllUsers: " + secondsSince (whenstart) + " secs."); //11/10/22 by DW
		callback (err, theUsers);
		});
	}
function feedlandPrefsUpload (callback) { //9/15/22 by DW
	const whenstart = new Date ();
	if (userIsSignedIn ()) {
		servercall ("sendprefs", {prefs: jsonStringify (appPrefs)}, true, function (err, data) {
			if (!err) { //8/20/23 by DW
				console.log ("feedlandPrefsUpload: " + secondsSince (whenstart) + " secs.");
				}
			if (callback !== undefined) {
				callback (err, data);
				}
			});
		}
	}
function getUserPrefs (callback) { //9/28/22 by DW
	servercall ("getuserprefs", undefined, true, callback);
	}
function getUserInfo (screenname, callback) { //11/10/23 by DW 
	servercall ("getuserinfo", {screenname}, false, callback); 
	}
function renewFeedNow (feedUrl, callback) { //10/9/22 by DW
	servercall ("renewfeednow", {url: feedUrl}, true, callback);
	}
function isFeedInRiver (url, cachekey, callback) { //2/1/23 by DW
	servercall ("isfeedinriver", {url, cachekey}, false, callback);
	}
function downloadFile (relpath, callback) {
	servercall ("readwholefile", {relpath}, true, function (err, data) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined, data.filetext); 
			}
		});
	}
function updateBlogSettings (theSettings, callback) {
	var jsontext = jsonStringify (theSettings);
	servercall ("updateblogsettings", {jsontext}, true, function (err, data) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined, data); 
			}
		});
	}
function newBlogPost (thePost, callback) {
	var jsontext = jsonStringify (thePost);
	servercall ("newblogpost", {jsontext}, true, function (err, data) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined, data); 
			}
		});
	}
function updateBlogPost (thePost, callback) {
	var jsontext = jsonStringify (thePost);
	servercall ("updateblogpost", {jsontext}, true, function (err, data) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined, data); 
			}
		});
	}
function sendConfirmingEmail (email, callback) { //12/7/22 by DW
	servercall ("sendconfirmingemail", {email}, false, callback);
	}
function regenerateEmailSecret (callback) { //12/26/22 by DW
	servercall ("regenerateemailsecret", undefined, true, callback);
	}
function isUserInDatabase (screenname, callback) { //1/6/23 by DW
	servercall ("isuserindatabase", {screenname}, false, function (err, data) {
		if (err) {
			callback (false);
			}
		else {
			callback (getBoolean (data.flInDatabase));
			}
		});
	}
function isEmailInDatabase (email, callback) { //1/12/23 by DW
	servercall ("isemailindatabase", {email}, false, function (err, data) {
		if (err) {
			callback (false);
			}
		else {
			callback (getBoolean (data.flInDatabase));
			}
		});
	}
function createNewUser (email, name, callback) { //1/7/23 by DW
	const params = { //7/4/23 by DW
		email, name,
		urlredirect: stringNthField (stringNthField (location.href, "?", 1), "#", 1)
		};
	servercall ("createnewuser", params, false, callback);
	}
function getUserDataFile (relpath, flIncludeBody, flPrivate, callback) { //replacement for twGetFile -- 12/23/22 by DW
	var params = {
		relpath
		}
	if (flIncludeBody) {
		params.flIncludeBody = "true";
		}
	if (flPrivate) {
		params.flprivate = true;
		}
	servercall ("getfile", params, true, callback);
	}
function uploadUserDataFile (relpath, filedata, type, flPrivate, callback) { //replacement for twUploadFile -- 12/23/22 by DW
	const whenstart = new Date ();
	var params = {
		relpath, type
		}
	if (flPrivate) {
		params.flprivate = true;
		}
	serverpost ("publishfile", params, true, filedata, function (err, data) {
		if (!err) {
			console.log ("uploadUserDataFile: relpath == " + relpath + ", " + secondsSince (whenstart) + " secs."); //8/20/23 by DW
			}
		if (callback !== undefined) {
			callback (err, data);
			}
		});
	}
function getFeedlistFromOpml (url, callback) {//6/2/23 by DW
	servercall ("getfeedlistfromopml", {url}, false, function (err, thePackage) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined, thePackage.feedlist, thePackage.head);
			}
		});
	}
function checkReadingList (opmlUrl, callback) { //10/9/23 by DW
	servercall ("checkreadinglist", {url: opmlUrl}, false, callback);
	}
function subscribeToReadingList (opmlUrl, callback) { //10/9/23 by DW
	servercall ("subscribetoreadinglist", {url: opmlUrl}, true, callback);
	}
function getReadingListSubscriptions (screenname, callback) { //10/13/23 by DW
	servercall ("getreadinglistsubscriptions", {screenname}, false, function (err, theReadingLists) {
		if (err) {
			callback (err);
			}
		else {
			let flerror = false;
			theReadingLists.forEach (function (item) {
				if (typeof item.feedUrls == "string") { //10/23/23 by DW
					try {
						item.feedUrls = JSON.parse (item.feedUrls);
						}
					catch (err) {
						callback (err);
						flerror = true;
						}
					}
				});
			if (!flerror) {
				callback (undefined, theReadingLists);
				}
			}
		});
	}
function unsubReadingList (opmlUrl, callback) { //10/13/23 by DW
	servercall ("unsubreadinglist", {url: opmlUrl}, true, callback);
	}
function getReadingListsInfo (opmlUrlList, callback) { //10/19/23 by DW
	var jsontext = JSON.stringify (opmlUrlList);
	servercall ("getreadinglisstinfo", {jsontext}, false, callback);
	}
function getReadingListFollowers (opmlUrl, callback) { //10/28/23 by DW
	servercall ("getreadinglistfollowers", {url: opmlUrl}, false, callback);
	}
function checkMyReadingListSubs (opmlUrl, callback) { //12/13/23 by DW
	servercall ("checkmyreadinglistsubs", {url: opmlUrl}, true, callback);
	}
function getUserInfoWithWordpressToken (token, callback) { //3/23/24 by DW
	servercall ("getuserinfowithwordpresstoken", {token}, false, callback);
	}

function getMyNewsProducts (callback) { //11/1/26 by CC
	servercall ("getmynewsproducts", {}, true, callback);
	}
function getNewsProduct (screenname, name, callback) { //11/1/26 by CC
	servercall ("getnewsproduct", {screenname, name}, false, callback);
	}
function saveNewsProduct (productRec, callback) { //11/1/26 by CC
	const jsontext = jsonStringify (productRec);
	servercall ("savenewsproduct", {jsontext}, true, callback); //12/5/26 by CC
	}
function deleteNewsProduct (name, callback) { //11/1/26 by CC
	servercall ("deletenewsproduct", {name}, true, callback);
	}
function renderNewsProduct (name, callback) { //11/1/26 by CC -- render and publish now
	servercall ("rendernewsproduct", {name}, true, callback);
	}
function renameUser (newName, callback) { //10/25/26 by CC
	servercall ("renameuser", {newname: newName}, true, callback);
	}
function getDatabaseStats (callback) { //10/25/26 by CC
	servercall ("getdatabasestats", {}, false, callback);
	}



function testGetFeedItems () {
	getFeedItems ("http://scripting.com/rss.xml", undefined, function (err, theItems) {
		if (err) {
			console.log (err.message);
			}
		else {
			console.log (jsonStringify (theItems));
			}
		});
	}
function testUserDatafiles (ctsecs=0) { //9/19/23 by DW
	function oneTest (callback) {
		const fname = "test.json", whenstart = new Date ();
		var theTestData = {
			theArray: new Array ()
			}
		for (var i = 1; i <= 15; i++) {
			theTestData.theArray.push (getRandomSnarkySlogan ());
			}
		uploadUserDataFile (fname, jsonStringify (theTestData), "application/json", true, function (err, data) {
			if (err) {
				console.log ("testUserDatafiles: err.message == " + err.message);
				callback (false);
				}
			else {
				setTimeout (function () {
					getUserDataFile (fname, true, true, function (err, data) {
						if (err) {
							console.log ("testUserDatafiles: err.message == " + err.message);
							callback (false);
							}
						else {
							let savedTestdata, flGoodSave = true;
							try {
								savedTestdata = JSON.parse (data.filedata);
								}
							catch (err) {
								console.log ("testUserDatafiles: err.message == " + err.message);
								flGoodSave = false;
								}
							
							for (var i = 0; i <= 14; i++) {
								if (savedTestdata.theArray [i] != theTestData.theArray [i]) {
									console.log ("testUserDatafiles: the data doesn't match. i == " + i + ", original data == " + theTestData.theArray [i] + ", what we got back == " + savedTestdata.theArray [i]);
									flGoodSave = false;
									break;
									}
								}
							callback (flGoodSave);
							}
						});
					}, ctsecs * 1000);
				}
			});
		}
	
	console.log ("testUserDatafiles");
	oneTest (function (flworked) {
		if (flworked) {
			oneTest (function (flworked) {
				if (flworked) {
					console.log ("testUserDatafiles: everything checks out.");
					}
				});
			}
		});
	}
function testGetUserInfo (screenname="davewiner") {
	getUserInfo (screenname, function (err, theUser) {
		if (err) {
			console.log (err.message);
			}
		else {
			console.log (jsonStringify (theUser));
			}
		});
	}
function testGetUserInfoWithWordpressToken () { //3/23/24 by DW
	getUserInfoWithWordpressToken (localStorage.testToken, function (err, userRec) {
		if (err) {
			console.log (err.message);
			}
		else {
			console.log (jsonStringify (userRec));
			}
		});
	}
