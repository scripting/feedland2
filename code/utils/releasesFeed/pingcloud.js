/*  pingcloud.js -- tell the rssCloud server the product's feed changed.

	node pingcloud.js

	Run it after rss.xml has been published. The cloud server reads the
	feed when it's pinged, so the ping is only worth sending once the
	published copy is the new one. It can take a while for the file to
	reach the site, so this waits, reading the feed's address
	until what's there matches rss.xml beside this file, then pings.

	The ping is daverss's cloudPing, as rss.chat does it, with the feed's
	own address, urlSelf in feed.json. That has to be the address readers
	subscribed to.

	By CC, 12/22/26.  */

const fs = require ("fs");
const rss = require ("daverss");

const pathFeedJson = __dirname + "/feed.json";
const pathRssFile = __dirname + "/rss.xml";
const ctSecsBetweenReads = 20, maxSecsToWait = 900;

const theFeed = JSON.parse (fs.readFileSync (pathFeedJson, "utf8"));
const urlFeed = theFeed.channel.urlSelf;
const localText = fs.readFileSync (pathRssFile, "utf8");
const whenStart = new Date ();

function sendThePing () {
	rss.cloudPing (undefined, urlFeed, function (err, response, body) {
		if (err) {
			console.log ("Can't ping the cloud server for " + urlFeed + " because " + err.message);
			}
		else {
			console.log ("pinged for " + urlFeed + ", the server answered " + response.statusCode + ": " + String (body).substr (0, 200));
			}
		});
	}
function waitForPublishedCopy () {
	fetch (urlFeed).then (function (response) {
		response.text ().then (function (publishedText) {
			const ctSecs = Math.round ((new Date () - whenStart) / 1000);
			if (publishedText === localText) {
				console.log ("the published copy is the new one, after " + ctSecs + " secs");
				sendThePing ();
				}
			else {
				if (ctSecs > maxSecsToWait) {
					console.log ("Can't ping because after " + ctSecs + " secs the published copy at " + urlFeed + " still isn't the new one.");
					}
				else {
					setTimeout (waitForPublishedCopy, ctSecsBetweenReads * 1000);
					}
				}
			});
		}).catch (function (err) {
			console.log ("Can't read " + urlFeed + " because " + err.message);
			});
	}

waitForPublishedCopy ();
