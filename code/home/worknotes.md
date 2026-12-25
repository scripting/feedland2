#### 12/25/26; 12:03:09 PM by CC -- v1.9.9

Small changes in the Tabs pane of the news product dialog, Dave, 12/25/26.

The two boxes in a row are the same width. The right one was wider, which raised a question.

The sentence at the top says each row is a tab on the page, and that + adds a tab. It used to mention commas, which read as the way to add tabs. More than one category in a tab still works, it's in the docs.

The number skips 1.9.8, which is the server's.

#### 12/24/26; 1:34:58 PM by CC -- v1.9.7

Two more loose ends on news products, Dave, 12/24/26.

The sentence at the top of the Tabs pane of the news product dialog says the right column can be more than one category, separated by commas.

The dialog keeps a tab's kind. It used to save every tab as a category tab, which broke a product with a reading-list tab or a feeds tab when you opened it and clicked OK. A reading-list tab shows the list's address in the box. A feeds tab says it's a list of feeds to edit in the file, and its feeds are saved as they were.

#### 12/24/26; 12:28:23 PM by CC -- v1.9.6

Loose ends on news products, Dave, 12/24/26.

News products... is in the first menu, under a separator after My news... and My feed list..., in place of My news product... It opens the News products page. It's out of the temporary sub-menu in Tools.

The Import... button on the News products page uploads the file: a product you already have by that name is replaced, a message says it uploaded, and the list is read again. The file's name is the product's short name, as with uploadNewsProductCommand.

The table on the News products page is as wide as what's in it, where it was 600px with a blank space in the middle.

#### 12/20/26; 11:17:30 AM by CC -- v1.9.5

The Server versions... command in the system menu is now Software versions... Dave, 12/20/26.

#### 12/19/26; 5:53:53 PM by CC -- v1.9.4

A river link that names a category shows that category's news. For a user with fewer than two categories on their home page, a link like /?river=true&screenname=dave&catname=nyt showed all of the user's news, under a title that said nyt.

#### 12/19/26; 5:51:24 PM by CC -- v1.9.3

The Server versions dialog names the database the server runs, SQLite or MySQL. It said MySQL on a SQLite server, with SQLite's version number. The server says which in a new macro, databaseName, from feedland2 1.9.3; on an older server the line says Database.



The FeedLand Database line is gone from the dialog. The database code is part of the same package as the server now, with the same number.

#### 12/19/26; 5:10:21 PM by CC -- v1.9.2

A browser whose saved sign-in isn't valid anymore gets the signed-off home page, quietly. Before, the page said "Can't run the app because there was an error loading your preferences" and stopped, and there was no way to sign off from there.



It happens when the server has no user with the email address the browser saved, or the code it saved isn't that user's. Everyone signed on to the old feedland.org is in that spot when the domain moves to the new server, which gave nobody a code. Dave hit it on que.feedland.org and on his iPad.



When the server refuses the call for prefs at startup for one of those two reasons, the page deletes the saved sign-in and loads again, signed off. Any other error loading prefs gets the message it always got.

#### 12/19/26; 11:18:30 AM by CC -- v1.9.1

The About FeedLand... command in the system menu is now Server versions... It opens the same dialog. Dave, 12/19/26: the name is more accurate, and it leaves room for a real About dialog.

#### 12/19/26; 11:15:37 AM by CC -- v1.9.0

The version number goes from 0.8.17 to 1.9.0, and nothing else changes. Dave, 12/19/26: the page's number moves up beside the server's, feedland2 1.9.1. They stay separate numbers, and at one point both become 2.0.0.

This is the first version FeedLand 2 servers get from S3, at /scripting.com/code/feedland/home/dev/. The shipping config.json reads the page from there since today; before that it read the old page, 0.6.2, from /scripting.com/code/feedland/home/.

#### 12/5/26; 4:09:14 PM by CC -- v0.8.17

listNewsProductsCommand's list has three more columns: Created, Modified, and Source, a link that opens the product's JSON in a new tab. The dates are shown with getUpdateableTime, as on the Reading lists page, and like that page's dates they're on the right and left out on a phone.

#### 12/5/26; 12:46:01 PM by CC -- v0.8.16

listNewsProductsCommand, in newsproducts.js. A list of your news products, laid out the way Recent users is: each name links to its page, and a trashcan at the end of the row deletes the product after asking "Delete this news product?". No menu item yet, it's typed in the JavaScript console, like uploadNewsProductCommand.

saveNewsProduct, in api.js, sends the product with servercall as a jsontext param, the way new posts and settings are sent. When the server refuses a product, a file with no tabs for one, its message comes back and the upload shows it. Before, nothing happened.

#### 12/4/26; 5:07:00 PM by CC -- v0.8.15

uploadNewsProductCommand, in newsproducts.js. It picks a news product file, a .json file, and saves it on the server as the signed-in user's product. The file's name is the product's short name; if you already have a product by that name the upload replaces it. A mistake in the file gets a message with the line and column. There's no menu item for it yet, it's typed in the JavaScript console. For the server FeedLand, where a user can't put a file in a folder the way they can on the desktop.

#### 12/4/26; 4:39:41 PM by CC -- v0.8.14

The page stays on http at any localhost address. startup sent the page to https unless the server's address was exactly localhost:1452, so a FeedLand on any other local port came up blank, nothing answers https there. Found starting the server FeedLand on port 1453 beside the desktop one on 1452. On a server with a real domain nothing changes.

This version also carries the wording changes on the News products page made on 12/3, which had no version of their own.

#### 12/2/26; 11:41:20 AM by CC -- v0.8.13

Sign off is disabled in the desktop app. The app has no sign-in, and the command led to the welcome page with Sign up and Sign on, which do nothing useful there. Dave's ruling: disabled, until he reviews the menus. updateIdentityMenuItems grays the menu item and signOffCommand does nothing when the page is in the app (window.feedlandApp is there). On the web both work as before.

#### 11/9/26; 10:06:29 AM by CC -- v0.8.12

News products, round ten: Export and Import. Export... at the left of the editor's footer saves the news product as a file, <shortname>.json, the same JSON the editor works with. Import... beside New product on the News products page opens such a file in the editor as a new product; nothing is saved until you click OK, and if you already have a product with that short name the imported one gets -2 on the end.

#### 11/9/26; 9:27:10 AM by CC -- v0.8.11

News products, round nine. On the list page, "(Edit)" after the name opens the editor, as on the feed info page; the trashcan is light gray. In the editor, "(Edit)" after a tab's category box opens a checklist of the categories your feeds are in, three across; check some, click OK and they go in the box, comma-separated, with any name you typed that isn't on the list kept. Every control has a tooltip, in the user's words: the trashcan in a Tabs row says "Remove this row.", and rows added with the plus button have their tooltips now.

#### 11/8/26; 3:25:53 PM by CC -- v0.8.10

News products, round eight. The editor keeps a draft of what you've typed, in the browser, a second after you stop; if you close it and open it again the fields are as you left them, and the draft goes when the product is saved. A tab can name more than one category, separated by commas, and shows the feeds of all of them (feedland 0.8.3). The New product button lines up with the trashcan, the tab row's trashcan is light gray, and the CSS and JavaScript boxes start farther left.

#### 11/8/26; 2:51:40 PM by CC -- v0.8.9

News products, round seven. The page no longer asks whether you'd like to start a product; the empty table and the New product button say it. The short name is suggested from the title until you type one. The pointer shows over anything with a tooltip, and the tooltips in the editor are FeedLand's own. In the Tabs pane the boxes line up with the sentence above them, the plus is under them at the left, and the trashcans are the link color.

#### 11/8/26; 2:16:13 PM by CC -- v0.8.8

News products, round six. On the page: when you have none, a dialog offers to start one, and the line saying you have none sits beside the New product button; more room under the explain text. In the editor: a plus button adds a tab, the rows of tabs line up with the sentence above them, the category is typed into a plain box (no suggestions, no reading lists), the CSS and JavaScript boxes are centered, Cancel and OK are the size and spacing of the other dialogs' buttons, and the tooltips inside the dialog show (they were behind it).

#### 11/8/26; 1:17:13 PM by CC -- v0.8.7

News products, round five: the page has one shape whether you have products or not. A first-time user sees the explain text, the table's header row with nothing under it, and the New product button under it at the right, the way the Reading lists page looks before you've subscribed to any. The editor leaves the page however it's closed, the Escape key included.

#### 11/8/26; 1:02:36 PM by CC -- v0.8.6

News products, round four: a New product button at the lower right under the list in place of "+ Product", a New tab button at the lower right under the rows in place of "+ Tab". The editor's rows have more room between them and after the last one, and the sentence at the top of each tab sits inside the fields' edges. The Private checkbox says Private; what it means is in its tooltip.

#### 11/8/26; 12:41:22 PM by CC -- v0.8.5

News products, round three, the same afternoon: the page and the editor dressed in the product's own clothes. The editor is built from the Settings dialog's own markup and classes, so it looks like Settings because it is Settings' parts: the same tab bar, label column, field width, type and footer, Cancel and OK. The page is built the way the Reading lists page is, with the feed list page's "+ Feed" button beside the explain text as "+ Product", and a "+ Tab" button in the editor's Tabs pane. The text in the editor is written for a user. Nothing else changed in what it does.

#### 11/8/26; 11:47:56 AM by CC -- v0.8.4

News products, round two, from Dave's review of the 11/7 build. The list of your news products is a page now, like Reading lists, at ?newsproducts=true; Tools > News products... goes there. Columns Name, Tabs and When; the name opens the page as readers see it (the local copy for a private product), a pencil after it opens the editor, a trashcan at the end of the row deletes the product after a confirm dialog, and a plus button under the table makes a new one.

The editor is the one dialog. No title; each tab opens with a sentence saying what you do there, as Settings does. Basic is Title, Description, Short name, Image URL, Private, all in one font. Tabs is laid out like Drummer's attribute editor: a row per tab with the title and the source, a trashcan to remove it, a plus button to add one. The source is typed into a box with your categories and reading lists as suggestions, so a tab can name a category that doesn't exist yet. Advanced has friendlier placeholders. Delete left the editor. Tooltips on the controls.

#### 11/7/26; 7:42:35 PM by CC -- v0.8.3

The News products dialog, redesigned at Dave's ask. The list of products is laid out like the Reading lists page: a table with Name, Tabs and Published. Click the name to edit the product, click the time to open the page. A lock after the name means the product is private, a warning sign means one of its tabs can't be shown; the reason is in the tooltip. The addresses aren't shown any more, and there are no buttons in the rows.

The editor has three tabs, like Settings: Basic (short name, title, description, image, private), Tabs (the tabs of the page, add and remove them) and Advanced (CSS and JavaScript). Delete is in the editor's footer, on the left; click it once to be asked, again to do it. Cancel and Save are on the right. All the footer buttons are the same width.

#### 11/2/26; 11:35:57 AM by CC -- v0.8.2

The News products dialog's category menu lists the categories your feeds are actually in, the ones the Cats menu shows, instead of the Categories field in Settings. Dave's ruling 11/2/26. They come from globals.sortedSubs; the dialog asks for the subscription list first, the way the Cats menu does, so it works before the list has loaded.

Goes with feedland 0.8.2, where the river on a published news product page looks exactly like My News: the same elements riverviewer.js makes, and riverviewer.css from this folder, copied into the page.

#### 11/1/26; 3:55:40 PM by CC -- v0.8.1

News products, redesigned. A new command, Tools > New commands for EF > News products..., opens a dialog: your products in a list, and a form to make or change one. The code is in newsproducts.js and newsproducts.css, new files, and five calls in api.js: getMyNewsProducts, getNewsProduct, saveNewsProduct, deleteNewsProduct, renderNewsProduct.

The server side is feedland 0.8.1 and feedlanddatabase 0.10.1. The rendered page is at /products/owner/name/ on the server, and on the desktop it's pushed to a host on the web.

This is the first change CC made in feedlandHome, 11/1/26. The outline is rendered with misc/renderHome.js in the feedland working folder, which expands the macros the way Dave's build did.

Fixes, found in the first test in the app: the "Published at" alert and the Delete confirmation were modals opened over this dialog, and landed behind it, invisible. The result of a save or a delete shows above the list now, and Delete asks in the product's own row. The tab title and its menu share a line; the form's input rule had outranked the row's. A long address in the list breaks only where it must.

#### 10/25/26; 5:04:55 PM by DW -- v0.8.0

Begin work on the release of Electric FeedLand. 

Changed the top path to /scripting.com/code/feedland/home/dev2/ -- to use while we're testing new versions. 

Included two new API endpoints -- renameUser, getDatabaseStats.

Set feedlandHomeVersion to 0.8.0.

Adding five commands in a sub-menu to the tools menu.

* goBackCommand

* goForwardCommand

* reloadCommand

* goHomeCommand

* openDataFolderCommand

* getDatabaseStatsCommand

* changeNameCommand

#### 6/18/26; 11:17:53 AM by DW

We needed the same signupDialog in rssNetwork, so rather than copy and modify the code, I made two changes, and am reintegrating now. 

The changes have no effect on FeedLand, the defaults for the new options are the correct ones for this use of it. 

So the true version of signupDialog is here, and should be included by other apps that want to use it. 

#### 5/14/26; 9:05:42 AM by DW -- v0.7.2

New version of OPML subscribe, now does up to 10 subscriptions in parallel, so it's much faster than it was, and still displays progress of the subscription.

Did a very simple test, with Claude -- could not have done it before, would have been too tedious. I asked Claude to write up the process we used.

* Tested opmlSubscribe2 against feedland.social with a 10-feed OPML file.

* Claude fetched the full subscription list before the test (978 feeds) to find 10 feeds not already subscribed to.

* Ran the import via the browser UI. 6 subscribed successfully, 4 failed with server-side feed-read errors.

* Claude diffed the subscription list before and after: count went from 978 to 984, exactly matching the 6 successes.

* Socket log showed items from multiple feeds arriving interleaved at the same timestamp, confirming parallel dispatch.

* Claude then unsubscribed all 6 test feeds via the API, restoring the baseline count of 978.

* Conclusion: parallel version works correctly. Errors were all feed-side, not logic bugs.

This is feedlandHome version 0.7.2.

#### 4/3/26; 3:48:44 PM by DW

After living with the algorithm to bolden the beginning of singular items for 2.5 years, I decided to turn it off until I was really ready to get it to work. I have a good function that gets the first sentence of a body of text, that would be better to highlight, and it would be better to use CSS to do the bolding so we can more easily play with renderings. 

#### 11/24/25; 4:23:16 PM by DW

This is a development version of feedlandHome. 

To turn it back to the real version, you have to do a search and replace on the <head> part of index.html

change /dev to the empty string. 

In wpIdentity we have a way to set this up so the substitution is done when the page is served. Here we do it by hand until daveappserver has the feature (it is in wpIdentity, that's why it's nicer in wordLandHome. 

#### 6/15/25; 9:30:52 AM by DW

Removed lots of console.log calls for stuff we used while the code was in actual development.

#### 5/28/25; 7:48:59 AM by DW

Moved websockets code into sockets.js so we can work on it outside of the main feedlandHome project file. 

Then I brought in the new sockets code dervied from what's in wpidentity/api2.js, it doesn't check every second, and it stops checking after a while. And it uses a callback to handle incoming events. A major upgrade after a few years' experience with this. 

Now I should be able to build the new timeline, developed inside WordLand, on top of this and have all the features of rivers in FeedLand, realtime stuff. 

#### 3/10/24; 11:29:05 AM by DW

Added console.log in click handlers that are in the river code. 

console.log ("click"); //3/10/24 by DW

I want to try to rule out interference there with tab clicks. 

#### 2/24/24; 10:48:44 AM by DW

If we're not using WordPress identity as the default, we want the buttons to show in the signon dialog. 

They weren't, because the buttons were nested in a place that was only visible if it was wordpress identity!

I left the code there, but commented it out, and moved the div out of that nesting. It's in index.html, below. 

#### 2/21/24; 2:07:55 PM by DW

I started to implement infinite scrolling, but server performance wasn't good enough to justify the work, it wasn't an answer, at least not right now. 

#### 1/8/24; 12:15:33 PM by DW

Changed the docs from feedland.org to feedland.com.

#### 1/3/24; 10:01:06 AM by DW

The email sign up dialog now is mobile-friendly. 

#### 12/10/23; 2:43:51 PM by DW

Mobile version ships. v0.6.0 of feedlandHome.

#### 12/7/23; 10:18:19 AM by DW

divOpmlLink/divFeedlistOpmlLink and the display attribute

the way it was set up, a divOpmlLink was only made visible once its value has been set

i don't think this is necessary and it interferes with us being able to turn it off on mobile

so i'm undoing this and look for breakage

#### 10/6/23; 10:18:27 AM by DW

Categories menu.

Change tooltip on feeds page for the tag icon to display the current checked categories.

Change the title of the feeds page to indicate the category if it's provided.

#### 9/30/23; 11:36:50 AM by DW

at startup, set this false so that concord doesn't grab events. when we need to invoke concord we'll set it true temporarily

concord.handleEvents = false;

#### 9/24/23; 12:03:01 PM by DW

Updated the testUserDatafiles () function, explained here:

https://daveblogproduction.wpcomstaging.com/2023/09/24/new-test-for-the-memory-fix/

#### 9/21/23; 8:41:06 AM by DW

I had duplicated the News Product category list in both the first and second panels of the Settings dialog, figuring it belonged in both places. Unfortunately it doesn't work if you were to change the value in the first panel, the value in the second panel would be the one that ends up in the database. So for now I took out the second one, because the first one is what's already documented. 

#### 9/19/23; 11:13:12 AM by DW

Added new test routine testUserDatafiles, which caught a problem with static file storage. 

Considered using apps part of userprefs as implemented in feedlanddatabase for storing appPrefs, but not surprisingly it turned out to be more complex than it seemed at first. 

#### 8/22/23; 9:15:39 AM by DW

When I put support in for a linkblog tool I initialized the url of the tool to point to feedland.org. 

This was a problem as we tried to get our new instance ready to run at a8c.

So I changed the way it worked.

urlLinkBlogTool changes to urlLinkblog.

if urlLinkBlogTool had been changed by the user, we copy that value to urlLinkblog.

otherwise we initialize urlLinkblog to point to the current server and set urlLinkBlogTool to undefined. 

the settings dialog and implementation of the icon are changed to use appPrefs.urlLinkblog.

How to tell it worked

look in console, you should see

transitionUrlLinkblog: appPrefs.urlLinkblog == https://a8c.feedland.org/?linkblog=true&

go to settings dialog, verify it's changed to the correct value

try clicking the RT icon below any item in a river, verify you go to your own feed with the editbox prepoplulated

#### 8/19/23; 9:38:12 AM by DW

Added Bookmarklet to the Tools menu.

Switched order of Docs and Tools. Tools should come first. 

#### 7/17/23; 4:12:31 PM by DW

If a dialog is in front don't show the Load New Posts button. 

In the Feed Info page, when hovering mouse over the View As options, make the cursor a pointer. 

#### 7/15/23; 5:05:21 PM by DW

view new feed items button was showing up on the feed info page.

with CSS made it work nicely on my ipad mini, all the display anomalies were making me crazy.

made the title/link/enclosure part of editbox fit by using Encl instead of Enclosure to label the encloscure field. the full word is an inch above it. not hard to figure out. 

add new row to the Feed info page that links to the river and mailbox views. Want to make them more prominent.

#### 7/12/23; 8:13:00 AM by DW

Make Load New Feeds button work for the Feed List page too.

I did this work while the house was under construction, probably shouldn't have attempted something like this with so many interruptions, but it did get done. 

All the code is in addSuspendedUpdate and wsConnectUserToServer 

#### 6/22/23; 11:14:21 AM by DW

Load New Feeds button appears when there are new items that can be displayed. Click the button to see them. It doesn't matter if you have updates suspended (command in the Tools menu). 

I did it this way because imho there was no good way to use the setting. This is the functionality social media apps have settled for, and it's the right way to do it. 

Look for globals.suspendedUpdates in the code. 

Changed the version to 0.5.3.

#### 6/3/23; 10:04:50 AM by DW

Now the feedlist browser can handle external lists, previously it could only deal with lists of feeds that are already in the FeedLand database.

#### 2/1/23; 9:20:11 AM by DW

getRiver returns a struct we call theRiver, which contains an array called feeds.

we're going to add another value to theRiver, a cachekey, that allows us to ask if a given feed is included in this river

so when an update to a river comes in, we callback, the server does an in-memory lookup and tells us whether to include the item in the given river

the cachekey is a string, not huge

so this way there's no added costs if there are no updates, or the user has updates turned off. 

#### 10/26/22; 12:51:48 PM by DW

How starter feeds work.

I created a category called Starters.

There's an app running on a local machine that every hour reads the categories in OPML and selects a random number of feeds and rewrites the starters file.

#### 8/1/22; 9:54:25 AM by DW

I left the pref setting for the edit box out of the settings dialog. I want to burn in the river stuff first. 

#### 7/27/22; 1:06:22 PM by DW

I want to be able to use cell-types from the feed list in lots of other tabular displays.

For example, there should be checkboxes on the Hotlist page.

Or on the Subscription Log page. 

At this time the only place they can appear is on a feedlist page.

To make this change, the current user's subscription list has to be a global and has to be maintained when the user subscribes and unsubscribes.

#### 7/24/22; 12:10:45 PM by DW

Change appPrefs.sortFeedListBy to "whenUpdated" and sortFeedReverse to false.

Previously it was "ctSubs" and false.

#### 7/1/22; 10:36:44 AM by DW

Work on the popup for feeds in the feed list window



#### 6/30/22; 1:47:22 PM by DW

Built and tested an OPML import command. 

Got the subscription checkboxes working, the code had been ported, but not tested.

Got all the menu commands working.

#### 6/29/22; 12:19:04 PM by DW

This is a new project formed out of the old littlefeedreader project.

