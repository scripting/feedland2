
function viewMailbox (feedUrl, callback) { //7/15/22 by DW
	const maxItemsInMailbox = 50; //11/21/23 by DW
	function getLeftPanel () {
		var leftPanel = $("<td class=\"tdLeftPanel\"></td>");
		function getTopOfPage () {
			var topOfPage = $("<div class=\"divTopOfPage\"></div>");
			topOfPage.append ($("<div class=\"divWhenLastNewItem\" id=\"idWhenLastNewItem\"></div>"));
			topOfPage.append ($("<div class=\"divTopFeedTitle\" id=\"idFeedTitle\"></div>"));
			topOfPage.append ($("<div class=\"divTopFeedDescription\" id=\"idFeedDescription\"></div>"));
			return (topOfPage);
			}
		function getFeedItems () {
			var feedItems = $("<div class=\"divFeedItems\" id=\"idFeedItems\"></div>");
			return (feedItems);
			}
		leftPanel.append (getTopOfPage ());
		leftPanel.append (getFeedItems ());
		return (leftPanel);
		}
	function getRightPanel () {
		var rightPanel = $("<td class=\"tdRightPanel\"></td>");
		var itemContent = $("<td class=\"divItemContent\" id=\"idItemContent\"></td>");
		rightPanel.append (itemContent);
		return (rightPanel);
		}
	console.log ("viewMailbox");
	var mailboxContainer = $("<div class=\"divMailboxContainer\"></div>");
	var theTable = $("<table></table>");
	mailboxContainer.append (theTable);
	var theRow = $("<tr></tr>");
	theTable.append (theRow);
	theRow.append (getLeftPanel ());
	theRow.append (getRightPanel ());
	$(".divSignedOn").empty ();
	$(".divSignedOn").append (mailboxContainer);
	
	getFeed (feedUrl, function (err, theFeed) {
		if (err) {
			alertDialog ("Didn't get the info for the feed, sorry.");
			}
		else {
			getFeedItems (feedUrl, maxItemsInMailbox, function (err, theItems) {
				if (err) {
					theFeed.items = new Array ();
					}
				else {
					theFeed.items = theItems;
					globalFeedStruct = theFeed;
					
					
					$("body").keydown (function (ev) {
						console.log ("keydown == " + ev.which);
						switch (ev.which) {
							case 37: //left arrow
								break;
							case 38: //up arrow
								moveCursorUp ();
								break;
							case 39: //right arrow
								break;
							case 40: //down arrow
								moveCursorDown ();
								break;
							}
						});
					displayFeed ();
					}
				});
			}
		});
	}
