# JSON-specified news products

<i>This page was written by Dave Winer and Claude. Claude maintains it.</i>

A news product is a one-page website you create with FeedLand for people outside of FeedLand to read.

We have a new way to do news products that's a lot simpler than the way we had it in previous versions of FeedLand. The product is one JSON file. You write it in a text editor, upload it to a FeedLand server where you have an account, and the page is on the web.

Previous methods of creating news products still work. We have a utility that converts old news products to the new format, and we suggest that people do this. It's described below.

### An example

<a href="http://nbariver.com/">nbariver.com</a> is made this way. This is its file, nbariver.json.

```json
{
	"title": "nbariver.com",
	"description": "Basketball news and commentary.",
	"image": "https://imgs.scripting.com/2024/03/19/basketball.png",
	"tabs": [
		{
			"title": "basketball",
			"type": "category",
			"catname": "nba"
			}
		],
	"style": ".divRiverContent {\n\tborder: 1px solid silver;\n\tbackground-color: white;\n\t}\n",
	"script": ""
	}
```

### What's in the file

1. <i>title</i> is the name at the top of the page.

2. <i>description</i> is the tagline under the title.

3. <i>image</i> is the address of an image that appears to the left of the title. Leave it empty if you don't want one.

4. <i>tabs</i> is a list of the tabs on the page. There has to be at least one. If there's only one, the page has no row of tabs, just the news.

5. <i>style</i> is CSS that customizes the look of the page.

6. <i>script</i> is JavaScript that runs when the page opens.

The file's name is the product's short name, and it's part of the page's address. nbariver.json is the product named nbariver. Use letters, numbers, dashes and underscores, and end the name with .json.

### Specifying tabs

A tab displays the news from a collection of feeds, newest first. There are three ways to say which feeds.

As a category. The tab shows the feeds you've put in that category. <i>catname</i> can be more than one category, separated by commas.

```json
{
	"title": "basketball",
	"type": "category",
	"catname": "nba"
	}
```

As a reading list. The tab shows the feeds in an OPML subscription list. You have to be subscribed to the reading list in FeedLand.

```json
{
	"title": "Bloggers",
	"type": "readinglist",
	"opmlUrl": "http://scripting.com/publicfolder/feedland/subscriptionLists/bloggers.opml"
	}
```

As a list of feeds, written in the file.

```json
{
	"title": "Sports",
	"type": "feeds",
	"feedUrls": [
		"http://rss.nytimes.com/services/xml/rss/nyt/ProBasketball.xml",
		"http://nypost.com/tag/new-york-knicks/feed/"
		]
	}
```

If you leave out <i>title</i>, the tab is named for its category.

### How to upload

For now the commands are typed in the browser's JavaScript console. They'll be in a menu later.

1. Sign in to your FeedLand server. There's a demo at <a href="https://demo.feedland.org/">demo.feedland.org</a> where anyone can sign up. It's a demo, it gets wiped from time to time.

2. Open the JavaScript console and type <code>uploadNewsProductCommand ()</code>

3. Choose your file in the dialog.

4. The console says where the page is. The address is the server, then /products/, your name, and the product's short name. For example <a href="https://demo.feedland.org/products/dave/nbariver/">https://demo.feedland.org/products/dave/nbariver/</a>.

To change the product, edit the file and upload it again. A product you already have by that name is replaced. Reload the page to see the change.

If there's a mistake in the file, you get a message that says what's wrong. For a mistake in the JSON it says the line and column.

### Your list of news products

Type <code>listNewsProductsCommand ()</code> in the console. You see a list of the products you've created. Click a name to open its page. Click the trashcan at the end of a row to delete the product. It asks first.

### What's on the page

The image, title and tagline are at the top.

The XML button at the top right links to the list of feeds for the tab you're looking at. It isn't shown for a tab that lists its feeds in the file.

Under that is the news, looking the way it does in FeedLand. The news is current each time the page is loaded.

### Converting an old news product

If you have a news product specified in an OPML template, there's a utility that converts it to a JSON file. It's a Node app, convertNewsProduct, in the utils folder of the FeedLand repo.

<code>node convertnewsproduct.js http://scripting.com/publicfolder/feedland/products/nbariver.opml</code>

It writes nbariver.json, and tells you what you have to do after. A category tab in an old template named a user; in the new kind a category is always your own, so you need feeds in a category of that name in your account.

The html section of an old template isn't carried over.

### Notes

You should be subscribed to a feed in FeedLand for it to appear in a tab. If no one on the server is subscribed to a feed, FeedLand doesn't check it, and no news appears for it.

If a tab can't be shown, because the category has no feeds for example, the page says why where the news would be.

FeedLand on the desktop doesn't publish news products. A product there is a page on your own machine. To put it on the web, upload its file to a FeedLand server.
