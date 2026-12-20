function wsConnectUserToServer (userOptions) { //5/25/24 by DW
	var options = {
		flWebsocketEnabled: true,
		urlFeedlandSocket: undefined,
		
		maxRetries: 100, //when we lose a connection, we try to reconnect this many times
		ctSecsBetwRetries: 10,
		initialCheckTimeout: 100, //5/4/25 by DW
		
		handleMessage: function (theCommand, thePayload) {
			switch (theCommand) {
				case "hello":
					console.log ("hello");
					break;
				}
			}
		};
	mergeOptions (userOptions, options);
	var ctRetries = 0, idSocketChecker;
	var ctIncomingMessages; //5/25/25 by DW
	
	if (options.flWebsocketEnabled) { //2/8/23 by DW
		var mySocket = undefined;
		function checkConnection () {
			if (mySocket === undefined) {
				mySocket = new WebSocket (options.urlFeedlandSocket); 
				myConsoleLog ("wsConnectUserToServer: socket created");
				mySocket.onopen = function (evt) {
					ctRetries = 0; //5/1/25 by DW -- we got through
					ctIncomingMessages = 0; //5/25/25 by DW -- for debugging
					myConsoleLog ("wsConnectUserToServer: socket connection is open");
					};
				mySocket.onmessage = function (evt) {
					function getPayload (jsontext) {
						var thePayload = undefined;
						try {
							thePayload = JSON.parse (jsontext);
							}
						catch (err) {
							}
						return (thePayload);
						}
					if (evt.data !== undefined) { //no error
						var theCommand = stringNthField (evt.data, "\r", 1);
						var jsontext = stringDelete (evt.data, 1, theCommand.length + 1);
						var thePayload = getPayload (jsontext);
						options.handleMessage (theCommand, thePayload);
						}
					};
				mySocket.onclose = function (evt) {
					mySocket = undefined;
					if (ctRetries++ >= options.maxRetries) { //5/1/25 by DW
						clearInterval (idSocketChecker);
						}
					};
				mySocket.onerror = function (evt) {
					console.log ("wsConnectToServer: socket received an error.");
					};
				}
			}
		setTimeout (function () { //5/4/25 by DW
			checkConnection ();
			idSocketChecker = setInterval (checkConnection, 1000 * options.ctSecsBetwRetries);
			}, options.initialCheckTimeout);
		}
	}
function initSocketsForFeedland () { //5/28/25 by DW
	function ourConsoleLog (theString) { //10/28/23 by DW
		if (appPrefs.flShowSocketNewsInConsole) {
			console.log (theString);
			}
		}
	function handleSocketMessage (theCommand, thePayload) { //5/28/25 by DW
		switch (theCommand) {
			case "newItem": 
				if (appPrefs.flShowSocketNewsInConsole) {
					console.log (new Date ().toLocaleTimeString () + ": " + thePayload.theFeed.title + ", id == " + thePayload.item.id); //5/21/25 by DW
					}
				if (userIsSubscribed (thePayload.theFeed.feedUrl)) { //8/29/22 by DW
					if (true) { //(appPrefs.flSuspendUpdates) { //6/22/23 by DW
						if (viewingRiverPage ()) {
							if (appPrefs.flLoadNewPostsButton) {
								addSuspendedUpdate (thePayload.item, thePayload.theFeed);
								}
							else {
								if ((globals.flMyfeedPage) || (globals.flUserFeedsPage)) { //9/27/23 by DW
									newRiverItem (thePayload.item, thePayload.theFeed);
									updateFeedlistFeed (thePayload.theFeed); 
									}
								}
							}
						}
					else {
						newRiverItem (thePayload.item, thePayload.theFeed);
						updateFeedlistFeed (thePayload.theFeed); //7/12/22 by DW -- make sure the feedlist knows the feed updated
						}
					newNewsboxItem (thePayload.item, thePayload.theFeed); //8/1/22 by DW -- ditto for the newsbox
					}
				break;
			case "updatedItem": 
				updatedRiverItem (thePayload.item); //12/28/22 by DW
				break;
			case "updatedFeed":
				if (true) { //(!appPrefs.flSuspendUpdates) { //12/8/22 by DW
					if (userIsSubscribed (thePayload.feedUrl)) { //8/29/22 by DW 
						updatedFeed (thePayload); //update the feed if the feedinfo page is visible and this is the feed
						if (viewingFeedlistPage ()) {
							addSuspendedUpdate (undefined, thePayload);
							}
						}
					}
				break;
			case "deletedItem": 
				deleteRiverItem (thePayload);
				break;
			case "goodnight": //10/21/22 by DW
				if (flWatchSocketForOtherCopies) { 
					var msg = "FeedLand is running in another tab. You must reload this one, or -- you can safely close it.";
					alertDialog (msg, function () {
						location.reload (true);
						});
					}
				break;
			}
		}
	const socketOptions = {
		flWebsocketEnabled: appConsts.flUseSockets,
		urlFeedlandSocket: appConsts.urlSocketServer,
		handleMessage: handleSocketMessage
		};
	wsConnectUserToServer (socketOptions); //5/28/25 by DW
	}
