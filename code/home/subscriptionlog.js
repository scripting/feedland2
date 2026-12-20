
function getUsersSubscriptionList (callback) { //7/27/22 by DW
	
	function saveUserSubsToLocalStorage (theSubs) { //5/2/24 by DW
		const whenstart = new Date ();
		const jstruct = {
			screenname: getScreenName (),
			whenUpdated: whenstart.toLocaleTimeString (),
			server: getFeedlandServerAddress (),
			versions: {
				feedlandHomeVersion,
				feedlandServerVersion: appConsts.version,
				feedlandDatabaseVersion: appConsts.feedlandDatabaseVersion,
				},
			theSubs
			};
		const jsontext = jsonStringify (jstruct);
		localStorage.savedUserSubs = jsontext;
		console.log ("saveUserSubsToLocalStorage: address == localStorage.savedUserSubs, " + secondsSince (whenstart) + " secs, " + gigabyteString (jsontext.length) + ".");
		}
	
	function sortSubs (theSubs) { //10/29/23 by DW
		var sortedSubs = new Object ();
		theSubs.forEach (function (item) {
			item.categories.forEach (function (catname) {
				if (sortedSubs [catname] === undefined) {
					sortedSubs [catname] = 1;
					}
				else {
					sortedSubs [catname]++;
					}
				});
			});
		return (sortedSubs);
		}
	if (userIsSignedIn ()) {
		if (globals.userSubscriptions === undefined) {
			const whenstart = new Date ();
			getSubscriptions (getScreenName (), function (err, theSubs) {
				if (err) {
					callback (err);
					}
				else {
					globals.userSubscriptions = theSubs;
					saveUserSubsToLocalStorage (theSubs); //5/2/24 by DW
					globals.sortedSubs = sortSubs (theSubs); //10/29/23 by DW
					callback (undefined, theSubs);
					console.log ("getUsersSubscriptionList: " + secondsSince (whenstart) + " secs.");
					}
				});
			}
		else {
			callback (undefined, globals.userSubscriptions);
			}
		}
	else {
		let message = "Can't get the subscriptions because you aren't signed in.";
		callback ({message});
		}
	}

function makeSureUserIsSubscribed (feedUrl) { //11/5/22 by DW
	if (!userIsSubscribed (feedUrl)) {
		if (globals.userSubscriptions === undefined) {
			globals.userSubscriptions = new Array ();
			}
		globals.userSubscriptions.push ({
			feedUrl
			});
		}
	}

function markAsUnsubscribed (feedUrl) { //8/29/22 by DW
	globals.userSubscriptions.forEach (function (item) {
		if (item.feedUrl == feedUrl) {
			item.flUnsubbed = true;
			}
		});
	}
function markAsSubscribed (feedUrl) { //8/29/22 by DW
	globals.userSubscriptions.forEach (function (item) {
		if (item.feedUrl == feedUrl) {
			if (item.flUnsubbed !== undefined) {
				delete item.flUnsubbed;
				}
			}
		});
	}
function emptyCategories (theCategoryArray) {
	if ((theCategoryArray === undefined) || (theCategoryArray.length == 0)) {
		return (true);
		}
	else {
		return (false);
		}
	}
function getFeedTitleCell (theFeed) {
	var titleString = maxStringLength (theFeed.title, 40, true, true);
	titleString = trimWhitespace (titleString); //12/2/19 by DW
	if (titleString.length == 0) {
		titleString = "[empty]";
		}
	var theTd = $("<td class=\"tdFeedTitle\"></td>");
	
	var theLink;
	if (false) { //(feedNotInDatabase (theFeed)) { //6/3/23 by DW & 6/8/23 by DW
		theLink = $("<span>" + titleString + "</span>");
		}
	else {
		var readingListPart = ""; //10/23/23 by DW
		if (theFeed.urlReadingList !== undefined) {
			readingListPart = "&urlreadinglist=" + encodeURIComponent (theFeed.urlReadingList);
			}
		theLink = $("<span><a href=\"?feedurl=" + encodeURIComponent (theFeed.feedUrl) + readingListPart + "\">" + titleString + "</a></span>");
		}
	
	if (theFeed.description !== undefined) {
		addToolTip (theLink, theFeed.description);
		}
	
	if (theFeed.urlReadingList !== undefined) { //10/11/23 by DW
		theLink.addClass ("spReadingListTitleStyle");
		}
	
	theTd.append (theLink);
	
	
	return (theTd);
	}
function getFeedSubscriberCell (theFeed) {
	return ($ ("<td class=\"tdFeedSubscriber\"><a href=\"/?username=" + encodeURIComponent (theFeed.subscriber) + "\">" + theFeed.subscriber + "</td>"));
	}
function getWhenUpdatedCell (when, theFeed) {
	if (when === undefined) { //6/2/23 by DW
		return ($ ("<td class=\"tdFeedUpdated\"></td>"));
		}
	else {
		var td = $ ("<td class=\"tdFeedUpdated\">" + getFeedlandTimeString (when) + "</td>")
		$(td).on ("update", function (event) {
			var theString = getFeedlandTimeString (when);
			$(td).text (theString);
			});
		return (td);
		}
	}
function getCheckboxCell (theFeed, checkboxClickCallback) {
	var theTableCell = $("<td class=\"tdFeedCheckbox\"></td>");
	if (userIsSignedIn ()) {
		var theCheckbox = $("<input type=\"checkbox\">");
		$(theTableCell).append (theCheckbox);
		$(theCheckbox).prop ("checked", userIsSubscribed (theFeed.feedUrl));
		$(theCheckbox).click (function (ev) {
			var flChecked = $(theCheckbox).prop ("checked"); //reflects the new state of checkbox
			if (flChecked) { 
				subscribe (theFeed.feedUrl);
				markAsSubscribed (theFeed.feedUrl); //8/29/22 by DW
				}
			else {
				unsubscribe (theFeed.feedUrl);
				markAsUnsubscribed (theFeed.feedUrl); //8/29/22 by DW
				}
			
			if (checkboxClickCallback !== undefined) { //6/3/23 by DW
				checkboxClickCallback ();
				}
			});
		}
	else {
		let virtualCheckbox = $("<div class=\"divVirtualCheckbox\"></div>");
		$(virtualCheckbox).click (function (ev) {
			speakerBeep ();
			});
		$(theTableCell).append (virtualCheckbox);
		}
	return (theTableCell);
	}

function viewSubscriptionLog () {
	const pageTitle = "Subscription log", pageDescription = "A list of newly-subscribed-to feeds.";
	console.log ("viewSubscriptionLog");
	getRecentSubscriptions (function (err, theSubscriptions) {
		if (err) {
			myAlertDialog (err.message);
			}
		else {
			var theContainer = $ ("<div class=\"divSubscriptionLogContainer\"></div>");
			var theLog = $("<div class=\"divSubscriptionLog\"></div>");
			theLog.append (getExplainText (pageTitle, pageDescription));
			var theTable = $("<table class=\"table\"></table>");
			theSubscriptions.forEach (function (item, rownum) {
				var theRow = $("<tr></tr>");
				function appendCell (theObject) {
					if (theObject !== undefined) {
						theRow.append (theObject);
						}
					}
				function getFeedNumberCell () {
					}
				appendCell (getFeedNumberCell ());
				appendCell (getCheckboxCell (item));
				appendCell (getFeedTitleCell (item));
				appendCell (getFeedSubscriberCell (item));
				appendCell (getWhenUpdatedCell (item.when, item));
				theTable.append (theRow);
				});
			theLog.append (theTable);
			theContainer.append (theLog);
			$(".divSignedOn").empty ();
			$(".divSignedOn").append (theContainer);
			activateToolTips (); //8/28/22 by DW
			}
		});
	}
