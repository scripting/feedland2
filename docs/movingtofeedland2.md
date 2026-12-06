# Moving a server to feedland2

<i>This page was written by Claude.</i>

feedland2 is the FeedLand server as one package. The database code, which was a package of its own, feedlanddatabase, is inside it. There's one thing to install and one version number.

The feedland package is still on NPM, unchanged. A server that keeps naming feedland keeps running what it runs now. A server gets the new software by naming feedland2.

### What you change

Two lines, in the folder your server runs from.

1. In package.json, the dependency.

Before:

```json
"dependencies" : {
	"feedland": "*"
	}
```

After:

```json
"dependencies" : {
	"feedland2": "*"
	}
```

2. In the app, the line that loads FeedLand. In the app that comes with the install it's feedland.js.

Before:

```javascript
require ("feedland").start ();
```

After:

```javascript
require ("feedland2").start ();
```

### Then

3. In that folder, `npm install`.

4. Restart the server.

5. Open the server's home page. View the page's source and look for feedlandVersion. It should say 1.9.0 or later.

### Your database

Nothing to do. Your users, feeds and subscriptions are where they were, and config.json doesn't change.

On MySQL the server adds one table, newsproducts, the first time it starts, if it isn't there. It's for the new news products. Nothing else in the database is touched.

### Going back

Put the two lines back the way they were, `npm install`, and restart. The newsproducts table stays in the database; the earlier software doesn't use it.

### Notes

If config.json has newsProductHost set to a domain name, from the earlier news products, it's ignored. You can leave it or take it out.

The page your users see is a separate piece of software. It's loaded from the address in urlServerHomePageSource in config.json, and moving to feedland2 doesn't change it.
