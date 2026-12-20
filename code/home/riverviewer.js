const flMoreButtonVisible = false; //11/25/23 by DW

var riverCache = new Object ();

function shareClick (feedItem) { //9/12/22 by DW
	const maxUrlLength = 1000;
	var url = trimWhitespace (appPrefs.urlLinkblog);
	if ((!endsWith (url, "?")) & (!endsWith (url, "&"))) { //4/4/23 by DW
		url += "?";
		}
	function encode (s) {
		return (encodeURIComponent (s));
		}
	function addParam (name, val) {
		if ((val != undefined) && (val.length > 0)) {
			if (!endsWith (url, "?")) {
				url += "&";
				}
			let encodedval = encode (val); //12/6/23 by DW
			let newlength = url.length + name.length + encodedval.length + 1;
			if (newlength <= maxUrlLength) {
				url += name + "=" + encodedval;
				}
			}
		}
	addParam ("link", feedItem.link);
	if (feedItem.title === undefined) {
		addParam ("title", stripMarkup (feedItem.description));
		addParam ("description", "");
		}
	else {
		addParam ("title", feedItem.title);
		addParam ("description", feedItem.description);
		}
	
	if (url.length > maxUrlLength) { //8/22/23 by DW
		alertDialog ("Can't share the link because the URL is too long.");
		}
	else {
		window.open (url);
		}
	}
function hasEnclosure (feedItem, flImageOk=false, flNoTypeOk=false) { //9/12/22 by DW
	if (feedItem.enclosure === undefined) {
		return (false);
		}
	if (feedItem.enclosure.url === undefined) {
		return (false);
		}
	if (!flNoTypeOk) {
		if (feedItem.enclosure.type === undefined) {
			return (false);
			}
		}
	
	if (!flImageOk) { //11/21/23 by DW
		if (beginsWith (feedItem.enclosure.type, "image")) { //the NYT and others use the enclosure element for this, I have no idea what we're supposed to do with it -- 9/12/22 by DW
			return (false);
			}
		}
	
	return (true);
	}
function getItemText (feedItem) { //11/10/22 by DW 
	var bodytext;
	
	function hasRealLink (feedItem) { //11/11/22 by DW
		if (feedItem.link === undefined) {
			return (false);
			}
		else {
			if (feedItem.guid === undefined) {
				return (true);
				}
			else {
				if (feedItem.link === feedItem.guid) {
					return (false);
					}
				else {
					return (true);
					}
				}
			}
		}
	function getDescriptionText (feedItem, flTitleless=false) { //8/17/23 by DW
		function titlelessProcess (s) { //12/15/23 by DW
			if (flTitleless) {
				return (boldenTitlelessText (s));
				}
			else {
				return (s);
				}
			}
		if (feedItem.markdowntext === undefined) {
			return (titlelessProcess (feedItem.description));
			}
		else {
			return ("<div class=\"divMarkdownGeneratedText\">" + markdownProcess (titlelessProcess (feedItem.markdowntext)) + "</div>");
			}
		}
	if (feedItem.outline !== undefined) {
		bodytext = oldSchoolStyleOutlineRender (feedItem.outline);
		}
	else {
		if (feedItem.title === undefined) { //4/11/22 by DW
			var link = "", img = "";
			if (hasRealLink (feedItem)) { //11/11/22 by DW
				link = " <a class=\"aLink\" href=\"" + feedItem.link + "\">" + getDomainFromUrl (feedItem.link) + "</a>"; //4/25/23 by DW
				}
			bodytext = "<div class=\"divSingularItem\">" + getDescriptionText (feedItem, true) + img + link + "</div>";
			}
		else {
			let title = feedItem.title;
			if (feedItem.link !== undefined) {
				title = "<a href=\"" + feedItem.link + "\" target=\"_blank\">" + title + "</a>";
				}
			title = "<div class=\"divTitle\">" + title + "</div>";
			
			let body = "<div class=\"divTitledItemBody\">" + getDescriptionText (feedItem) + "</div>";
			bodytext = "<div class=\"divTitledItem\">" + title + body + "</div>";
			}
		}
	return (bodytext);
	}
function getLinkFromFeeditem (feedItem) { //12/31/22 by DW
	function isLink (theText) {
		if (theText === undefined) {
			return (false);
			}
		else {
			theText = stringLower (theText);
			if (beginsWith (theText, "http://") || beginsWith (theText, "https://")) {
				return (true);
				}
			else {
				return (false);
				}
			}
		}
	if (isLink (feedItem.guid)) {
		return (feedItem.guid);
		}
	else {
		if (isLink (feedItem.link)) {
			return (feedItem.link);
			}
		else {
			
			if (feedItem.enclosure === undefined) {
				return (undefined);
				}
			else {
				if (isLink (feedItem.enclosure.url)) {
					return (feedItem.enclosure.url);
					}
				}
			}
		}
	
	}
function riverContainsItem (idLookFor) { //9/27/23 by DW
	var flfound = false;
	$(".divRiverItem").each (function () {
		var id = $(this).data ("id");
		if (id == idLookFor) {
			flfound = true;
			}
		});
	return (flfound);
	}
function getRiverItemImageEnclosure (feedItem) { //11/21/23 by DW
	const divRiverItemImageEnclosure = $("<div class=\"divRiverItemImageEnclosure\"></div>");
	if (hasEnclosure (feedItem, true)) {
		if (beginsWith (feedItem.enclosure.type, "image/")) {
			const inlineImage = $("<div class=\"divInlineImage\"></div>");
			const imgInline = $("<img src=\"" + feedItem.enclosure.url + "\">");
			inlineImage.append (imgInline);
			divRiverItemImageEnclosure.append (inlineImage);
			}
		}
	return (divRiverItemImageEnclosure);
	}

function displayTraditionalRiver (feedUrForRiver, whereToAppend, screenname, callback, userOptions) {
	const now = new Date (); //8/23/22 by DW
	const whenstart = now; //10/2/23 by DW
	const chArrowDown = "<i class=\"fa fa-arrow-down\"></i>";
	const chArrowUp = "<i class=\"fa fa-arrow-up\"></i>";
	var idArray = new Array (); //the ids of all the items in the river
	
	const options = { //1/10/24 by DW
		includeRiverItemCallback: function (feedItem) {
			return (true);
			}
		};
	for (var x in userOptions) {
		if (userOptions [x] !== undefined) {
			options [x] = userOptions [x];
			}
		}
	
	function getDivRiverSection (aFeed) {
		var theFeed = undefined;
		
		function getTheFeed (callback) {
			if (theFeed === undefined) {
				getFeedInfo (aFeed.feedUrl, function (err, theFeedFromCallback) {
					if (err) {
						callback (err);
						}
					else {
						theFeed = theFeedFromCallback; 
						callback ();
						}
					});
				}
			else {
				callback ();
				}
			}
		function getUrlIconImage () {
			var domain = getDomainFromUrl (aFeed.feedUrl);
			var url = "https://icons.duckduckgo.com/ip3/" + domain + ".ico";
			var img = $("<span class=\"spFavicon\"><img class=\"imgFavIcon\" src=\"" + url + "\"></span>");
			img.click (function () { //4/30/23 by DW
				checkFeedOnServer (aFeed.feedUrl, function (err, data) {
					if (err) {
						myAlertDialog ("There was an error checking the feed: " + err.message);
						}
					else {
						}
					});
				});
			return (img);
			}
		function getFeedHtmlLink () {
			const linktext = maxStringLength (theFeed.title, 50, false, true); //10/9/23 by DW
			var theLink;
			if (theFeed.link === undefined) {
				theLink = linktext; //10/9/23 by DW
				}
			else {
				theLink = "<a href=\"" + theFeed.link + "\" target=\"_blank\">" + linktext + "</a>";
				}
			theLink = $("<span class=\"spHtmlLink\">" + theLink + "</span>");
			return (theLink);
			}
		function getFeedRssLink () {
			var link, linktext = " (Feed)";
			
			link = "<a href=\"" + getFeedlandServerAddress () + "?feedurl=" + encodeURIComponent (aFeed.feedUrl) + "\">" + linktext + "</a>"; //12/7/23 by DW
			
			
			var spFeedLink = $("<span class=\"spFeedLink\">" + link + "</span>");
			return (spFeedLink);
			
			
			var theLink = " <a href=\"" + url + "\">(Feed)</a>";
			var theLink = "<a href=\"" + url + "\" target=\"_blank\"> (Feed)</a>";
			var spFeedLink = $("<span class=\"spFeedLink\">" + xmlViewerLink (aFeed.feedUrl, " (Feed)") + "</span>"); 
			var spFeedLink = "<span class=\"spFeedLink\">" + theLink + "</span>"; 
			}
		function getFeedPubdateString (pubDate) { //8/23/22 by DW
			var whenstring;
			if (pubDate === undefined) {
				whenstring = "[&nbsp;no date&nbsp;]";
				}
			else {
				var d = new Date (pubDate); //8/23/22 by DW
				var timestring = d.toLocaleTimeString (undefined, {hour: "numeric", minute: "2-digit"});
				if (sameDay (d, now)) {
					whenstring = "Today, " + timestring;
					}
				else {
					whenstring = d.toLocaleDateString () + ", " + timestring;
					}
				}
			return (whenstring);
			}
		
		var divRiverSection = $("<div class=\"divRiverSection\" data-feedUrl=\"" + aFeed.feedUrl + "\"></div>");
		var divSectionHeader = $("<div class=\"divSectionHeader\"></div>");
		var spFeedPubDate = $("<span class=\"spFeedPubDate\"></span>");
		var spFeedTitle = $("<span class=\"spFeedTitle\"></span>");
		$(divSectionHeader).append (spFeedPubDate);
		$(divSectionHeader).append (spFeedTitle);
		$(divRiverSection).append (divSectionHeader);
		$(divRiverSection).on ("getStatus", function (event, theStatus) { //what we tell the outside world about the feed
			theStatus.feedInfo = aFeed;
			});
		
		addToolTip (spFeedPubDate, "The feed's pubDate"); //8/24/22 by DW
		
		
		getTheFeed (function (err) {
			if (!err) {
				spFeedTitle.empty ();
				spFeedTitle.append (getUrlIconImage ());
				spFeedTitle.append (getFeedHtmlLink ());
				spFeedTitle.append (getFeedRssLink ());
				
				spFeedPubDate.empty ();
				spFeedPubDate.append (getFeedPubdateString (theFeed.pubDate));
				
				if (theFeed.description !== undefined) { //12/6/22 by DW -- xxx
					addToolTip (spFeedTitle, theFeed.description);
					}
				}
			});
		
		return (divRiverSection);
		}
	function getDivRiverItem (feedItem) {
		var flMoreButtonEnabled = true;
		var flMoreButtonExpands = true;
		var flMoreButtonHasBeenClicked = false;
		var moreButton, permalinkButton, divRiverItemBody, likesCount;
		var theFeed = undefined;
		
		function itemIsFromUsersBlog () {
			var usersBlogUrl;
			try {
				usersBlogUrl = getUsersBlogUrl ();
				}
			catch (err) {
				return (false);
				}
			return (feedItem.feedUrl == usersBlogUrl); 
			}
		function getTheFeed (callback) {
			if (theFeed === undefined) {
				getFeedInfo (feedItem.feedUrl, function (err, theFeedFromCallback) {
					if (err) {
						callback (err);
						}
					else {
						theFeed = theFeedFromCallback; 
						callback ();
						}
					});
				}
			else {
				callback ();
				}
			}
		function getMoreButton () {
			var moreText = $("<span><span class=\"spMoreWord\">MORE </span>" + chArrowDown + "</span>");
			moreButton = $("<div class=\"divMoreButton\"></div>");
			moreButton.append (moreText);
			addToolTip (moreText,  "Click to see rest of post.", "right");
			$(moreButton).click (function () {
				if (flMoreButtonEnabled) {
					var maxHeight, buttonText;
					flMoreButtonHasBeenClicked = true;
					if (flMoreButtonExpands) {
						maxHeight = $(divRiverItemBody).prop ("scrollHeight");
						$(divRiverItemBody).removeClass ("bodyTruncated");
						buttonText = "<span class=\"spMoreWord\">LESS </span>" + chArrowUp;
						}
					else {
						maxHeight = "200";
						buttonText = "<span class=\"spMoreWord\">MORE </span>" + chArrowDown;
						$(divRiverItemBody).addClass ("bodyTruncated");
						}
					$(divRiverItemBody).css ("max-height", maxHeight);
					$(moreButton).html (buttonText);
					flMoreButtonExpands = !flMoreButtonExpands;
					}
				else {
					}
				});
			$(moreButton).hover (function () {
				});
			$(moreButton).mouseenter (function (ev) {
				if (flMoreButtonEnabled) {
					$(moreButton).css ("font-weight", "bold");
					$(moreButton).css ("cursor", "pointer");
					ev.stopPropagation ();
					}
				});
			$(moreButton).mouseleave (function () {
				if (flMoreButtonEnabled) {
					$(moreButton).css ("font-weight", "normal");
					$(moreButton).css ("cursor", "auto");
					}
				});
			return (moreButton);
			}
		function setupMoreButton () {
			if (flMoreButtonVisible) { //an experiment. maybe we don't need the line and the arrow any longer? -- 11/25/23 by DW
				if (!flMoreButtonHasBeenClicked) { //if the button has been clicked, the button stays enabled
					const scrollHeight = $(divRiverItemBody).prop ("scrollHeight");
					const clientHeight = $(divRiverItemBody).prop ("clientHeight");
					flMoreButtonEnabled = scrollHeight > clientHeight;
					if (flMoreButtonEnabled) {
						$(moreButton).css ("display", "block");
						$(divRiverItemBody).addClass ("bodyTruncated");
						}
					else {
						$(moreButton).css ("display", "none");
						$(divRiverItemBody).removeClass ("bodyTruncated");
						}
					}
				}
			}
		function setBodytext () {
			const bodytext = getItemText (feedItem);
			$(divRiverItemBody).empty ();
			$(divRiverItemBody).append (bodytext);
			$(divRiverItemBody).append (getRiverItemImageEnclosure (feedItem)); //11/21/23 by DW -- artcasting
			}
		function getRiverItemBody () {
			divRiverItemBody = $("<div class=\"divRiverItemBody\"></div>");
			setBodytext ();
			divRiverItemBody.click (function () { //7/2/23 by DW
				moreButton.trigger ("click");
				});
			return (divRiverItemBody);
			}
		function updateWhen () {
			if (feedItem.whenUpdated !== undefined) {
				var theLink = getFeedlandTimeString (feedItem.whenUpdated, true);
				if (feedItem.link !== undefined) {
					theLink = "<a href=\"" + feedItem.link + "\" target=\"_blank\">" + theLink + "</a>"
					}
				if ($(permalinkButton).html () !== theLink) {
					$(permalinkButton).html (theLink);
					}
				}
			}
		function setLikesCount () {
			likesCount.text (feedItem.ctLikes);
			}
		function getRiverItemFooter () {
			function getPermaLink () {
				var when = getFeedlandTimeString (feedItem.whenUpdated, true); 
				var tip = "Links to item, on web";
				permalinkButton = $("<span class=\"spRiverItemPermalink\" data-toggle=\"tooltip\" data-placement=\"right\" title =\"" + tip + "\">" + when + "</span>");
				updateWhen ();
				return (permalinkButton);
				}
			function getLikesIcon () { //new version -- 10/15/22 by DW
				var flPopoverSetup = false;
				function restartPopover () {
					function getTipText () {
						var tipText;
						if (feedItem.likes.length == 0) {
							tipText = "Not liked by anyone.";
							}
						else {
							tipText = "";
							feedItem.likes.forEach (function (name) {
								tipText += name + ", ";
								});
							tipText = stringMid (tipText, 1, tipText.length - 2) + ".";
							}
						tipText = "<span class=\"likesPopoverText\">" + tipText + "</span>";
						return (tipText);
						}
					if (flPopoverSetup) {
						likes.popover ("destroy");
						}
					likes.data ("toggle", "popover");
					likes.data ("trigger", "hover");
					likes.data ("content", getTipText ());
					likes.attr ("title", "");
					likes.data ("html", "true");
					likes.popover ();
					flPopoverSetup = true;
					}
				if (feedItem.likes === undefined) {
					feedItem.likes = new Array ();
					}
				var likes = $("<span class=\"spLikes\"></span>");
				var thumb = $("<i class=\"fa fa-thumbs-up\"></i>");
				likes.append (thumb);
				likesCount = $("<span class=\"spLikeCount\">" + feedItem.likes.length + "</span>");
				likes.append (likesCount);
				restartPopover ();
				likes.click (function (ev) {
					toggleLike (feedItem.id, function (err, likedItem) {
						if (err) {
							console.log (err.message);
							}
						else {
							feedItem.likes = likedItem.likes;
							feedItem.ctLikes = likedItem.likes.length;
							restartPopover ();
							}
						});
					});
				if (!userIsSignedIn ()) { //10/29/22 by DW
					likes.css ("display", "none");
					}
				return (likes);
				}
			function getShareButton () {
				var shareButton = $("<span class=\"spShareButton\"><i class=\"fa fa-retweet\"></i></span>");
				$(shareButton).click (function () {
					shareClick (feedItem); 
					});
				addToolTip (shareButton, "Share this item via linkblogging tool")
				return (shareButton);
				}
			function getEnclosureButton () {
				var flHaveEnclosure = hasEnclosure (feedItem, false, true); //9/12/22 by DW
				var tip = (flHaveEnclosure) ? "Listen to or view the enclosure." : "No enclosure attatched to this item.";
				var enclosureButton = $("<span class=\"spEnclosureButton\"data-toggle=\"tooltip\" data-placement=\"right\" title=\"" + tip + "\"><i class=\"fa fa-headphones\"></i></span>");
				if (!flHaveEnclosure) {
					enclosureButton.addClass ("spEnclosureButtonDisabled");
					}
				$(enclosureButton).click (function () {
					if (flHaveEnclosure) {
						window.open (feedItem.enclosure.url);
						}
					else {
						speakerBeep ();
						}
					});
				return (enclosureButton);
				}
			function getBookmarkButton () { //12/29/22 by DW
				const bookmarkButton = $("<span class=\"spBookmarkButton\"><i class=\"far fa-bookmark\"></i></span>");
				if (globals.myBookmarksMenu !== undefined) { //8/30/23 by DW
					addToolTip (bookmarkButton, "Add item to Bookmarks menu.")
					bookmarkButton.click (function () {
						var title = "the item";
						if (feedItem.title === undefined) {
							title = feedItem.description;
							}
						else {
							title = feedItem.title;
							}
						
						title = trimWhitespace (stripMarkup (title)); 
						const titleForPrompt = maxStringLength (title, 20, false, true);
						var url = getLinkFromFeeditem (feedItem);
						if (url === undefined) {
							alertDialog ("Can't bookmark the item because it doesn't have a URL to bookmark.");
							}
						else {
							confirmDialog ("Add \"" + titleForPrompt + "\" to the Bookmarks menu?", function () {
								const atts = {
									pubDate: feedItem.pubDate,
									url,
									id: feedItem.id
									};
								globals.myBookmarksMenu.addAndEdit (title, atts);
								});
							}
						});
					}
				else {
					addToolTip (bookmarkButton, "Bookmarks menu is disabled.")
					bookmarkButton.click (speakerBeep);
					}
				return (bookmarkButton);
				}
			function getDocButton () { //11/10/22 by DW
				const url = getFeedlandServerAddress () + "?item=" + feedItem.id; //12/24/23 by DW -- makes the button work when opened an another app
				const docButton = $("<span class=\"spDocButton\"><a href=\"" + url + "\"><i class=\"far fa-file-alt\"></i></a></span>");
				addToolTip (docButton, "View this item on its own page.")
				return (docButton);
				}
			function getDataButton () { //8/23/22 by DW
				var dataButton = $("<span class=\"spDataButton\"><i class=\"fa fa-code\"></i></span>");
				addToolTip (dataButton, "View view technical data about this item, for exploring and debugging.")
				$(dataButton).click (function () {
					viewDataDialog (getTitleForDebugging (feedItem, 80), feedItem);
					});
				return (dataButton);
				}
			
			function getTrashIcon () { //12/16/23 by DW
				const flCanDelete = true;
				const trashIcon = $("<span class=\"spTrashIcon\"><i class=\"fas fa-trash\"></i></span>");
				if (flCanDelete) {
					trashIcon.click (function () {
						confirmDialog ("Delete this item?", function () {
							});
						});
					}
				else {
					trashIcon.addClass ("spTrashIconDisabled");
					}
				return (trashIcon);
				}
			
			var divRiverItemFooter = $("<div class=\"divRiverItemFooter\"></div>"), bodytext;
			divRiverItemFooter.append (getPermaLink ());
			divRiverItemFooter.append (getLikesIcon ());
			divRiverItemFooter.append (getShareButton ());
			divRiverItemFooter.append (getDocButton ());
			if (userIsSignedIn ()) { 
				divRiverItemFooter.append (getBookmarkButton ());
				}
			divRiverItemFooter.append (getDataButton ());
			divRiverItemFooter.append (getEnclosureButton ());
			if (isDave ()) { 
				divRiverItemFooter.append (getTrashIcon ()); //12/16/23 by DW
				}
			return (divRiverItemFooter);
			}
		function updateFromFeedItem () { //update all objects that display content from the feed item
			setBodytext ();
			setupMoreButton ();
			setLikesCount (); //5/7/22 by DW
			}
		var divRiverItem = $("<div class=\"divRiverItem\" data-id=\"" + feedItem.id + "\" data-title=\"" + getTitleForDebugging (feedItem) + "\"></div>");
		$(divRiverItem).append (getRiverItemBody ());
		$(divRiverItem).append (getMoreButton ()); //4/20/22 by DW
		$(divRiverItem).append (getRiverItemFooter ());
		$(divRiverItem).on ("load", function () {
			});
		$(divRiverItem).on ("everyMinute", function () {
			updateWhen ();
			});
		$(divRiverItem).on ("update", function (event, options) {
			feedItem = options.feedItem;
			updateFromFeedItem ();
			});
		$(divRiverItem).on ("everySecond", function () {
			setupMoreButton ();
			});
		$(divRiverItemBody).on ("click", function () { //5/3/22 by DW
			if (itemIsFromUsersBlog ()) {
				var options = {
					feedItem
					};
				$(".divBodyEditor").trigger ("editFeedItem", [options]); 
				}
			});
		$(divRiverItemBody).mouseenter (function (ev) {
			if (itemIsFromUsersBlog ()) {
				$(divRiverItemBody).addClass ("itemHightlighted");
				}
			});
		$(divRiverItemBody).mouseleave (function () {
			if (itemIsFromUsersBlog ()) {
				$(divRiverItemBody).removeClass ("itemHightlighted");
				}
			});
		
		
		return (divRiverItem);
		}
	
	console.log ("displayTraditionalRiver");
	
	
	if (whereToAppend === undefined) { //8/8/22 by DW
		whereToAppend = $(".divSignedOn");
		}
	getRiver (feedUrForRiver, screenname, function (err, theRiver) {
		if (err) {
			alertDialog (err.message);
			if (callback !== undefined) { //4/21/23 by DW
				callback (err); 
				}
			}
		else {
			console.log ("displayTraditionalRiver: getRiver took " + secondsSince (whenstart) + " secs."); //10/2/23 by DW
			
			var divRiverDisplay = $("<div class=\"divRiverDisplay\"></div>");
			
			whereToAppend.append (divRiverDisplay);
			
			theRiver.feeds.forEach (function (aFeed) {
				var divRiverSection = getDivRiverSection (aFeed), flOneAdded = false;
				aFeed.items.forEach (function (feedItem) {
					if (options.includeRiverItemCallback (feedItem)) { //1/10/24 by DW
						idArray.push (feedItem.id);
						$(divRiverSection).append (getDivRiverItem (feedItem));
						flOneAdded = true;
						}
					});
				if (flOneAdded) {
					$(divRiverDisplay).append (divRiverSection);
					}
				});
			
			activateToolTips (); //8/28/22 by DW
			
			$(divRiverDisplay).on ("newRiverItem", function (event, options) { //2/1/23 by DW -- rewritten
				if (!riverContainsItem (options.feedItem.id)) { //9/27/23 by DW -- only insert the item if it isn't already there
					const feedUrl = options.feedItem.feedUrl;
					function addItemToRiver () {
						var firstSection = getFirstRiverSection ();
						if ((firstSection !== undefined) && (options.theFeed.feedUrl == firstSection.data ("feedurl"))) { //don't need to create a new section
							var theHeader = $(firstSection).children (".divSectionHeader");
							$(theHeader).after (getDivRiverItem (options.feedItem));
							}
						else {
							var divRiverSection = getDivRiverSection (options.theFeed);
							$(divRiverSection).append (getDivRiverItem (options.feedItem));
							$(divRiverDisplay).prepend (divRiverSection);
							}
						}
					if (feedUrForRiver !== undefined) { //look for the simple case, it's just one feed -- 2/2/23 by DW
						if (typeof feedUrForRiver == "string") {
							if (feedUrl == feedUrForRiver) {
								addItemToRiver ();
								}
							return;
							}
						}
					
					var flInclude = false;
					const feedUrlList = theRiver.metadata.feedUrlList;
					feedUrlList.forEach (function (url) {
						if (url == feedUrl) {
							flInclude = true;
							}
						});
					if (flInclude) {
						addItemToRiver ();
						}
					
					}
				});
			
			
			if (callback !== undefined) { //4/21/23 by DW
				callback (); 
				}
			}
		});
	
	try { //globals might not be defined -- 2/23/24 by DW
		globals.handleInfiniteScroll = function () {//2/21/24 by DW
			console.log ("displayTraditionalRiver.handleInfiniteScroll");
			}
		}
	catch (err) {
		}
	}

function riverItemsEverySecond () {
	var whenstart = new Date ();
	$(".divRiverItem").each (function () {
		$(this).trigger ("everySecond"); 
		});
	}
function riverItemsEveryMinute () {
	var whenstart = new Date ();
	$(".divRiverItem").each (function () {
		$(this).trigger ("everyMinute"); 
		});
	}
function getFirstRiverSection () {
	var section = undefined;
	if ($(".divRiverSection").length > 0) {
		section = $(".divRiverSection").first ();
		}
	return (section);
	}
function updatedRiverItem (feedItem, theFeed) {
	$(".divRiverItem").each (function () {
		if ($(this).data ("id") == feedItem.id) {
			$(this).trigger ("update", {feedItem, theFeed}); 
			}
		});
	}
function newRiverItem (feedItem, theFeed) {
	if (userIsSubscribed (theFeed.feedUrl)) {
		$(".divRiverDisplay").each (function () {
			$(this).trigger ("newRiverItem", {feedItem, theFeed}); 
			});
		}
	}
function deleteRiverItem (feedItem) {
	$(".divRiverItem").each (function () {
		if ($(this).data ("id") == feedItem.id) {
			$(this).remove ()
			}
		});
	}
function turnOnRiverDebugging () {
	$(".divRiverSection").each (function () {
		$(this).css ("border", "1px solid gainsboro");
		});
	$(".divRiverItem").each (function () {
		$(this).css ("border", "1px solid gainsboro");
		});
	}
function viewRiverFromList (urlOpmlFile) { //8/4/22 by DW
	function getOutline (url, callback) {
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
	getOutline (urlOpmlFile, function (err, theOutline) {
		if (err) {
			myAlertDialog (err.message);
			}
		else {
			var feedUrlList = new Array ();
			theOutline.opml.body.subs.forEach (function (item) {
				if (notComment (item)) {
					if (item.xmlUrl !== undefined) {
						feedUrlList.push (item.xmlUrl);
						}
					}
				});
			$(".divSignedOn").empty ();
			displayTraditionalRiver (feedUrlList);
			}
		});
	}
function displayRiverWithCategory (divContainer, screenname, category, callback) { //9/7/22 by DW
	
	if (divContainer === undefined) { //10/26/23 by DW
		divContainer = $("<div class=\"divOneCategoryRiverDisplayContainer\"></div>");
		}
	
	$(".divSignedOn").empty ();
	$(".divSignedOn").append (divContainer);
	displayTraditionalRiver ({screenname, catname:category}, divContainer, undefined, callback);
	}
function displayEverythingRiver () {
	console.log ("displayEverythingRiver");
	const divContainer = $("<div class=\"divOneCategoryRiverDisplayContainer\"></div>");
	
	$(".divSignedOn").empty ();
	$(".divSignedOn").append (divContainer);
	
	const title = "Everyone's news";
	const description = "The most recent items from all feeds subscribed to by everyone.";
	const explainText = getExplainText (title, description);
	divContainer.append (explainText);
	
	displayTraditionalRiver ({everything: true}, divContainer);
	}
function displayHotlistRiver () {
	console.log ("displayHotlistRiver");
	const divContainer = $("<div class=\"divOneCategoryRiverDisplayContainer\"></div>");
	
	$(".divSignedOn").empty ();
	$(".divSignedOn").append (divContainer);
	
	const title = "Hotlist news";
	const description = "The most recent items from feeds in the <a href=\"/?hotlist=true\">Hotlist</a>.";
	const explainText = getExplainText (title, description);
	divContainer.append (explainText);
	
	displayTraditionalRiver ({hotlist: true}, divContainer);
	}
function displayUserFeedsRiver () {
	console.log ("displayUserFeedsRiver");
	const divContainer = $("<div class=\"divOneCategoryRiverDisplayContainer\"></div>");
	
	$(".divSignedOn").empty ();
	$(".divSignedOn").append (divContainer);
	
	const title = "Users of FeedLand";
	const description = "The most recent items from the feeds of FeedLand users.";
	const explainText = getExplainText (title, description);
	divContainer.append (explainText);
	
	displayTraditionalRiver ({userfeeds: true}, divContainer);
	}
function displayTabbedRivers (whereToAppend, categoryarray, screennameparam, catnameparam) { //9/7/22 by DW
	const maxtabs = (isMobileDevice ()) ? 4 : infinity; //12/10/23 by DW
	var ixActiveTab = (appPrefs.lastRiverTab === undefined) ? 0 : appPrefs.lastRiverTab;
	
	if (categoryarray === undefined) { //9/20/22 by DW
		var tabText = appPrefs.homePageCategoryList;
		if (tabText.length == 0) {
			tabText = appPrefs.usersCategoryList;
			}
		tabText = trimWhitespace (tabText);
		categoryarray = tabText.split (",");
		}
	else {
		var flfound = false; //10/26/23 by DW
		categoryarray.forEach (function (item, ix) {
			if (ix < maxtabs) { //12/10/23 by DW
				if (stringLower (trimWhitespace (item)) == stringLower (catnameparam)) {
					ixActiveTab = ix;
					flfound = true;
					}
				}
			});
		if (!flfound) { //10/26/23 by DW
			if (catnameparam !== undefined) {
				displayRiverWithCategory (whereToAppend, screennameparam, catnameparam);
				return;
				}
			}
		}
	
	if (screennameparam === undefined) {
		screennameparam = getScreenName ();
		}
	if (tabText === undefined) {
		}
	
	
	function displayActiveRiver (catname, ixTab) {
		var whereToAppend = $("#idRiverInTab");
		console.log ("displayActiveRiver: catname == " + catname);
		if (ixTab !== undefined) {
			whereToAppend.attr ("ixtab", ixTab);
			}
		whereToAppend.empty (); //immediate feedback
		
		var categoryDescriptor = {screenname: screennameparam, catname};
		
		displayTraditionalRiver (categoryDescriptor, whereToAppend);
		
		$(".spCatnameInExplainer").text (stringLower (catname)); //10/6/23 by DW
		}
	function activateTab (ixToActivate) { //10/13/22 by DW
		var ix = 0;
		$(".liRiverTab").each (function () {
			if (ix++ == ixToActivate) {
				$(this).addClass ("active");
				}
			else {
				$(this).removeClass ("active");
				}
			});
		}
	
	var divRiverTabs = $("<div class=\"divRiverTabs\" id=\"idRiverTabs\"></div>");
	var divRiverInTab = $("<div class=\"divRiverInTab\" id=\"idRiverInTab\"></div>");
	whereToAppend.append (divRiverTabs);
	whereToAppend.append (divRiverInTab);
	
	var theTablist = $("<ul class=\"nav nav-tabs\"></ul>");
	
	
	categoryarray.forEach (function (catname, ix) {
		if (ix < maxtabs) { //12/10/23 by DW
			catname = trimWhitespace (catname);
			catname = maxStringLength (catname, 15, false, true); //9/12/22 by DW
			
			var theTab = $("<li class=\"liRiverTab\"></li>");
			if (ix == ixActiveTab) {
				theTab.addClass ("active");
				displayActiveRiver (catname, ix);
				}
			
			var theAnchor = $("<a data-toggle=\"tab\"></a>");
			theAnchor.append (catname);
			theTab.append (theAnchor);
			theTablist.append (theTab);
			theTab.click (function () {
				
				
				appPrefs.lastRiverTab = ix;
				prefsChanged ();
				displayActiveRiver (catname, ix);
				
				var newUrl = "/?river=true&screenname=" + stringLower (screennameparam) + "&catname=" + stringLower (catname);
				var state = {
					screenname: screennameparam,
					catname,
					ixTab: ix
					};
				history.pushState (state, "", newUrl);
				});
			}
		});
	$("#idRiverTabs").append (theTablist);
	
	window.addEventListener ("popstate", function (ev) { //10/13/22 by DW
		if (ev.state != null) { //12/28/22 by DW -- it can happen
			displayActiveRiver (ev.state.catname, ev.state.ixTab);
			activateTab (ev.state.ixTab);
			}
		});
	}
function displayRiver (feedUrl, screenname, catname) {
	console.log ("displayRiver");
	if (feedUrl == "") {
		feedUrl = undefined;
		}
	if (screenname === undefined) {
		screenname = getScreenName ();
		}
	
	function getTopOfPage () {
		const topOfPage = $("<div></div>");
		if (feedUrl !== undefined) { //9/23/22 by DW
			getFeedInfo (feedUrl, function (err, theFeed) {
				const title = theFeed.title;
				const urlForFeedInfoPage = "?feedurl=" + feedUrl;
				const description = "The most recent items from <a href=\"" + urlForFeedInfoPage + "\">the feed</a>.";  //10/2/22 by DW -- added link
				
				const explainText = getExplainText (title, description, urlForFeedInfoPage);
				topOfPage.append (getOpmlLink (xmlViewerUrl (feedUrl), "View the feed text."));
				topOfPage.append (explainText);
				});
			}
		else {
			var tooltipText = "Get the OPML subscription list for " + screenname;
			var url = "/opml?screenname=" + screenname;
			if (catname !== undefined) {
				url += "&catname=" + catname;
				tooltipText += ", category: " + catname;
				}
			topOfPage.append (getOpmlLink (url, tooltipText));
			
			var title = stringLower (screenname) + " > news"; //10/13/22 by DW
			if (catname !== undefined) { //10/6/23 by DW
				title += " > <span class=\"spCatnameInExplainer\">" + catname + "</span>";
				}
			
			const urlFeedList = "/?username=" + screenname;
			const description = "Latest news from <a href=\"" + urlFeedList + "\">feeds</a> " + screenname + " subscribes to.";
			const explainText = getExplainText (title, description);
			topOfPage.append (explainText);
			}
		return (topOfPage);
		}
	
	getUserCategories (screenname, function (err, data) {
		var catlist = new Array ();
		if (!err) {
			let catstring = "";
			if (data.homePageCategories.length > 0) {
				catstring = data.homePageCategories;
				}
			else {
				catstring = data.categories;
				}
			catlist = catstring.split (",");
			}
		if ((feedUrl === undefined) && (catlist.length > 1)) {
			let divContainer = $("<div class=\"divRiverContent\"></div>");
			divContainer.append (getTopOfPage ());
			$(".divSignedOn").empty ();
			$(".divSignedOn").append (divContainer);
			displayTabbedRivers (divContainer, catlist, screenname, catname);
			}
		else {
			let divContainer = $("<div class=\"divOneCategoryRiverDisplayContainer\"></div>");
			divContainer.append (getTopOfPage ());
			$(".divSignedOn").empty ();
			$(".divSignedOn").append (divContainer);
			if ((feedUrl === undefined) && (catname !== undefined)) { //12/19/26 by CC -- the link names a category, show that category's news
				displayTraditionalRiver ({screenname, catname}, divContainer);
				}
			else {
				displayTraditionalRiver (feedUrl, divContainer, screenname);
				}
			}
		});
	}

function viewNewsItem (itemId) { //11/10/22 by DW
	getFeedItem (itemId, function (err, feedItem) {
		if (err) {
			alertDialog (err.message);
			}
		else {
			getFeedInfo (feedItem.feedUrl, function (err, theFeed) {
				if (err) {
					alertDialog (err);
					}
				else {
					function getTopline () {
						function getFeedLink () {
							if (feedItem.link === undefined) {
								const feedUrl = "/?river=" + feedItem.feedUrl;
								return (feedUrl);
								}
							else {
								return (feedItem.link);
								}
							}
						const theTopline = $("<div class=\"divTopline\"></div>"); 
						const thePubdate = $("<div class=\"divPubdate\"></div>"); 
						const theFeedlink = $("<div class=\"divFeedlink\"></div>"); 
						
						thePubdate.append ($("<span>" + formatDateTime (feedItem.pubDate) + "</span>"));
						theFeedlink.append ($("<span><a href=\"" + getFeedLink () + "\" target=\"_blank\">" + theFeed.title + "</a></span>"));
						
						theTopline.append (thePubdate);
						theTopline.append (theFeedlink);
						return (theTopline);
						}
					function getBottomline () {
						const theBottomline = $("<div class=\"divBottomline\"></div>"); 
						return (theBottomline);
						}
					function getPubdate () {
						const feedUrl = "/?river=" + feedItem.feedUrl;
						const title = "<a href=\"" + feedUrl + "\" target=\"_blank\">" + theFeed.title + "</a>";
						const when = formatDateTime (feedItem.pubDate);
						const thePubdate = $("<div class=\"divPubdate\">" + title + ": " + when + ".</div>"); 
						return (thePubdate);
						}
					const whereToAppend = $(".divSignedOn");
					whereToAppend.empty ();
					const divContainer = $("<div class=\"divNewsItemContainer\"></div>");
					divContainer.append (getTopline (feedItem));
					divContainer.append ($(getItemText (feedItem)));
					
					
					function getImageEnclosure () { //11/22/23 by DW
						const enclosureContainer = $("<div class=\"divNewsItemEnclosureContainer\"></div>"); 
						enclosureContainer.append (getRiverItemImageEnclosure (feedItem));
						return (enclosureContainer);
						}
					
					
					divContainer.append (getImageEnclosure ()); //11/21/23 by DW -- artcasting
					
					
					divContainer.append (getBottomline (feedItem));
					whereToAppend.append (divContainer);
					console.log ("viewNewsItem: " + secondsSince (globals.whenstart) + " secs to start.");
					}
				});
			}
		});
	}

