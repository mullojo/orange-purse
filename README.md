# Orange Purse

Orange Purse is a New Web project designing simpler post-quantum Bitcoin
self-custody. Our goal is to keep keys local and handle the complexity of
cryptographic upgrades behind familiar backup, recovery, and migration steps.

[Project website](https://mullojo.github.io/orange-purse/) ·
[Post-Quantum Playground](playground/index.html) ·
[Purse Lab publications](https://mullojo.github.io/orange-purse/publications/) ·
[Wallet prototype](https://github.com/mullojo/basic-orange-purse)

## What we're building

- **Basic Orange Purse** is our local-first wallet prototype, with passkey
  access, encrypted recovery exports, and Testnet4 sending.
- **Bitcoin base-layer resilience** explores how to reduce public-key exposure
  under today's Bitcoin rules and make wallet migration easier as those rules evolve.
  [Read the quantum readiness roadmap](https://mullojo.github.io/orange-purse/publications/posts/quantum-ready-bitcoin-roadmap/).
- **Post-quantum Orange Grid** is a proposed Bitcoin Layer 2. We're exploring
  hybrid signatures, secure peer communication, and settlement on Bitcoin.
  [Read the Orange Grid design](https://mullojo.github.io/orange-purse/publications/posts/design-orange-grid-layer-2/).

## Team, funding, and collaboration

We're a two-person team, Bob & Lindsay, seeking funding for our open-source
work. With substantial funding, we'll expand the team and increase the work we
can take on, including wallet migration tooling, post-quantum libraries, and
independent protocol review.

If you're interested in funding the work or have skills you'd like to bring to
the team, email [orange.purse@fastmail.com](mailto:orange.purse@fastmail.com).
[Read the funding research](https://mullojo.github.io/orange-purse/publications/posts/funding-quantum-layer-2/).

## Preview locally

Open `index.html` from Finder in a browser. The homepage, publication tiles,
posts, and internal navigation use relative paths with explicit HTML filenames
and work directly from disk. The publication reader and some interactive
features load their libraries from CDNs and need an internet connection.
Clipboard buttons also depend on the browser's clipboard permissions.

The [Post-Quantum Playground](playground/index.html) uses local assets and runs
its cryptographic operations in the browser. The experiment directory groups
lessons by operation. A workbench shows the selected experiment with controls,
measured byte sizes, per-run timings, inspectable outputs, and syntax-highlighted
JavaScript.
Planned lessons open a preview and use the same shareable fragment URLs as live
lessons.

For an HTTP preview, run this from the repository folder and visit
[localhost:8000](http://localhost:8000/):

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Update the site

Edit `index.html` for changes to the project overview and roadmap.
For a new article, use the [publication instructions](publications/README.md)
and add it to `publications/catalog.js`. The library and homepage carousel use
the same catalog. Add a `topics` list to each entry and reuse existing names
where they fit.

To update the playground libraries, edit the pinned dependencies and imports
in `playground/vendor/`, then run `pnpm install` and `pnpm build` there. Commit
the regenerated lockfile and browser bundle with the corresponding licenses.

## Publish with GitHub Pages

GitHub Pages serves the static site from the root of `main` using `.nojekyll`.
Preview changes locally before pushing, then check the [live site](https://mullojo.github.io/orange-purse/)
once the Pages deployment finishes.
