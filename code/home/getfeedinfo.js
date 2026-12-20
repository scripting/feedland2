var feedInfoCache = new Object ();


var outstandingGetInfoCalls = new Object ();
var waitingForFeedInfoCallback = new Object ();

function saveFeedInfoCache () { //11/21/23 by DW
	localStorage.feedInfoCache = jsonStringify (feedInfoCache);
	}
function getFeedInfo (feedUrl, callback) {
	if (feedInfoCache [feedUrl] !== undefined) {
		callback (undefined, feedInfoCache [feedUrl]);
		}
	else {
		if (outstandingGetInfoCalls [feedUrl] !== undefined) {
			if (waitingForFeedInfoCallback [feedUrl] === undefined) {
				waitingForFeedInfoCallback [feedUrl] = new Array ();
				}
			waitingForFeedInfoCallback [feedUrl].push (callback);
			}
		else {
			outstandingGetInfoCalls [feedUrl] = true;
			servercall ("getfeed", {url: feedUrl}, true, function (err, theFeed) {
				if (err) {
					callback (err);
					}
				else {
					feedInfoCache [feedUrl] = theFeed;
					saveFeedInfoCache (); //11/21/23 by DW
					callback (undefined, theFeed); 
					}
				
				if (waitingForFeedInfoCallback [feedUrl] !== undefined) {
					waitingForFeedInfoCallback [feedUrl].forEach (function (waitingCallback) {
						waitingCallback (err, theFeed);
						});
					delete waitingForFeedInfoCallback [feedUrl];
					delete outstandingGetInfoCalls [feedUrl];
					}
				});
			}
		}
	}
function updatedFeed (theUpdatedFeed) {
	if (feedInfoCache [theUpdatedFeed.feedUrl] !== undefined) {
		feedInfoCache [theUpdatedFeed.feedUrl] = theUpdatedFeed;
		saveFeedInfoCache (); //11/21/23 by DW
		$(".divFeedItemContainer").each (function () {
			//send a message to each feed item -- maybe this is the feed they came from?
			var options = {
				theFeed: theUpdatedFeed
				};
			$(this).trigger ("updatedFeed", [options]); 
			});
		}
	}
function removeFeedFromCache (feedUrl) { //5/5/22 by DW
	if (feedInfoCache [feedUrl] !== undefined) {
		delete feedInfoCache [feedUrl];
		saveFeedInfoCache (); //11/21/23 by DW
		}
	}

function initFeedInfoCache () { //11/21/23 by DW
	if (localStorage.feedInfoCacheInfo === undefined) {
		const info = {
			whenLastZap: new Date (),
			ctZaps: 0
			};
		localStorage.feedInfoCacheInfo = jsonStringify (info);
		}
	if (localStorage.feedInfoCache !== undefined) {
		feedInfoCache = JSON.parse (localStorage.feedInfoCache);
		}
	
	function everyMinute () {
		var info = JSON.parse (localStorage.feedInfoCacheInfo);
		if (secondsSince (info.whenLastZap) > 300) { //5 minutes
			feedInfoCache = new Object (); //this is the zap
			info.whenLastZap = new Date ();
			info.ctZaps++;
			localStorage.feedInfoCacheInfo = jsonStringify (info);
			myConsoleLog ("feedInfoCache zapped.");
			}
		}
	runEveryMinute (everyMinute);
	}
