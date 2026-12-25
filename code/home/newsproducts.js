function newsProductsCommand () { //11/1/26 by CC -- Tools > New commands for EF > News products...
	
	/*  11/8/26 by CC -- the list of your news products is a page now, the way
		Reading lists is, so the command goes there. The editor is the one
		dialog, opened from the page. Dave: FeedLand does things on pages.  */
	
	if (userIsSignedIn ()) {
		doRedirect ("?newsproducts=true");
		}
	else {
		alertDialog ("Can't edit news products because you're not signed in.");
		}
	}
function viewNewsProductsPage () { //11/8/26 by CC -- the page at ?newsproducts=true
	
	/*  Built the way the Reading lists page is built, viewReadingLists in
		readinglists.js: the explain text at the top, a table with a header
		row you can click to sort, the name as a link with the description as
		its tooltip, counts and times on the right. A New product button under
		the list at the right. The name opens the page as
		readers see it; for a private product that's the copy on this
		machine. "(Edit)" after the name opens the editor, the way the feed
		info page's categories have an (Edit); a trashcan at the end of the
		row, light gray like the one in the editor's rows, deletes the
		product after a confirm dialog. Everything you can click has a
		tooltip, in the user's words.  */
	
	if (!userIsSignedIn ()) {
		alertDialog ("Can't edit news products because you're not signed in.");
		return;
		}
	var theProducts = new Array ();
	var sortBy = "name", flReverseSort = false;
	const divPage = $("<div class=\"divNewsProductsPage\"></div>");
	const divList = $("<div class=\"divNewsProductsList\"></div>");
	
	function getProductTitle (productRec) {
		return ((productRec.title.length > 0) ? productRec.title : productRec.name);
		}
	function getReadersUrl (productRec) { //the page as readers see it; a private or unpublished product has only the copy here
		if ((productRec.urlPublic === undefined) || (productRec.urlPublic.length === 0)) {
			return (productRec.urlLocal);
			}
		else {
			return (productRec.urlPublic);
			}
		}
	function getNewProductButton () { //under the list at the right, Import... then New product; Dave, 11/8/26: "the button needs to be in the lower right"; when there are no products, the line saying so sits at their left
		const divButtons = $("<div class=\"divNewsProductsButtons\"></div>");
		const buttonImport = $("<button class=\"btn\">Import...</button>");
		const buttonNew = $("<button class=\"btn\">New product</button>");
		addToolTip (buttonImport, "Upload a news product file. If you already have a product by that name, the file replaces it."); //12/24/26 by CC
		addToolTip (buttonNew, "Click here to make a new news product.");
		buttonImport.click (function () {
			importNewsProduct ();
			buttonImport.blur ();
			});
		buttonNew.click (function () {
			editNewsProduct (undefined);
			buttonNew.blur ();
			});
		if (theProducts.length == 0) {
			divButtons.append ($("<span class=\"spNewsProductsNone\">You don't have any news products yet.</span>"));
			}
		divButtons.append (buttonImport).append (buttonNew);
		return (divButtons);
		}
	function importNewsProduct () { //12/24/26 by CC -- pick a news product file and upload it; a product you already have by that name is replaced
		
		/*  12/24/26 by CC -- Dave: the Import button does what
			uploadNewsProductCommand does. It used to open the file in the
			editor as a new product, with -2 on the end of the name when you
			had one by that name, so there was no way to bring a changed file
			back in over the product it came from. Now the file's name is the
			product's short name, nba.json is nba, and the upload replaces. A
			message says it uploaded, with anything wrong with its tabs, and
			the list is read again. The function it replaces is the comment
			after this one.  */
		
		const inputFile = $("<input type=\"file\" accept=\".json\" style=\"display: none;\">");
		inputFile.change (function () {
			if (this.files.length > 0) {
				const theFile = this.files [0];
				const reader = new FileReader ();
				reader.onload = function () {
					uploadNewsProductFile (theFile.name, reader.result, function (err, data) {
						if (err) {
							alertDialog (err.message);
							}
						else {
							var message = "Uploaded \"" + theFile.name + "\".";
							if (Array.isArray (data.tabErrors)) {
								data.tabErrors.forEach (function (theError) { //a tab that can't be shown, its category has no feeds for one
									message += " " + theError;
									});
								}
							alertDialog (message);
							viewList ();
							}
						});
					};
				reader.readAsText (theFile);
				}
			inputFile.remove ();
			});
		$("body").append (inputFile);
		inputFile.trigger ("click");
		}
	function sortTheList () {
		theProducts.sort (function (a, b) {
			switch (sortBy) {
				case "tabs":
					if (flReverseSort) {
						return (a.tabs.length - b.tabs.length);
						}
					else {
						return (b.tabs.length - a.tabs.length);
						}
				case "when":
					var adate = new Date ((a.whenRendered === undefined) ? 0 : a.whenRendered), bdate = new Date ((b.whenRendered === undefined) ? 0 : b.whenRendered);
					if (flReverseSort) {
						let tmp = adate;
						adate = bdate;
						bdate = tmp;
						}
					return (bdate - adate);
				case "name":
					var alower = stringLower (getProductTitle (a)), blower = stringLower (getProductTitle (b));
					if (flReverseSort) {
						let tmp = alower;
						alower = blower;
						blower = tmp;
						}
					if (alower == blower) {
						return (0);
						}
					return ((blower > alower) ? -1 : 1);
				}
			});
		}
	function getColumnHeaders () { //from viewReadingLists: click a header to sort by it, again to reverse; the current one is bold
		const theHeaders = $("<tr class=\"trHeaderRow\"></tr>");
		function getHeader (name, flRight, tipText) {
			var nametext = name;
			if (stringLower (name) == sortBy) {
				nametext = "<b>" + nametext + "</b>";
				}
			const theHeader = $("<th" + ((flRight) ? " class=\"tdRight\"" : "") + ">" + nametext + "</th>");
			if (tipText !== undefined) {
				addToolTip (theHeader, tipText);
				}
			theHeader.click (function () {
				const newSortBy = stringLower (name);
				if (sortBy == newSortBy) {
					flReverseSort = !flReverseSort;
					}
				else {
					sortBy = newSortBy;
					flReverseSort = false;
					}
				sortTheList ();
				viewTable ();
				});
			return (theHeader);
			}
		theHeaders.append (getHeader ("Name", false, "The title of the news product. Click a heading to sort by it."));
		theHeaders.append (getHeader ("Tabs", true, "How many tabs the page has.").addClass ("thNewsProductTabs"));
		theHeaders.append (getHeader ("When", true, "The last time the news product was published.").addClass ("thNewsProductWhen"));
		theHeaders.append ($("<th class=\"thNewsProductDelete\"></th>"));
		return (theHeaders);
		}
	function viewTable () { //the table, its header row even when there are no products yet, as the Reading lists page does; New product under it at the right
		divList.empty ();
		const theTable = $("<table class=\"table tableNewsProducts\"></table>");
		theTable.append (getColumnHeaders ());
		theProducts.forEach (function (productRec) {
			const theRow = $("<tr></tr>");
			const theTitle = getProductTitle (productRec);
			function getNameCell () { //the name links to the page, "(Edit)" after it opens the editor
				const tdName = $("<td class=\"tdFeedTitle\"></td>");
				const aName = $("<a target=\"_blank\"></a>").attr ("href", getReadersUrl (productRec)).text (maxStringLength (theTitle, 40, true, true));
				if (productRec.description.length > 0) { //the description, as the Reading lists page does; without one, what the link does
					addToolTip (aName, productRec.description);
					}
				else {
					addToolTip (aName, "Open the page as your readers see it.");
					}
				const spanEdit = $("<span class=\"spNewsProductEdit\">(Edit)</span>");
				addToolTip (spanEdit, "Edit this news product.");
				spanEdit.click (function () {
					editNewsProduct (productRec);
					});
				tdName.append (aName).append (spanEdit);
				return (tdName);
				}
			function getTabsCell () {
				return ($("<td class=\"tdRight\"></td>").text (productRec.tabs.length));
				}
			function getWhenCell () {
				const tdWhen = $("<td class=\"tdRight\"></td>");
				if (productRec.flPrivate) {
					tdWhen.text ("Private");
					}
				else {
					if ((productRec.urlPublic === undefined) || (productRec.urlPublic.length === 0)) {
						tdWhen.text ("Not yet");
						}
					else {
						tdWhen.append (getUpdateableTime (productRec.whenRendered, "", false));
						}
					}
				return (tdWhen);
				}
			function getDeleteCell () { //the trashcan asks first, then deletes
				const tdDelete = $("<td class=\"tdNewsProductDelete\"></td>");
				const aDelete = $("<a href=\"#\" class=\"aNewsProductDelete\"><i class=\"fas fa-trash\"></i></a>");
				addToolTip (aDelete, "Delete this news product.");
				aDelete.click (function () {
					confirmDialog ("Delete \"" + theTitle + "\"? The page comes down with it.", function () {
						deleteNewsProduct (productRec.name, function (err) {
							if (err) {
								alertDialog (err.message);
								}
							viewList ();
							});
						});
					return (false);
					});
				tdDelete.append (aDelete);
				return (tdDelete);
				}
		theRow.append (getNameCell ());
		theRow.append (getTabsCell ());
		theRow.append (getWhenCell ());
		theRow.append (getDeleteCell ());
		theTable.append (theRow);
			});
		divList.append (theTable);
		divList.append (getNewProductButton ());
		activateToolTips ();
		}
	function viewList () {
		getMyNewsProducts (function (err, myProducts) {
			if (err) {
				alertDialog (err.message);
				}
			else {
				theProducts = myProducts;
				sortTheList ();
				viewTable ();
				}
			});
		}
	
	function editNewsProduct (productRec, flImported) { //the dialog: make a new product, change one, or look over an imported one before it's saved
		
		/*  11/8/26 by CC -- built out of the Settings dialog's own markup and
			classes, so it inherits that dialog's look rather than imitating it:
			divPrefsDialog around a modal, divDialogElements, divTabsFromOutline
			with Bootstrap's data-toggle tabs, a pane is fieldset > divPrefs
			with a <p> at the top saying what you do there (Dave's sentences),
			then clearfix rows of label + div.input > input.xlarge, textareas
			for the long fields, Cancel and OK in the footer. The Tabs pane has
			a row per tab the way Drummer's attribute editor does, a trashcan
			to remove one and a plus button to add one. The category is typed
			into a box, so a tab can name a category that doesn't exist yet;
			"(Edit)" after the box opens a checklist of the categories your
			feeds are in, see chooseTabCategoriesDialog. Problems are told
			with alertDialog, the product's way.
			
			11/9/26 by CC -- flImported: the record came from a file (see
			importNewsProduct) and isn't in the list yet, so it's saved as a
			new product, and a draft left over from a New product doesn't
			replace what the file says. Export... at the left of the footer
			saves what's in the form as a file, see exportNewsProduct.  */
		
		const flNew = (productRec === undefined) || (flImported === true); //new to the list, so OK creates it
		if (productRec === undefined) {
			productRec = {name: "", title: "", description: "", image: "", tabs: [{title: "", type: "category", catname: ""}], style: "", script: "", flPrivate: false};
			}
		const oldName = (flNew) ? undefined : productRec.name; //the name the server knows it by, whatever the form says
		
		//the draft: your keystrokes, kept in localStorage a second after you stop typing, and put back when the editor opens again
			
			/*  11/8/26 by CC -- Dave lost the text of a product twice: once by
				clicking Cancel to go look something up in the Cats menu. His
				answer: "you auto save it to localStorage. and when they open the
				editor again the fields will be set up the same way they were... i
				don't want anything preserved beyond holding on to my keystrokes."
				One draft per product, and one for a new product; it goes when the
				product is saved.  */
			
			const keyDraft = "newsProductDraft_" + ((flNew) ? "new" : productRec.name);
			function getDraft () {
				try {
					const jsontext = localStorage [keyDraft];
					if (jsontext === undefined) {
						return (undefined);
						}
					return (JSON.parse (jsontext));
					}
				catch (err) {
					return (undefined);
					}
				}
			function deleteDraft () {
				try {
					delete localStorage [keyDraft];
					}
				catch (err) {
					}
				}
			var timerDraft;
			function scheduleDraftSave () {
				clearTimeout (timerDraft);
				timerDraft = setTimeout (function () {
					try {
						localStorage [keyDraft] = JSON.stringify (getProductFromForm ());
						}
					catch (err) {
						}
					}, 1000);
				}
			const theDraft = (flImported === true) ? undefined : getDraft (); //an imported file's contents win over a draft
			if (theDraft !== undefined) { //the fields come up the way you left them
				productRec = {name: theDraft.name, title: theDraft.title, description: theDraft.description, image: theDraft.image, tabs: theDraft.tabs, style: theDraft.style, script: theDraft.script, flPrivate: theDraft.flPrivate};
				if (productRec.tabs.length == 0) {
					productRec.tabs = [{title: "", type: "category", catname: ""}];
					}
				}
		const divWrapper = $("<div class=\"divPrefsDialog divNewsProductDialog\"></div>"); //the Settings dialog's styles hang on divPrefsDialog
		const theDialog = $("<div class=\"modal hide fade\" tabindex=\"-1\" role=\"dialog\" aria-hidden=\"true\"></div>").attr ("id", "idNewsProductDialog");
		const divBody = $("<div class=\"modal-body\"></div>");
		const divElements = $("<div class=\"divDialogElements\"></div>");
		const divFooter = $("<div class=\"modal-footer\"></div>");
		divBody.append (divElements);
		theDialog.append (divBody).append (divFooter);
		divWrapper.append (theDialog);
		
		theDialog.on ("hidden", function (ev) { //however it closes, Cancel, OK or the Escape key, it leaves the page
			if (ev.target === theDialog [0]) { //a tooltip inside the dialog fires the same event when it hides, and it bubbles up here; that one isn't ours
				divWrapper.remove ();
				}
			});
		function closeDialog () {
			theDialog.modal ("hide");
			}
		
		//the three tabs, Settings' markup
			const divTabs = $("<div class=\"divTabsFromOutline\"><div class=\"tabbable\"></div></div>");
			const ulTabs = $("<ul class=\"nav nav-tabs\" data-tabs=\"tabs\"></ul>");
			const divTabContent = $("<div class=\"tab-content\"></div>");
			divTabs.find (".tabbable").append (ulTabs).append (divTabContent);
			divElements.append (divTabs);
			function addTab (theName, idPane, explainText, flActive) { //returns the divPrefs the fields go in
				ulTabs.append ($("<li" + ((flActive) ? " class=\"active\"" : "") + "><a href=\"#" + idPane + "\" data-toggle=\"tab\">" + theName + "</a></li>"));
				const divPane = $("<div class=\"tab-pane" + ((flActive) ? " active" : "") + "\"></div>").attr ("id", idPane);
				const divPrefs = $("<div class=\"divPrefs\"></div>");
				divPrefs.append ($("<p></p>").text (explainText));
				divPane.append ($("<fieldset></fieldset>").append (divPrefs));
				divTabContent.append (divPane);
				return (divPrefs);
				}
			const paneBasic = addTab ("Basic", "idNewsProductBasic", "Edit the title and description of the news product, give it a unique name, and decide if you want it to be public.", true);
			const paneTabs = addTab ("Tabs", "idNewsProductTabs", "Your news product can have one or more tabs. For each tab, the left column is the title the user sees, and the right column is the category that defines the feeds displayed in the tab, or more than one category, separated by commas.", false); //12/24/26 by CC
			const paneAdvanced = addTab ("Advanced", "idNewsProductAdvanced", "Set the styles used in your news product and JavaScript code.", false);
		
		function addField (divPrefs, labelText, theInput) { //a row of the Settings dialog: label, then the input in div.input
			const divRow = $("<div class=\"clearfix\"></div>");
			divRow.append ($("<label></label>").text (labelText));
			divRow.append ($("<div class=\"input\"></div>").append (theInput));
			divPrefs.append (divRow);
			return (theInput);
			}
		
		//Basic
			const inputTitle = addField (paneBasic, "Title:", $("<input class=\"xlarge prefsInput\" type=\"text\" placeholder=\"The name of your news product, shown at the top of its page.\">").val (productRec.title));
			const inputDescription = addField (paneBasic, "Description:", $("<input class=\"xlarge prefsInput\" type=\"text\" placeholder=\"A sentence about what the news product covers, shown under the title.\">").val (productRec.description));
			const inputName = addField (paneBasic, "Short name:", $("<input class=\"xlarge prefsInput\" type=\"text\" placeholder=\"Letters, numbers and dashes. It goes in the page's web address.\">").val (productRec.name));
			var flNameTyped = (productRec.name.length > 0);
			inputName.on ("input", function () {
				flNameTyped = (inputName.val ().length > 0);
				});
			inputTitle.on ("change", function () { //Dave's idea, 11/8/26: the short name is suggested from the title until you type one; "Baseball Tonight" gives baseball-tonight
				if (!flNameTyped) {
					inputName.val (getShortNameFromTitle (inputTitle.val ()));
					}
				});
			function getShortNameFromTitle (theTitle) { //lowercase letters and digits, dashes between the words, nothing else
				var theName = "";
				stringLower (theTitle).split ("").forEach (function (ch) {
					if (((ch >= "a") && (ch <= "z")) || ((ch >= "0") && (ch <= "9"))) {
						theName += ch;
						}
					else {
						if ((theName.length > 0) && (theName.charAt (theName.length - 1) !== "-")) {
							theName += "-";
							}
						}
					});
				if (theName.charAt (theName.length - 1) === "-") {
					theName = theName.substring (0, theName.length - 1);
					}
				return (theName);
				}
			const inputImage = addField (paneBasic, "Image URL:", $("<input class=\"xlarge prefsInput\" type=\"text\" placeholder=\"Optional. The web address of a picture to show next to the title.\">").val (productRec.image));
			const inputPrivate = $("<input type=\"checkbox\">").prop ("checked", productRec.flPrivate);
			const spanPrivate = $("<span>Private</span>"); //the explanation is its tooltip, Dave's call 11/8/26
			const tipPrivate = "The page stays on this computer and isn't published.";
			addToolTip (spanPrivate, tipPrivate); //the page's tooltips sit above the dialog, see .tooltip in newsproducts.css
			addToolTip (inputPrivate, tipPrivate); //on the checkbox too, so the tip is there wherever you point
			const divPrivateRow = $("<div class=\"clearfix\"><label></label></div>");
			divPrivateRow.append ($("<div class=\"input\"></div>").append (inputPrivate).append ("&nbsp;").append (spanPrivate));
			paneBasic.append (divPrivateRow);
		
		//Tabs
			
			/*  11/8/26 night, Dave: "get rid of the fancy stuff in the tabs
				where you guess what the category is. i will type the category
				and forget about reading lists." The source is a plain box; what's
				typed is the category's name, whether or not it exists yet.  */
			
			function getSourceText (tabRec) { //what goes in the box for a saved tab
				if (tabRec.type === "readinglist") {
					return (tabRec.opmlUrl);
					}
				else {
					return ((tabRec.catname === undefined) ? "" : tabRec.catname);
					}
				}
			const tableTabs = $("<table class=\"tableNewsProductTabs\"></table>");
			function addTabRow (tabRec, flSetFocus) {
				const theRow = $("<tr class=\"trNewsProductTab\"></tr>");
				const inputTabTitle = $("<input type=\"text\" class=\"inputNewsProductTabTitle\" placeholder=\"The name on the tab.\">").val (tabRec.title);
				const inputSource = $("<input type=\"text\" class=\"inputNewsProductSource\" placeholder=\"The category whose feeds the tab shows. More than one, separated by commas.\">").val (getSourceText (tabRec));
				theRow.data ("tabRec", tabRec); //12/24/26 by CC -- the row remembers the tab it shows, so getProductFromForm can save it as the kind it is
				if (tabRec.type === "feeds") { //12/24/26 by CC -- a tab that lists its feeds in the file; the box says so and can't be typed in
					const ctFeeds = (Array.isArray (tabRec.feedUrls)) ? tabRec.feedUrls.length : 0;
					inputSource.val ("A list of " + ctFeeds + " feeds. Edit it in the file.").prop ("readonly", true);
					}
				const spanChoose = $("<span class=\"spNewsProductChooseCategories\">(Edit)</span>"); //the feed info page's (Edit): a checklist of your categories
				const aRemove = $("<a href=\"#\" class=\"aNewsProductRemoveTab\"><i class=\"fas fa-trash\"></i></a>");
				addToolTip (spanChoose, "Choose categories for this tab from a list.", "right", true); //activated now: a row added with the plus comes after activateToolTips ran, so its tooltips never showed
				addToolTip (aRemove, "Remove this row.", "right", true); //Dave, 11/8/26: the user sees a row, so call it that
				if ((tabRec.type === "readinglist") || (tabRec.type === "feeds")) { //12/24/26 by CC -- the checklist is of categories, it has nothing to offer a tab that shows a reading list or a list of feeds
					spanChoose.css ("visibility", "hidden");
					}
				spanChoose.click (function () {
					chooseTabCategoriesDialog (inputSource.val (), inputTabTitle.val (), function (newCatnames) {
						inputSource.val (newCatnames);
						inputSource.trigger ("change"); //the tab's title follows, and the draft is saved
						});
					});
				var flTitleTyped = (tabRec.title.length > 0);
				inputSource.on ("change", function () { //the tab takes the source's name until the user types one
					if (!flTitleTyped) {
						inputTabTitle.val (inputSource.val ());
						}
					});
				inputTabTitle.on ("input", function () {
					flTitleTyped = (inputTabTitle.val ().length > 0);
					});
				aRemove.click (function () {
					theRow.remove ();
					scheduleDraftSave ();
					return (false);
					});
				theRow.append ($("<td></td>").append (inputTabTitle));
				theRow.append ($("<td class=\"tdNewsProductSource\"></td>").append (inputSource));
				theRow.append ($("<td></td>").append (spanChoose));
				theRow.append ($("<td></td>").append (aRemove));
				tableTabs.append (theRow);
				if (flSetFocus) {
					inputTabTitle.focus ();
					}
				}
			productRec.tabs.forEach (function (tabRec) {
				addTabRow (tabRec, false);
				});
			const buttonAddTab = $("<button class=\"btn btnNewsProductAddTab\">+</button>"); //under the rows at the left, where Drummer's attribute editor has its plus
			addToolTip (buttonAddTab, "Click here to add a tab.");
			buttonAddTab.click (function () {
				addTabRow ({title: "", type: "category", catname: ""}, true);
				buttonAddTab.blur ();
				return (false);
				});
			paneTabs.append (tableTabs).append ($("<div class=\"divNewsProductTabsButtons\"></div>").append (buttonAddTab));
		
		//Advanced
			const textareaStyle = addField (paneAdvanced, "CSS:", $("<textarea class=\"xxlarge\" rows=\"5\" placeholder=\"Optional. Styles that customize your news product's appearance.\"></textarea>").val (productRec.style));
			const textareaScript = addField (paneAdvanced, "JavaScript:", $("<textarea class=\"xxlarge\" rows=\"5\" placeholder=\"Optional. Code that runs when the page is fully loaded.\"></textarea>").val (productRec.script));
		
		function getProductFromForm () {
			const theTabs = new Array ();
			tableTabs.find (".trNewsProductTab").each (function () {
				const theRow = $(this);
				const savedTab = theRow.data ("tabRec"); //12/24/26 by CC -- the tab the row was made from; a tab keeps its kind. Every tab used to be saved as a category, which broke a product with a reading-list or feeds tab
				const theSource = trimWhitespace (theRow.find (".inputNewsProductSource").val ());
				var tabRec;
				if ((savedTab !== undefined) && (savedTab.type === "feeds")) {
					tabRec = {type: "feeds", feedUrls: savedTab.feedUrls}; //the box isn't typed in for this kind, the feeds are the ones the file listed
					}
				else {
					if ((savedTab !== undefined) && (savedTab.type === "readinglist")) {
						tabRec = {type: "readinglist", opmlUrl: theSource}; //the box holds the reading list's address
						}
					else {
						tabRec = {type: "category", catname: theSource};
						}
					}
				tabRec.title = trimWhitespace (theRow.find (".inputNewsProductTabTitle").val ());
				theTabs.push (tabRec);
				});
			return ({
				oldName: oldName,
				name: trimWhitespace (inputName.val ()),
				title: trimWhitespace (inputTitle.val ()),
				description: trimWhitespace (inputDescription.val ()),
				image: trimWhitespace (inputImage.val ()),
				tabs: theTabs,
				style: textareaStyle.val (),
				script: textareaScript.val (),
				flPrivate: inputPrivate.prop ("checked")
				});
			}
		function checkForm (theProduct) { //an error message, or undefined
			if (theProduct.name.length === 0) {
				return ("Can't save the news product because it has no short name. It's on the Basic tab.");
				}
			if (theProduct.tabs.length === 0) {
				return ("Can't save the news product because it has no tabs. Add at least one on the Tabs tab.");
				}
			var theError;
			theProduct.tabs.forEach (function (tabRec, ix) {
				if (theError === undefined) {
					if ((tabRec.type === "category") && (tabRec.catname.length === 0)) { //12/24/26 by CC -- a reading-list or feeds tab has no category to name
						theError = "Can't save the news product because tab " + (ix + 1) + " doesn't say which category it shows.";
						}
					}
				});
			return (theError);
			}
		
		divBody.on ("input change", function () { //every keystroke and checkbox in the dialog, the rows added later too
			scheduleDraftSave ();
			});
		
		//the footer, Settings' Cancel and OK, and Export... at the left
			const buttonExport = $("<a href=\"#\" class=\"btn btnNewsProductExport\">Export...</a>");
			const buttonCancel = $("<a href=\"#\" class=\"btn\">Cancel</a>");
			const buttonOk = $("<a href=\"#\" class=\"btn btn-primary\">OK</a>");
			addToolTip (buttonExport, "Save this news product as a file, the way it is in the editor now. Import it later, or give it to someone.", "top");
			addToolTip (buttonCancel, "Close without saving. What you've typed is kept until you come back.", "top");
			addToolTip (buttonOk, "Save the news product, and publish it unless it's private.", "top");
			buttonExport.click (function () {
				exportNewsProduct (getProductFromForm ());
				return (false);
				});
			buttonCancel.click (function () {
				closeDialog ();
				return (false);
				});
			buttonOk.click (function () {
				const theProduct = getProductFromForm ();
				const theError = checkForm (theProduct);
				if (theError !== undefined) {
					alertDialog (theError);
					return (false);
					}
				buttonOk.addClass ("disabled");
				saveNewsProduct (theProduct, function (err, data) {
					buttonOk.removeClass ("disabled");
					if (err) {
						alertDialog (err.message);
						}
					else {
						clearTimeout (timerDraft); //a save already on its way would put the draft back
						deleteDraft ();
						closeDialog ();
						viewList ();
						if (data.tabErrors.length > 0) { //the page is up, but a tab can't be shown; say so, and which and why
							const theTitle = (theProduct.title.length > 0) ? theProduct.title : theProduct.name;
							const whatHappened = (data.urlPublic === undefined) ? "Saved \"" + theTitle + "\". " : "Published \"" + theTitle + "\". ";
							alertDialog (whatHappened + data.tabErrors.join (" "));
							}
						}
					});
				return (false);
				});
			divFooter.append (buttonExport).append (buttonCancel).append (buttonOk);
		
		$("body").append (divWrapper);
		theDialog.modal ({show: true, backdrop: "static"}); //there's work to lose in here, so a click outside doesn't close it
		activateToolTips ();
		}
	
	divPage.append (getExplainText ("News products", "A list of news products you've created.")).append (divList);
	$(".divSignedOn").empty ().append (divPage);
	viewList ();
	}
function listNewsProductsCommand () { //12/5/26 by CC -- a list of your news products, each name linked to its page, when it was created and changed, a link to its JSON, a trashcan at the end of the row; there's no menu item yet, Dave types it in the JavaScript console
	if (!userIsSignedIn ()) {
		alertDialog ("Can't list your news products because you're not signed in.");
		return;
		}
	const theContainer = $("<div class=\"divNewsProductsPage\"></div>"); //laid out the way viewUsersList lays out Recent users: the explain text, then a table
	const divList = $("<div class=\"divNewsProductsList\"></div>");
	function getColumnHeaders () { //the date and source headings are on the right and not shown on a phone, as the Created and Checked headings are on the Reading lists page
		const theHeaders = $("<tr class=\"trHeaderRow\"></tr>");
		function getHeader (name, tipText, classes) {
			const theHeader = $("<th></th>").text (name);
			if (classes !== undefined) {
				theHeader.addClass (classes);
				}
			addToolTip (theHeader, tipText);
			return (theHeader);
			}
		theHeaders.append (getHeader ("Name", "The short name of the news product, the name of its file."));
		theHeaders.append (getHeader ("Created", "When the news product was first uploaded.", "tdRight notDisplayedOnMobile thNewsProductWhen"));
		theHeaders.append (getHeader ("Modified", "The last time the news product was uploaded.", "tdRight notDisplayedOnMobile thNewsProductWhen"));
		theHeaders.append (getHeader ("Source", "The news product's JSON file.", "tdRight notDisplayedOnMobile thNewsProductWhen"));
		theHeaders.append ($("<th class=\"thNewsProductDelete\"></th>"));
		return (theHeaders);
		}
	function viewTable (theProducts) {
		divList.empty ();
		const theTable = $("<table class=\"table tableNewsProducts\"></table>");
		theTable.append (getColumnHeaders ());
		theProducts.forEach (function (productRec) {
			const theRow = $("<tr></tr>");
			function getNameCell () { //the name links to the product's page
				const tdName = $("<td class=\"tdFeedTitle\"></td>");
				const aName = $("<a target=\"_blank\"></a>").attr ("href", productRec.urlLocal).text (productRec.name);
				addToolTip (aName, "Open the page for " + productRec.name + ".");
				tdName.append (aName);
				return (tdName);
				}
			function getWhenCell (when) { //a date the way the Reading lists page shows one, with getUpdateableTime; Dave: "follow prior art and use the special function i use for that in all the UI"
				const tdWhen = $("<td class=\"tdRight notDisplayedOnMobile\"></td>");
				tdWhen.append (getUpdateableTime (when, "", false));
				return (tdWhen);
				}
			function getSourceCell () { //a link that opens the product's JSON in a new tab, the file you'd upload
				const tdSource = $("<td class=\"tdRight notDisplayedOnMobile\"></td>");
				const aSource = $("<a href=\"#\">JSON</a>");
				addToolTip (aSource, "Read the JSON source for " + productRec.name + ".");
				aSource.click (function () {
					const fileRec = { //the same record exportNewsProduct writes
						name: productRec.name,
						title: productRec.title,
						description: productRec.description,
						image: productRec.image,
						tabs: productRec.tabs,
						style: productRec.style,
						script: productRec.script,
						flPrivate: productRec.flPrivate
						};
					const jsontext = JSON.stringify (fileRec, undefined, "\t");
					const theBlob = new Blob ([jsontext], {type: "application/json"});
					window.open (window.URL.createObjectURL (theBlob), "_blank");
					return (false);
					});
				tdSource.append (aSource);
				return (tdSource);
				}
			function getDeleteCell () { //the trashcan asks first, then deletes; the cell and the trashcan are the ones on the News products page, so they look the same
				const tdDelete = $("<td class=\"tdNewsProductDelete\"></td>");
				const aDelete = $("<a href=\"#\" class=\"aNewsProductDelete\"><i class=\"fas fa-trash\"></i></a>");
				addToolTip (aDelete, "Delete this news product.");
				aDelete.click (function () {
					confirmDialog ("Delete this news product?", function () {
						deleteNewsProduct (productRec.name, function (err) {
							if (err) {
								alertDialog (err.message);
								}
							viewList ();
							});
						});
					return (false);
					});
				tdDelete.append (aDelete);
				return (tdDelete);
				}
			theRow.append (getNameCell ());
			theRow.append (getWhenCell (productRec.whenCreated));
			theRow.append (getWhenCell (productRec.whenUpdated));
			theRow.append (getSourceCell ());
			theRow.append (getDeleteCell ());
			theTable.append (theRow);
			});
		divList.append (theTable);
		activateToolTips ();
		}
	function viewList () {
		getMyNewsProducts (function (err, theProducts) {
			if (err) {
				alertDialog (err.message);
				}
			else {
				viewTable (theProducts);
				}
			});
		}
	theContainer.append (getExplainText ("News products", "A list of news products you've created."));
	theContainer.append (divList);
	$(".divSignedOn").empty ();
	$(".divSignedOn").append (theContainer);
	viewList ();
	}
function uploadNewsProductFile (fname, jsontext, callback) { //12/4/26 by CC -- a news product file's text, saved on the server as the signed-in user's product; the file's name is the product's short name, daves-news.json is daves-news
	function getJsonErrorMessage (err) { //what's wrong with the JSON and where; from getJsonErrorMessage in the server's newsproducts.js, for a browser that says only how many characters in
		var message = err.message;
		if (message.indexOf ("(line ") == -1) {
			const theMatch = /position (\d+)/.exec (message);
			if (theMatch !== null) {
				const ixError = Number (theMatch [1]);
				const linesBefore = jsontext.substring (0, ixError).split ("\n");
				const lineNum = linesBefore.length;
				const columnNum = linesBefore [linesBefore.length - 1].length + 1;
				message += " (line " + lineNum + " column " + columnNum + ")";
				}
			}
		return (message);
		}
	
	if (!endsWith (stringLower (fname), ".json")) {
		const message = "Can't upload \"" + fname + "\" because its name doesn't end with .json.";
		callback ({message});
		return;
		}
	const name = stringLower (stringMid (fname, 1, fname.length - 5)); //the name without .json
	
	var productRec;
	try {
		productRec = JSON.parse (jsontext);
		}
	catch (err) {
		const message = "Can't upload \"" + fname + "\" because there's a mistake in it: " + getJsonErrorMessage (err) + ".";
		callback ({message});
		return;
		}
	if ((typeof productRec !== "object") || (productRec === null) || Array.isArray (productRec)) {
		const message = "Can't upload \"" + fname + "\" because it isn't a news product file.";
		callback ({message});
		return;
		}
	productRec.name = name; //the file's name is the short name, whatever the file says inside
	
	getMyNewsProducts (function (err, theProducts) { //if you already have a product by this name, the upload replaces it
		if (err) {
			callback (err);
			}
		else {
			theProducts.forEach (function (item) {
				if (stringLower (item.name) == name) {
					productRec.oldName = item.name; //tells the server it's a change to this product, not a new one
					}
				});
			saveNewsProduct (productRec, callback);
			}
		});
	}
function uploadNewsProductCommand () { //12/4/26 by CC -- pick a news product file and upload it; there's no menu item yet, Dave types it in the JavaScript console
	const inputFile = $("<input type=\"file\" accept=\".json\" style=\"display: none;\">"); //picked the way getOpmlDialog in code.js picks an OPML file
	inputFile.change (function () {
		if (this.files.length > 0) {
			const theFile = this.files [0];
			const reader = new FileReader ();
			reader.onload = function () {
				uploadNewsProductFile (theFile.name, reader.result, function (err, data) {
					if (err) {
						console.log ("uploadNewsProductCommand: err.message == " + err.message);
						alertDialog (err.message);
						}
					else {
						console.log ("uploadNewsProductCommand: uploaded " + theFile.name + ", the page is at " + data.urlLocal);
						data.tabErrors.forEach (function (theError) { //a tab that can't be shown, its category has no feeds for one
							console.log ("uploadNewsProductCommand: " + theError);
							});
						}
					});
				};
			reader.readAsText (theFile);
			}
		inputFile.remove ();
		});
	$("body").append (inputFile);
	inputFile.trigger ("click");
	}
function exportNewsProduct (theProduct) { //the news product as a file the browser downloads, <shortname>.json; Import... on the News products page reads it
	
	/*  11/9/26 by CC -- Dave: "the exported news product is the JSON format
		you're using." It's the record the editor builds, getProductFromForm,
		without oldName, which is the editor's business. Indented with tabs
		so it reads in an editor. The download is a link with a download
		attribute, clicked; in the app Electron puts up its Save dialog, in
		a browser the file goes where downloads go.  */
	
	const fileRec = {
		name: theProduct.name,
		title: theProduct.title,
		description: theProduct.description,
		image: theProduct.image,
		tabs: theProduct.tabs,
		style: theProduct.style,
		script: theProduct.script,
		flPrivate: theProduct.flPrivate
		};
	const jsontext = JSON.stringify (fileRec, undefined, "\t");
	const fname = ((theProduct.name.length > 0) ? theProduct.name : "newsproduct") + ".json";
	const theBlob = new Blob ([jsontext], {type: "application/json"});
	const url = window.URL.createObjectURL (theBlob);
	const aDownload = $("<a style=\"display: none;\"></a>").attr ("href", url).attr ("download", fname);
	$("body").append (aDownload);
	aDownload [0].click ();
	setTimeout (function () { //the link has done its work by now
		aDownload.remove ();
		window.URL.revokeObjectURL (url);
		}, 1000);
	}
function chooseTabCategoriesDialog (catnamesText, tabTitle, callback) { //a checklist of your categories for a tab of a news product; OK calls back with the comma-separated list
	
	/*  11/9/26 by CC -- Dave's idea from the feed info page, where (Edit)
		after a feed's categories opens chooseCategoriesDialog in misc.js.
		This is a new, much simpler dialog, his call: that one is built
		around a feed, with arrows to the next feed and checkboxes that save
		as you click. Here nothing is saved; OK hands the list back and the
		caller puts it in the category box.
		
		The categories are the ones the Cats menu shows, the ones your feeds
		are actually in (globals.sortedSubs), not the Categories field in
		Settings. Dave: "if it's overwhelming we'll consider another option."
		They go three across, since most names are short; a long one is cut
		with an ellipsis and the whole name is its tooltip.
		
		A name already in the box that isn't in the list, a category no feed
		is in yet, is kept. Dave's example: the box says "tech, nope", you
		check baseball, the box says "tech, baseball, nope". So the result
		is the box's names that stay checked, in the box's order, then the
		newly checked ones in the list's order, then the names the list
		doesn't have.  */
	
	const ctAcross = 3, maxNameChars = 14;
	function getCatnamesFromText (theText) { //the box's names, split on commas, trimmed, blanks dropped
		const theNames = new Array ();
		theText.split (",").forEach (function (theName) {
			theName = trimWhitespace (theName);
			if (theName.length > 0) {
				theNames.push (theName);
				}
			});
		return (theNames);
		}
	function getCatsArray () { //the Cats menu's list, from buildCategoriesMenu in code.js
		const catsArray = new Array ();
		if (globals.sortedSubs !== undefined) {
			for (var x in globals.sortedSubs) {
				catsArray.push (x);
				}
			}
		catsArray.sort (function (a, b) {
			const alower = stringLower (a), blower = stringLower (b);
			if (alower == blower) {
				return (0);
				}
			return ((blower > alower) ? -1 : 1);
			});
		return (catsArray);
		}
	function findName (theNames, theName) { //the index of the name in the array, ignoring case, or -1
		var ix = -1;
		theNames.forEach (function (item, i) {
			if ((ix === -1) && (stringLower (item) == stringLower (theName))) {
				ix = i;
				}
			});
		return (ix);
		}
	const namesInBox = getCatnamesFromText (catnamesText);
	const catsArray = getCatsArray ();
	const inputArray = new Array (); //a checkbox per name in catsArray, same order
	
	const divWrapper = $("<div class=\"divCategoriesDialog divTabCategoriesDialog\"></div>"); //the feed dialog's look, misc.css
	const theDialog = $("<div class=\"modal hide fade\" tabindex=\"-1\" role=\"dialog\" aria-hidden=\"true\"></div>");
	const divHeader = $("<div class=\"modal-header\"></div>");
	const divBody = $("<div class=\"modal-body\"></div>");
	const divFooter = $("<div class=\"modal-footer\"></div>");
	theDialog.append (divHeader).append (divBody).append (divFooter);
	divWrapper.append (theDialog);
	theDialog.on ("hidden", function (ev) { //however it closes; a tooltip's hidden event bubbles here too, that one isn't ours
		if (ev.target === theDialog [0]) {
			divWrapper.remove ();
			}
		});
	function closeDialog () {
		theDialog.modal ("hide");
		}
	
	//the header: the close icon and the tab's title, as the feed dialog shows the feed's
		const aClose = $("<a href=\"#\" class=\"close\">&times;</a>");
		aClose.click (function () {
			closeDialog ();
			return (false);
			});
		const promptText = (trimWhitespace (tabTitle).length > 0) ? trimWhitespace (tabTitle) : "Categories";
		divHeader.append (aClose).append ($("<div class=\"divPrompt\"></div>").append ($("<span class=\"spFeedTitle\"></span>").text (maxStringLength (promptText, 30, false, true))));
	
	//the body: a line saying what the list is, then the checklist, three across
		divBody.append ($("<div class=\"divCategoriesExplanation\">The categories your feeds are in. Check the ones this tab shows.</div>"));
		if (catsArray.length == 0) {
			divBody.append ($("<div class=\"divCategoriesNone\">None of your feeds is in a category yet.</div>"));
			}
		else {
			const theTable = $("<table class=\"tableForCategories\"></table>");
			var theRow;
			catsArray.forEach (function (catname, ix) {
				if ((ix % ctAcross) == 0) {
					theRow = $("<tr></tr>");
					theTable.append (theRow);
					}
				const theInput = $("<input type=\"checkbox\">").prop ("checked", findName (namesInBox, catname) !== -1);
				inputArray.push (theInput);
				const tdName = $("<td class=\"tdCatstring\"></td>").text (maxStringLength (catname, maxNameChars, false, true));
				if (catname.length > maxNameChars) { //the whole name, when it's cut
					addToolTip (tdName, catname);
					}
				tdName.click (function () { //the name is as good a target as the box
					theInput.prop ("checked", !theInput.prop ("checked"));
					});
				theRow.append ($("<td></td>").append (theInput)).append (tdName);
				});
			divBody.append (theTable);
			}
	
	//the footer: Cancel and OK, as in the editor
		function getNewCatnamesText () {
			const theNames = new Array ();
			namesInBox.forEach (function (theName) { //the box's names that are in the list and still checked, in the box's order
				const ix = findName (catsArray, theName);
				if ((ix !== -1) && inputArray [ix].prop ("checked")) {
					theNames.push (theName);
					}
				});
			catsArray.forEach (function (catname, ix) { //the newly checked ones, in the list's order
				if (inputArray [ix].prop ("checked") && (findName (theNames, catname) === -1)) {
					theNames.push (catname);
					}
				});
			namesInBox.forEach (function (theName) { //the names the list doesn't have, kept
				if (findName (catsArray, theName) === -1) {
					theNames.push (theName);
					}
				});
			return (theNames.join (", "));
			}
		const buttonCancel = $("<a href=\"#\" class=\"btn\">Cancel</a>");
		const buttonOk = $("<a href=\"#\" class=\"btn btn-primary\">OK</a>");
		addToolTip (buttonCancel, "Close and leave the box as it was.", "top");
		addToolTip (buttonOk, "Put the checked categories in the box.", "top");
		buttonCancel.click (function () {
			closeDialog ();
			return (false);
			});
		buttonOk.click (function () {
			const newCatnamesText = getNewCatnamesText ();
			closeDialog ();
			callback (newCatnamesText);
			return (false);
			});
		divFooter.append (buttonCancel).append (buttonOk);
	
	$("body").append (divWrapper);
	theDialog.modal ({show: true, backdrop: "static"});
	theDialog.on ("keydown", function (ev) { //Return is OK, as in the feed dialog
		if (ev.which == 13) {
			buttonOk.click ();
			}
		});
	activateToolTips ();
	}
