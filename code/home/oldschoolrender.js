
const utils = {
	getBoolean, filledString
	}

function notComment (item) { //11/5/20 by DW 
	return (!utils.getBoolean (item.isComment));
	}
function getNodeType (theNode) { //10/29/21 by DW
	if (theNode.type === undefined) {
		return (undefined);
		}
	else {
		return (theNode.type);
		}
	}
function addInlineImageTo (s, urlImage) { //1/13/20 by DW
	return ("<div><img class=\"imgInline\" src=\"" + urlImage + "\"></div>" + s);
	}
function addInlineVideoTo (s, urlVideo) { //10/11/20 by DW
	function fixYoutubeUrl (url) { //cribbed from oldSchoolTemplate
		const prefix = "https://www.youtube.com/watch?v=";
		if (utils.beginsWith (url, prefix)) {
			url = "https://www.youtube.com/embed/" + utils.stringDelete (url, 1, prefix.length);
			}
		return (url);
		}
	var url = fixYoutubeUrl (urlVideo);
	var videotext = "<iframe width=\"560\" height=\"315\" src=\"" + url + "\" frameborder=\"0\" allow=\"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture\" allowfullscreen></iframe>";
	return ("<center>" + videotext + "</center>" + s);
	}
function getImageHtml (item) { //11/12/21 by DW
	var imgHtml = "";
	if (item.image !== undefined) {
		imgHtml = "<img class=\"imgRightMargin\" src=\"" + item.image + "\" border=\"0\" style=\"float: right; padding-left: 25px; padding-bottom: 10px; padding-top: 10px; padding-right: 15px;\">";
		if (item.imageLink !== undefined) { //5/26/20 by DW
			imgHtml = "<a class=\"anchorRightMargin\" href=\"" + item.imageLink + "\">" + imgHtml + "</a>";
			}
		}
	return (imgHtml);
	}
function processText (s) { //9/2/20 by DW -- all text processing code in one call
	return (s);
	}
function subsToMarkdown (parent) { //10/30/21 by DW
	let markdowntext = "", indentlevel = 0;
	function addlevel (theNode, flSinglespace=false) {
		var flAddExtraReturn = false;
		function add (s) {
			markdowntext += s + ((flSinglespace) ? "\n" : "\n\n");
			}
		if (theNode.flSinglespaceMarkdown !== undefined) {
			var newSingleVal = utils.getBoolean (theNode.flSinglespaceMarkdown);
			if (newSingleVal && (!flSinglespace)) {
				flAddExtraReturn = true;
				}
			flSinglespace = newSingleVal;
			}
		if (theNode.subs !== undefined) {
			theNode.subs.forEach (function (sub) {
				add (sub.text);
				indentlevel++;
				addlevel (sub, flSinglespace);
				indentlevel--;
				});
			if (flAddExtraReturn) {
				markdowntext += "\n";
				}
			}
		}
	addlevel (parent);
	markdowntext = processText (markdowntext); //convert glossary references, emoji shortcodes, etc
	var processedtext = markdownProcess (markdowntext, true); 
	return ("<div class=\"divMarkdownText\">" + processedtext + "</div>");
	}
function getDataAtts (item) { //7/12/17 by DW
	var atts = "";
	for (var x in item) {
		switch (x) {
			case "text": case "created": case "permalink": case "subs": //5/16/18 by DW -- added subs
				break;
			default:
				atts += " data-" + x + "=\"" + item [x] + "\"";
				break;
			}
		}
	return (atts);
	}
function firstSentence (theString) { //1/2/23 by DW 
	for (var i = 0; i < theString.length - 1; i++) {
		if (theString [i] == ".") {
			if (isWhitespace (theString [i + 1])) {
				return (stringMid (theString, 1, i + 1));
				}
			}
		}
	return ("");
	}
function getRenderedText (item, flTextIsTitle, urlStoryPage) {
	var s = processText (item.text), flInlineImage = false;
	if (item.inlineImage !== undefined) { //1/2/20 by DW
		s = addInlineImageTo (s, item.inlineImage);
		flInlineImage = true;
		}
	else {
		if (item.inlineimage !== undefined) { //3/9/22 by DW
			s = addInlineImageTo (s, item.inlineimage);
			flInlineImage = true;
			}
		}
	
	if (item.inlineVideo !== undefined) { //10/11/20 by DW
		s = addInlineVideoTo (s, item.inlineVideo);
		flInlineImage = true;
		}
	else {
		if (item.inlinevideo !== undefined) { //3/9/22 by DW
			s = addInlineVideoTo (s, item.inlinevideo);
			flInlineImage = true;
			}
		}
	
	switch (item.type) {
		case "markdown": //5/26/17 by DW
			s = "<span class=\"spRenderedMarkdown\">" + markdownProcess (s) + "</span>";
			break;
		}
	
	var ourLink = getPermalinkString (item.created); //7/9/17 by DW
	
	
	var imgHtml = getImageHtml (item); //11/12/21 by DW
	
	if (flTextIsTitle) {
		s = "<a href=\"" + item.permalink + "\"><span class=\"spTitleLink\">" + s + "</span></a>";
		}
	
	var title = "Direct link to this item.";
	s = "<a name=\"" + ourLink + "\"></a>" + imgHtml + s + "<span class=\"spPermaLink\"><a href=\"" + item.permalink + "\" title=\"" + title + "\">#</a></span>";
	
	if (flInlineImage) { //1/3/20 by DW
		s = "<div class=\"divInlineImage\">" + s + "</div>";
		}
	
	return (s);
	}
function getItemSubs (parent, ulLevel, urlStoryPage) {
	if (getNodeType (parent) == "markdown") {
		return (subsToMarkdown (parent));
		}
	else {
		let htmltext = "", indentlevel = 0;
		function add (s) {
			htmltext += utils.filledString ("\t", indentlevel) + s + "\n";
			}
		var ulAddedClass = "", ulCollapsedClass = "";
		
		function parentHasClass (classname) { //6/6/25 by DW -- you can specify flNumberedSubs as flnumberedsubs
			for (var x in parent) {
				if (stringLower (x) == stringLower (classname)) {
					return (getBoolean (parent [x]));
					}
				}
			return (false);
			}
		if (parentHasClass ("flNumberedSubs")) { //6/15/17 by DW
			ulAddedClass = " ulNumberedSubs";
			}
		else {
			if (parentHasClass ("flBulletedSubs")) { //5/15/18 by DW
				ulAddedClass = " ulBulletedSubs";
				}
			else {
				if (parentHasClass ("flCodeSubs")) { //4/24/20 by DW
					ulAddedClass = " ulCodeSubs";
					}
				}
			}
		
		if (utils.getBoolean (parent.collapse)) { //5/15/18 by DW
			ulCollapsedClass = " ulCollapsed";
			}
		add ("<ul class=\"ulLevel" + ulLevel + ulAddedClass + ulCollapsedClass + "\">"); indentlevel++;
		for (var i = 0; i < parent.subs.length; i++) {
			var item = parent.subs [i];
			if (notComment (item)) { //11/5/20 by DW
				add ("<li" + getDataAtts (item) + ">" + getRenderedText (item, undefined, urlStoryPage) + "</li>");
				if (item.subs !== undefined) {
					add (getItemSubs (item, ulLevel + 1, urlStoryPage));
					}
				}
			}
		add ("</ul>"); indentlevel--;
		return (htmltext);
		}
	}
function oldSchoolStyleOutlineRender (item, flBoldenTitlelessText=true) {
	var htmltext = "", indentlevel = 0;
	var urlpage = undefined; //this is in the calling environment in old school
	
	function add (s) {
		htmltext += filledString ("\t", indentlevel) + s + "\n";
		}
	
	if (item.subs === undefined) {
		const origtext = item.text;
		if (flBoldenTitlelessText) { //6/5/25 by DW
			item.text = boldenTitlelessText (item.text); //7/2/23 by DW
			}
		add ("<div class=\"divSingularItem\"" + getDataAtts (item) + ">" + getRenderedText (item, false, urlpage) + "</div>");
		item.text = origtext;
		}
	else {
		add ("<div class=\"divTitledItem\">"); indentlevel++;
		add ("<div class=\"divTitle\">" + getRenderedText (item, true) + "</div>");
		var itemsubtext = getItemSubs (item, 0, item.permalink);
		add (itemsubtext);
		add ("</div>"); indentlevel--;
		}
	return (htmltext);
	}
