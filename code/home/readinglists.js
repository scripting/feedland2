function getMyReadingLists (callback) {
	if (userIsSignedIn ()) {
		getReadingListSubscriptions (getScreenName (), function (err, theReadingLists) {
			if (err) {
				callback (err);
				}
			else {
				callback (undefined, theReadingLists);
				}
			});
		}
	else {
		callback (undefined, new Array ());
		}
	}
function viewReadingLists (theirReadingLists, userOptions) {
	
	console.log ("viewReadingLists");
	
	const whenstart = new Date ();
	
	var options = {
		title: "Reading lists",
		description: "Reading lists you can subscribe to.",
		maxTitleChars: 50,
		sortBy: appPrefs.sortUsersListBy, //name, started, latest, hits, subs
		flReverseSort: appPrefs.sortUsersReverse
		};
	
	for (var x in userOptions) {
		options [x] = userOptions [x];
		}
	
	$(".divSignedOn").empty ();
	
	function getInfoAboutTheLists (callback) {
		var theList = new Array ();
		theirReadingLists.forEach (function (item) {
			theList.push (item.opmlUrl);
			});
		getReadingListsInfo (theList, callback);
		}
	getInfoAboutTheLists (function (err, readingListsInfo) {
		function getAlternateSource (opmlUrl) {
			var alternateSource = undefined;
			readingListsInfo.forEach (function (item) {
				if (item.opmlUrl == opmlUrl) {
					alternateSource = item;
					}
				});
			return (alternateSource);
			}
		getMyReadingLists (function (err, myReadingLists) {
			if (err) {
				alertDialog (err.message);
				}
			else {
				const theContainer = $("<div class=\"divReadingLists\"></div>");
				theContainer.append (getExplainText (options.title, options.description));
				
				const theTable = $("<table class=\"table\"></table>");
				
				function sortTheList () {
					theirReadingLists.sort (function (a, b) {
						switch (options.sortBy) {
							case "created":
								var adate = new Date (a.whenCreated), bdate = new Date (b.whenCreated);
								if (options.flReverseSort) { 
									let tmp = adate;
									adate = bdate;
									bdate = tmp;
									}
								return (bdate - adate);
							case "checked":
								var adate = new Date (a.whenChecked), bdate = new Date (b.whenChecked);
								if (options.flReverseSort) { 
									let tmp = adate;
									adate = bdate;
									bdate = tmp;
									}
								return (bdate - adate);
							case "feeds":
								if (options.flReverseSort) { //7/11/22 by DW
									return (a.feedUrls.length - b.feedUrls.length);
									}
								else {
									return (b.feedUrls.length - a.feedUrls.length);
									}
							case "checks":
								if (options.flReverseSort) { //7/11/22 by DW
									return (a.ctChecks - b.ctChecks);
									}
								else {
									return (b.ctChecks - a.ctChecks);
									}
							case "name":
								var alower = a.title.toLowerCase (), val;
								var blower = b.title.toLowerCase ();
								if (options.flReverseSort) { //7/11/22 by DW
									let tmp = alower;
									alower = blower;
									blower = tmp;
									}
								if (alower.length == 0) {
									return (1);
									}
								if (blower.length == 0) {
									return (-1);
									}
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
							}
						});
					}
				function getColumnHeaders () {
					var theHeaders = $("<tr class=\"trHeaderRow\"></tr>");
					function getHeader (name, flRight=false, flNotOnMobile=false) {
						var classes = "";
						if (flNotOnMobile) {
							classes = " notDisplayedOnMobile ";
							}
						if (flRight) {
							classes += " tdRight ";
							}
						if (classes.length > 0) {
							classes = " class=\"" + classes + "\" ";
							}
						
						var nametext = name;
						if (stringLower (name) == options.sortBy) {
							nametext = "<b>" + nametext + "</b>";
							}
						const theHeader = $("<th" + classes + ">" + nametext + "</th>");
						theHeader.click (function () {
							console.log (name);
							var sortBy = stringLower (name);
							if (options.sortBy == sortBy) {
								options.flReverseSort = !options.flReverseSort;
								}
							else {
								options.sortBy = sortBy;
								options.flReverseSort = false;
								}
							
							appPrefs.sortUsersListBy = options.sortBy;
							appPrefs.sortUsersReverse = options.flReverseSort;
							prefsChanged ();
							
							sortTheList ();
							viewTable ();
							});
						return (theHeader);
						}
					$(theHeaders).append (getHeader (""));
					$(theHeaders).append (getHeader ("Name"));
					$(theHeaders).append (getHeader ("Feeds", true));
					$(theHeaders).append (getHeader ("Created", true, true));
					$(theHeaders).append (getHeader ("Checks", true, true));
					$(theHeaders).append (getHeader ("Checked", true, true));
					return (theHeaders);
					}
				function viewTable () {
					function userIsSubscribed (opmlUrl) {
						var flSubscribed = false;
						myReadingLists.forEach (function (item) {
							if (item.opmlUrl == opmlUrl) {
								flSubscribed = true;
								}
							});
						return (flSubscribed);
						}
					theTable.empty ();
					theTable.append (getColumnHeaders ());
					theirReadingLists.forEach (function (theReadingList) {
						const theRow = $("<tr></tr>");
						
						const alternateSourceOfReadingListInfo = getAlternateSource (theReadingList.opmlUrl);
						
						function getListTitleCell () {
							var titlestring = (theReadingList.title === undefined) ? theReadingList.opmlUrl : theReadingList.title;
							titlestring = maxStringLength (titlestring, options.maxTitleChars, true, true);
							
							const theUrl = "?readinglist=" + encodeURIComponent (theReadingList.opmlUrl); //10/28/23 by DW
							const theLink = $("<a href=\"" + theUrl + "\">" + titlestring + "</a>");
							const theTitle = $("<td class=\"tdFeedTitle\"><span></span></td>");
							addToolTip (theLink, theReadingList.description);
							theTitle.append (theLink);
							return (theTitle);
							}
						function getCtChecksCell () {
							var countstring = "";
							if (theReadingList.ctChecks === undefined) {
								if (alternateSourceOfReadingListInfo !== undefined) {
									countstring = alternateSourceOfReadingListInfo.ctChecks;
									}
								}
							else {
								countstring = theReadingList.ctChecks;
								}
							const theCount = $("<td class=\"tdRight notDisplayedOnMobile\"><span>" + countstring + "</span></td>");
							return (theCount);
							}
						function getWhenCheckedCell () {
							var whenChecked = theReadingList.whenChecked;
							if (whenChecked === undefined) {
								if (alternateSourceOfReadingListInfo !== undefined) {
									whenChecked = alternateSourceOfReadingListInfo.whenChecked;
									}
								}
							const td = $("<td class=\"tdRight notDisplayedOnMobile\"></td>");
							td.append (getUpdateableTime (whenChecked, "", false));
							
							return (td);
							}
						function getCheckboxCell () {
							var theTableCell = $("<td class=\"tdFeedCheckbox\"></td>");
							if (userIsSignedIn ()) {
								var theCheckbox = $("<input type=\"checkbox\">");
								function setCheckbox (fl) {
									$(theCheckbox).prop ("checked", fl);
									}
								$(theTableCell).append (theCheckbox);
								setCheckbox (userIsSubscribed (theReadingList.opmlUrl));
								
								$(theCheckbox).click (function (ev) {
									var flChecked = $(theCheckbox).prop ("checked"); //reflects the new state of checkbox
									if (flChecked) { 
										subscribeToReadingList (theReadingList.opmlUrl, function (err, theReadingList) {
											if (err) {
												alertDialog (err.message);
												}
											else {
												setCheckbox (true);
												}
											});
										}
									else {
										unsubReadingList (theReadingList.opmlUrl, function (err, theReadingList) {
											if (err) {
												console.log (err.message);
												}
											else {
												setCheckbox (false);
												}
											});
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
						function getFeedUrlsCell () {
							const theFeedUrls = $("<td class=\"tdRight\"><span>" + theReadingList.feedUrls.length + "</span></td>");
							return (theFeedUrls);
							}
						function getWhenCreatedCell () {
							const td = $("<td class=\"tdRight notDisplayedOnMobile\"></td>"); 
							td.append (getUpdateableTime (theReadingList.whenCreated, "", false))
							return (td);
							}
						
						theRow.append (getCheckboxCell ());
						theRow.append (getListTitleCell ());
						theRow.append (getFeedUrlsCell ());
						theRow.append (getWhenCreatedCell ());
						theRow.append (getCtChecksCell ());
						theRow.append (getWhenCheckedCell ());
						
						theTable.append (theRow);
						});
					}
				viewTable ();
				theContainer.append (theTable);
				$(".divSignedOn").append (theContainer);
				activateToolTips ();
				}
			});
		});
	}

function viewUserReadingLists (screenname) { //view the reading lists for a specific user
	getReadingListSubscriptions (screenname, function (err, theReadingLists) {
		if (err) {
			alertDialog (err.message);
			}
		else {
			const options = {
				description: "Info about the reading lists " + screenname + " is subscribed to."
				};
			viewReadingLists (theReadingLists, options);
			}
		});
	}
function viewFeedCorpsReadingLists () {
	const urlFeedCorpsJson = "https://lists.feedcorps.org/?format=json";
	getTextFromWeb (urlFeedCorpsJson, function (err, jsontext) {
		if (err) {
			alertDialog (err.message);
			}
		else {
			var theReadingLists;
			try {
				theReadingLists = JSON.parse (jsontext);
				}
			catch (err) {
				alertDialog (err.message);
				return;
				}
			
			const options = {
				title: "Reading lists from FeedCorps",
				description: "Priming the pump of the bootstrap."
				};
			viewReadingLists (theReadingLists, options);
			}
		});
	}
function viewMyReadingListSubs () { //10/18/23 by DW
	if (userIsSignedIn ()) {
		doRedirect ("?readinglists=" + getScreenName ());
		}
	else {
		alertDialog ("You must be signed on to use this command.");
		}
	}
function viewOtherUsersReadingListSubs () {
	askDialog ("Screen name of user whose reading lists you want to see:", appPrefs.lastScreenname, "", function (screenname, flcancel) {
		if (!flcancel) {
			appPrefs.lastScreenname = screenname;
			prefsChanged ();
			doRedirect ("?readinglists=" + screenname);
			}
		});
	}

function getReadingListInfo (opmlUrl, callback) { //10/23/23 by DW -- move into api.js
	getReadingListsInfo ([opmlUrl], function (err, listOfLists) {
		if (err) {
			callback (err);
			}
		else {
			if (listOfLists.length == 0) {
				const message = "Can't get info about the list because it isn't in the database.";
				callback ({message});
				}
			else {
				callback (undefined, listOfLists [0]);
				}
			}
		});
	}

function viewReadingList (opmlUrl) {
	console.log ("viewReadingList: opmlUrl == " + opmlUrl);
	function getThisUsersSubscription (opmlUrl, callback) {
		if (userIsSignedIn ()) {
			getMyReadingLists (function (err, myReadingLists) {
				if (err) {
					callback (err);
					}
				else {
					let flFound = false;
					myReadingLists.forEach (function (item) {
						if (item.opmlUrl == opmlUrl) {
							callback (undefined, item);
							flFound = true;
							}
						});
					if (!flFound) {
						callback ();
						}
					}
				});
			}
		else {
			callback (undefined, undefined);
			}
		}
	getThisUsersSubscription (opmlUrl, function (err, theReadingListSubscription) {
		const flSubscribed = theReadingListSubscription !== undefined;
		getReadingListFollowers (opmlUrl, function (err, theReadingListFollowers) {
			if (err) {
				alertDialog (err.message);
				}
			else {
				const whenstart = new Date ();
				getOutlineFromWebThruProxy (opmlUrl, function (err, theOutline) {
					if (err) {
						alertDialog (err.message);
						}
					else {
						const secsToRead = secondsSince (whenstart);
						getReadingListInfo (opmlUrl, function (err, theReadingList) {
							if (err) {
								alertDialog (err.message);
								}
							else {
								console.log ("viewReadingList: theReadingList == " + jsonStringify (theReadingList));
								function getRow (name, val, tipText) {
									var theRow = $("<tr></tr>");
									
									var nameObject = $("<span>" + name + ":</span>");
									if (tipText !== undefined) {
										addToolTip (nameObject, tipText);
										}
									var tdName = $("<td class=\"tdLabel\"></td>");
									tdName.append (nameObject);
									theRow.append (tdName);
									
									var tdForVal = $("<td></td>");
									tdForVal.append (val);
									theRow.append (tdForVal)
									
									return (theRow);
									}
								function getTitle () {
									const theText = (theOutline.opml.head.title === undefined) ? "" : theOutline.opml.head.title;
									const theTitle = $("<a href=\"" + opmlUrl + "\">" + theText + "</a>");
									return (theTitle);
									}
								function getOpmlUrl () { //11/30/23 by DW
									const theUrl = $("<a href=\"" + opmlUrl + "\">" + opmlUrl + "</a>");
									return (theUrl);
									}
								function getDescription () {
									const theText = (theOutline.opml.head.description === undefined) ? "" : theOutline.opml.head.description;
									const theDescription = $("<span>" + theText + "</span>");
									return (theDescription);
									}
								function getFeeds () {
									const theFeeds = $("<span>" + theReadingList.feedUrls.length + " feeds.</span>");
									return (theFeeds);
									}
								function getViewAs () {
									const theRiverUrl = "?readinglistnews=" + encodeURIComponent (opmlUrl);
									const theFeedListUrl = "?subscriptionlist=" + encodeURIComponent (opmlUrl);
									const theViewAs = $("<span><a href=\"" + theRiverUrl + "\">River</a> or <a href=\"" + theFeedListUrl + "\">feed list</a>.</span>");
									return (theViewAs);
									}
								function getWhenAdded () {
									const theWhen = getUpdateableTime (theReadingList.whenCreated, "");
									const whenAdded = $("<span>.</span>");
									whenAdded.prepend (theWhen);
									return (whenAdded);
									}
								function getWhenChecked () {
									const theWhen = getUpdateableTime (theReadingList.whenChecked, "");
									const whenChecked = $("<span>.</span>");
									whenChecked.prepend (theWhen);
									
									var checkButton = $("<span class=\"spFeedCheckNowButton\">(Check now)</span>"); //12/13/23 by DW
									addToolTip (checkButton, "Check this feed now.");
									checkButton.click (function () {
										console.log ("checkReadingList");
										const whenstart = new Date ();
										
										checkMyReadingListSubs (opmlUrl, function (err, urlsToSubscribeTo) {
											if (err) {
												console.log (err.message);
												}
											else {
												console.log ("checkMyReadingListSubs: " + secondsSince (whenstart) + " secs.");
												console.log ("checkMyReadingListSubs: urlsToSubscribeTo == " + jsonStringify (urlsToSubscribeTo));
												}
											});
										});
									whenChecked.append (checkButton);
									
									return (whenChecked);
									}
								function getSecsToRead () {
									const theSecs = $("<span>" + secsToRead + "</span>");
									return (theSecs);
									}
								function getFollowers () {
									var s = "";
									theReadingListFollowers.forEach (function (item) {
										const url = "?readinglists=" + encodeURIComponent (item.screenname);
										if (s.length > 0) {
											s += ", ";
											}
										s += "<a href=\"" + url + "\">" + item.screenname + "</a>";
										
										
										});
									if (s.length > 0) { 
										s += ".";
										}
									var followerslist = $("<div class=\"divFeedSubscribers\">" + s + "</div>");
									return (followerslist);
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
											unsubReadingList (opmlUrl, function () {
												location.reload ();
												});
											}
										else {
											subscribeToReadingList (opmlUrl, function () {
												location.reload ();
												});
											}
										});
									
									return (theRow);
									}
								const divReadingListViewerPage = $("<div class=\"divFeedViewerPage\"></div>");
								const divExplain = $("<div class=\"divFeedlistExplain\"><h1>Reading list info page</h1><p>Here's the info we have about this reading list.</p></div>");
								divReadingListViewerPage.append (divExplain);
								
								const divContainer = $("<div class=\"divFeedInfo\"></div>"); //7/15/23 by DW
								const theTable = $("<table class=\"table tableForFeedPage\"></table>");
								
								theTable.append (getRow ("Title", getTitle ()))
								theTable.append (getRow ("Description", getDescription ()));
								theTable.append (getRow ("List", getOpmlUrl ())); //11/30/23 by DW
								theTable.append (getRow ("Feeds", getFeeds ()));
								theTable.append (getRow ("View as", getViewAs ()));
								theTable.append (getRow ("When added", getWhenAdded ()));
								theTable.append (getRow ("When checked", getWhenChecked ()));
								theTable.append (getRow ("Secs to read", getSecsToRead ()));
								theTable.append (getRow ("Subscribers", getFollowers ()));
								if (userIsSignedIn ()) { 
									theTable.append (getSubscribeOrUnsubscribeButton ()); //it takes up both table cells
									}
								
								divContainer.append (theTable);
								
								divReadingListViewerPage.append (divContainer);
								
								$(".divSignedOn").empty ();
								$(".divSignedOn").append (divReadingListViewerPage);
								}
							});
						}
					});
				}
			});
		});
	}

function viewReadingListNews (opmlUrl) {
	console.log ("viewReadingListNews");
	const divContainer = $("<div class=\"divOneCategoryRiverDisplayContainer\"></div>");
	
	$(".divSignedOn").empty ();
	$(".divSignedOn").append (divContainer);
	
	getReadingListInfo (opmlUrl, function (err, theReadingList) {
		if (err) {
			alertDialog (err.message);
			}
		else {
			const title = "News > " + theReadingList.title;
			const description = (theReadingList.description === undefined) ? "The most recent items from all feeds contained in this reading list." : theReadingList.description;
			const explainText = getExplainText (title, description);
			divContainer.append (explainText);
			displayTraditionalRiver (theReadingList.feedUrls, divContainer);
			}
		});
	}


