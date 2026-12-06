# Orange Purse

Orange Purse is a New Web project designing simpler post-quantum self-custody.
The work spans quantum resilience on Bitcoin’s base layer and post-quantum
Layer 2 research with Orange Grid. This repository contains the
project homepage and Purse Lab publications. The wallet prototype lives in
[basic-orange-purse](https://github.com/mullojo/basic-orange-purse).

## Preview locally

Open `index.html` from Finder in a browser. The homepage, publication tiles,
posts, and internal navigation use relative paths with explicit HTML filenames
and work directly from disk. The publication reader and some interactive
features load their libraries from CDNs and need an internet connection.
Clipboard buttons also depend on the browser's clipboard permissions.

For an HTTP preview, run this from the repository folder and visit
[localhost:8000](http://localhost:8000/):

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Update the site

Edit `index.html` for changes to the project overview and roadmap.
For a new article, use the [publication instructions](publications/README.md)
and add it to `publications/catalog.js`. The library and homepage carousel use that same catalog. Add a `topics` list to
each new entry and reuse existing topic names where they fit.

## Publish with GitHub Pages

1. In GitHub Desktop, create the local `orange-purse` repository at this folder
   and review the initial commit, including the copied transcripts.
2. Publish the repository to GitHub under your account. For a public project
   site on GitHub Free, publish the repository as public.
3. On GitHub, open **Settings → Pages**. Choose **Deploy from a branch**,
   select **main** and **/(root)**, then save. The root `.nojekyll` file makes
   Pages serve the static files directly.
4. Open the URL shown in Pages and check the library and a direct article link.

See [GitHub's publishing source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
