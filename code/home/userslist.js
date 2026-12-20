function viewUsersList () {
	console.log ("viewUsersList");
	getTheUsers (function (err, theUsers) {
		if (err) {
			alertDialog (err.message);
			}
		else {
			var options = {
				sortBy: appPrefs.sortUsersListBy, //name, started, latest, hits, subs
				flReverseSort: appPrefs.sortUsersReverse
				}
			
			const theContainer = $("<div class=\"divUsersList\"></div>");
			const title = "Recent users";
			const description = "Info about " + theUsers.length + " recent FeedLand users.";
			theContainer.append (getExplainText (title, description));
			
			const theTable = $("<table class=\"table\"></table>");
			
			function sortTheList () {
				theUsers.sort (function (a, b) {
					switch (options.sortBy) {
						case "latest":
							var adate = new Date (a.whenUpdated), bdate = new Date (b.whenUpdated);
							if (options.flReverseSort) { 
								let tmp = adate;
								adate = bdate;
								bdate = tmp;
								}
							return (bdate - adate);
						case "started":
							var adate = new Date (a.whenCreated), bdate = new Date (b.whenCreated);
							if (options.flReverseSort) { 
								let tmp = adate;
								adate = bdate;
								bdate = tmp;
								}
							return (bdate - adate);
						case "subs":
							if (options.flReverseSort) { //7/11/22 by DW
								return (a.ctSubs - b.ctSubs);
								}
							else {
								return (b.ctSubs - a.ctSubs);
								}
						case "hits":
							if (options.flReverseSort) { //7/11/22 by DW
								return (a.ctStartups - b.ctStartups);
								}
							else {
								return (b.ctStartups - a.ctStartups);
								}
						case "name":
							var alower = a.screenname.toLowerCase (), val;
							var blower = b.screenname.toLowerCase ();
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
				function getHeader (name, flRIght, flNotOnMobile=false) {
					var classes = "";
					if (flNotOnMobile) {
						classes = " notDisplayedOnMobile ";
						}
					if (flRIght) {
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
				$(theHeaders).append (getHeader ("Name"));
				$(theHeaders).append (getHeader ("Started"));
				$(theHeaders).append (getHeader ("Latest"));
				$(theHeaders).append (getHeader ("Hits", true, true));
				$(theHeaders).append (getHeader ("Subs", true, true));
				return (theHeaders);
				}
			function viewTable () {
				theTable.empty ();
				theTable.append (getColumnHeaders ());
				theUsers.forEach (function (theUser) {
					const theRow = $("<tr></tr>");
					function getUserLinkCell () {
						const name = theUser.screenname;
						const theLink = $("<td class=\"tdUserLink\"><a href=\"?userinfo=" + encodeURIComponent (name) + "\">" + name + "</a></td>"); //11/10/23 by DW
						return (theLink);
						}
					function getTwitterLinkCell () {
						const iconchar = twStorageConsts.fontAwesomeIcon;
						const twitterLink = $("<td class=\"tdTwitterIcon\"><a href=\"http://twitter.com/" + theUser.screenname + "\" target=\"_blank\" class=\"aTwitterIcon\">" + iconchar + "</a></td>");
						return (twitterLink);
						}
					function getCtHitsCell () {
						const td = $("<td class=\"tdRight notDisplayedOnMobile\">" + theUser.ctStartups + "</td>"); 
						return (td);
						}
					function getCtSubsCell () {
						const td = $("<td class=\"tdRight notDisplayedOnMobile\">" + theUser.ctSubs + "</td>"); 
						return (td);
						}
					function getTimeCell (theTime) {
						var theWhen = getUpdateableTime (theTime, "", false);
						var theCell = $("<td></td>"); 
						theCell.append (theWhen);
						return (theCell);
						}
					theRow.append (getUserLinkCell ());
					theRow.append (getTimeCell (theUser.whenCreated));
					theRow.append (getTimeCell (theUser.whenUpdated));
					theRow.append (getCtHitsCell ());
					theRow.append (getCtSubsCell ());
					if (usingTwitterForIdentity ()) { //1/25/23 by DW
						theRow.append (getTwitterLinkCell ());
						}
					theTable.append (theRow);
					});
				}
			sortTheList ();
			viewTable ();
			theContainer.append (theTable);
			
			$(".divSignedOn").empty ();
			$(".divSignedOn").append (theContainer);
			}
		});
	}
