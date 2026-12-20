const viewFeedConfig = {
	maxCharsDescription: 140
	};

function findFeedInList (theList, feedUrl) { //9/12/22 by DW
	var ixFeed = undefined;
	theList.forEach (function (item, ix) {
		if (item.feedUrl == feedUrl) {
			ixFeed = ix;
			}
		});
	return (ixFeed);
	}

function viewTraditionalFeedPage (feedurl, urlReadingList) {
	var whenstart = new Date (); 
	console.log ("viewTraditionalFeedPage: feedurl == " + feedurl);
	
	function getThisUsersSubscription (feedurl, callback) { //10/28/22 by DW
		if (userIsSignedIn ()) {
			getSubscription (feedurl, urlReadingList, callback);
			}
		else {
			callback (undefined, undefined);
			}
		}
	function eliminateDuplicateFollowers (followers) {//11/29/23 by DW
		var newFollowers = new Array ();
		followers.forEach (function (item) {
			function notDuplicate (username) {
				var flNotDuplicate = true;
				newFollowers.forEach (function (item) {
					if (item == username) {
						flNotDuplicate = false;
						}
					});
				return (flNotDuplicate);
				}
			if (notDuplicate (item)) {
				newFollowers.push (item);
				}
			});
		return (newFollowers);
		}
	
	function displayPage () {
		getFollowers (feedurl, function (err, followers) {
			followers = eliminateDuplicateFollowers (followers); //11/29/23 by DW
			getThisUsersSubscription (feedurl, function (err, theSubscription) {
				var flSubscribed = theSubscription !== undefined;
				if (flSubscribed) { //11/30/23 by DW -- work around a bug in feedlanddatabase that was fixed
					if (theSubscription.categories !== undefined) {
						if (theSubscription.categories.length == 1) {
							if (theSubscription.categories [0] == "undefined") {
								theSubscription.categories = new Array ();
								}
							}
						}
					}
				console.log ("viewFeedPage: theSubscription == " + jsonStringify (theSubscription));
				getFeed (feedurl, function (err, theFeed) {
					if (err) {
						alertDialog (err.message);
						}
					else {
						function getUserLink (username) {
							if (username === undefined) {
								return ("");
								}
							else {
								var theName = "<a href=\"?username=" + encodeURIComponent (username) + "\">" + username + "</a>";
								return (theName);
								}
							}
						function getRow (name, val, tipText) {
							var theRow = $("<tr></tr>");
							
							var nameObject = $("<span>" + name + ":</span>");
							if (tipText !== undefined) {
								addToolTip (nameObject, tipText);
								}
							var tdName = $("<td class=\"tdLabel\"></td>");
							tdName.append (nameObject);
							theRow.append (tdName);
							
							
							var tdForVal = $("<td class=\"tdValue\"></td>"); //12/3/23 by DW -- added tdValue
							tdForVal.append (val);
							theRow.append (tdForVal)
							
							return (theRow);
							}
						function getViewAs () { //7/15/23 by DW
							return ("<span class=\"spViewAs\"><a onclick=\"viewAsRiverCommand ()\">river</a> or <a onclick=\"viewAsMailboxCommand ()\">mailbox</a>.</span>");
							}
						function getFollowers () {
							let s = "";
							for (var i = 0; i < followers.length; i++) {
								let username = followers [i];
								if (s.length > 0) {
									s += ", ";
									}
								s += getUserLink (username);
								}
							if (s.length > 0) { //9/12/22 by DW
								s += ".";
								}
							var followerslist = $("<div class=\"divFeedSubscribers\">" + s + "</div>");
							return (followerslist);
							}
						function getWhenAdded () {
							var container = $("<span></span>");
							
							var theWhen = getUpdateableTime (theFeed.whenCreated, "");
							var whenAdded = $("<span></span>"); 
							whenAdded.append (theWhen);
							
							container.append (whenAdded);
							if (theFeed.whoFirstSubscribed !== undefined) { //10/28/22 by DW -- some early feeds don't have a whoFirstSubscribed value
								var whoAdded = $("<span>" + getUserLink (theFeed.whoFirstSubscribed) + "</span>"); 
								container.append (" by ");
								container.append (whoAdded);
								}
							container.append (".");
							
							return (container);
							}
						function getWhenUpdated () {
							return (getUpdateableTime (theFeed.whenUpdated));
							}
						function getWhenChecked () {
							return (getUpdateableTime (theFeed.whenChecked));
							}
						function getWhenLastCloudRenew () { //10/9/22 by DW
							if (theFeed.urlCloudServer === undefined) {
								return ($("<span>Not renewable.</span>"));
								}
							else {
								const whenLastRenew = getUpdateableTime (theFeed.whenLastCloudRenew);
								const checkButton = $("<span class=\"spFeedCheckNowButton\">(Renew now)</span>");
								checkButton.click (function () {
									renewFeedNow (theFeed.feedUrl, function (err, feedRec) {
										if (err) {
											alertDialog (err.message);
											}
										else {
											console.log ("renewFeedNow: feedRec == " + jsonStringify (feedRec));
											displayPage ();
											}
										});
									});
								whenLastRenew.append (checkButton);
								return (whenLastRenew);
								}
							}
						function getTitle () { //10/8/22 by DW
							return ($("<a href=\"" + theFeed.link + "\">" + theFeed.title + "</a>"));
							}
						function getDescription () {
							var desc = theFeed.description;
							if (desc == null) {
								return ("");
								}
							if (desc.length <= viewFeedConfig.maxCharsDescription) {
								return (desc);
								}
							desc= $("<span>" + maxStringLength (desc, viewFeedConfig.maxCharsDescription, true, true) + "</span>");
							var showMore = $("<span class=\"spShowMore\"><a>Show more</a></span>");
							desc.append (showMore);
							
							showMore.click (function () {
								desc.html (theFeed.description);
								});
							
							return (desc);
							}
						
						function getFeed () { //10/11/23 by DW
							return ($("<span>" + xmlViewerLink (theFeed.feedUrl) + "</span>"));
							}
						function getFeedId () { //2/3/24 by DW
							return ($("<span>" + theFeed.feedId + ".</span>"));
							}
						function getReadingList () { //10/11/23 by DW
							const theSpan = $("<span></span>");
							const opmlUrl = theSubscription.urlReadingList;
							getReadingListInfo (opmlUrl, function (err, theReadingList) {
								if (err) {
									theSpan.html (xmlViewerLink (opmlUrl));
									}
								else {
									var theLink = $("<a href=\"" + opmlUrl + "\">" + theReadingList.title + "</a>");
									addToolTip (theLink, theReadingList.description);
									theSpan.append (theLink);
									console.log ("getReadingList: theReadingList == " + jsonStringify (theReadingList));
									}
								});
							return (theSpan);
							}
						
						function getSecsToRead () { //10/8/22 by DW
							return ($("<span>" + theFeed.ctSecs + "</span>"));
							}
						function getCategories () { //9/6/22 by DW
							var catsObject = $("<span class=\"spFeedCategories\"></span>");
							if (flSubscribed) { //9/12/22 by DW
								function setListOfCategories (categories) {
									listOfCategories.empty ();
									if (categories !== undefined) {
										categories.forEach (function (item, ix) {
											var onecat = $("<span>" + stringLower (item) + "</span>"); //7/31/23 by DW
											listOfCategories.append (onecat);
											if (ix < (categories.length - 1)) {
												listOfCategories.append ($("<span>, </span>"));
												}
											else {
												listOfCategories.append ($("<span>.</span>"));
												}
											});
										}
									}
								var listOfCategories = $("<span></span>");
								catsObject.append (listOfCategories);
								setListOfCategories (theSubscription.categories);
								
								var editButton = $("<span class=\"spFeedCategoriesEditButton\">(Edit)</span>");
								addToolTip (editButton, "Choose categories for this feed");
								catsObject.append (editButton);
								editButton.click (function () {
									console.log ("editButton.click");
									
									var theList = globals.userSubscriptions; //use the global list
									var ixFeed = findFeedInList (theList, feedurl);
									
									function saveCallback (theFeed) {
										if (theFeed.feedUrl == feedurl) { //they didn't navigate away from our feed
											console.log ("saveCallback: theFeed.categories == " + jsonStringify (theFeed.categories));
											setListOfCategories (theFeed.categories);
											}
										}
									
									chooseCategoriesDialog (globals.userSubscriptions, ixFeed, undefined, saveCallback);
									});
								}
							return (catsObject);
							}
						function getItemsOverChecks () { //10/8/22 by DW
							var itemsObject = $("<span>" + theFeed.ctItems + " / " + theFeed.ctChecks + "</span>")
							var checkButton = $("<span class=\"spFeedCheckNowButton\">(Check now)</span>");
							addToolTip (checkButton, "Check this feed now.");
							checkButton.click (function () {
								checkFeedOnServer (theFeed.feedUrl, function (err, data) {
									if (err) {
										myAlertDialog ("There was an error checking the feed: " + err.message);
										}
									else {
										console.log ("checkFeedNowCommand: data == " + jsonStringify (data));
										displayPage ();
										}
									});
								});
							itemsObject.append (checkButton);
							return (itemsObject);
							}
						function getItems () { //10/8/22 by DW
							return ($("<span>" + theFeed.ctItems + ".</span>"));
							}
						function getItemsRow () {
							const maxCharsItemText = 280, maxItems = 5;
							var theRow = $("<tr></tr>");
							theRow.append ("<td class=\"tdLabel\">Items:</td>");
							var td = $("<td class=\"clickToExpand\">Click to <span id=\"idExpandOrCollapse\">expand</span>.</td>");
							var theItems, theContainer, flExpanded = false;
							td.click (function (ev) {
								td.blur ();
								ev.preventDefault ();
								ev.stopPropagation ();
								function getItems (callback) {
									if (theItems === undefined) {
										getFeedItems (feedurl, maxItems, function (err, itemsFromServer) {
											if (err) {
												callback (err.message);
												}
											else {
												function getItemText (item) {
													var itemtext = item.title;
													if (itemtext === undefined) {
														itemtext = maxStringLength (stripMarkup (item.description), maxCharsItemText, true, true);
														}
													return (itemtext);
													}
												console.log (jsonStringify (theItems));
												theItems = itemsFromServer;
												theContainer = $("<div class=\"divRecentItems\"></div>");
												const theList = $("<ul class=\"ulRecentItems\"></ul>");
												theItems.forEach (function (item, ix) {
													if (ix < maxItems) {
														const itemtext = getItemText (item);
														if (itemtext !== undefined) {
															const li = $("<li><div class=\"divItemTitlex\">" + itemtext + "</div></il>");
															theList.append (li);
															}
														}
													});
												theContainer.append (theList);
												td.append (theContainer);
												callback (undefined, theContainer);
												}
											});
										}
									else {
										callback (undefined, theContainer);
										}
									}
								getItems (function (err, theContainer) {
									if (err) {
										myAlertDialog (err.message);
										}
									else {
										if (flExpanded) {
											$(theContainer).css ("display", "none");
											}
										else {
											$(theContainer).css ("display", "block")
											}
										flExpanded = !flExpanded;
										$("#idExpandOrCollapse").text ((flExpanded) ? "collapse" : "expand");
										}
									});
								});
							theRow.append (td);
							return (theRow);
							}
						function getSubscribeOrUnsubscribeButton () {
							var theRow = $("<tr></tr>");
							var theContainer = $("<td colspan=\"2\"><div class=\"divSubscribeButton\"></div></td>");
							
							function getButtonText () {
								var buttontext = (flSubscribed) ? "Unsubscribe" : "Subscribe";
								return ("<i class=\"fa fa-rss\"></i> " + buttontext);
								}
							
							var theButton = $("<button class=\"btn btn-primary btnSubscribe\" type=\"button\">" + getButtonText () + "</button>");
							
							theContainer.append (theButton);
							theRow.append (theContainer);
							
							theButton.click (function () {
								theButton.blur ();
								function flipButton () {
									flSubscribed = !flSubscribed;
									theButton.html (getButtonText ());
									}
								if (flSubscribed) {
									unsubscribe (feedurl, function () {
										location.reload ();
										});
									}
								else {
									subscribe (feedurl, function () {
										location.reload ();
										});
									}
								});
							
							return (theRow);
							
							
							}
						
						var divFeedViewerPage = $("<div class=\"divFeedViewerPage\"></div>");
						var divExplain = $("<div class=\"divFeedlistExplain\"><h1>Feed info page</h1><p>Here's the info we have about this feed.</p></div>");
						divFeedViewerPage.append (divExplain);
						
						var divContainer = $("<div class=\"divFeedInfo\"></div>"); //7/15/23 by DW
						var theTable = $("<table class=\"table tableForFeedPage\"></table>");
						divContainer.append (theTable);
						
						theTable.append (getRow ("Title", getTitle ()))
						theTable.append (getRow ("Description", getDescription ()));
						theTable.append (getRow ("Feed", getFeed (), "View the feed in xmlViewer app."));
						
						if (theFeed.feedId !== undefined) { //2/3/24 by DW
							theTable.append (getRow ("Feed id", getFeedId (), "View the feed in xmlViewer app."));
							}
						
						//reading list -- 10/11/23 by DW
							try {
								if ((theSubscription.urlReadingList !== undefined) && (theSubscription.urlReadingList.length > 0)) {
									theTable.append (getRow ("Reading list", getReadingList (), "This feed comes from a reading list."));
									}
								}
							catch (err) {
								}
						
						
						if (userIsSignedIn ()) { //10/28/22 by DW
							theTable.append (getRow ("Categories", getCategories ())); //9/6/22 by DW
							}
						
						theTable.append (getRow ("View as", getViewAs ())); //7/15/23 by DW
						theTable.append (getRow ("When added", getWhenAdded ()));
						theTable.append (getRow ("When updated", getWhenUpdated (), "When last new item was found"));
						theTable.append (getRow ("When checked", getWhenChecked ()));
						theTable.append (getRow ("Items / Checks", getItemsOverChecks ()));
						
						if (theFeed.urlCloudServer !== undefined) { //11/8/22 by DW
							theTable.append (getRow ("Last renew", getWhenLastCloudRenew (), "When last registered with rssCloud server."));
							}
						
						theTable.append (getRow ("Secs to read", getSecsToRead (), "How long it took the server to read the feed"));
						if (followers !== undefined) {
							theTable.append (getRow ("Subscribers", getFollowers ()));
							}
						
						if (userIsSignedIn ()) { //10/28/22 by DW
							theTable.append (getSubscribeOrUnsubscribeButton ()); //it takes up both table cells
							}
						
						divFeedViewerPage.append (divContainer);
						
						$(".divSignedOn").empty ();
						$(".divSignedOn").append (divFeedViewerPage);
						
						
						activateToolTips (); //9/12/22 by DW
						
						console.log ("viewTraditionalFeedPage: " + secondsSince (whenstart) + " secs.");
						}
					});
				});
			});
		}
	displayPage ();
	}
