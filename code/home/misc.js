//some of this stuff should eventually go into utils.js -- 8/28/22 by DW

function isMobileDevice () { //12/10/23 by DW
	const flMobile = window.innerWidth <= 576;
	return (flMobile);
	}
function removeScriptTags (theString) { //11/21/23 by DW
	if (theString === undefined) { //11/21/23 by DW
		return (undefined);
		}
	theString = theString.replace (/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "");
	return (theString);
	}
function neuterMarkup (theString) { //11/17/23 by DW
	if (theString === undefined) { //11/21/23 by DW
		return (undefined);
		}
	var temp = document.createElement ("div");
	temp.textContent = theString;
	return (temp.innerHTML);
	}
function isSupervisorMode () { //11/5/23 by DW
	if (localStorage.adminActingAs === undefined) {
		return (false);
		}
	else {
		return (localStorage.adminActingAs.length > 0);
		}
	}
function usingTwitterForIdentity () { //1/25/23 by DW
	return (appConsts.serverConfig.flUseTwitterIdentity)
	}
function isDave () {
	if (localStorage.isDave !== undefined) {
		if (localStorage.isDave == "true") {
			return (true);
			}
		}
	return (false);
	}
function isWordPressIdentity () { //11/13/23 by DW
	return (getBoolean (appConsts.flWordPressIdentityDefault));
	}
function userIsSignedIn () { //10/27/22 by DW
	if (appConsts.flUseTwitterIdentity) {
		try {
			return (twGetScreenName () !== undefined);
			}
		catch (err) {
			return (false);
			}
		}
	else {
		try {
			if (globals.emailMemory !== undefined) {
				return (true);
				}
			}
		catch (err) {
			return (false);
			}
		}
	}
function userIsAdmin () { //11/5/23 by DW
	var flAdmin = false;
	try {
		flAdmin = appPrefs.role == "admin"
		}
	catch (err) {
		}
	return (flAdmin);
	}
function getScreenName () { //12/23/22 by DW
	if (userIsSignedIn ()) {
		if (appConsts.flUseTwitterIdentity) {
			return (twGetScreenName ());
			}
		else {
			if (isSupervisorMode ()) { //11/5/23 by DW
				return (localStorage.adminActingAs);
				}
			else {
				return (globals.emailMemory.screenname); 
				}
			}
		}
	else {
		return (undefined);
		}
	}

function addToolTip (theObject, tipText, placement="right", flActivateNow=false, dataContainer="body") { //8/24/22 by DW
	$(theObject).attr ("data-container", dataContainer); //4/2/24 by DW
	$(theObject).attr ("data-toggle", "tooltip");
	$(theObject).attr ("data-placement", placement);
	$(theObject).attr ("title", tipText);
	$(theObject).click (function () { //11/1/22 by DW
		console.log ("click"); //3/10/24 by DW
		$(theObject).tooltip ("hide");
		});
	if (flActivateNow) { //2/19/24 by DW
		theObject.tooltip ();
		}
	return (theObject);
	}
function replaceToolTip (theObject, theTip, theParent, dir) { //10/15/22 by DW
	$(theObject).removeAttr ("data-toggle");
	$(theObject).removeAttr ("data-placement");
	$(theObject).removeAttr ("title");
	addToolTip (theObject, theTip, theParent, dir);
	}
function activateToolTips () { //8/28/22 by DW
	$("[data-toggle=\"tooltip\"]").tooltip ();
	}
function twitterUserLink (username, flTwitterIcon=false) { //4/6/19 by DW
	const linktext = (flTwitterIcon) ? twStorageConsts.fontAwesomeIcon : username;
	return ("<a class=\"aTwitterUserLink\" href=\"https://twitter.com/" + username + "\">" + linktext + "</a>");
	}
function linkToRiverPage (username, catname) { //10/8/22 by DW
	var url = "/?river=true&screenname=" + username;
	if (catname !== undefined) { //10/6/23 by DW
		url += "&catname=" + encodeURIComponent (stringLower (catname));
		}
	return ("<a class=\"aTwitterUserLink\" href=\"" + url + "\">" + username + "</a>");
	}
function linkToFeedList (username) { //10/8/22 by DW
	var url = "/?username=" + username;
	return ("<a class=\"aTwitterUserLink\" href=\"" + url + "\">" + username + "</a>");
	}
function getOpmlLink (urlOpml, tooltipText) {
	var xmlIcon = $("<div class=\"divOpmlLink\"><a href=\"" + urlOpml + "\" target=\"_blank\"><div class=\"divXmlIcon\">XML</div></a></div>"); 
	addToolTip (xmlIcon, tooltipText);
	return (xmlIcon);
	}
function getExplainText (title, description, urlForTitle) {
	
	
	if (urlForTitle !== undefined) {
		title = "<a href=\"" + urlForTitle + "\">" + title + "</a>";
		}
	
	var titletext = "";
	const flShowBigTitle = (appPrefs.flShowBigTitle === undefined) ? true : appPrefs.flShowBigTitle;
	if (flShowBigTitle) { //10/8/22 by DW & 6/7/23 by DW
		titletext = "<h1>" + title + "</h1>";
		}
	
	description = (description === undefined) ? "&nbsp;" : description; //11/28/23 by DW
	
	var theText = $("<div class=\"divExplainText\">" + titletext + "<p>" + description + "</p></div>");
	return (theText);
	}
function getAllCatsArray () {
	var catsArray = new Array ();
	
	var prefsText = trimWhitespace (appPrefs.usersCategoryList);
	if (prefsText.length == 0) {
		prefsText = "All";
		}
	
	const splits = prefsText.split (",");
	splits.forEach (function (item) {
		catsArray.push (trimWhitespace (item));
		});
	return (catsArray);
	}

function chooseCategoriesDialog (theFeedList, ixFeed, tag, saveCallback) { //9/4/22 by DW
	var theFeed = theFeedList [ixFeed];
	var inputArray, theModalBody, thePrompt; //we need to change these when switching to a new feed
	
	console.log ("chooseCategoriesDialog: theFeedList.length == " + theFeedList.length + ", ixFeed == " + ixFeed);
	
	function getPromptText () {
		var theDiv = $("<div class=\"divPrompt\"></div>");
		
		var theText = $("<span class=\"spFeedTitle\">" + maxStringLength (theFeed.title, 30, false, true) + "</span>");
		var description = (theFeed.description === undefined) ? "[no description]" : theFeed.description;
		addToolTip (theText, description, "bottom");
		theText.tooltip (); 
		theDiv.append (theText);
		
		console.log ("getPromptText: description == " + description); //7/29/23 by DW -- the tooltip is broken, at least let me see it in the console 
		
		return (theDiv);
		}
	function isChecked (catstring) {
		var flchecked = false;
		if (theFeed.categories !== undefined) { //the first time you open the dialog, the cats setting for all is 
			catstring = stringLower (catstring);
			theFeed.categories.forEach (function (item) {
				if (stringLower (item) == catstring) { //the category is present
					flchecked = true;
					}
				});
			}
		return (flchecked);
		}
	function getCloseIcon () {
		var theIcon = $("<a href=\"#\" class=\"close\" data-dismiss=\"modal\">&times;</a>");
		$(theIcon).click (cancelDialog);
		return (theIcon);
		}
	function getPrompt () {
		thePrompt = $("<div></div>");
		thePrompt.append (getPromptText ());
		return (thePrompt);
		}
	function getCloseButton () {
		const theButton = $("<a href=\"#\" class=\"btn\" style=\"width: 60px; margin-left: 10px;\">Close</a>");
		$(theButton).click (function () {
			closeDialog ();
			});
		return (theButton);
		}
	function getEditButton () { //11/27/23 by DW
		const theButton = $("<a href=\"#\" class=\"btn\" style=\"width: 60px; margin-left: 10px;\">Edit</a>");
		$(theButton).click (function () {
			askDialog ("Edit the list of categories:", appPrefs.usersCategoryList, "", function (newCategoryList, flcancel) {
				if (!flcancel) {
					alert (newCategoryList);
					}
				});
			});
		return (theButton);
		}
	function getOkButton () {
		var theButton = $("<a href=\"#\" class=\"btn btn-primary\" style=\"width: 80px; margin-left: 5px;\">OK</a>");
		$(theButton).click (okDialog);
		return (theButton);
		}
	function getCheckedCatsArray () {
		var theArray = new Array (), allCatsArray = getAllCatsArray ();
		inputArray.forEach (function (theInput, ix) {
			var flChecked = theInput.prop ("checked"); 
			if (flChecked) {
				theArray.push (allCatsArray [ix]);
				}
			});
		return (theArray);
		}
	function saveCategories () { 
		theFeed.categories = getCheckedCatsArray ();
		console.log ("saveCategories: theFeed.feedUrl == " + theFeed.feedUrl + ", theFeed.categories == " + jsonStringify (theFeed.categories));
		setCategoriesForSubscription (theFeed.feedUrl, theFeed.categories, function (err, theSubscription) {
			if (err) {
				alert (err.message);
				}
			else {
				if (tag !== undefined) { //9/12/22 by DW
					if (emptyCategories (theFeed.categories)) {
						tag.removeClass ("darkCategorySelector");
						}
					else {
						tag.addClass ("darkCategorySelector");
						}
					}
				if (saveCallback !== undefined) { //9/12/22 by DW
					saveCallback (theFeed);
					}
				}
			});
		}
		
	function getTable () {
		var theTable = $("<table class=\"tableForCategories\"></table>");
		var catsArray = getAllCatsArray ();
		inputArray = new Array ();
		catsArray.forEach (function (catstring) {
			var theRow = $("<tr></tr>");
			var tdCheckbox = $("<td></td>");
			var theInput = $("<input type=\"checkbox\">");
			theInput.prop ("checked", isChecked (catstring)); //should have the value of cats for the feed
			theInput.click (function (ev) {
				saveCategories ();
				});
			inputArray.push (theInput); 
			tdCheckbox.append (theInput);
			theRow.append (tdCheckbox);
			theRow.append ($("<td class=\"tdCatstring\">" + catstring + "</td>"));
			theTable.append (theRow);
			});
		return (theTable);
		}
	
	function getExplanation () {
		var div = $("<div class=\"divCategoriesExplanation\">Your categories for this feed.</div>");
		addToolTip (div, "The checkboxes are hot, they change in the database when you click.", "bottom");
		div.tooltip ();
		return (div);
		}
	
	function switchFeed (ixNewFeed) {
		ixFeed = ixNewFeed;
		theFeed = theFeedList [ixFeed];
		
		thePrompt.html (getPromptText ());
		
		theModalBody.empty ();
		theModalBody.append (getTable ());
		}
	function getArrows () {
		var arrows = $("<div class=\"divCategoryArrows\"></div>");
		var leftarrow = $("<span><i class=\"fa fa-arrow-left\"></i></span>");
		var rightarrow = $("<span><i class=\"fa fa-arrow-right\"></i></span>");
		arrows.append (leftarrow);
		arrows.append (rightarrow);
		$(leftarrow).click (function (ev) {
			if (ixFeed == 0) {
				speakerBeep ();
				}
			else {
				switchFeed (ixFeed - 1);
				}
			});
		$(rightarrow).click (function (ev) {
			if (ixFeed >= theFeedList.length) {
				speakerBeep ();
				}
			else {
				switchFeed (ixFeed + 1);
				}
			});
		return (arrows);
		}
	function closeDialog () {
		$(theDialog).modal ("hide"); 
		$(theDialog).on ("hidden.bs.modal", function () { //code that runs when dialog has finished being hidden
			$(theDialogContainer).remove ();
			});
		}
	function cancelDialog () {
		closeDialog ();
		}
	function getCatsString () {
		var theArray = new Array ();
		inputArray.forEach (function (theInput, ix) {
			var flChecked = theInput.prop ("checked"); 
			if (flChecked) {
				theArray.push (catsArray [ix]);
				}
			});
		return (JSON.stringify (theArray));
		}
	function okDialog () {
		theFeed.categories = getCheckedCatsArray ();
		console.log ("chooseCategoriesDialog: theFeed.categories == " + JSON.stringify (theFeed.categories));
		setCategoriesForSubscription (theFeed.feedUrl, theFeed.categories, function (err, theSubscription) {
			if (err) {
				alert (err.message);
				}
			else {
				closeDialog ();
				if (tag !== undefined) { //9/12/22 by DW
					if (theFeed.categories.length > 0) {
						tag.addClass ("darkCategorySelector");
						}
					else {
						tag.removeClass ("darkCategorySelector");
						}
					}
				}
			});
		}
	
	var theDialogContainer = $("<div class=\"divCategoriesDialog\"></div>");
	var theDialog = $("<div class=\"modal hide fade\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"windowTitleLabel\" aria-hidden=\"true\"></div>");
	
	var theHeader = $("<div class=\"modal-header\"></div>");
	$(theHeader).append (getCloseIcon ());
	$(theHeader).append (getPrompt ());
	$(theDialog).append (theHeader);
	
	theModalBody = $("<div class=\"modal-body\"></div>");
	theModalBody.append (getTable ());
	theDialog.append (theModalBody);
	
	var theFooter = $("<div class=\"modal-footer\"></div>");
	$(theFooter).append (getArrows ());
	
	
	if (isDave ()) { //11/27/23 by DW
		$(theFooter).append (getEditButton ());
		}
	
	$(theFooter).append (getCloseButton ());
	$(theDialog).append (theFooter);
	
	$(theDialogContainer).append (theDialog);
	$("body").prepend (theDialogContainer);
	$(theDialog).modal ("show");
	
	$(theDialog).on ("keydown", function (ev) { 
		if (ev.which == 13) {
			console.log ("you pressed return");
			okDialog ();
			}
		});
	}

function viewDataDialog (title="", theData) {
	
	function afterOpenCallback () {
		opInsertObject ("", theData, down);
		opGo (up, 1);
		opDeleteLine ();
		opExpand (1);
		}
	
	const options = {
		title: "FeedLand item data",
		flReadOnly: true,
		outlineFontSize: 15,
		outlineLineHeight: 22,
		whereToAppend: $("body"), 
		divDialogStyles: "divDataDialog",
		opmltext: undefined,
		afterOpenCallback
		};
	outlineDialog (options);
	}

function myAskDialog (prompt, defaultvalue, placeholder, askcallback, typeparam) {
	
	return (askDialog (prompt, defaultvalue, placeholder, askcallback, typeparam)); //10/21/22 by DW
	
	function closeDialog () {
		$(theDialog).modal ("hide"); 
		$(theDialog).on ("hidden.bs.modal", function () { //code that runs when dialog has finished being hidden
			$(theDialogContainer).remove ();
			});
		}
	function cancelDialog () {
		if (askcallback !== undefined) {
			askcallback ("", true); 
			}
		closeDialog ();
		}
	function okDialog () { //ok button was clicked
		if (askcallback !== undefined) {
			var val = theInputElement.val ();
			askcallback (val, false); 
			}
		closeDialog ();
		}
	function getCloseIcon () {
		var theIcon = $("<a href=\"#\" class=\"close\" data-dismiss=\"modal\">&times;</a>");
		$(theIcon).click (cancelDialog);
		return (theIcon);
		}
	function getPrompt () {
		var promptText = "";
		if (prompt !== undefined) {
			promptText = prompt;
			}
		var thePrompt = $("<h3 style=\"font-size: 18px;\">" + promptText + "</h3>");
		return (thePrompt);
		}
	function getInputElement () {
		var valueatt = "";
		if (defaultvalue !== undefined) {
			valueatt = "value=\"" + defaultvalue + "\"";
			}
		
		var placeholderAtt = "";
		if (placeholder !== undefined) {
			placeholderAtt = "placeholder=\"" + placeholder + "\"";
			}
		
		var typeatt = "type=\"text\"";
		if (typeparam !== undefined) {
			typeatt = "type=\"" + typeparam + "\"";
			}
		
		var theElement = $("<input class=\"xlarge\" " + valueatt + placeholderAtt + typeatt + " name=\"xlInput\" style=\"font-size: 17px; padding: 3px; height: auto; width: 515px;\" />");
		
		return (theElement);
		}
	function getCancelButton () {
		var theButton = $("<a href=\"#\" class=\"btn\" style=\"width: 80px; margin-left: 5px;\">Cancel</a>");
		$(theButton).click (cancelDialog);
		return (theButton);
		}
	function getOkButton () {
		var theButton = $("<a href=\"#\" class=\"btn btn-primary\" style=\"width: 80px; margin-left: 5px;\">OK</a>");
		$(theButton).click (okDialog);
		return (theButton);
		}
	
	var theDialogContainer = $("<div class=\"divAskDialog\" style=\"left: 50%; width: 570px;\"></div>");
	var theDialog = $("<div class=\"modal hide fade\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"windowTitleLabel\" aria-hidden=\"true\"></div>");
	
	var theHeader = $("<div class=\"modal-header\"></div>");
	$(theHeader).append (getCloseIcon ());
	$(theHeader).append (getPrompt ());
	$(theDialog).append (theHeader);
	
	var theBody = $("<div class=\"modal-body\"></div>");
	var theInputElement = getInputElement (); 
	theBody.append (theInputElement);
	$(theDialog).append (theBody);
	
	var theFooter = $("<div class=\"modal-footer\"></div>");
	$(theFooter).append (getCancelButton ());
	$(theFooter).append (getOkButton ());
	$(theDialog).append (theFooter);
	
	$(theDialogContainer).append (theDialog);
	$("body").prepend (theDialogContainer);
	$(theDialog).modal ("show");
	
	$(theDialog).on ("shown", function () {
		theInputElement.focus ();
		theInputElement.select ();
		});
	$(theDialog).on ("keydown", function (ev) { 
		if (ev.which == 13) {
			console.log ("you pressed return");
			okDialog ();
			}
		});
	}

function myAlertDialog (prompt, callback) {
	
	return (alertDialog (prompt, callback));
	
	console.log ("myAlertDialog");
	var divAlertDialog = $("<div class=\"modal hide fade divAlertDialog\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"windowTitleLabel\" aria-hidden=\"true\"></div>");
	var img = $("<img src=\"http://static.scripting.com/larryKing/images/2013/04/13/alert.gif\">");
	var divPrompt = $("<div class=\"divPrompt\"></div>");
	var divButton = $("<a href=\"#\" class=\"btn btn-primary\" id=\"idAlertDialogOkButton\">OK</a>");
	divAlertDialog.append (img);
	divAlertDialog.append (divPrompt);
	divAlertDialog.append (divButton);
	$("body").prepend (divAlertDialog);
	$(divPrompt).html (prompt);
	$(divButton).click (function () {
		$(divAlertDialog).modal ("hide");
		if (callback !== undefined) {
			callback ();
			}
		});
	$(divAlertDialog).on ("changePrompt", function (event, thePrompt) {
		$(divPrompt).html (thePrompt);
		});
	$(divAlertDialog).on ("changeButton", function (event, theButtonString) {
		$(divButton).html (theButtonString);
		});
	$(divAlertDialog).modal ("show");
	return (divAlertDialog);
	}

function getUrlParam (name) { //11/15/21 by DW
	var val = getURLParameter (name);
	if (val == "null") {
		return (undefined);
		}
	else {
		return (neuterAndDecode (val)); //12/11/23 by DW
		}
	}
function neuterAndDecode (theString) { //12/11/23 by DW
	const neutered = neuterMarkup (theString);
	const decoded = decodeURIComponent (neutered);
	return (decoded);
	}
function getFirstUrlParam (paramval, searchstring) {//5/26/22 by DW
	var s = searchstring;
	if (beginsWith (s, "?")) {
		s = stringDelete (s, 1, 1);
		}
	var param1 = stringNthField (s, "&", 1);
	if (param1.length == 0) {
		return ("");
		}
	
	const name = stringNthField (param1, "=", 1); //9/10/23 by DW
	
	var val = neuterAndDecode (stringDelete (param1, 1, name.length + 1));
	paramval.val = val;
	
	return (trimWhitespace (name));
	}

function getAllUrlParams (searchstring) { //9/7/22 by DW
	var s = searchstring;
	var allparams = new Object ();
	if (beginsWith (s, "?")) {
		s = stringDelete (s, 1, 1);
		}
	var splits = s.split ("&");
	splits.forEach (function (item) {
		const splits = item.split ("="); //9/10/23 by DW
		const name = splits [0];
		
		var val = neuterAndDecode (stringDelete (item, 1, name.length + 1)); //12/11/23 by DW
		allparams [trimWhitespace (name)] = val;
		});
	return (allparams);
	}

function getFeedlandTimeString (when, flLongStrings=false) {
	const options = {
		flBriefYearDates: true,
		nowString: "now",
		flUseYesterdayString: false //2/10/24 by DW
		};
	var s = getFacebookTimeString (when, flLongStrings, options);
	return (s);
	}
function getUpdateableTime (when, flTextAtEnd=".", flLongString=true, link) { //8/28/22 by DW
	var theWhen = $("<span class=\"spUpdateableTime\"></span>");
	function setWhen () {
		var whenstring = getFeedlandTimeString (when, flLongString) + flTextAtEnd;
		if (link !== undefined) { //9/1/22 by DW
			whenstring = "<a href=\"" + link + "\" target=\"_blank\">" + whenstring + "</a>";
			}
		if (theWhen.html () != whenstring) { //avoid flashing in the debugger, it's annoying
			theWhen.html (whenstring);
			}
		}
	setWhen ();
	theWhen.on ("update", setWhen);
	return (theWhen);
	}
function isInclude (theNode) {
	try {
		if (theNode.type == "include") {
			if (theNode.url !== undefined) {
				return (true);
				}
			}
		}
	catch (err) {
		}
	return (false);
	}


function xmlViewerUrl (url) {
	
	return (url); //11/27/23 by DW
	
	var urlReaderApp = (appPrefs.urlReaderApp === undefined) ? "http://xmlviewer.scripting.com/?url=" : appPrefs.urlReaderApp;
	url = urlReaderApp + encodeURIComponent (url);
	return (url);
	}
function xmlViewerLink (url, val) {
	if (val === undefined) {
		val = url;
		}
	return ("<a href=\"" + xmlViewerUrl (url) + "\" title=\"" + url+ "\" target=\"_blank\">" + val + "</a>");
	}
function markdownProcess (s) {
	var md = new Markdown.Converter ();
	return (md.makeHtml (s));
	}
function getTitleForDebugging (feedItem, maxlen=40) {
	var title = "";
	if (feedItem.title !== undefined) {
		title = feedItem.title;
		}
	else {
		if (feedItem.description !== undefined) {
			title = feedItem.description;
			}
		}
	title = maxStringLength (stripMarkup (title), maxlen, true, true);
	return (title);
	}

function formatDateTime (d) {
	d = new Date (d);
	return (d.toLocaleDateString () + " at " + d.toLocaleTimeString (undefined, {hour: "2-digit", minute: "2-digit"}));
	}

function feedNotInDatabase (theFeed) { //6/3/23 by DW
	const flFeedInDatabase = theFeed.whenCreated !== undefined;
	return (!flFeedInDatabase);
	}

function userIsSubscribed (feedUrl) { 
	if (globals.userSubscriptions === undefined) {
		return (false);
		}
	else {
		var flSubscribed = false;
		globals.userSubscriptions.forEach (function (item) {
			if (item.feedUrl == feedUrl) {
				if (item.flUnsubbed === undefined) {
					flSubscribed = true;
					}
				else {
					if (!item.flUnsubbed) {
						flSubscribed = true;
						}
					}
				}
			});
		return (flSubscribed);
		}
	}

function readFeed (url, callback) {
	servercall ("returnjson", {url}, true, function (err, theFeed) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined, theFeed); 
			}
		});
	}
function getItemsDirectlyFromFeed (feedUrl, callback) { //5/19/22 by DW
	readFeed (feedUrl, function (err, theFeed) {
		if (err) {
			callback (err);
			}
		else {
			callback (undefined, theFeed.items);
			}
		});
	}

function boldenTitlelessText (theText) { //12/15/23 by DW
	return (theText); //4/3/26 by DW
	const maxCharsInBold = Infinity; //disable feature
	function bolden (s) {
		return ("<b>" + s + "</b>");
		}
	function notWordChar (ch) {
		if (isAlpha (ch)) {
			return (false);
			}
		if (isNumeric (ch)) {
			return (false);
			}
		return (true);
		}
	if (false) { //(theText.length <= maxCharsInBold) {
		return (bolden (theText));
		}
	else {
		function scanPastMarkup (theText, callback) {
			var ix = 0, flInElement = false, ct = 0, watchthis = "";
			function movePastRightAngleBracket () {
				while (true) {
					if (ix > (theText.length - 1)) {
						break;
						}
					if (theText [ix++] == ">") {
						break;
						}
					}
				}
			while (true) {
				if (ix > (theText.length - 1)) { //we've run out of chars
					break;
					}
				var ch = theText [ix++];
				if (ch == "<") {
					movePastRightAngleBracket ();
					}
				else {
					if (!callback (ix, ++ct)) {
						break;
						}
					}
				watchthis = stringMid (theText, 1,  ix + 1);
				}
			return (stringMid (theText, 1, ix));
			}
		var firstPart = scanPastMarkup (theText, function (ix, ct) { //get the first maxCharsInBold non-markup chars
			if (ct >= maxCharsInBold) { //stop the scan
				return (false);
				}
			else {
				return (true); //continue
				}
			});
		var flDone = false;
		scanPastMarkup (firstPart, function (ix, ct) { //scan forward to find end of sentence, stop there
			if ((firstPart [ix] == " ") && (firstPart [ix - 1] == ".")) {
				firstPart = stringMid (firstPart, 1, ix);
				flDone = true;
				return (false);
				}
			else {
				return (true);
				}
			});
		if (!flDone) { //scan back from the end for the first non-word char, a space, punctuation, >
			for (var i = firstPart.length - 1; i >= 0; i--) {
				ch = firstPart [i];
				if (notWordChar (ch)) {
					firstPart = stringMid (firstPart, 1, i);
					break;
					}
				}
			}
		}
	const newText = bolden (firstPart) + theText.slice (firstPart.length);
	return (newText);
	}

function doRedirect (urlToRedirectTo) { //9/2/23 by DW
	console.log ("doRedirect: urlToRedirectTo == " + urlToRedirectTo);
	location.href = urlToRedirectTo;
	}

function getAppLink (partialUrl) { //11/24/23 by DW
	return ("https://feedland.com/");
	}
