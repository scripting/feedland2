function viewUserInfoPage (screenname) {
	console.log ("viewUserPage");
	getUserInfo (screenname, function (err, theUser) {
		if (err) {
			alertDialog (err.message);
			}
		else {
			const divUserViewerPage = $("<div class=\"divFeedViewerPage\"></div>");
			const divExplain = $("<div class=\"divFeedlistExplain\"><h1>User info > " + screenname + "</h1><p>Here's the info we have about this user.</p></div>");
			divUserViewerPage.append (divExplain);
			
			const divContainer = $("<div class=\"divFeedInfo\"></div>"); //7/15/23 by DW
			const theTable = $("<table class=\"table tableForFeedPage\"></table>");
			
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
			
			function getScreenname () {
				const theScreenname = $("<span>" + screenname + "</span>");
				return (theScreenname);
				}
			function getPageloads () {
				const thePageloads = $("<span>" + theUser.ctStartups + ".</span>");
				return (thePageloads);
				}
			function getCategories () {
				var theCategories;
				if (theUser.categories.length == 0) {
					theCategories = $("<span>None.</span>")
					}
				else {
					const splits = theUser.categories.split (",");
					var catstring = "";
					splits.forEach (function (catname) {
						catname = trimWhitespace (catname);
						if (catstring.length > 0) {
							catstring += ", ";
							}
						const url = "?username=" + screenname + "&catname=" + catname;
						const link = "<a href=\"" + url + "\">" + catname + "</a>";
						catstring += link;
						});
					theCategories = $("<span>" + catstring + ".</span>")
					}
				return (theCategories);
				}
			function getHomeCategories () {
				const thePageloads = $("<span>" + theUser.homePageCategories + "</span>");
				return (thePageloads);
				}
			function getFeedInfo () {
				const theFeedInfo = $("<span><a href=\"" + getUsersBlogUrl (screenname) + "\">" + theUser.myFeedTitle + "</a></span>");
				addToolTip (theFeedInfo, theUser.myFeedDescription);
				return (theFeedInfo);
				}
			function getWhenJoined () {
				return (getUpdateableTime (theUser.whenCreated));
				}
			function getLastVisit () {
				return (getUpdateableTime (theUser.whenLastStartup));
				}
			function getViewAs () {
				const urlFeedList = "/?username=" + screenname;
				const linkFeedList = "<a href=\"" + urlFeedList + "\">Feed list</a>";
				const urlLatestNews = "/?river=true&screenname=" + screenname;
				const linkLatestNews = "<a href=\"" + urlLatestNews + "\">latest news</a>";
				const theViewAs = $("<span>" + linkFeedList + " or " + linkLatestNews + ".</span>");
				return (theViewAs);
				}
			theTable.append (getRow ("Feed", getFeedInfo ()))
			theTable.append (getRow ("Visits", getPageloads ()))
			theTable.append (getRow ("Started", getWhenJoined ()))
			theTable.append (getRow ("Last visit", getLastVisit ()))
			if (theUser.categories.length > 0) {
				theTable.append (getRow ("Categories", getCategories ()))
				}
			theTable.append (getRow ("View as", getViewAs ()))
			
			divContainer.append (theTable);
			divUserViewerPage.append (divContainer);
			
			$(".divSignedOn").empty ();
			$(".divSignedOn").append (divUserViewerPage);
			}
		});
	}
