# convertNewsProduct

<i>This page was written by Claude.</i>

Converts an old FeedLand news product, an OPML template, to the new kind, a single JSON file.

### How to run it

1. Download this folder.

2. In the folder, `npm install`.

3. `node convertnewsproduct.js <address or path of the OPML template>`

For example:

`node convertnewsproduct.js http://scripting.com/publicfolder/feedland/products/nbariver.opml`

It writes nbariver.json in the folder you're in. The file's name is the product's short name. To write it somewhere else, add the file's path at the end of the command.

4. Upload the file to your FeedLand server.

### What carries over

1. The title, description and image.

2. The script and the style.

3. The tabs. A category tab stays a category. A tab that linked to an OPML list becomes a reading list tab. A tab that listed its feeds becomes a feeds tab with the same addresses.

### What you have to do after

The converter prints a note for each one.

1. A category tab in an old template named a user. In the new kind a category is always your own, so you need feeds in a category of that name in your account.

2. Subscribe to each reading list in your account.

3. A feed in a feeds tab shows news only if someone on the server is subscribed to it.

### What doesn't carry over

The html section. The new page has the standard top: the image, title and tagline.

A news product made in Settings, the first way, isn't an OPML template. To move one, type its title, description, image, categories, CSS and script into a JSON file.
