# News products

<i>This page was written by Dave Winer and Claude. Claude maintains it.</i>

A news product is a one-page website you create with FeedLand for people outside of FeedLand to read.

### The process

1. Create a JSON file on your own computer, in a text editor.

2. Upload it to FeedLand.

3. View the result, a web page with an address you can give to anyone.

### How to

4. This is an example news product, a whole file, for <a href="http://nbariver.com/">nbariver.com</a>. Save it as nbariver.json.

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
	"style": "",
	"script": ""
	}
```

5. The file's name is the product's short name, and it's part of the page's address. nbariver.json is the product named nbariver. Use letters, numbers, dashes and underscores, and end the name with .json.

6. Sign in to a FeedLand server where you have an account, and choose <i>News products...</i> from the first menu. You see a list of the news products you've created.

7. Click <i>Import...</i> under the list and choose your file. A message says it uploaded, and the product is in the list.

8. Click its name in the list to open the page. The address is the server, then /products/, your name, and the product's short name. For example https://feedland.org/products/dave/nbariver/. That's the link you give people.

9. To change the product, edit the file and import it again. A product you already have by that name is replaced. Reload the page to see the change.

That's all you need to get going. The rest of this page is the details.

### What's in the file

1. <i>title</i> is the name at the top of the page.

2. <i>description</i> is the tagline under the title.

3. <i>image</i> is the address of an image that appears to the left of the title. Leave it empty if you don't want one.

4. <i>tabs</i> is a list of the tabs on the page. There has to be at least one. If there's only one, the page has no row of tabs, just the news.

5. <i>style</i> is CSS that customizes the look of the page.

6. <i>script</i> is JavaScript that runs when the page opens.

7. <i>flPrivate</i> is optional. If it's true the product isn't published.

Everything but <i>tabs</i> can be left empty.

### Specifying tabs

A tab displays the news from a collection of feeds, newest first. There are three ways to say which feeds.

As a category. The tab shows the feeds you've put in that category.

<i>catname</i> can be more than one category, separated by commas. That's still one tab, with the news from those categories mixed together. For two tabs, put two items in the list.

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

### If there's a mistake in the file

You get a message that says what's wrong. For a mistake in the JSON it says the line and column.

If a tab can't be shown, because the category has no feeds for example, the message after the upload says so, and the page says why where the news would be.

### The News products page

<i>News products...</i> in the first menu opens the list of your products.

1. Click a name to open the page as your readers see it.

2. <i>(Edit)</i> after a name opens the product in a dialog, where you can change its title, description, short name, image, tabs, CSS and JavaScript without a file. In its Tabs pane each row is a tab on the page, the tab's title on the left and its category on the right. Click + to add a tab. The dialog works with tabs that show categories.

3. <i>Export...</i> in the dialog saves the product as a JSON file, the same kind of file you import.

4. <i>New product</i> opens the dialog with nothing in it, if you'd rather start there than with a file.

5. <i>Import...</i> uploads a file, as described above.

6. The trashcan at the end of a row deletes the product. It asks first. The page comes down with it.

### What's on the page

The image, title and tagline are at the top.

The XML button at the top right links to the list of feeds for the tab you're looking at. It isn't shown for a tab that lists its feeds in the file.

Under that is the row of tabs, if there's more than one, and the news, looking the way it does in FeedLand. The news is current each time the page is loaded.

Anyone can read the page. They don't need a FeedLand account.

### Giving a product to someone else

Give them the file. They import it into their own account. A tab that shows a category needs feeds in a category of that name in their account, and a tab that shows a reading list needs them to be subscribed to it.

### From the JavaScript console

Two commands can be typed in the browser's JavaScript console.

<code>uploadNewsProductCommand ()</code> does what the Import... button does, and reports in the console.

<code>listNewsProductsCommand ()</code> shows a list of your products with when each was created and modified, and a link to its JSON source.

### Converting an old news product

Previous methods of creating news products still work. If you have a news product specified in an OPML template, there's a utility that converts it to a JSON file. It's a Node app, convertNewsProduct, in the utils folder of the FeedLand repo.

<code>node convertnewsproduct.js http://scripting.com/publicfolder/feedland/products/nbariver.opml</code>

It writes nbariver.json, and tells you what you have to do after. A category tab in an old template named a user; in the new kind a category is always your own, so you need feeds in a category of that name in your account.

The html section of an old template isn't carried over.

### Notes

You should be subscribed to a feed in FeedLand for it to appear in a tab. If no one on the server is subscribed to a feed, FeedLand doesn't check it, and no news appears for it.

FeedLand on the desktop doesn't publish news products. A product there is a page on your own machine. To put it on the web, upload its file to a FeedLand server.
