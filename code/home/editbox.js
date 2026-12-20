function initEditBox (initialText="", linkblogParams, postCallback, updateCallback, whereToAppend, cancelEditCallback) {
	var whenLastKeystroke = new Date (0);
	var flEditing = false, feedItem = undefined;
	var theEditor, divEditorSection, divBodyEditor, spLeadingQuestion, divStuffThatsHiddenWhenNotActive, divButtons, spCharCount, spSaveStatus;
	var divTitleLinkEnclosure; //4/1/23 by DW
	var markdowntext = "";
	var flButtonsEnabled = undefined; //7/31/22 by DW
	
	function fixMediumEditorQuirks (theText) {
		return (theText);
		}
	function getMainEditorText (flStripMarkup=true) {
		var s = $(".divBodyEditor").html ();
		if (s === undefined) { //5/19/22 by DW -- avoid error when there is no editbox
			s = "";
			}
		if (flStripMarkup) {
			s = stripMarkup (s);
			}
		s = replaceAll (s, "&nbsp;", " "); //sometimes medium-editor appends a &nbsp; at the end
		return (s);
		}
	function getMainEditorTextLength (flStripMarkup=true) {
		return (getMainEditorText (flStripMarkup).length);
		}
	function updateCharCount () {
		var ct = getMainEditorTextLength ();
		$(spCharCount).text (ct.toString ());
		}
	function setMainEditorText (theText) {
		$(divBodyEditor).html (theText);
		appPrefs.savedEditorText = theText;
		prefsChanged ();
		updateCharCount ();
		}
	function clearAllText () { //4/3/23 by DW
		setMainEditorText ("");
		$("#idTitle"). val ("");
		$("#idLink"). val ("");
		$("#idEnclosure"). val ("");
		}
	function updateCancelButtonVisibility () {
		$("#idCancelButton").css ("display", (flEditing) ? "inline-block" : "none"); 
		}
	function updatePostButtonText () {
		var iconHtml = (flEditing) ? "<i class=\"fa fa-check faGreenColor\"></i>" : "<i class=\"fa fa-check\"></i>";
		var theHtml = iconHtml + " " + ((flEditing) ? "Update" : "Post");
		$("#idPostButton").html (theHtml); 
		}
	function enableEditboxItems (flEnable) { //7/31/22 by DW
		var opacity = (flEnable) ? "1" : "0.7"; //11/7/22 by DW
		$(".divEditorSection").css ("opacity", opacity);
		$(".spSaveStatus").css ("opacity", opacity);
		$(".spCharCount").css ("opacity", opacity);
		
		if (flEnable) {
			divStuffThatsHiddenWhenNotActive.removeClass ("divEditButtonsDisabled");
			}
		else {
			divStuffThatsHiddenWhenNotActive.addClass ("divEditButtonsDisabled");
			}
		
		$("#idPostButton").prop ("disabled", !flEnable);
		$("#idCancelButton").prop ("disabled", !flEnable);
		
		flButtonsEnabled = flEnable;
		divStuffThatsHiddenWhenNotActive.css ("visibility", "visible");
		}
	function getValuesFromDialog () { //4/2/23 by DW
		function getval (id) {
			const val = $("#" + id).val ();
			return ((val.length == 0) ? undefined : val);
			}
		const theVals = {
			markdowntext,
			title: getval ("idTitle"),
			link: getval ("idLink"),
			enclosureUrl: getval ("idEnclosure")
			}
		return (theVals);
		}
	function postTheText () {
		if (postCallback !== undefined) {
			const thePost = getValuesFromDialog ();
			console.log ("postTheText: thePost == " + jsonStringify (thePost));
			if (thePost.markdowntext.length == 0) {
				speakerBeep ();
				}
			else {
				postCallback (thePost, function (err, data) {
					if (err) {
						alertDialog (err.message);
						}
					else {
						console.log (jsonStringify (data)); 
						clearAllText ();
						}
					});
				}
			}
		}
	function updatePost () {
		if (updateCallback !== undefined) {
			const thePost = getValuesFromDialog ();
			console.log ("updatePost: thePost == " + jsonStringify (thePost));
			if (thePost.markdowntext.length == 0) {
				speakerBeep ();
				}
			else {
				feedItem.markdowntext = markdowntext;
				feedItem.title = thePost.title;
				feedItem.link = thePost.link;
				feedItem.enclosureUrl = thePost.enclosureUrl;
				updateCallback (feedItem, function (err, data) { //see updateFromEditbox
					if (err) {
						alertDialog (err.message);
						}
					else {
						console.log ("updatePost: data == " + jsonStringify (data)); 
						clearAllText ();
						flEditing = false;
						updateCancelButtonVisibility ();
						updatePostButtonText ();
						}
					});
				}
			}
		}
	function setupEditor () {
		divEditorSection = $("<div class=\"divEditorSection\"></div>");
		
		function getTitleLinkEnclosure (callerOptions) { //4/1/23 by DW
			
			divTitleLinkEnclosure = $("<div class=\"divTitleLinkEnclosure\"></div>");
			
			var options = {
				title: undefined, 
				link: undefined,
				enclosure: undefined
				};
			
			if (callerOptions !== undefined) {
				for (var x in callerOptions) {
					options [x] = callerOptions [x];
					}
				}
			
			var flExpanded = false; //5/1/23 by DW
			for (var x in options) { //if something was specified here, expand -- 5/1/23 by DW
				if (options [x] !== undefined) {
					flExpanded = true;
					}
				}
			
			const rightCaret = "<i class=\"fa fa-caret-right darkCaretColor\"></i>";
			const downCaret = "<i class=\"fa fa-caret-down lightCaretColor\"></i>";
			var theWedge;
			var divEditBoxes;
			function getToggleLine () {
				const initialCaret = (flExpanded) ? downCaret : rightCaret;  //5/1/23 by DW
				const theLine = $("<div class=\"divToggleLine\"></div>");
				theWedge = $("<div class=\"divWedge\">" + initialCaret + "</div>");
				const thePrompt = $("<div class=\"divWedgePrompt\">Title, Link & Enclosure</div>");
				theLine.append (theWedge);
				theLine.append (thePrompt);
				
				function wedgeClick () {
					if (flExpanded) {
						theWedge.html (rightCaret);
						divEditBoxes.slideUp (75);
						divEditBoxes.css ("display", "none");
						}
					else {
						theWedge.html (downCaret);
						divEditBoxes.css ("display", "block");
						divEditBoxes.slideDown (75, undefined, function () {
							divEditBoxes.css ("visibility", "visible");
							});
						}
					flExpanded = !flExpanded;
					activateEditor ();
					}
				theWedge.click (wedgeClick);
				thePrompt.click (wedgeClick);
				
				thePrompt.mousedown (function (evt) {
					evt.preventDefault ();
					thePrompt.onselectstart = function () {
						 return false;
						}
					});
				return (theLine);
				}
			function makeEditboxesVisible () { //5/1/23 by DW
				divEditBoxes.css ("display", "block");
				divEditBoxes.css ("visibility", "visible");
				flExpanded = true;
				theWedge.html (downCaret);
				}
			function getEditBoxes () {
				function getUrlBox (title, boxval, titleForDisplay=title) {
					const id = "id" + title;
					const urlbox = $("<div class=\"divUrlBox\">");
					const label = $("<label class=\"right\" for=\"" + id + "\">" + titleForDisplay + ":</label>"); //7/18/23 by DW
					const input = $("<input id=\"" + id + "\" type=\"text\" class=\"xlarge\" size=\"70\" maxlength=\"300\" />");
					urlbox.append (label);
					urlbox.append (input);
					
					if (boxval !== undefined) {
						input.val (boxval);
						}
					input.focus (function (ev) {
						activateEditor ();
						});
					
					return (urlbox);
					}
				divEditBoxes = $("<div class=\"divEditBoxes\"></div>");
				
				divEditBoxes.append (getUrlBox ("Title", (initialText == options.title) ? "" : options.title));
				divEditBoxes.append (getUrlBox ("Link", options.link));
				divEditBoxes.append (getUrlBox ("Enclosure", options.enclosure, "Encl"));
				
				if (flExpanded) { //5/1/23 by DW
					makeEditboxesVisible ();
					}
				
				return (divEditBoxes);
				}
			divTitleLinkEnclosure.append (getToggleLine ());
			divTitleLinkEnclosure.append (getEditBoxes ());
			
			divTitleLinkEnclosure.on ("editTitleLinkEnclosure", function (ev, options) { //feedItem contains title, link and enclosureUrl -- 4/2/23 by DW
				var flExpandWedge = false; //5/1/23 by DW
				function setBoxVal (name, val) {
					if (val !== undefined) {
						$("#id" + name).val (val);
						if (options.flMakeTleSectionVisible) { //5/25/23 by DW
							flExpandWedge = true; //5/1/23 by DW
							}
						}
					}
				setBoxVal ("Title", feedItem.title);
				setBoxVal ("Link", feedItem.link);
				if (feedItem.enclosure !== undefined) {
					setBoxVal ("Encl", feedItem.enclosure.url); //7/15/23 by DW
					}
				if (flExpandWedge) { //5/1/23 by DW
					if (!flExpanded) {
						makeEditboxesVisible ();
						}
					}
				});
			
			return (divTitleLinkEnclosure);
			}
		
		function getXmlIcon () { //4/4/23 by DW
			const spXmlIcon = $("<span class=\"spXmlIcon\"><a href=\"" + getUsersBlogUrl () + "\" target=\"_blank\"><i class=\"fa fa-rss\"></i></a></span>");
			return (spXmlIcon);
			}
		
		var divAreaAboveTextBox = $("<div class=\"divAreaAboveTextBox\"></div>");
		spLeadingQuestion = $("<span class=\"spLeadingQuestion\"></span>");
		spSaveStatus = $("<span class=\"spSaveStatus\">SAVED</span>");
		
		var divBodyEditorContainer = $("<div class=\"divBodyEditorContainer\"></div>");
		divBodyEditor = $("<div class=\"divBodyEditor\"></div>");
		
		divStuffThatsHiddenWhenNotActive = $("<div class=\"divStuffThatsHiddenWhenNotActive\"></div>");
		spCharCount = $("<span class=\"spCharCount\"></span>");
		divButtons = $("<div class=\"divButtons\"></div>");
		divButtons.append (getXmlIcon ());
		divButtons.append (spCharCount);
		divButtons.append ($("<button id=\"idCancelButton\" class=\"btn btnPost\" type=\"button\"><i class=\"fa fa-times faRedColor\"></i> Cancel</button>"));
		divButtons.append ($("<button id=\"idPostButton\" class=\"btn btnPost\" type=\"button\"><i class=\"fa fa-check\"></i> Post</button>"));
		
		divEditorSection.append (divAreaAboveTextBox);
		divEditorSection.append (divBodyEditorContainer);
		divEditorSection.append (divStuffThatsHiddenWhenNotActive);
		divAreaAboveTextBox.append (spSaveStatus);
		divAreaAboveTextBox.append (spLeadingQuestion);
		divBodyEditorContainer.append (divBodyEditor);
		divStuffThatsHiddenWhenNotActive.append (divButtons);
		if (true) { //(isDave ()) {
			divStuffThatsHiddenWhenNotActive.append (getTitleLinkEnclosure (linkblogParams)); //4/1/23 by DW
			}
		
		console.log ("setupEditor: initialText == " + initialText);
		
		setMainEditorText (initialText);
		whereToAppend.append (divEditorSection); //11/5/22 by DW
		
		theEditor = new MediumEditor (".divBodyEditor", {
			placeholder: {
				text: " " + appConsts.editorPlaceholderText
				},
			toolbar: {
				buttons: appConsts.defaultEditorButtons,
				},
			buttonLabels: "fontawesome",
			imageDragging: false, //10/18/16 by DW
			autoLink: true,
			extensions: {
				markdown: new MeMarkdown (function (md) {
					markdowntext = md; 
					})
				}
			});
		spLeadingQuestion.text (appConsts.leadingQuestion);
		updateCharCount ();
		updateCancelButtonVisibility (); //only visible when editing an existing post
		}
	function activateEditor () {
		enableEditboxItems (true); //show
		if (flEditing) {
			updateCancelButtonVisibility ();
			updatePostButtonText ();
			}
		}
	function everySecond () {
		if (secondsSince (whenLastKeystroke) >= 1) {
			var theText;
			if (flEditing) { //11/7/22 by DW
				theText = "";
				}
			else {
				theText = getMainEditorText (false);
				}
			if (appPrefs.savedEditorText != theText) {
				appPrefs.savedEditorText = theText;
				prefsChanged ();
				console.log ("everySecond: appPrefs.savedEditorText == " + appPrefs.savedEditorText);
				$(spSaveStatus).css ("color", "black");
				}
			}
		}
	
	setupEditor ();
	enableEditboxItems (false);
	$(divBodyEditor).focus (function (ev) {
		activateEditor ();
		});
	$(divBodyEditor).blur (function (ev) {
		if ($("#medium-editor-toolbar-1").css ("visibility") == "hidden") { //don't hide controls if the toolbar got the click -- 1/12/18 by DW
			
			enableEditboxItems (false); //hide
			}
		});
	$(divEditorSection).click (function (ev) { //4/2/23 by DW
		activateEditor ();
		});
	$(".divBodyEditor").keydown (function (ev) {
		if (appPrefs.flPostOnReturnKey) {
			if (event.which == 13) {
				console.log ("Posting because you pressed Return.");
				postTheText ();
				ev.stopPropagation ();
				return;
				}
			}
		whenLastKeystroke = new Date ();
		$(spSaveStatus).css ("color", "silver");
		});
	$(".divBodyEditor").keyup (function (event) {
		updateCharCount ();
		});
	$("#idPostButton").mousedown (function (ev) {
		if (flButtonsEnabled) {
			console.log ("Post button click.");
			if (flEditing) {
				updatePost ();
				}
			else {
				postTheText ();
				}
			}
		});
	$("#idCancelButton").mousedown (function (ev) {
		if (flButtonsEnabled) {
			console.log ("Cancel button click.");
			clearAllText ();
			flEditing = false;
			updateCancelButtonVisibility ();
			updatePostButtonText ();
			if (cancelEditCallback !== undefined) { //5/2/23 by DW
				cancelEditCallback ();
				}
			}
		});
	$(".divBodyEditor").on ("editFeedItem", function (ev, options) {
		console.log ("editFeedItem triggered: options.feedItem == " + jsonStringify (options.feedItem));
		flEditing = true;
		feedItem = options.feedItem;
		
		if (feedItem.markdowntext === undefined) { //11/6/22 by DW
			setMainEditorText (feedItem.description);
			feedItem.markdowntext = feedItem.description;
			}
		else {
			setMainEditorText (markdownProcess (feedItem.markdowntext));
			}
		markdowntext = feedItem.markdowntext; //4/3/23 by DW
		
		$(".divBodyEditor").focus ();
		
		options.flMakeTleSectionVisible = (options.flMakeTleSectionVisible === undefined) ? true : options.flMakeTleSectionVisible; //5/25/23 by DW
		
		$(".divTitleLinkEnclosure").trigger ("editTitleLinkEnclosure", [options]); //4/2/23 by DW
		});
	self.setInterval (everySecond, 1000);
	}
