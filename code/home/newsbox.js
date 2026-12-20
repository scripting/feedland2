var newsbox = {
	enabled: true, 
	flInitialized: false,
	ixcursor: undefined,
	items: new Array ()
	};
function startNewsBox () {
	if (newsbox.enabled) { //the current window type has a newsbox
		if (appPrefs.flNewsbox) { //the pref is turned on
			if (!newsbox.flInitialized) {
				var carets;
				function getClosebox () {
					var closebox = $("<div class=\"divClosebox\">x</div>");
					$(closebox).click (function (ev) {
						appPrefs.flNewsbox = false;
						prefsChanged ();
						newsBoxPrefChanged ();
						});
					return (closebox);
					}
				function getCarets () {
					carets = $("<div class=\"divCarets\"></div>");
					var upcaret = $("<div class=\"divUpCaret\"><i class=\"fa fa-caret-up\"></i></div>");
					var downcaret = $("<div class=\"divDownCaret\"><i class=\"fa fa-caret-down\"></i></div>");
					carets.append (upcaret);
					carets.append (downcaret);
					
					$(upcaret).click (function (ev) { //move to a more recent item, the cursor value goes up
						if (newsbox.ixcursor < (newsbox.items.length - 1)) {
							newsbox.ixcursor++;
							viewCursorItem ();
							}
						else {
							speakerBeep ();
							}
						});
					$(downcaret).click (function (ev) { //move to an older recent item, the cursor value goes down
						if (newsbox.ixcursor > 0) {
							newsbox.ixcursor--;
							viewCursorItem ();
							}
						else {
							speakerBeep ();
							}
						});
					
					$(carets).on ("cursorMoved", function () {
						function setEnable (obj, flEnable) {
							$(obj).css ("color", (flEnable) ? "black" : "silver");
							}
						setEnable (upcaret, newsbox.ixcursor < (newsbox.items.length - 1));
						setEnable (downcaret, newsbox.ixcursor > 0);
						});
					
					return (carets);
					}
				function viewCursorItem () {
					if (newsbox.ixcursor >= 0) {
						$(newsItem).html (newsbox.items [newsbox.ixcursor]);
						$(carets).trigger ("cursorMoved");
						}
					}
				var newsBox = $("<div class=\"divNewsBox\"></div>");
				var newsItem = $("<div class=\"divNewsBoxItem\"></div>");
				newsBox.append (getClosebox ());
				newsBox.append (newsItem);
				newsBox.append (getCarets ());
				$(".divPageBody").prepend (newsBox);
				
				if (localStorage.newsbox !== undefined) {
					newsbox = JSON.parse (localStorage.newsbox);
					newsbox.ixcursor = newsbox.items.length - 1;
					}
				newsbox.flInitialized = true;
				viewCursorItem ();
				
				$(newsBox).on ("newItem", function (event, item, theFeed) {
					if (userIsSubscribed (theFeed.feedUrl)) {
						function getItemText (item, theFeed) {
							const maxlen = 250;
							var title = theFeed.title;
							if (item.link !== undefined) {
								title = "<a href=\"" + item.link + "\" target=\"_blank\">" + title + "</a>";
								}
							var theText = title + ": " + getTitleForDebugging (item, maxlen);
							return (theText);
							}
						var itemText = getItemText (item, theFeed);
						newsbox.items.push (itemText);
						while (newsbox.items.length > appPrefs.maxNewsboxItems) { //remove first element
							newsbox.items.shift ();
							}
						newsbox.ixcursor = newsbox.items.length - 1;
						localStorage.newsbox = jsonStringify (newsbox);
						viewCursorItem ();
						}
					else {
						}
					});
				}
			}
		}
	}
function newNewsboxItem (item, theFeed) {
	startNewsBox (); //does nothing if already started
	$(".divNewsBox").trigger ("newItem", [item, theFeed]); 
	}
function newsBoxPrefChanged () {
	if (appPrefs.flNewsbox) {
		if (!newsbox.flInitialized) {
			startNewsBox ();
			}
		}
	else {
		if (newsbox.flInitialized) {
			$(".divNewsBox").remove ();
			newsbox.flInitialized = false;
			}
		}
	}
