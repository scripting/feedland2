/*  buildfeed.js -- build the feed for FeedLand, the product: rss.xml, one
	item for each release.

	node buildfeed.js

	Talked through with Dave 12/22/26. The feed is about the product, not
	an instance. An item is a release, a version Dave says is a shipping
	version: the moment the product is put down and handed to the users.
	The item says the major points, for a skimmer, and links to the full
	notes, the version's entry in worknotes.md in the feedland2 repo. Not
	one item per feature. Other news about the product can be an item too.

	The channel and the items are in feed.json beside this file. A new
	release is a new item at the top of its items list. The feed is
	rendered by daverss, as in mdBrowser, so what it learns, this gets.

	It writes rss.xml beside this file. Where it's published:
	https://feedland.net/rss.xml, since 12/22/26. The built file is copied
	to that site's folder; it isn't kept in the repo.

	After Dave's first review, 12/22/26:
	1. The guid is the item's address, a permalink, the version's entry
	   in worknotes.md. Dave: "they may move, but they won't change."
	2. No link element. A link is for an item that's about some other
	   page, a linkblog item; rss.chat's feeds work the same way.
	3. Each item has source:markdown beside the description. The item's
	   text is written in Markdown in feed.json; the description is that
	   Markdown rendered to HTML.
	4. The generator is FeedLand and the server's version when the feed
	   was built, read from the package's package.json.

	5. The feed supports rssCloud. The channel has the cloud element, with
	   the values rss.chat's feeds have. After the feed is published,
	   pingcloud.js tells the cloud server it changed.
	6. The items use a little markup, links, code style for names, some
	   bold, so the feed shows what source:markdown does. Dave: "tasteful
	   markup for this purpose. it's an objective."

	7. This folder is in the feedland2 repo, code/utils/releasesFeed, with
	   a package.json; npm install, then node buildfeed.js.

	8. 12/25/26: a release can be of the page alone, with no change to
	   the server. Its notes are in the page's worknotes.md, so an item
	   can have its own urlWorknotes. Without one it's the server's.

	By CC, 12/22/26.  */

const myVersion = "0.4.4", myProductName = "feedlandFeed";

const fs = require ("fs");
const rss = require ("daverss");

const marked = require ("marked"); //the item's Markdown rendered to HTML for the description

const pathServerPackageJson = __dirname + "/../../server/package.json"; //where the server's version number is
const pathFeedJson = __dirname + "/feed.json";
const pathRssFile = __dirname + "/rss.xml";

function readFeedJson (callback) {
	fs.readFile (pathFeedJson, function (err, jsontext) {
		if (err) {
			const message = "Can't build the feed because " + pathFeedJson + " couldn't be read: " + err.message;
			callback ({message});
			}
		else {
			var theFeed, flError = false;
			try {
				theFeed = JSON.parse (jsontext);
				}
			catch (err) {
				flError = true;
				const message = "Can't build the feed because " + pathFeedJson + " isn't valid JSON: " + err.message;
				callback ({message});
				}
			if (!flError) {
				callback (undefined, theFeed);
				}
			}
		});
	}
function getServerVersion () { //the version of FeedLand at the time the feed is built
	const packageInfo = JSON.parse (fs.readFileSync (pathServerPackageJson, "utf8"));
	return (packageInfo.version);
	}
function getFeedXml (theFeed) {
	const headElements = {
		title: theFeed.channel.title,
		link: theFeed.channel.link,
		description: theFeed.channel.description,
		language: theFeed.channel.language,
		docs: theFeed.channel.docs,
		generator: "FeedLand v" + getServerVersion (),
		urlSelf: theFeed.channel.urlSelf,
		maxFeedItems: theFeed.channel.maxFeedItems,

		flRssCloudEnabled: theFeed.channel.flRssCloudEnabled, //rssCloud, the same values rss.chat's feeds have
		rssCloudDomain: theFeed.channel.rssCloudDomain,
		rssCloudPort: theFeed.channel.rssCloudPort,
		rssCloudPath: theFeed.channel.rssCloudPath,
		rssCloudRegisterProcedure: theFeed.channel.rssCloudRegisterProcedure,
		rssCloudProtocol: theFeed.channel.rssCloudProtocol
		};
	var feedItems = [];
	theFeed.items.forEach (function (theRelease) {
		var markdowntext = "";
		theRelease.markdown.forEach (function (theLine) {
			if (markdowntext.length > 0) {
				markdowntext += "\n";
				}
			markdowntext += theLine;
			});
		const urlWorknotes = (theRelease.urlWorknotes === undefined) ? theFeed.urlWorknotes : theRelease.urlWorknotes; //12/25/26 by CC -- a release of the page has its notes in the page's worknotes.md
		const urlNotes = urlWorknotes + "#" + theRelease.worknotesAnchor; //the item's address
		feedItems.push ({
			title: "FeedLand v" + theRelease.version,
			text: marked (markdowntext).trim (),
			when: new Date (theRelease.when),
			guid: {flPermalink: true, value: urlNotes}, //no link element, that's for an item about some other page
			markdowntext
			});
		});
	return (rss.buildRssFeed (headElements, feedItems));
	}

readFeedJson (function (err, theFeed) {
	if (err) {
		console.log (err.message);
		}
	else {
		const xmltext = getFeedXml (theFeed);
		fs.writeFile (pathRssFile, xmltext, function (err) {
			if (err) {
				console.log ("Can't write " + pathRssFile + " because " + err.message);
				}
			else {
				console.log ("wrote " + pathRssFile + ", " + theFeed.items.length + " items");
				}
			});
		}
	});
