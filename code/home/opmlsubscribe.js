function opmlSubscribe1 (opmltext, statusCallback, callback) {
	const flStopOnError = false;
	console.log ("opmlSubscribe1");
	function parseOutline (opmltext, callback) {
		try {
			callback (undefined, opml.parse (opmltext))
			}
		catch (err) {
			callback (err);
			}
		}
	function statusMessage (ctSubsProcessed, ctTotal) {
		const feeds = (ctSubsProcessed == 1) ? "feed" : "feeds";
		const theMessage = ctSubsProcessed + " of " + ctTotal + " " + feeds + " subscribed to.";
		if (statusCallback !== undefined) {
			statusCallback (theMessage);
			}
		}
	parseOutline (opmltext, function (err, theOutline) {
		if (err) {
			callback (err);
			}
		else {
			getSubscriptions (getScreenName (), function (err, theSubs) { 
				if (err) {
					callback (err);
					}
				else {
					var sublist = new Array (), newsubs = new Array ();
					function subscribed (theUrl) {
						var fl = false;
						theSubs.forEach (function (item) {
							if (theUrl == item.feedUrl) {
								fl = true;
								}
							});
						return (fl);
						}
					opml.visitAll (theOutline, function (theNode) {
						if (notComment (theNode)) {
							if (theNode.type == "rss") {
								if (theNode.xmlUrl !== undefined) {
									sublist.push (theNode); //8/19/23 by DW -- push the node even if we are subscribed
									}
								}
							}
						return (true);
						});
					console.log ("opmlSubscribe: sublist.length == " + sublist.length);
					function doNext (ix) {
						function finishedWithFeed (theFeed) {
							newsubs.push (theFeed);
							statusMessage (newsubs.length, sublist.length);
							}
						function doCategoryIfPresent (theFeed, callback) {
							if (theFeed.category === undefined) { //nothing to do
								callback ();
								}
							else {
								setCategoriesForSubscription (theFeed.xmlUrl, theFeed.category.split (","), function (err, theSubscription) {
									if (err) {
										console.log ("opmlSubscribe: error setting categories, theFeed.xmlUrl == " + theFeed.xmlUrl + ", err.message == " + err.message);
										}
									callback ();
									});
								}
							}
						if (ix < sublist.length) {
							var theFeed = sublist [ix];
							if (subscribed (theFeed.xmlUrl)) { //8/19/23 by DW
								doCategoryIfPresent (theFeed, function () {
									finishedWithFeed (theFeed);
									doNext (ix + 1);
									});
								}
							else {
								subscribe (theFeed.xmlUrl, function (err, data) {
									if (err) {
										console.log ("opmlSubscribe: error subscribing to == " + theFeed.xmlUrl + ", err.message == " + err.message);
										if (flStopOnError) { //1/9/23 by DW
											statusCallback (err.message + "<br><br>url == " + theFeed.xmlUrl);
											}
										else {
											finishedWithFeed (theFeed);
											doNext (ix + 1);
											}
										}
									else {
										doCategoryIfPresent (theFeed, function () {
											finishedWithFeed (theFeed);
											doNext (ix + 1);
											});
										}
									});
								}
							}
						else {
							callback (undefined, sublist);
							}
						}
					statusMessage (0, sublist.length);
					doNext (0);
					}
				});
			}
		});
	}
function opmlSubscribe2 (opmltext, statusCallback, callback) { //5/14/26 by DW -- new version 
	console.log ("opmlSubscribe2");
	const flStopOnError = false;
	function parseOutline (opmltext, callback) {
		try {
			callback (undefined, opml.parse (opmltext))
			}
		catch (err) {
			callback (err);
			}
		}
	function statusMessage (ctSubsProcessed, ctTotal) {
		const feeds = (ctSubsProcessed == 1) ? "feed" : "feeds";
		const theMessage = ctSubsProcessed + " of " + ctTotal + " " + feeds + " subscribed to.";
		if (statusCallback !== undefined) {
			statusCallback (theMessage);
			}
		}
	parseOutline (opmltext, function (err, theOutline) {
		if (err) {
			callback (err);
			}
		else {
			getSubscriptions (getScreenName (), function (err, theSubs) {
				if (err) {
					callback (err);
					}
				else {
					var sublist = new Array (), newsubs = new Array ();
					function subscribed (theUrl) {
						var fl = false;
						theSubs.forEach (function (item) {
							if (theUrl == item.feedUrl) {
								fl = true;
								}
							});
						return (fl);
						}
					opml.visitAll (theOutline, function (theNode) {
						if (notComment (theNode)) {
							if (theNode.type == "rss") {
								if (theNode.xmlUrl !== undefined) {
									sublist.push (theNode);
									}
								}
							}
						return (true);
						});
					console.log ("opmlSubscribe: sublist.length == " + sublist.length);
					const ctTotalFeeds = sublist.length;
					var ixNext = 0, ctInFlight = 0, ctDone = 0;
					function finishedWithFeed (theFeed) {
						newsubs.push (theFeed);
						statusMessage (newsubs.length, ctTotalFeeds);
						}
					function doCategoryIfPresent (theFeed, callback) {
						if (theFeed.category === undefined) {
							callback ();
							}
						else {
							setCategoriesForSubscription (theFeed.xmlUrl, theFeed.category.split (","), function (err, theSubscription) {
								if (err) {
									console.log ("opmlSubscribe: error setting categories, theFeed.xmlUrl == " + theFeed.xmlUrl + ", err.message == " + err.message);
									}
								callback ();
								});
							}
						}
					function startMore () {
						while (true) {
							if (ctInFlight >= maxConcurrentFeedChecks) {
								break;
								}
							if (ixNext >= ctTotalFeeds) {
								break;
								}
							const theFeed = sublist [ixNext++];
							ctInFlight++;
							if (subscribed (theFeed.xmlUrl)) {
								doCategoryIfPresent (theFeed, function () {
									ctInFlight--;
									finishedWithFeed (theFeed);
									if (++ctDone >= ctTotalFeeds) {
										callback (undefined, sublist);
										}
									else {
										startMore ();
										}
									});
								}
							else {
								subscribe (theFeed.xmlUrl, function (err, data) {
									if (err) {
										console.log ("opmlSubscribe: error subscribing to == " + theFeed.xmlUrl + ", err.message == " + err.message);
										if (flStopOnError) {
											statusCallback (err.message + "<br><br>url == " + theFeed.xmlUrl);
											}
										else {
											ctInFlight--;
											finishedWithFeed (theFeed);
											if (++ctDone >= ctTotalFeeds) {
												callback (undefined, sublist);
												}
											else {
												startMore ();
												}
											}
										}
									else {
										doCategoryIfPresent (theFeed, function () {
											ctInFlight--;
											finishedWithFeed (theFeed);
											if (++ctDone >= ctTotalFeeds) {
												callback (undefined, sublist);
												}
											else {
												startMore ();
												}
											});
										}
									});
								}
							}
						}
					statusMessage (0, ctTotalFeeds);
					if (ctTotalFeeds > 0) {
						startMore ();
						}
					else {
						callback (undefined, sublist);
						}
					}
				});
			}
		});
	}
function opmlSubscribe (opmltext, statusCallback, callback) { //5/14/26 by DW
	if (true) { //(isDave ()) {
		opmlSubscribe2 (opmltext, statusCallback, callback);
		}
	else {
		opmlSubscribe1 (opmltext, statusCallback, callback);
		}
	}
