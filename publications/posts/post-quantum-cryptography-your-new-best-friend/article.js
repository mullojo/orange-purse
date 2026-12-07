window.publicationArticle = [
  {
    "id": "start-here",
    "title": "What are these security tools for?",
    "parts": [
      "Imagine two devices making a private connection. They need a way to establish a shared secret. When one device approves a payment, it also needs a way to prove who approved it. Cryptography gives those two jobs different tools, and quantum computing affects the choices for each.\n\n**ML-KEM** helps devices establish a shared secret. **ML-DSA** and **SLH-DSA** help verify who approved a record. The article shows where those tools fit in wallets and payment networks, and why a larger proof can change how a network stores payment records."
    ]
  },
  {
    "id": "foundations",
    "title": "A practical reason to welcome new cryptography",
    "parts": [
      "Quantum computing changes what some algorithms can safely promise, and it has prompted years of work on alternatives. Engineering teams can already combine standardized signatures and key establishment with established symmetric encryption and build interoperable prototypes.",
      [
        0,
        11
      ],
      "The landscape is broader than one family of mathematics. Lattices underpin ML-KEM and ML-DSA. SLH-DSA uses hashes. Code-based, multivariate, isogeny-based, and symmetric-proof research each asks different questions about security, size, and implementation trade-offs. The emerging-candidates table is a research snapshot with varying levels of maturity.",
      [
        0,
        44
      ]
    ]
  },
  {
    "id": "standards",
    "title": "Pick the primitive for the job",
    "parts": [
      "ML-KEM establishes a shared secret between peers, which a protocol can feed into an authenticated encrypted session. It does not authenticate a peer on its own. ML-DSA verifies who approved a payment, record, or message. SLH-DSA adds a hash-based signing option with substantially different signature sizes, useful to evaluate for long-lived recovery or identity roots.",
      [
        0,
        19
      ],
      [
        0,
        15
      ],
      "The proposed starting points are ML-KEM-768 and ML-DSA-65, with stronger or differently optimized variants reserved for specific profiles. For example, ML-DSA-65 has a 1,952-byte public key and 3,309-byte signatures. SLH-DSA’s small-signature variants trade signing speed for size, and parameter families should be evaluated against their actual use. NIST categories are comparative targets.",
      [
        0,
        25
      ]
    ]
  },
  {
    "id": "profile",
    "title": "Use a shared New Web profile with explicit versions",
    "parts": [
      "The proposed profile has a place for ML-DSA signing, a transitional combination of Ed25519 and ML-DSA, and hybrid X25519 plus ML-KEM key establishment. XChaCha20-Poly1305 encrypts records, SHA-512 and related hashes commit to data, HKDF derives keys, and Argon2id strengthens human-entered recovery secrets. Each primitive has a named purpose so changing the signing algorithm does not silently alter how records are encrypted or restored.",
      [
        0,
        51
      ],
      "Noble’s JavaScript libraries, Cloudflare Workers Web Crypto, Open Quantum Safe, and OpenSSL offer practical starting points. Pin dependencies, check official vectors, test interoperability in both browsers and Satellites, and review the implementation before protecting real funds.",
      [
        0,
        123
      ]
    ]
  },
  {
    "id": "purse",
    "title": "Apply the toolkit to Orange Purse before a Bitcoin upgrade",
    "parts": [
      "The wallet can improve encrypted storage, recovery, independent signers, and application-level authorization under current Bitcoin rules. Fresh addresses, concealed scripts, and independent hardened keys can reduce at-rest exposure and concentration. Delayed withdrawal and independent monitoring are useful to research when the underlying spend path enforces the promised restrictions.",
      [
        0,
        55
      ],
      "The base-layer output still uses the signatures Bitcoin actually verifies. An application-level receipt or approval can add security to the workflow while native post-quantum spending remains dependent on Bitcoin’s consensus path."
    ]
  },
  {
    "id": "orange-grid",
    "title": "Build a post-quantum protocol from the first message",
    "parts": [
      "Orange Grid can require post-quantum authorization for native Layer 2 transfers. The proposed offer, claim, and confirmation flow links each signed record to its predecessor through a domain-separated hash. Hybrid key establishment can protect peer sessions. An independent agreement mechanism still needs to settle conflicts and prove which transfer consumed an output. Longer-term proof and scaling research can evaluate hash-based techniques with explicit assumptions.",
      [
        0,
        70
      ],
      "The storage calculator makes the cost concrete. Three ML-DSA-65 signatures per transaction at 100,000 transactions per day use just under a decimal gigabyte per day before keys, payloads, replication, or indexing. Keeping full evidence off-chain and retrieving it on demand makes the larger signatures easier to work with.",
      [
        0,
        75
      ]
    ]
  },
  {
    "id": "bitcoin",
    "title": "Track the upgrade steps independently",
    "parts": [
      "Bitcoin upgrade research covers concealing keys, new output types, post-quantum signature verification, migration from legacy outputs, and handling old balances. BIP 360 proposes Pay-to-Merkle-Root, while BIP 361 discusses migration. Hash-based candidates such as SHRINCS and SHRIMPS explore signature sizes and operating assumptions suited to Bitcoin. A compact signature from one research configuration should be compared together with its state management and security assumptions.",
      [
        0,
        89
      ],
      [
        0,
        101
      ]
    ]
  },
  {
    "id": "collaboration",
    "title": "Make progress visible through the three phases",
    "parts": [
      "The roadmap begins with work that can be demonstrated now in Orange Purse and Orange Grid, then targets post-quantum migration as network and tooling support becomes available. The advanced phase focuses on more mature safeguards, independent review, and recovery that can stand up to longer-term changes.",
      [
        0,
        128
      ],
      "The same libraries could support a local-first cryptography playground where people test signing, verification, key establishment, and algorithm sizes with temporary data. The Bitcoin Mega Frame connects this educational work to open-source implementation, independent testing, funding, and contributions tracked through Human and Robot Value Blocks.",
      [
        0,
        140
      ]
    ]
  }
];
