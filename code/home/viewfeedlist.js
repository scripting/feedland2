var currentFeedlist;
var readingListCache = new Object (); //10/29/23 by DW

function viewFeedlist (theList, userOptions) {
	var ixRowCursor = 0, theCursorRow, theRowArray = new Array (), savedCursorUrl = undefined; //12/27/22 by DW
	const rightCaret = "<i class=\"fa fa-caret-right feedListCaret darkCaretColor\"></i>";
	const downCaret = "<i class=\"fa fa-caret-down feedListCaret lightCaretColor\"></i>";
	var divFeedList; //9/23/22 by DW
	var restorableItems; //9/3/22 by DW
	var options = { //12/15/20; by DW
		maxItems: Infinity,
		sortBy: "whenUpdated", 
		flReverseSort: true, //sort from z to a instead of a to z -- 7/11/22 by DW
		mySubs: undefined,
		flCheckboxes: true,
		flSubsCount: true,
		flFeedNumbering: false,
		title: "",
		description: "",
		flWhenColumn: true, //the hotlist doesn't display this column -- 7/30/22 by DW
		opmlUrlName: undefined, //7/30/22 by DW
		opmlUrlSpecial: undefined, 
		whereToAppend: undefined, //10/12/22 by DW
		catname: undefined, //10/12/22 by DW
		flIncludeExplain: true, //12/26/22 by DW
		searchbox: undefined, 
		flOpmlLink: true,
		flAddFeedButton: true,
		flHandleNavigationKeystrokes: true, //12/28/22 by DW
		urlForOpmlLink: undefined, //6/2/23 by DW
		thisFeedHasNoItemsString: "This feed has no items.",
		extraContainerClass: undefined //12/7/23 by DW
		};
	
	function scrollToMakeVisible (obj) { //12/27/22 by DW
		obj [0].scrollIntoView ({
			behavior: "smooth", 
			block: "nearest"
			});
		}
	function getRownum (feedUrl) { 
		var rownum = 0;
		theRowArray.forEach (function (item, ix) {
			if (item.attr ("data-feedurl") == feedUrl) {
				rownum = ix;
				}
			});
		return (rownum);
		}
	function moveCursorTo (rownum) { 
		if (options.flHandleNavigationKeystrokes) {
			const className = "trFeedCursor";
			if (theCursorRow !== undefined) {
				theCursorRow.removeClass (className);
				}
			theCursorRow = theRowArray [rownum];
			theCursorRow.addClass ("trFeedCursor");
			scrollToMakeVisible (theCursorRow);
			ixRowCursor = rownum;
			}
		}
	function moveCursorUp () {
		if (ixRowCursor <= 0) {
			speakerBeep ();
			}
		else {
			moveCursorTo (ixRowCursor - 1);
			}
		}
	function moveCursorDown () {
		if (ixRowCursor >= (theRowArray.length - 1)) {
			speakerBeep ();
			}
		else {
			moveCursorTo (ixRowCursor + 1);
			}
		}
	function toggleExpand () {
		var theRow = theRowArray [ixRowCursor];
		theRow.children (".tdWedge").click ();
		}
	
	function saveCursor () {
		savedCursorUrl = theCursorRow.attr ("data-feedurl");
		}
	function restoreCursor () {
		ixRowCursor = getRownum (savedCursorUrl);
		moveCursorTo (ixRowCursor);
		}
	
	for (var x in userOptions) {
		options [x] = userOptions [x];
		}
	
	function getListForCategory () { //10/12/22 by DW
		const catname = stringLower (options.catname);
		if ((catname === undefined) || (catname.length == 0) || (catname == "all")) {
			return (theList);
			}
		else {
			let newList = new Array ();
			theList.forEach (function (theFeed) {
				theFeed.categories.forEach (function (theCat) {
					if (theCat == catname) {
						newList.push (theFeed);
						}
					});
				});
			return (newList);
			}
		}
	theList = getListForCategory ();
	
	function fixMissingTitles () { //4/6/24 by DW
		theList.forEach (function (item) {
			if (item.title === undefined) {
				item.title = "";
				}
			});
		}
	function getTimeString (when) {
		var s = getFacebookTimeString (when);
		s = replaceAll (s, "Just now", "now");
		return (s);
		}
	function encode (s) { //8/11/21 by DW
		s = encodeXml (s);
		s = replaceAll (s, "'", "&" + "quot;"); //10/15/21 by DW
		return (s);
		}
	function getOpmlLink () {
		var url;
		if (options.opmlUrlSpecial === undefined) {
			if (options.urlForOpmlLink === undefined) {
				url = "/opml?screenname=" + encodeURIComponent (options.opmlUrlName);
				if (options.catname !== undefined) { //10/6/23 by DW
					url += "&catname=" + encodeURIComponent (stringLower (options.catname));
					}
				}
			else {
				url = options.urlForOpmlLink;
				}
			}
		else {
			switch (options.opmlUrlSpecial) {
				case "hotlist": 
					url = "/opmlhotlist";
					break;
				}
			}
		var xmlIcon = $("<div class=\"divFeedlistOpmlLink\"><a href=\"" + url + "\" target=\"_blank\"><div class=\"divXmlIcon\">XML</div></a></div>"); 
		addToolTip (xmlIcon, "Get the OPML for this list");
		return (xmlIcon);
		}
	function getFeedListExplain () {
		var divFeedListExplain = $("<div class=\"divFeedListExplain\"></div>");
		function getAddFeedButton () {
			var theButtonContainer = $("<div class=\"divAddFeedButton\"></div>");
			var theButton = $("<button class=\"btn\"><i class=\"fa fa-plus\"></i>&nbsp;&nbsp;Feed</button>");
			theButtonContainer.append (theButton);
			addToolTip (theButton, "Click here to subscribe to a single feed.");
			theButton.click (function (ev) {
				console.log ("button clicked");
				addToFeedsMenu ();
				theButton.blur ();
				});
			return (theButtonContainer);
			}
		var divRightColumn = $("<div class=\"divExplainRightColumn\"></div>");
		if (options.flOpmlLink) { //12/26/22 by DW
			divRightColumn.append (getOpmlLink ());
			}
		if (options.flAddFeedButton) { //12/26/22 by DW
			divRightColumn.append (getAddFeedButton ());
			}
		divFeedListExplain.append (divRightColumn);
		
		divFeedListExplain.append (getExplainText (options.title, options.description));
		return (divFeedListExplain);
		}
	function getColumnHeaders () {
		const chArrowDown = "<i class=\"iHeaderArrow fa fa-arrow-down\"></i>", chArrowUp = "<i class=\"iHeaderArrow fa fa-arrow-up\"></i>";
		var theHeaders = $("<tr class=\"trHeaderRow\"></tr>");
		function getClickableHeader (headertext, sortvalue, toolTipText, flAlignRight=false, extraClass="") {
			if (extraClass.length > 0) { //12/6/23 by DW
				extraClass += " ";
				}
			var theClass = (flAlignRight) ? " class=\"" + extraClass + "tdRight\"" : "";
			if (sortvalue == options.sortBy) {
				headertext = "<span class=\"spHighlightedHeader\">" + headertext + "</span>";
				}
			
			var th = $("<th" + theClass + "></th>");
			var thText = $("<span>" + headertext + "</span>");
			addToolTip (thText, toolTipText, "right");
			th.append (thText);
			
			$(th).click (function (ev) {
				if (options.sortBy == sortvalue) { //7/11/22 by DW -- click a header again to reverse the sort
					options.flReverseSort = !options.flReverseSort;
					}
				else {
					options.sortBy = sortvalue;
					options.flReverseSort = false;
					}
				sortTheList ();
				buildTheFeedViewer ();
				appPrefs.sortFeedListBy = sortvalue;
				appPrefs.sortFeedReverse = options.flReverseSort;
				prefsChanged ();
				});
			return (th);
			}
		$(theHeaders).append ("<th></th>");
		if (options.flCheckboxes) { //10/27/22 by DW
			$(theHeaders).append ("<th></th>");
			}
		
		if (options.flFeedNumbering) {
			$(theHeaders).append ("<th></th>");
			}
		
		$(theHeaders).append (getClickableHeader ("Title", "title", "Sort the list by the feed's title"));
		if (options.flWhenColumn) {
			$(theHeaders).append (getClickableHeader ("When", "whenUpdated", "Sort list by when the feed last updated", true));
			}
		$(theHeaders).append (getClickableHeader ("Ct", "ctSubs", "Sort list by the number of subscribers", true, "notDisplayedOnMobile"));
		return (theHeaders);
		}
	function activateBootstrapStuff () {
		$("[data-toggle=\"popover\"]").popover ();
		activateToolTips ();
		}
	function saveExpandedFeedItems () { //9/3/22 by DW
		restorableItems = new Object ();
		$(".trRecentItems").each (function () {
			var feedUrl = $(this).attr ("data-feedurl");
			restorableItems [feedUrl] = this;
			});
		}
	function restoreExpandedFeedItems () {
		for (var feedUrlToBeRestored in restorableItems) {
			$(".trFeed").each (function () {
				var feedUrl = $(this).attr ("data-feedurl");
				if (feedUrl == feedUrlToBeRestored) {
					var theObject = restorableItems [feedUrl];
					this.after (theObject);
					$(this).trigger ("restoreWedge");
					}
				});
			}
		restorableItems = undefined;
		}
	function removeDuplicatesFromTheList () { //1/1/24 by DW
		var theNewList = new Array (), urlsWeAlreadyHave = new Object ();
		function buildUrlsWeAlreadyHave () {
			theList.forEach (function (feedRec) {
				if (feedRec.urlReadingList === undefined) { 
					urlsWeAlreadyHave [feedRec.feedUrl] = true;
					}
				});
			}
		function isUnique (feedRec) {
			if (urlsWeAlreadyHave [feedRec.feedUrl] === undefined) {
				return (true);
				}
			else {
				return (false);
				}
			}
		buildUrlsWeAlreadyHave ();
		theList.forEach (function (feedRec) {
			if (feedRec.urlReadingList === undefined) { 
				theNewList.push (feedRec);
				}
			else {
				if (isUnique (feedRec)) {
					theNewList.push (feedRec);
					}
				}
			});
		theList = theNewList;
		}
	function sortTheList () {
		function getCountForSorting (theCount) { //6/3/23 by DW
			if (theCount === undefined) {
				return (0);
				}
			else {
				return (theCount);
				}
			}
		function getDateForSorting (theDate) { //6/3/23 by DW
			if (theDate === undefined) {
				return (new Date (0));
				}
			else {
				return (new Date (theDate));
				}
			}
		theList.sort (function (a, b) {
			switch (options.sortBy) {
				case "title":
					var alower = trimWhitespace (a.title.toLowerCase ()), val; //9/30/23 by DW
					var blower = trimWhitespace (b.title.toLowerCase ());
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
				case "whenUpdated":
					var adate = getDateForSorting (a.whenUpdated), bdate = getDateForSorting (b.whenUpdated);
					if (options.flReverseSort) { //7/11/22 by DW
						let tmp = adate;
						adate = bdate;
						bdate = tmp;
						}
					return (bdate - adate);
				case "ctSubs":
					const acount = getCountForSorting (a.ctSubs), bcount = getCountForSorting (b.ctSubs);
					if (options.flReverseSort) { //7/11/22 by DW
						return (acount - bcount);
						}
					else {
						return (bcount - acount);
						}
				}
			});
		}
	function buildOneRow (theFeed, rownum) {
		var theRow = $("<tr class=\"trFeed\"></tr>");
		
		if (options.flHandleNavigationKeystrokes) { //12/27/22 by DW
			theRowArray.push (theRow);
			if (rownum == ixRowCursor) { 
				moveCursorTo (rownum);
				}
			}
		
		theRow.attr ("data-feedurl", theFeed.feedUrl);
		var flSubscribed = userIsSubscribed (theFeed.feedUrl), trClass = "";
		var tdWedge, flSubsAdded = false, flExpanded = false; 
		
		function appendCell (theObject) {
			if (theObject !== undefined) {
				theRow.append (theObject);
				}
			}
		function getFeedNumberCell () {
			return ($ ("<td class=\"tdFeedNumber\">" + (rownum + 1) + ".</td>"));
			}
		function getExpandableWedgeCell () {
			var flExpandInProgress = false; //10/26/22 by DW
			var theNewRow; //11/12/22 by DW -- moved it out to this level so we can delete it when collapsed
			function getFeedItemsForWedgeExpand (theFeed, maxItems, callback) { //6/2/23 by DW
				if (feedNotInDatabase (theFeed)) {
					const message = "Can't expand because feed isn't in the database.";
					callback ({message});
					}
				else {
					getFeedItems (theFeed.feedUrl, maxItems, callback);
					}
				}
			tdWedge = $("<td class=\"tdWedge\">" + rightCaret + "</td>");
			tdWedge.click (function () {
				const maxCharsItemText = 280, maxItems = 5;
				function expandItemList (displayError) {
					getFeedItemsForWedgeExpand (theFeed, maxItems, function (err, theItems) {
						if (err) {
							displayError (err.message);
							}
						else {
							function getItemText (item) {
								var itemtext = item.title;
								if (itemtext === undefined) {
									itemtext = maxStringLength (stripMarkup (item.description), maxCharsItemText, true, true);
									}
								return (itemtext);
								}
							theContainer = $("<div class=\"divRecentItems\"></div>");
							const theList = $("<ul class=\"ulRecentItems\"></ul>");
							
							if (theItems.length == 0) {
								const li = $("<li><div>" + options.thisFeedHasNoItemsString + "</div></il>");
								theList.append (li);
								}
							else {
								theItems.forEach (function (item, ix) {
									if (ix < maxItems) {
										var itemtext = getItemText (item), theLink = "";
										if (itemtext !== undefined) {
											if (item.pubDate !== undefined) { //10/20/22 by DW -- some items don't have a pubDate
												theLink = getUpdateableTime (item.pubDate, "", false, item.link);
												}
											else {
												if (item.link !== undefined) {
													theLink = "<a href=\"" + item.link + "\">Link</a>";
													}
												}
											const theContainer = $("<span class=\"spFeedItemWhenContainer\"></span>");
											theContainer.append (theLink);
											
											const li = $("<li><div></div></il>");
											li.append (itemtext);
											li.append (theContainer);
											theList.append (li);
											$(theLink).mouseenter (function (ev) {
												var popover = theLink;
												$(popover).data ("toggle", "popover");
												$(popover).data ("placement", "top");
												$(popover).data ("html", "true");
												
												const description = "<div class=\"divFeedItemPopover\">" + maxStringLength (item.description, 280, true, true) + "</div>"; 
												$(popover).data ("content", description);
												
												
												$(popover).popover ("show");
												});
											$(theLink).mouseleave (function (ev) {
												var popover = theLink;
												$(popover).data ("content", "");
												$(popover).popover ("hide");
												});
											}
										}
									});
								}
							
							
							
							theContainer.append (theList);
							
							theNewRow = $("<tr class=\"trRecentItems\"></tr>");
							theNewRow.attr ("data-feedurl", theFeed.feedUrl);
							theNewRow.append ($("<td colspan=\"2\"></td>"));
							var td = $("<td class=\"tdContainingFeedItems\" colspan=\"5\"></td>");
							td.append (theContainer);
							theNewRow.append (td);
							theRow.after (theNewRow);
							flSubsAdded = true;
							flExpanded = true;
							tdWedge.html (downCaret);
							}
						flExpandInProgress = false;
						bumpStartupCount (); //11/12/22 by DW
						});
					}
				if (flSubsAdded) {
					var theItems = $(theRow).next ();
					if (flExpanded) {
						theItems.css ("display", "none");
						tdWedge.html (rightCaret);
						flSubsAdded = false; //11/12/22 by DW
						if (theNewRow !== undefined) { //11/12/22 by DW
							theNewRow.remove (); 
							}
						}
					else {
						theItems.css ("display", "table-row");
						tdWedge.html (downCaret);
						}
					flExpanded = !flExpanded;
					}
				else {
					if (!flExpandInProgress) {
						flExpandInProgress = true;
						console.log (new Date ().toLocaleTimeString () + ": expanding " + theFeed.title);
						expandItemList (myAlertDialog);
						}
					}
				});
			
			
			return (tdWedge);
			}
		function getFeedTitle () {
			var theTd = getFeedTitleCell (theFeed);
			if (flSubscribed) {
				var optionalclass = "";
				if (!emptyCategories (theFeed.categories)) {
					optionalclass = " darkCategorySelector ";
					}
				var tag = $("<span class=\"spCategorySelector" + optionalclass + "\"><i class=\"fa fa-tag\"></i></span>"); //9/4/22 by DW
				
				var tooltiptext = ""; //10/6/23 by DW -- tooltip now shows categories already chosen
				if (theFeed.categories !== undefined) {
					theFeed.categories.forEach (function (catname) {
						tooltiptext += ((tooltiptext.length > 0) ? ", " : "") + catname;
						});
					}
				if (tooltiptext.length == 0) {
					tooltiptext = "Choose categories for feed";
					}
				addToolTip (tag, tooltiptext);
				
				tag.click (function () {
					chooseCategoriesDialog (theList, rownum, tag);
					});
				theTd.append (tag);
				}
			return (theTd);
			}
		function getXmlLinkCell () {
			return ($ ("<td>" + xmlViewerLink (theFeed.feedUrl, feedIcon) + "</td>"));
			}
		function getSubsCountCell () {
			if (options.flSubsCount) { //12/13/20 by DW
				const ct = (theFeed.ctSubs === undefined) ? "" : theFeed.ctSubs; //6/2/23 by DW
				return ($ ("<td class=\"tdRight tdSubsCount\"><span id=\"idCount" + rownum + "\">" + ct + "</span></td>"));
				}
			else {
				return (undefined);
				}
			}
		function getPopoverHtml (theFeed) {
			var htmltext = "";
			function add (s) {
				htmltext += s;
				}
			function addRow (name, value, flHtmltext=false) {
				if (value == null) {
					console.log (name + " is null");
					}
				if (value !== undefined) {
					value = value.toString ();
					if (value.length > 0) {
						add ("<tr>");
						if (!endsWith (name, "?")) {
							name += ":";
							}
						add ("<td>" + name + "&nbsp;</td>");
						
						const valuetext = (flHtmltext) ? value : encode (value); //10/29/23 by DW
						add ("<td class=\"tdRight\">" + valuetext + "</td>");
						
						add ("</tr>");
						}
					}
				}
			function addLine (theLine) {
				if (theLine !== undefined) {
					add ("<tr><td colspan=\"2\">" + addPeriodAtEnd (theLine) + "</td></tr>");
					}
				}
			function addSpacer () {
				}
			function getReadingList (callback) {
				if (theFeed.urlReadingList !== undefined) {
					if (readingListCache [theFeed.urlReadingList] !== undefined) {
						callback (undefined, readingListCache [theFeed.urlReadingList]);
						}
					else {
						getReadingListInfo (theFeed.urlReadingList, function (err, theList) {
							if (err) {
								callback (err);
								}
							else {
								readingListCache [theFeed.urlReadingList] = theList;
								callback (undefined, theList);
								}
							});
						}
					}
				else {
					callback ();
					}
				}
			function getReadingListLink () { //10/29/23 by DW
				const fname = stringLastField (theFeed.urlReadingList, "/");
				const id = "idReadingListLink";
				const htmltext = "<span id=\"" + id + "\">" + fname + "</span>";
				console.log ("getReadingListLink: id == " + id);
				getReadingList (function (err, theReadingList) {
					var theText = "";
					if (err) {
						theText = "error";
						}
					else {
						theText = theReadingList.title;
						}
					
					setTimeout (function () { //see comment at head of function -- 10/30/23 by DW
						$("#" + id).text (theText);
						}, 10);
					
					});
				return (htmltext);
				}
			add ("<table class=\"feedInfoTable table\">");
			
			if (theFeed.ctSubs === undefined) { //6/2/23 by DW
				addLine (theFeed.description);
				}
			else {
				addRow ("Subscribers", theFeed.ctSubs);
				addRow ("Checks", theFeed.ctChecks);
				addRow ("Items", theFeed.ctItems);
				if (theFeed.ctErrors > 0) {
					addRow ("Errors", theFeed.ctErrors);
					if (theFeed.ctConsecutiveErrors > 0) {
						addRow ("Consec errors", theFeed.ctConsecutiveErrors);
						}
					}
				
				
				addRow ("When added", getTimeString (theFeed.whenCreated));
				addRow ("When updated", getTimeString (theFeed.whenUpdated));
				addRow ("When checked", getTimeString (theFeed.whenChecked));
				if (theFeed.ctErrors > 0) {
					if (theFeed.whenLastError != "1970-01-01T00:00:00.000Z") {
						addRow ("When last error", getTimeString (theFeed.whenLastError));
						}
					}
				
				if (theFeed.urlReadingList !== undefined) { //10/29/23 by DW
					addRow ("Reading list", getReadingListLink (), true);
					}
				
				if (theFeed.whoFirstSubscribed !== undefined) {
					addRow ("Who added", theFeed.whoFirstSubscribed);
					}
				addRow ("Secs to read", theFeed.ctSecs);
				add ("</table>");
				}
			
			return (htmltext);
			}
		function getFeedInfoCell () {
			function hidePopover (thePopover) {
				$(thePopover).data ("content", "");
				$(thePopover).popover ("hide");
				}
			var infoCell = $("<td class=\"tdInfoIcon\"></td>");
			var popover = $("<span></span>");
			
			const feedStatus = (theFeed.ctConsecutiveErrors > 0) ? "feedIsError" : "feedIsOk";
			popover.append ("<i class=\"fa fa-info-circle " + feedStatus + "\"></i>"); //2/19/24 by DW
			infoCell.append (popover);
			$(infoCell).mouseenter (function (ev) {
				var theText = getPopoverHtml (theFeed);
				$(popover).data ("toggle", "popover");
				$(popover).data ("placement", "right");
				$(popover).data ("html", "true");
				$(popover).data ("content", theText);
				$(popover).data ("title", "<span class=\"spPopoverTitle\">" + encode (theFeed.title) + "</span>");
				$(popover).popover ("show");
				});
			$(infoCell).mouseleave (function (ev) {
				hidePopover (popover);
				});
			$(infoCell).click (function (ev) {
				window.location.href = "?feedurl=" + encodeURIComponent (theFeed.feedUrl);
				});
			return (infoCell);
			}
		appendCell (getExpandableWedgeCell ());
		if (options.flCheckboxes) { //10/27/22 by DW
			appendCell (getCheckboxCell (theFeed));
			}
		if (options.flFeedNumbering) { //9/17/22 by DW -- how can the hotlist not have numbers
			appendCell (getFeedNumberCell ());
			}
		appendCell (getFeedTitle ()); 
		if (options.flWhenColumn) {
			appendCell (getWhenUpdatedCell (theFeed.whenUpdated, theFeed)); 
			}
		appendCell (getSubsCountCell ());
		appendCell (getFeedInfoCell ());
		
		$(theRow).on ("feedUpdate", function (ev, theUpdatedFeed, placeToStoreOptions) {
			if (theUpdatedFeed.feedUrl == theFeed.feedUrl) {
				for (var x in theUpdatedFeed) { //7/10/22 by DW
					theFeed [x] = theUpdatedFeed [x];
					}
				placeToStoreOptions.flFoundFeed = true;
				}
			});
		$(theRow).on ("restoreWedge", function () { //9/3/22 by DW
			flSubsAdded = true;
			flExpanded = true;
			tdWedge.html (downCaret);
			});
		$(theRow).click (function () { //12/28/22 by DW
			moveCursorTo (getRownum (theFeed.feedUrl));
			});
		
		return (theRow);
		}
	function buildContainer () { //9/23/22 by DW
		
		var extraClass = "";
		if (options.extraContainerClass !== undefined) { //12/7/23 by DW
			extraClass = " " + options.extraContainerClass;
			}
		
		var divFeedListContainer = $("<div class=\"divFeedListContainer" + extraClass + "\"></div>"); //12/7/23 by DW
		if (options.flIncludeExplain) { //12/26/22 by DW
			divFeedListContainer.append (getFeedListExplain ());
			}
		if (options.searchbox !== undefined) {
			divFeedListContainer.append (options.searchbox);
			}
		var divFeedList = $("<div class=\"divFeedList\"></div>");
		divFeedListContainer.append (divFeedList);
		
		if (options.whereToAppend === undefined) { //10/12/22 by DW
			options.whereToAppend = $(".divSignedOn");
			}
		
		options.whereToAppend.empty (); //10/12/22 by DW
		options.whereToAppend.append (divFeedListContainer);
		
		return (divFeedList);
		}
	function buildTheFeedViewer () {
		var theTable = $("<table class=\"table\"></table>");
		$(theTable).append (getColumnHeaders ()); //7/5/22 by DW
		theList.forEach (function (theFeed, i) {
			if (i <= options.maxItems) {
				if (theFeed.title != null) {
					theTable.append (buildOneRow (theFeed, i));
					}
				}
			});
		
		divFeedList.empty ();
		divFeedList.append (theTable);
		}
	function removeErrorFeeds () { //11/28/23 by DW
		var newList = new Array ();
		theList.forEach (function (item) {
			if (item.whenChecked !== undefined) {
				newList.push (item);
				}
			});
		theList = newList;
		}
	
	console.log ("viewFeedList");
	fixMissingTitles (); //4/6/24 by DW
	divFeedList = buildContainer (); //9/23/22 by DW
	removeDuplicatesFromTheList (); //1/1/24 by DW
	sortTheList ();
	removeErrorFeeds (); //11/28/23 by DW
	buildTheFeedViewer ();
	activateBootstrapStuff ();
	
	var handle = $("<div></div>");
	$(handle).on ("feedUpdate", function (event, theUpdatedFeed) {
		var placeToStoreOptions = {flFoundFeed: false};
		$(".divFeedList table tr").trigger ("feedUpdate", [theUpdatedFeed, placeToStoreOptions]);
		if (placeToStoreOptions.flFoundFeed !== undefined) {
			
			saveCursor (); //12/28/22 by DW
			saveExpandedFeedItems (); //9/3/22 by DW
			sortTheList ();
			buildTheFeedViewer ();
			restoreExpandedFeedItems (); 
			restoreCursor ();
			activateBootstrapStuff ();
			}
		});
	
	if (options.flHandleNavigationKeystrokes) { //12/27/22 by DW
		$("body").keydown (function (ev) { //12/27/22 by DW
			
			if ($("#idPrefsDialog").css ("display") == "none") {
				if ($(".divAskDialog").length == 0) {
					if ($(".divOutlineDialogOutline").length == 0) { //9/30/23 by DW
						let flconsume = false; //9/30/23 by DW
						switch (ev.which) {
							case 13:
								toggleExpand ();
								flconsume = true;
								break;
							case 38: 
								moveCursorUp ();
								flconsume = true;
								break;
							case 40: 
								moveCursorDown ();
								flconsume = true;
								break;
							}
						if (flconsume) {
							ev.stopPropagation ();
							ev.preventDefault ();
							}
						}
					}
				}
			});
		}
	
	return (handle);
	}

function viewUserPage (screenname, catname, whereToAppend) {
	const myname = getScreenName ();
	var subsToDisplay; //the subscriptions list we're displaying
	var usersSubs; //the subscriptions of the current user
	
	function getSubs (callback) {
		usersSubs = globals.userSubscriptions;
		if (screenname == myname) {
			subsToDisplay = usersSubs;
			callback (undefined);
			}
		else {
			getSubscriptions (screenname, function (err, theSubs) {
				if (err) {
					callback (err);
					}
				else {
					subsToDisplay = theSubs;
					callback ();
					}
				});
			}
		}
	getSubs (function (err) { //sets subsToDisplay and usersSubs
		if (err) {
			alertDialog ("Can't display the list because there was an error: " + err.message);
			}
		else {
			var addFeedButton = "";
			if (screenname == myname) { //viewing page with your own subs
				addFeedButton = "<div class=\"divAddFeedButton\"><button class=\"btn\" onclick=\"subscribeCommand ()\"><i class=\"fa fa-plus\"></i>&nbsp;&nbsp;Feed</button></div>";
				}
			
			var titletext = screenname + " > feeds";
			if (catname !== undefined) {
				titletext += " > " + catname;
				}
			
			
			var options = {
				mySubs: usersSubs,
				sortBy: appPrefs.sortFeedListBy,
				flReverseSort: appPrefs.sortFeedReverse,
				title: titletext, //10/6/23 by DW
				opmlUrlName: screenname,
				description: "A list of feeds that " + linkToRiverPage (screenname, catname) + " is subscribed to.",
				whereToAppend, //10/12/22 by DW
				catname //10/12/22 by DW
				};
			
			currentFeedlist = viewFeedlist (subsToDisplay, options);
			$("#idFeedlistExplain").html ("<h1>" + screenname + "'s subs</h1><p>" + addFeedButton + "Here's a list of the feeds that " + linkToRiverPage (screenname, catname) + " is subscribed to.</p>");
			
			if (screenname == myname) { //10/30/22 by DW
				if (subsToDisplay.length < 10) {
					if (appPrefs.flCanOfferToAddFeeds) {
						assureCanAddNewAccounts (); //12/12/22 by DW -- doesn't return if it can't
						addAFewFeeds ();
						}
					}
				appPrefs.flCanOfferToAddFeeds = false;
				prefsChanged ();
				}
			}
		
		});
	}
function viewHotlist () {
	const maxHotlistItems = 100;
	getHotlist (function (err, theHotlist) {
		if (err) {
			myAlertDialog (err.message);
			}
		else {
			var options = {
				mySubs: globals.userSubscriptions,
				maxItems: maxHotlistItems,
				sortBy: "ctSubs", //it's the hotlist after all
				flReverseSort: false,
				title: "The FeedLand Hotlist",
				opmlUrlSpecial: "hotlist",
				description: "The " + maxHotlistItems + " most popular feeds in FeedLand.",
				flWhenColumn: false, //include the When column
				flFeedNumbering: true, //9/17/22 by DW
				extraContainerClass: "divHotlistContainer" //12/7/23 by DW
				};
			viewFeedlist (theHotlist, options)
			}
		});
	}
function viewHotlistInMarkdown () {
	getHotlist (function (err, theHotlist) {
		if (err) {
			myAlertDialog (err.message);
			}
		else {
			const pipe = " | ";
			var mdtext = "";
			function add (s) {
				mdtext += s + "\r\n";
				}
			add ("## The FeedLand Hotlist");
			add ("### The 100 most popular feeds in FeedLand.");
			add ("")
			add ("| ix | Website | Feed | Count |");
			add ("|:-----:| ----- | ----- |:-----:|");
			theHotlist.forEach (function (item, ix) {
				const titlestring = maxStringLength (item.title, 30, false, true);
				const title = replaceAll (titlestring, "|", "-");
				const htmllink = "[" + title + "](" + item.htmlUrl + ")";
				const feedlink = "[feed](" + item.feedUrl + ")";
				add ("| " + (ix + 1) + ". | " + htmllink + " | " + feedlink + " | " + item.ctSubs + " | ");
				})
			console.log (mdtext);
			}
		});
	}
function viewFeedSearch (searchfor="") { //12/26/22 by DW
	var feedSearchOptions = {
		title: "Search results",
		description: "Finally we have a search command for feeds.",
		mySubs: globals.userSubscriptions,
		maxItems: 100,
		sortBy: "ctSubs", 
		flReverseSort: false,
		opmlUrlSpecial: "hotlist",
		flWhenColumn: true, 
		flFeedNumbering: true,
		flIncludeExplain: true,
		searchbox: getSearchBox (searchfor),
		flOpmlLink: false,
		flAddFeedButton: false,
		flHandleNavigationKeystrokes: false
		};
	function pushState (searchfor) {
		var state = {
			searchfor
			};
		history.pushState (state, "", "/?search=" + encodeURIComponent (searchfor));
		}
	function doSearch (searchfor) {
		pushState (searchfor);
		getFeedSearch (searchfor, function (err, theSearchResults) {
			if (err) {
				myAlertDialog (err.message);
				}
			else {
				viewFeedlist (theSearchResults, feedSearchOptions)
				}
			});
		}
	function getSearchBox (searchfor) {
		var theSearchBox = $("<div class=\"divSearchBox\"></div>");
		var theInput = $("<input type=\"text\" class=\"input-xlarge\">");
		var theButton = $("<button class=\"btn\">Go</button>");
		theSearchBox.append (theInput);
		theSearchBox.append (theButton);
		theInput.val (searchfor);
		theInput.keydown (function (ev) {
			if (ev.which == 13) {
				doSearch (theInput.val ());
				}
			});
		theButton.click (function () {
			doSearch (theInput.val ());
			});
		return (theSearchBox);
		}
	doSearch (searchfor);
	window.addEventListener ("popstate", function (ev) {
		if (ev.state != null) { //1/4/23 by DW -- it can happen
			doSearch (ev.state.searchfor);
			}
		});
	}
function viewSubscriptionList (urlOpml) { //6/2/23 by DW
	getFeedlistFromOpml (urlOpml, function (err, theFeedlist, theOutlineHead) {
		if (err) {
			alertDialog (err.message);
			}
		else {
			var options = {
				title: theOutlineHead.title,
				description: theOutlineHead.description,
				mySubs: globals.userSubscriptions,
				sortBy: "title", 
				flReverseSort: false,
				flWhenColumn: true, 
				flFeedNumbering: false,
				flIncludeExplain: true,
				searchbox: undefined,
				flOpmlLink: true,
				urlForOpmlLink: urlOpml, 
				flAddFeedButton: false,
				};
			viewFeedlist (theFeedlist, options)
			}
		});
	}
function updateFeedlistFeed (theFeed) {
	$(currentFeedlist).trigger ("feedUpdate", [theFeed]);
	}
function feedlistEveryMinute () { //7/27/22 by DW
	$(".tdFeedUpdated").trigger ("update");
	}
