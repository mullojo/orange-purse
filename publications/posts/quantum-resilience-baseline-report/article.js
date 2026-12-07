window.publicationArticle = [
  {
    "id": "start-here",
    "title": "What does the wallet prototype already do?",
    "parts": [
      "A wallet can look simple while making important choices about where change goes and how backups work. This review walks through what the Basic Orange Purse prototype does in those moments and what still needs a hands-on demonstration.\n\n**Testnet4** is a Bitcoin practice network where software can be tested with no real funds. A **sibling output** is another piece of Bitcoin controlled by the same key. Spending those pieces together and sending change to a fresh address is one behavior the team can check in a public test."
    ]
  },
  {
    "id": "baseline",
    "title": "A baseline for the Testnet4 prototype",
    "parts": [
      "Basic Orange Purse v0.2.0 moves Phase 1 from a roadmap into wallet source code. In this baseline, the prototype keeps keys local, issues fresh receive and change addresses, tracks retired keys, and selects coins by shared signing key. It also makes recovery and transaction behavior testable in a Testnet4 environment. The report’s implementation estimates describe engineering progress. The separate validation estimate captures work that needs runtime evidence.",
      [
        0,
        6
      ],
      "The release changes several foundations at once. XChaCha20-Poly1305 replaces XSalsa20 for the new vault profile, Argon2id replaces PBKDF2 for recovery passphrases, and HKDF-SHA512 derives passkey wrapping material. The Bitcoin code moves to Scure BTC Signer. Separating the wallet core from browser state gives the team seams for testing and further extraction.",
      [
        0,
        11
      ]
    ]
  },
  {
    "id": "coin-selection",
    "title": "Spend the whole key group and retire the key",
    "parts": [
      "Two deposits to one address create two distinct outputs controlled by the same key. Spending one output can reveal the public key while the other remains funded. Orange Purse’s planner groups known siblings by key. It prefers groups whose keys are already exposed, includes eligible siblings in the spend, and sends change to a fresh key. Unconfirmed siblings can prevent the planner from treating a group as safely spendable.",
      [
        0,
        21
      ],
      "This policy depends on complete chain data and successful confirmation. A later deposit to a retired address can create exposure again. That makes fresh addresses, provider verification, and a recovery workflow for unexpected deposits part of the feature."
    ]
  },
  {
    "id": "vault",
    "title": "Keep vault encryption independent of the unlock method",
    "parts": [
      "An authenticated vault holds the seed and wallet metadata under a random 256-bit vault key with a random 24-byte nonce. The passkey path derives wrapping material from WebAuthn PRF through HKDF-SHA512. The recovery path derives it from a passphrase using Argon2id. Each path can independently unlock the same vault key, which makes it possible to change how the user unlocks without replacing the Bitcoin signing keys.",
      [
        0,
        30
      ],
      "The source review prioritizes read-only legacy backup migration, scans that report exactly how far recovery looked, recovery sweeps that can handle more than one transaction, independent chain-data checks, monitoring, and a pending-transaction journal. A second group of improvements covers plaintext lifetime while unlocked, explicit network labeling, stronger validation in the wallet core, separate encryption contexts, and deployed security headers.",
      [
        0,
        37
      ],
      [
        0,
        41
      ]
    ]
  },
  {
    "id": "commitments",
    "title": "Stronger commitments and independent safeguards",
    "parts": [
      "The prototype’s P2WPKH outputs commit to 160-bit public-key hashes. A single-signature P2WSH research profile would commit to a script through SHA-256. That is a larger generic preimage-search margin while the script stays concealed. Spending still reveals the script and public key, so the fresh-key and retirement policy remains relevant.",
      [
        0,
        45
      ],
      "The advanced design adds independent hardened signing keys, a Personal Satellite that can monitor or participate in authorization, and a Bunker Vault for delayed withdrawal and recovery research. Each role needs its own threat model, and any withdrawal restriction claimed as Bitcoin-enforced must be expressed in the transaction or script policy.",
      [
        0,
        54
      ]
    ]
  },
  {
    "id": "dashboard",
    "title": "Measure what the wallet actually observes",
    "parts": [
      "A useful dashboard distinguishes sats with no known public-key exposure from exposed or retired keys and records where evidence is incomplete. The observed concealment ratio is a useful measure of wallet behavior, not a probability of surviving an attack. Track fresh receiving and change issuance, sibling balances left under disclosed keys, recovery success, and time between exposure and confirmation.",
      [
        0,
        62
      ]
    ]
  },
  {
    "id": "milestones",
    "title": "Turn the baseline into a public demonstration",
    "parts": [
      "The synthetic tests already exercise whole-key spending, rejection of corrupt inputs or pending siblings, recovery sweeping, and portions of vault handling. The next step is to extend coverage to browser state, witness validity, restoration after address gaps, uncertain broadcasts, and the independent checks required for live Testnet4 validation.",
      [
        0,
        70
      ],
      "Start with a funded Testnet4 demonstration of fresh receiving, recovery, key retirement, and transaction reconciliation. Follow with a stronger P2WSH commitment profile, then a prototype of independent signers, monitored recovery, and delayed withdrawal. Those are immediate-resilience milestones. Later phases add post-quantum migration and more mature vault and settlement designs as the relevant network support becomes available.",
      [
        0,
        76
      ],
      [
        0,
        79
      ]
    ]
  }
];
