# Purse Lab Publications

Open `index.html` in a browser, or serve this directory with a local static server.

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Open http://127.0.0.1:8765/ to see the publication tiles. Vue 3, Tailwind CSS 4, Markdown-it, DOMPurify, Highlight.js, Lucide, and the typefaces load from CDNs.

## Add a publication

1. Create a folder under `posts/` and copy an existing post’s HTML shell. Set the title, date, share link, cover image, TL;DR, and optional shortcuts.
2. In the new folder, write `transcript.js` as `window.publication`. Its `turns` array holds exchanges in chronological order. Each exchange has the original `prompt` and either the Markdown `response` or a `rendered` array of semantic HTML blocks from the shared conversation.
3. Add a single record in `catalog.js` with the folder name as the `slug`, plus a title, ISO date, and short preview description. Set `image` to the cover path relative to the library, or omit it for the default Bitcoin cover. Add a `topics` array using the shared topic names in the catalog where they fit. The library and homepage carousel sort the tiles by date automatically, and new topics appear in the homepage filter.
4. For custom figures, load a post-local `exhibits.js` before the shared reader. It can style transcript blocks, restore interactive figures, and set chapter labels and shortcuts. For a text-only post, remove its exhibits script and model shortcuts from the HTML shell.
5. Write the Article view in `article.js` as `window.publicationArticle`. Each section has an `id`, a `title`, and a `parts` array. Use Markdown strings for article prose and `[exchange, block]` pairs for exhibits from the original transcript, using zero-based positions in `turns` and `rendered`. When an exhibits file reconstructs those blocks, use the reader's `fromSource` mapper so both views can resolve them. Link the TL;DR to `#article-<id>` sections and check both reading tabs before publishing.

6. Add `social.js` as `window.publicationSocial` with the post `slug`, a `theme`, and a `cards` array. Each card has a `topic`, headline lines in `title`, a short `detail`, and a `diagram` with a `type` and `items`. Use the existing cards for examples of flows, comparisons, bar charts, and other figures. The shared Social tab draws 1080 × 1350 SVG cards and exports SVG and PNG in the browser.

7. Add a 1200 × 630 JPEG preview to `../assets/share/` and update the static Open Graph and X card tags in the page’s `<head>` with the new title, description, and image alt text. Point the canonical link and `og:url` to the publication’s public GitHub Pages URL. Use the absolute HTTPS URL for both image tags so preview crawlers can fetch it directly.

Posts open in Chat view. Article sections and the Social gallery can be linked directly using `#article-<id>` and `#social`. Next and Last links follow library order, wrap at both ends, and carry the current reading format to the destination.

When preparing a publication change, run `node publications/build-discovery.cjs` from the repository root and include the generated files in the same commit. This keeps the sitemap, plain-text directory, and no-JavaScript reading links in sync with the catalog and articles. GitHub Pages serves these files directly. The reader loads the plain-text edition only when requested. Use `--check` to verify the generated files without writing them.

Vary the visual approach across a series. Use photos when they give a story a setting, a tangible subject, or a useful mood. Use SVG diagrams, Lucide icons, and charts when a reader needs to follow a process, understand a relationship, or compare numbers. Let the story determine how often photographs appear and where they go. Review the same layout people will download.

Draw Value Blocks as true isometric cubes with equal edges. Use perfect squares when the graphic is flat.

Set `useSiteLogo: true` on a publication’s Social configuration to embed the current Orange Purse logo in each card and its downloads. To reuse a publication’s own cover artwork on a card, set `coverArt` to its filename under `assets/covers/`.

The [social image library](assets/social-images/README.md) collects editorial photos and their sources. A card can use a local photo by adding a `photo` object with its `file`, `creator`, and `source`. Specify `provider` and `license` for sources other than Pexels. Set `placement: 'below'` to put the photo below the copy, and use an SVG alignment such as `crop: 'xMidYMax'` to adjust the crop. The Social tab embeds the image and credit in both downloads and uses the card’s diagram when the photo is unavailable.

Social diagrams can add an `icons` array using PascalCase names from the existing [Lucide](https://lucide.dev/) library. Icons appear inline in both export formats. SVG exports include the [license notice for the pinned Lucide version](https://github.com/lucide-icons/lucide/blob/0.468.0/LICENSE). Labels and diagrams still render if the icon library is unavailable.

## Source and reconstructions

Each post can load a local `citations.js` before the shared reader. Its keys are the zero-based exchange, rendered block, and source-marker positions, separated by dots. The reader uses the source URLs from the original when available. It labels related references and title searches in the expanded list and links back to the shared chat for citation context.

**Quantum Ready Bitcoin Roadmap** combines the ChatGPT export with visible content from the share link. Where the export supplies citation IDs without URLs, the reader displays source markers.

**Assess Bitcoin Resilience** uses the six exchanges and figure values visible in its share link. The calculators, checklists, and charts are local reconstructions. In the signing-performance comparison, sub-second bar lengths are illustrative and the table-based time labels retain the original precision.

**Hybrid Post Quantum Cryptography** uses the six exchanges and exhibit defaults visible in its share link. The notification and recovery controls are local simulations. The JSON button copies the demo settings shown on the page.

**Funding Quantum Layer 2** preserves both exchanges from the share link. The two budget graphics use the original allocations, and the interactive chart supports all three original targets. The post retains the share’s follow-up suggestions as text and links to the original chat for follow-up. The federal market research citation group links to the agency notice and a matching listing.

## Import a shared chat

Use the scripts in [tools](tools/) to capture a rendered ChatGPT share and scaffold a static publication. The scripts run locally. The published reader still opens from the filesystem or GitHub Pages.

1. Open the share in a browser. Pass the function in [capture-rendered-chat.js](tools/capture-rendered-chat.js) to a read-only browser DOM evaluator. If a message is virtualized, scroll to it, re-run the capture and merge the populated fields by message ID. Keep the original message order. The importer rejects missing prompts or answers.
2. Save the capture as JSON. For a browser session that cannot write files, run `python3 publications/tools/receive-capture.py /tmp/publication-capture.json` and submit the JSON to the form at `http://127.0.0.1:8886/capture`. The receiver binds to loopback and writes to a new file.
3. Prepare a JSON manifest with `slug`, `title`, a two-part `heading`, `date` (ISO), `description`, `coverAlt`, `topics`, `summaryLead`, `summary`, and `article`. Each summary item has `icon`, `section`, `title`, and `text`. Use the same section IDs in the article. Each article section has `id`, `title`, and `parts`. Use Markdown for prose and `[exchangeIndex, blockIndex]` for reused exhibits, with both indices starting at zero. Optional `scripts` lists local scripts for rebuilt widgets.
4. Save the cover to `publications/assets/covers/<slug>.webp` (1400 × 700) and the share image to `assets/share/<slug>.jpg` (1200 × 630). Run `python3 publications/tools/import-chat.py /tmp/publication-capture.json /tmp/publication-manifest.json` using Python with `lxml`. It creates the Chat, Article, and empty Social tabs, writes the transcript, extracts local SVGs, registers the tile, and advances the catalog cache version. It refuses to overwrite an existing post.
5. Use the import report to compare the capture with the source. Pay particular attention to grids, equation formatting, fallback citation links, file downloads, and controls that need to be rebuilt. See [Orange Safety’s exhibits](posts/orange-risk/exhibits.js) for the shared reader hook. Run `node publications/build-discovery.cjs` after editing the article, then run it with `--check` and verify the post locally.

### Check the rendered layout

Pass `auditLayout` from [audit-layout.js](tools/audit-layout.js) to the same read-only browser evaluator on the published or local page. Run it once on Chat and once on Article at desktop and phone widths. It measures the entire active tab, including material below the fold, and reports affected exchange or section anchors, table names, and examples. Review any split IDs or numeric values, overflowing graphics or cards, and failed images. The report also counts tables with their own horizontal scrolling and returns the page width to catch page-level overflow. Use the flagged locations for a quick visual pass.

## Cover image prompts

The covers in `assets/covers/` were generated with the built-in ImageGen tool and exported as WebP.

Create a wide landscape editorial header illustration for Purse Lab, a modern orange-and-white Bitcoin engineering publication. A highly designed, polished 3D editorial illustration like an Orange translucent acrylic and ceramic museum model, soft studio shadows, clean near-white warm background, saturated tangerine #fa540d accents, small charcoal details. Compose the motif centrally, fit the complete silhouette comfortably in the middle 75% of frame with clear spacing and avoid subpixel details, designed to survive responsive cropping. No words, no letters anywhere except optional clean Bitcoin ₿ symbol, no watermark.

**Orange Safety: Bitcoin Key Handling Model**

Wide 2:1 editorial cover for Orange Risk, a transparent Bayesian model for Bitcoin key risk. On a warm ivory studio surface, an orange glass Bitcoin coin sits in a small open ceramic vault at left, connected by branching fine orange channels to three different small weighted glass nodes. The branching network converges toward a separate enclosed recovery key at right. Elegant product-design miniature, angled overhead camera, warm peach and tangerine glass, white ceramic, small dark graphite accents, soft daylight, crisp rounded shapes, a calm generous composition with crop-safe margins, visually distinct from a row of devices. No labels, no numerals, no watermark. Use only the Bitcoin symbol on the coin.

**Quantum Purse Plan**

Wide 2:1 cover illustration for Quantum Purse Plan, a browser-first Bitcoin wallet and Rust node research roadmap. On a warm ivory studio surface, four tiny modular signing stations progress in a row from a simple translucent tangerine browser wallet to an independent ceramic satellite signer and then a compact graphite verification node with an amber glass proof wafer. Two clean etched paths run in parallel along the base and meet only at verification. Premium product-design miniature, isometric three-quarter camera, translucent orange acrylic, warm ceramic, soft shadows, crisp silhouettes, generous crop-safe margins. No words, numbers, lettering, logos, or watermarks.

**Bitcoin roadmap**

Visual thesis: build a path from today’s Bitcoin wallet to future post-quantum tools. Three wide modular stepping platforms form a clear, ascending route left to right in a single perspective, connected by a simple route line with distinct orange nodes. The first holds a matte orange Bitcoin coin set into the step. The middle holds a small key with a security chip. The final step opens into a luminous orthogonal doorway with a subtle pixel lattice, representing future cryptography. Focus on a clear physical progression. Sharply distinct silhouettes and minimal supporting detail.

**Bitcoin resilience**

Visual thesis: wallet habits protect public keys by keeping signing material concealed and separated. An elegant top-down three-quarter view of a partially exploded circular ceramic vault with a strong solid outer orange shell and three physically separate dark metal key-shaped objects in their own recessed compartments inside, one key partly overlaid by an opaque ceramic shutter. A small Bitcoin token sits sealed in the central compartment. Make it feel like a designer technical cutaway of a compact physical object, clearly showing precisely separated keys with sharp material contrasts. No grids of cards or coin stacks.

**Hybrid authorization**

Visual thesis: two independent authorizations are both required to activate one event. Two clean horizontal translucent acrylic tracks in parallel, one vivid orange and one cool slate blue, each with a different pattern of fine engraved circuitry. A small matching signature token travels on each track toward one common ceramic gate on the right, and a single illuminated orange state tile lies beyond that gate. One elegant isometric system model, focused on the two visibly distinct inputs and the shared gate, no vault, no stairs, no coins, no miscellaneous modules.

**GraphQL Satellite Privacy Design**

Wide 2:1 landscape editorial cover for Purse Lab, modern studio-rendered 3D technical illustration in tangerine acrylic, white ceramic and a small cool slate accent on a clean near-white peach backdrop. Visual thesis: a privacy-aware GraphQL edge gateway returns only the requested, authorized fields while encrypted fields stay in storage. Center a ceramic satellite node and an orange translucent selector gate; on the input side a compact array of differently shaped data tiles, some solid and shuttered; on the output side a small deliberate subset of orange and white tiles continues toward a second node. The sealed dark tiles visibly stop at the gate. Clean, tactile, isometric but simple, with a readable flow from left to right, no rocket or planet, composition fully visible in central 80% for responsive cropping, no words, letters, logos, or watermark.

**Design Orange Grid Layer 2**

Wide landscape 2:1 header for Purse Lab’s engineering article about Orange Grid, a proposed Bitcoin Layer 2 that coordinates signed peer-to-peer receipts and anchors batches to Bitcoin. Contemporary isometric editorial product illustration, warm near-white studio background, saturated tangerine translucent acrylic and white ceramic with small graphite and slate-blue accents. Show a lightweight raised lattice of three distinct peer nodes, a single orange receipt tile traveling along a clear route through two nodes to a confirmed destination, and beneath it a single solid Bitcoin base platform with a precise luminous checkpoint connector from the grid. Communicate browser-local peer collaboration, selected receipt confirmation, and occasional anchoring as one coherent object. Distinct from a vault, staircase, or checkgate. Keep all key shapes within the central 78% for responsive crops. No text or numbers, except one clean Bitcoin ₿ glyph on the base, no watermark.

**Funding Quantum Layer 2**

Wide 2:1 editorial cover artwork for an orange-and-white modern web publication about funding open-source quantum-ready Bitcoin infrastructure. A refined gallery-quality studio photograph of an architectural scale model: translucent vivid tangerine-orange glass interlocking bridges from several separate white plinths into one luminous central square node, a precision-machined satin silver circular disk underneath the center evokes Bitcoin settlement without symbols or lettering, small cooling gray accents, soft directional sunlight and crisp but soft-edged shadows on a warm white backdrop. Modern and optimistic, meticulously tangible materials, clean negative space, project centered in safe crop, architectural and approachable, no text, no labels, no logos, no watermark.

**Post-Quantum Cryptography: Your New Best Friend 🧡**

Wide 2:1 cover image for Purse Lab’s Post-Quantum Cryptography: Your New Best Friend. Modern high-end editorial product photograph on warm ivory background. Three distinct small physical mathematical objects arranged as a coherent group around a translucent tangerine heart: a precise lattice of fine orange acrylic rods, a branching white ceramic hash tree with tiny orange nodes, and a satin aluminium plate carrying neat patterned perforations suggesting code-based cryptography. Emphasize the orange heart and the three shapes, with soft directional shadows, a bright pale palette, tactile clean surfaces, and disciplined negative space. Keep all objects inside central 76 percent for responsive crops. No text, no numbers, no watermark.

**Basic Orange Purse — Phase 1 Quantum Resilience Baseline**

Wide 2:1 editorial cover for Purse Lab’s Basic Orange Purse Phase 1 Quantum Resilience Baseline. Bright warm white design studio, richly tactile modern 3D product photograph. A thin translucent tangerine Bitcoin wallet frame holds a small set of separate, satin silver coin-like tiles under an ivory shutter, and one exposed orange tile is being transferred into a fresh recessed slot a little to the right. Compose one coherent precision-machined tabletop mechanism with visible separation of compartments and light etched pathways, focusing on selective key exposure, whole-key spending and fresh change. A subtle small engraved Bitcoin symbol on one tile only. Clean geometric shapes, orange acrylic edge refractions, soft daylight, calm engineering editorial style. Center the complete object within the central 76 percent for responsive crops. No lettering or numbers, no watermark.

**Quantum Ready Future Safety**

Wide 2:1 editorial cover for Purse Lab’s Quantum Ready Future Safety, an optimistic story about preparing for post-quantum Bitcoin calmly and in stages. Bright warm-white studio photograph of a precision-built tangerine acrylic and ivory architectural model. Three softly rising transparent archways shelter a bright continuous path with a simple silver Bitcoin medallion near the front, and a warm open horizon at the far end. Each arch adds a visible protective layer, with one light ceramic grid and one translucent orange panel to signify independent protection. Calm welcoming mood, clean geometry, tangible materials, soft daylight and beautiful shadows, no people, keep the whole silhouette within central 76 percent for responsive crops. No typography or numbers, only a small tasteful Bitcoin symbol, no watermark.
