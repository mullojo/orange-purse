window.publicationArticle = [
  {
    "id": "start-here",
    "title": "Why send a whole record for a profile picture?",
    "parts": [
      "Opening a profile usually takes only a name and a picture. Sending someone’s encrypted contacts or date of birth along with those fields still wastes bandwidth and exposes information about what the system stores. The proposed design keeps those details separate and checks permission before fetching them.\n\n**GraphQL** lets an app list the exact fields it wants. A **Satellite** is a service that stores or serves data for a person or project. The same approach can give a wallet a short payment history and fetch the proof only when someone opens a receipt."
    ]
  },
  {
    "id": "minimum-disclosure",
    "title": "Encryption and selective delivery do different jobs",
    "parts": [
      "Personal Satellites could store an encrypted record and still send far too much data each time someone opens a list or profile. A person viewing an avatar needs the avatar and display name, not a copy of the encrypted birth data or contacts. New Web’s proposed minimum-disclosure layer combines local encryption, authorization at retrieval time, and a projection that sends only the requested fields.",
      [
        0,
        11
      ],
      "The distinction is practical. If a resolver loads one large JSON object from R2 before picking fields, GraphQL still reduces the response sent to the browser, but storage I/O and much of the Worker’s parsing cost remain. If public fields, encrypted fields, and large attachments are stored separately behind a compact manifest, authorized resolvers can fetch each object only when its field is selected.",
      [
        0,
        33
      ]
    ]
  },
  {
    "id": "records",
    "title": "Shape a request around what someone wants to see",
    "parts": [
      "A public People Record might expose a name, avatar, and selected keys. Signed capabilities or grants can name protected fields and permitted operations. A request should authenticate the caller, check the grant and scope, and only then fetch protected data. Authorization needs to run at the field or resource boundary even when a request uses aliases or traverses nested types.",
      [
        0,
        18
      ],
      [
        0,
        20
      ],
      "For a browser, this means parsing a small response and deferring ciphertext or attachments until needed. For a Satellite, it also means avoiding unnecessary R2 reads and memory use when the storage layout supports lazy reads. It is worth measuring both effects separately. Bundle size, per-object request costs, and metadata leakage require their own test cases."
    ]
  },
  {
    "id": "graphql-runtime",
    "title": "Start with GraphQL.js on Workers",
    "parts": [
      "GraphQL.js supplies the schema, parsing, validation, execution, and resolver machinery. A small Cloudflare Worker can translate an HTTP request into a call to that engine. Yoga adds a Fetch-oriented server layer with conveniences such as HTTP protocol handling, developer tools, plugins, and more supported transport features. The project can start with GraphQL.js and adopt Yoga when those features justify the dependency.",
      [
        1,
        3
      ],
      [
        1,
        22
      ],
      "A local Workerd or Wrangler prototype can exercise Workers and R2 bindings without committing to the production deployment. Keep the schema, authorization rules, and data resolvers independent of the transport. The same execution core can answer over authenticated peer-to-peer channels or talk to IndexedDB locally. The HTTP adapter still has to handle authentication, input limits, timeouts, and predictable error responses."
    ]
  },
  {
    "id": "orange-grid",
    "title": "Load payment summaries before signed evidence",
    "parts": [
      "Post-quantum signatures and public keys make pay-as-you-go retrieval especially useful. A transaction list can show amounts, timestamps, and status from a summary index. A detail view can request the signed offer, claim, confirmation, keys, and verification proof when a user opens a receipt. Authorization and end-to-end verification still apply when the evidence is fetched from a cache or a remote Satellite.",
      [
        2,
        12
      ],
      [
        2,
        20
      ],
      [
        2,
        22
      ],
      [
        2,
        27
      ],
      "The same pattern applies to encrypted wallet backups, People Records, Value Blocks, and private Astro Now data. Keep secrets and signing operations local, use explicit disclosure, and reveal only the fields required for the operation. Cache immutable evidence by an authenticated identifier, scope caches by authorization, and leave large archives paginated."
    ]
  },
  {
    "id": "experiments",
    "title": "Measure where the savings actually come from",
    "parts": [
      "Prototype four paths with the same data set. Retrieve a whole record. Project it after fetching it. Fetch only selected objects from segmented storage. Call an equivalent resolver directly through JavaScript. Compare response bytes, storage reads, CPU, memory, latency, and resolver behavior against unauthenticated or costly requests.",
      [
        2,
        51
      ],
      "The right result is a small, portable retrieval layer that can be inspected and measured. Encryption protects what a reader can understand. Authorization protects what a reader can request. Lazy projection protects what the system has to fetch and transmit in the first place."
    ]
  }
];
