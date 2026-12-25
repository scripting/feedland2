#### 12/25/26 by CC -- 1.9.10

A fix in getUserInfoWithWordpressToken, the /getuserinfowithwordpresstoken call. It didn't look at the error from WordPress, so a token WordPress refuses stopped the server. Now the error is passed back to the caller.

It also passed back the user's whole record. Now it passes back what /getuserinfo does.

The number skips 1.9.9, which is the page's.

#### 12/24/26 by CC -- 1.9.8

A feed that arrives through a reading list is read, and its items stored, when it's subscribed to. Before, the feed had no items until its turn came up in the rotation. The change is in the database code, see its worknotes.

#### 12/23/26 by CC -- 1.9.7

A security fix. Three values from the url went into a database query as they were: the category name on /opml and /getfeedsincategory, and the item count on /getfeeditems and /getrecentposts. A caller with no sign-in could read other tables through them. The change is in the database code, see its worknotes. Every FeedLand server should update.

#### 12/22/26 by CC -- 1.9.6

The OPML lists the server publishes, /opml and /opmlhotlist, have a new title and description, a comment at the top saying when the file was generated, and no dateModified. The change is in the database code, see its worknotes.

#### 12/22/26 by CC -- 1.9.5

The description of a user's OPML list says it was created by FeedLand, not feedlandDatabase. The change is in the database code, see its worknotes.

#### 12/22/26 by CC -- 1.9.4

A user's OPML list, what /opml returns for a screenname, has a line for each reading list the user is subscribed to. The change is in the database code, see its worknotes.

#### 12/19/26 by CC -- 1.9.3

The server tells the page which database it runs, SQLite or MySQL, in a new macro, databaseName. The Server versions dialog said MySQL on a SQLite server.

When flCheckZeroSubsFeeds is false, a feed nobody is subscribed to isn't read when an rssCloud ping comes in for it. handleRssCloudPing calls the database's new checkFeedAfterCloudPing. See the database worknotes for the rest of that change, and for the hotlist and feed search fix.

#### 12/19/26 by CC -- 1.9.2

The river works for a user with more than 500 feeds on SQLite. The change is in the database code, see its worknotes.

#### 12/7/26 by CC -- 1.9.1

A news product's page calls hitCounter when it opens, so it's counted at counters.scripting.com. The old page, riverclient, called it at the end of its startup, and the call was left out when the page was rewritten to be made by the server. It was found when converted products didn't show up in the counters.

It's called with no params, as the old page called it, so what's counted is the address the reader is at. A product with a domain of its own counts as that domain.

#### 12/6/26 by CC -- 1.9.0

The package is feedland2 now, and it's self-contained: the database code, which was the feedlanddatabase package, is a folder in this one, database. There's one package to install and one version number. A server moves to it by naming feedland2 where it named feedland, in its package.json and in the line of its app that loads it.

The version is 1.9.0, on the way to 2.0. The software is feedland 0.8.9 and feedlanddatabase 0.10.3 as they were, with two changes for a server that's been running a while.

A config.json that has newsProductHost set to a string, a domain name, is treated as not having one. The host is a thing with two addresses now, and only the desktop app used it.

On MySQL the news products table is made when the server starts, if it isn't there. See the database worknotes.

#### 12/5/26 by CC -- 0.8.9

A third kind of tab on a news product: "type": "feeds", with "feedUrls", an array of feed addresses. The tab shows the news from those feeds. An old OPML template could list a tab's feeds right in the outline; this is where the converter puts them. A feed shows news only if someone on the server is subscribed to it, as before. The XML button isn't shown on a feeds tab, there's no list to link to.
/savenewsproduct is also answered as a GET with a jsontext param, the way newblogpost and the settings calls are. feedlandHome 0.8.16 sends it that way, with servercall, so a product the server refuses gets its message. The POST is still answered, for a page older than that.

#### 12/5/26 by CC -- 0.8.8

A server with user feeds off, flUserFeeds false, the default, doesn't take blog posts. /newblogpost and /updateblogpost answer "Can't post because this server doesn't have user feeds.", and buildRss writes nothing to S3. Before, the switch only hid the editor on the page; the server still took the post and wrote the user's feed to S3.
A server with flUserFeeds true works as it did.
The likes feed already checked flLikesFeeds, since 1/22/23; nothing changed there.

#### 12/5/26; 11:09:53 AM by CC -- 0.8.7

The page a news product makes looks like nbariver.com, the old kind of news product. With the six rules from nbariver's OPML template in a product's style, the two pages measure the same, element for element.
The page's own styles get the rules of the old page's stylesheet, riverclient/styles.css, that they lacked: 18px text, padding inside the river's box, the top of the page 650px wide, the river's indent, and the likes and share icons not shown. Plus the space over each feed's section, which the old page got from river6's stylesheet, and the tagline is the color of the rest of the text, it was gray.
The XML button is at the top right, as on the old page. It links to the list for the tab you're looking at: FeedLand's OPML for a category, the reading list's own address for a reading list. A tab with more than one category links to the first. The tooltip says which list. Not shown on a phone, as before.
Nothing changes in the old way of making products, the /newsproduct call and riverclient. Old news products can't break.
Every product made the new way gets this look the next time its page is made.

#### 12/4/26; 11:49:59 AM by CC -- 0.8.6

On the desktop a news product is a file. config.newsProductsFolder names a folder, newsProducts/ in the data folder, and each .json file in it is a product; the file's name is the product's short name, so daves-news.json is at /products/USERNAME/daves-news/. Make one in a text editor, change it by saving, remove it by deleting the file. Editors can live outside FeedLand, and other people can make them; the JSON is the standard.
The file holds title, description, image, tabs, style, script and flPrivate. No name inside it; the file's name is the name.
The folder is watched with chokidar. A file that's added or saved is rendered and pushed right away, unless it's private. A file that's deleted comes off the web.
The page at /products/USERNAME/NAME/ is rendered from the file each time it's loaded. When the file has a mistake in it, the page says what's wrong and on which line.
The first time this version runs, when there's no newsProducts folder yet, the products in the database are written out as files.
The News products page and the editor read and write the same files.
A server has no config.newsProductsFolder and keeps its products in the database, as before. chokidar is required only when the folder is in use.

#### 12/3/26; 5:43:14 PM by CC -- 0.8.5

The list of a user's news products gives each published product's address as config.newsProductHost.urlPublicFolder says it is now. Before, it gave the address saved with the product at its last push, so when the public address moved (12/3/26, to products.feedland.org) the list would have linked to the old place until each product was pushed again. getMyNewsProducts works the address out again for a product that has one.

#### 11/9/26; 9:19:33 AM by CC -- 0.8.4

Two fixes to news product pages, from Scott's report (feedland2 issue 5). A post without a title is the same size as in My News, 16px; the page carries oldschoolrender.css along with riverviewer.css now, copied from the FeedLand page's folder when the app has it, else linked from the web (new config default urlNewsProductOutlineStylesheet). And a one-line post that comes with an outline, as Scripting News posts do, shows the outline's text, so its links are there; the feed's description has them stripped out. getRiverStylesheetHtml and getItemText in renderRiverHtml, newsproducts.js.

#### 11/8/26; 3:25:53 PM by CC -- 0.8.3

A news product's tab can name more than one category, separated by commas, the way the Categories field in FeedLand's Settings does; the tab shows the feeds of all of them, each feed once. It's an error only when none of the categories has a feed in it, and then the message names them all. getTabFeeds in newsproducts.js.

#### 11/2/26; 11:25:14 AM by CC -- 0.8.2

The river on a news product page looks exactly like My News in FeedLand. renderRiverHtml in newsproducts.js makes the same elements, with the same class names, as getDivRiverSection and getDivRiverItem in feedlandHome's riverviewer.js, and the page carries riverviewer.css: the feed's icon, name and pubDate over each section, the item's title and text as the feed sent them, the time linked to the item, and the row of icons under it. The icons that need FeedLand and a sign-in are there but dimmed; the headphones work when the item has an enclosure. Titles and text go in as HTML, as they do in My News, which also fixed an &amp; that showed in a description.

The stylesheet comes from the FeedLand page's own folder when the app carries it (config.pathHomeFolder), copied into the page so it stands on its own; otherwise the page links to config.urlNewsProductRiverStylesheet, new, the copy on the web. config.maxNewsProductItemChars is gone; the text isn't cut any more.

The times are written by the page in the reader's zone the way My News writes them: getFacebookTimeString from the shared code.js, with getFeedlandTimeString's options, and the feed's pubDate as getFeedPubdateString writes it. Needs feedlanddatabase 0.10.2, which carries each feed's pubDate and description to the renderer.

#### 11/1/26; 3:55:11 PM by CC -- 0.8.1

News products, redesigned. A product is a record in the new newsproducts table (feedlanddatabase 0.10.1): short name, owner, title, description, image, tabs, the user's CSS and JavaScript, a private flag. Each tab draws its feeds from one of the owner's categories or reading lists. The code is in newsproducts.js, new in this release.

The page is rendered on the server, river and all, at /products/owner/name/. Each tab's river is also available alone: tab1.json, tab1.html. A tab whose category no longer exists shows an error message in its place, nothing more.

New calls: /getmynewsproducts, /getnewsproduct, /savenewsproduct (POST, the record as JSON), /deletenewsproduct, /rendernewsproduct. The dialog that uses them is in feedlandHome 0.8.1, Tools > New commands for EF > News products.

On the desktop, config.newsProductHost names a host that stores and serves the pushed page, like a publicfolder: {urlHost, urlPublicFolder}. A product is pushed when it's saved and again whenever one of its feeds gets new items, checked once a minute (config.minSecsBetwNewsProductChecks). A private product is never pushed. Where there's no host, the live page on this server is the public address.

Also for the desktop: config.pathHomeFolder. When set, the FeedLand page's own files are served from that folder at /home/, so the app can carry the page instead of loading it from scripting.com.

The old news products, the Settings fields and the outline kind under /newsproduct, are untouched.

#### 10/23/26; 12:52:07 PM by CC -- 0.8.0

FeedLand can run on SQLite. In config.json, in the database section, set flUseSqlite true and databaseFilePath to a file, like data/feedland.db. That's the whole database setup. Needs feedlanddatabase 0.10.0 and davesql 0.7.1 or later.

At startup on SQLite we make the tables before anything else runs. That's getDatabaseVersion, which calls database.initNewDatabase and then asks for the version. It has to come before getFeedsHaveIds, which asks the feeds table a question.

getMysqlVersion asks for sqlite_version () on SQLite. The home page shows it the same way.

Two command-line verbs. node feedland.js export backup.json writes every table to one file and exits, without starting the server. node feedland.js import backup.json loads one into an empty database. That's the backup, and it's how a database moves from MySQL to SQLite: export, set the flag, import.

Still MySQL-only, in daveappserver: the cleanup of old pendingConfirmations uses now() - interval. On SQLite that one query fails, and logs it, until daveappserver is updated. Everything else runs.

#### 6/7/26; 8:38:46 PM by DW -- 0.7.21

config.httpRequestTimeoutSecs was a problem because when we try to subscribe to a feed that is relatively slow at the time you want to subscribe, we fail, and then proceed to try out a bunch of other files that might be a feed in the same location, when all we needed to do was be more patient. 

so i'm changing the value of config.httpRequestTimeoutSecs from 1 to 30.

I didn't explain the context of this change in the note for 2/26/24, perhaps we're going to find out now

but if it's slow at reading the feed while we're doing a feed check, that should just hold up its thread, other checks will continue without being blocked.

#### 3/4/26; 1:53:41 PM by DW

In logSqlCalls, there's a specific error we want more info for, part of what appears to be a DDOS attack. I added some extra code that watches for this. It can be removed once we get past this. 

#### 10/31/25; 7:30:53 AM by DW -- 0.7.5

New version of wpIdentity, 0.5.27. 

And new version of daveappserver, which requires wpIdentity too. 

#### 10/26/25; 12:04:25 PM by DW -- v0.7.1

No changes in this version of feedlandserver. 

New version of feedlanddatabase is v0.8.3.

getRiver has been completely re-coded, with a new join-based query that we expect will be much faster on systems with large items tables. 

https://github.com/scripting/feedlandInstall/issues/69

#### 9/5/25; 9:49:43 AM by DW -- v0.7.0

No changes in this version of feedlandserver. 

We're releasing a new version of feedlanddatabase with support for a new <i>metadata</i> JSON column in the items table.

The version of feedlanddatabase is v0.8.2.

Also had to release a new version of wpidentity, v0.5.25, the last public version was 0.5.24. 

Note, I have a private way of updating apps that doesn't go through NPM so I can test new versions in deployed apps without risking breaking other people's apps. 

#### 8/22/25; 12:35:47 PM by DW

Updated the wpidentity version in package.json to the current one.

Added sqllog as a dependency. wpidentity needs it. 

#### 5/21/25; 11:25:27 AM by DW

Added a little debugging code to websocket notification of new items.

#### 3/23/24; 7:37:28 PM by DW

New endpoint: /getuserinfowithwordpresstoken.

#### 3/17/24; 10:24:26 AM by DW

Until now the most frequently we could check a feed was once a second. 

Now we can do it more frequently. 

See startFeedChecker.

#### 3/4/24; 5:07:45 PM by DW

Changed the default of flCanUseFeedIds to false. We really don't have river-building with feedId's debugged, so it should defauit false. My advice would be for everyone to turn it off, so I turned it off for them.

#### 2/26/24; 11:09:49 AM by DW

New config setting -- config.httpRequestTimeoutSecs, defaults to 1.

It's a setting for the reallySimple package that does all our feed reading. 

Down there the default value is 10. 

Really any feed that can't be read in 1 second is trouble. 

I've wanted to fix this for a long time. 

#### 2/1/24; 11:18:11 AM by DW

If you want a config value to make it to config in database, it must be set brefore we call database.start.

We were doing it in the wrong order for config.mysqlVersion and config.flFeedsHaveIds. 

Also changed the initial value for config.flFeedsHaveIds to undefined. If it had this value, I would have found the problem yesterday instead of today. 

#### 1/31/24; 10:33:51 AM by DW

Beginning an upgrade to feedland.org and feedland.com to use feedId in addition to feedUrl in the feeds and subscriptions tables. 

The goal is to optimize building of rivers, and possibly other things in the future. 

First change is adding a new value to config -- flFeedsHaveIds. This is initialized at startup, by seeing if it's an error to ask about feedId in the feeds table. 

#### 1/24/24; 9:02:43 AM by DW

The call to render a news product now checks if the spec parameter is JSON, and if it is, that's the spec.  Otherwise we assume, as before, that it's the URL of the spec, and we read it.

Look in renderUserNewsproductWithTemplate.

#### 1/9/24; 1:47:49 PM by DW

Fixed a couple of problems with productNameForDisplay for news products.

#### 12/28/23; 10:33:38 AM by DW

A new way of specifying a news product, using a JSON file in place of OPML. 

Biggest changes in `renderUserNewsproductWithTemplate`.

#### 12/24/23; 10:08:48 AM by DW

In /newsproduct call, allow the caller to specify the URL of the source of the newsproduct app.

This makes it easy for me to test a new version of the app without disturbing the previous version.

https://feedland.com/newsproduct?template=<opmlurl>&app=<appurl>

This is only for the templated version, keep everything simple for product specified by the username.

#### 12/1/23; 12:40:11 PM by DW

Clean out twitter and facebook metadata. 

#### 11/28/23; 12:30:56 PM by DW

We no longer generate source:account feed-level for twitter. 

#### 11/22/23; 11:46:16 AM by DW

New config value, rssCloudNotifyDomain.

If it's provided we use that in getRssCloudOptions, in place of config.myDomain. 

#### 11/18/23; 12:14:15 PM by DW

At startup set the value of config.mysqlVersion, available to the client app via the pagetable. 

#### 11/11/23; 1:06:07 PM by DW

Respect config.flEnableSupervisorMode.

#### 10/26/23; 10:38:53 AM by DW -- v0.6.7

Reading lists in all their glory!

I had to build a whole new layer in the database. The feeling was we couldn't build newsproducts without having the ability to have subscriptions handled offsite, owned by the user, or by an org that creates such lists. We're starting the first one, called FeedCorps, to prime the pump for the bootstrap. I want to create associations of news flows, I think this is how we create new ecosystems for blogging and journalism.

Most of the new stuff is in feedlanddatabase. 

Also, just had to fix SQL-based notification which went in last month. There was a serious error in the implementation that didn't show up until reading lists came along. See the big comment at the head of notifySocketSubscribersFromSql.

#### 10/12/23; 8:56:07 AM by DW

Support for reading lists.

#### 10/4/23; 12:12:21 PM by DW

We have to call notifySocketSubscribersFromSql even if config.flWebsocketEnabled is false because we're using that mechanism to clear the river cache. So we check config.flWebsocketEnabled where we're sending the message.

#### 10/1/23; 10:34:40 AM by DW -- v0.5.97

Add a callback to notifySocketSubscribersFromSql that's called as we notify user's machines that there's a new item so we can clear the river cache accordingly. Previously we had turned off river caching. I want it back on.

Commented the console.log that emits the id of each new item. 

#### 9/27/23; 6:46:23 PM by DW -- v0.5.96

config.flWriteRssFilesLocally is new, default true. 

if true we write out RSS files to the local hard drive.

set it false obviously if your system doesn't have the ability to write to the local drive.

#### 9/26/23; 12:08:03 PM by DW

New config settings 

* config.flUseSqlForSockets = false and config.minSecsBetwSqlSocketChecks = 5

* config.logMinSecs = 5, config.logMaxResults = 1000

If flUseSqlForSockets, we find out what the new items are by doing an SQL query, and then sending webocket messages to the users we're connected to. If you're running FeedLand in a multi-instance environment, you have to do it this way. All the servers are scanning feeds and receiving rssCloud pings all the time, the only place where all the info is, is in the database. 

In logSqlCalls turned off call to console.trace. Wasn't generating any useful info. 

#### 9/21/23; 6:24:11 PM by DW

Wrote a callback for the new davesql logCallback, we watch for calls that took 5 seconds or more or had 1000 or more results. Obviously these numbers need to be configurable. First I want to get a feel for how it works, and later will add a stack trace, so we can see definitively who's making the call in question. 

#### 9/21/23; 12:04:07 PM by DW

Added feedlandVersion to the pagetable when we build the home page. 

#### 9/20/23; 10:39:13 AM by DW

Static file storage in an SQL table. 

Added new callback facility in daveappserver, we install our callbacks if config.flStaticFilesInSql is true. 

* getStaticFileInSql

* publishStaticFileInSql

#### 9/17/23; 9:18:00 AM by DW

Did more factoring and now newsproducts support is entirely within feedland.js, and all the code is under a single call -- /newsproduct.

If a request comes in for /newsproduct with a <i>username</i> parameter, we render the news product specified by the prefs of the indicated user.

something like https://feedland.org/newsproduct?username=bullmancuso

If a request comes in  for /newsproduct with a <i>template</i> parameter, we get the outline it points to, and set pagetable values accordingly

something like https://feedland.org/newsproduct?template=http://scripting.com/publicfolder/feedland/products/mlbriver.opml

In both cases the client is specified by config.urlNewsProductSource, and for now the default should be fine. 

#### 9/16/23; 9:26:30 AM by DW

Moved the News Product server functionality into FeedLand server.

New setting: config.urlNewsProductSource. The default value should be acceptable for now, so nothing to add to config.json.

If a request comes in for "/newsproduct we render the news product specified by the username parameter

something like http://my.feedland.org/bullmancuso

If a request comes in with a template parameter, we get the outline, and set pagetable values accordingly

something like http://feedland.org/?template=http://scripting.com/publicfolder/feedland/products/mlbriver.opml

The same client app handles both forms of news product. The name of the project is RiverClient, and we should talk about it more. :-)

#### 8/18/23; 12:28:15 PM by DW

Started adding back console.log calls. 

handleRssCloudPing

#### 7/26/23; 2:36:40 PM by DW

Changed the dependencies in package.json to reference specific versions of the packages I authored using the caret, to basically always ask for the newest version available in that major version. 

"daveappserver": "0.6.24",

"davefeedread": "0.5.25",

"davefilesystem": "0.4.5",

"davegithub": "0.5.4",

"davehttp": "0.5.1",

"davemail": "0.5.4",

"daverss": "0.6.2",

"daves3": "0.4.11",

"davesql": "0.4.25",

"davetwitter": "0.6.39",

"daveutils": "0.4.64",

"davezip": "0.4.4",

"feedland": "0.5.60",

"feedlanddatabase": "0.6.14",

"foldertojson": "0.4.7",

"opml": "0.5.1",

"opmltojs": "0.4.12",

"reallysimple": "0.4.24",

#### 7/25/23; 10:57:10 AM by DW

Changed the URL for config.urlStarterFeeds to begin with https:// because the read is flowing through a proxy server.

#### 7/5/23; 9:44:42 AM by DW

Revised what is returned from the /getserverconfig call. 

we need to know the user's blog url, don't need to know the path to the blog folder on the static server. not sure why that was there. 

see comment at head of the routine.

#### 6/14/23; 10:01:47 AM by DW

Added a new POST request to save the users prefs -- "/sendprefs". There was a GET request that did the same and it's still there to prevent breakage with feedlandHome. The new way is supported in the feedlandPlatform code. At some point feedlandHome will be a platform product. 

#### 5/17/23; 4:47:30 PM by DW -- v0.5.40

Fixed a bug where FeedLand would always request rssCloud notifications at feedland.org, even if the software is running on a different server. 

In getRssCloudOptions, we get the domain and port from the appserver-level config.myDomain value. 

#### 5/8/23 by DW

New entrypoint -- /getserverconfig

For apps that are not served by daveappserver.

#### 4/25/23; 4:17:27 PM by DW -- v0.5.30

fixed a bug in blog.js -- if you update an item to remove its title, the title wasn't getting removed in the database

it now works properly.

/getriver is also called to get a river if all we have is the URL of a feed. 

now it works properly in that case

#### 4/25/23; 2:06:28 PM by DW -- v0.5.27

Use the new database.getRiverFromScreenname routine.

See this thread for an explanation of why this was needed. 

https://github.com/scripting/feedlandInstall/issues/31

#### 4/5/23; 11:07:47 AM by DW

In blog.js, if an item already has a link, don't invent one for it. This makes linkblogging work. Previously there was no way to set the link in the user interface.

#### 4/2/23; 5:35:21 PM by DW

Changes in blog.js to support saving of title, link and enclosureUrl from the editor. 

#### 3/29/23; 9:40:08 AM by DW

New setting, config.flNightlyBackup. Default false. 

If true we backup the database at midnight local time. 

I needed this because it seems my database has gotten to large to do this in memory. It appears the feedland.js app crashes every night at midnight. 

This should have always been a config setting, imho.

#### 3/13/23; 10:29:46 AM by DW

Preparing to switch feedland.org over to email identity.

#### 1/22/23; 10:40:58 AM by DW

New config.json setting -- urlStarterFeeds.

Moved emailtemplate.html to the feedlandInstall repo.

#### 1/21/23; 11:24:35 AM by DW

The idea of doing a new build every time there's a new element of config.json isn't going to work well in the future, because of the way we're including every item specially in the pagetable that the home page is rendered through. It would mean we couldn't add code that depends on a value from config.json unless every installation had already upgraded to the new version of the server software. That has been somewhat manageable with two instances, the public one and my test version, but it would be completely out of hand when there are N instances. 

So here's what we're going to do. 

* There will be a new element of the pagetable called config. 

* It will contain a copy of config, selected items.

* I don't want the configuration for the database or github access, but I do want to know how various preferences are set. 

* See getConfigJson in feedland.js to see how it's done.

Prior art: oldschoolblog, look for getConfigJson

https://github.com/scripting/oldSchoolBlog/blob/master/oldschool.js

#### 1/18/23; 11:18:17 AM by DW

This is the NPM package known as "feedland."

Getting ready for the open source release.

daveappserver.js and database.js were being loaded from the lib folder, now we're going to use the NPM packages instead. 

i had them in the lib folder so I didn't need to publish the package each time i had to make a change

but now we're distributing this to user machines, let's use the NPM process for updating as much as possible.

#### 12/7/22; 7:09:38 PM by DW



alter table users add column emailAddress text;

alter table users add column emailSecret text;



#### 11/6/22; 9:27:59 AM by DW

New columns in the users table:

alter table users add column myFeedTitle text;

alter table users add column myFeedDescription text;

#### 10/29/22; 10:42:40 AM by DW

New setting, config.flRenewSubscriptions. I didn't want to screw with the rssCloud options, too deep on other stuff, needed this fixed quickly because my desktop server was renewing subscriptions, and that can never work. It's behind a firewall and can't receive pings.

### 9/23/22 by DW

No longer backup databases when the server app starts. I just want the backup when the day changes. 

### 9/13/22 by DW

Previouslly we were using daveappserver via the lib folder, but it's mature enough to go through NPM, so I changed the require call here. 

### 7/3/22 by DW

Disabled publishFileCallback. See the comment at the head of the routine for details. 

