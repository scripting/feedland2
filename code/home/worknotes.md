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

