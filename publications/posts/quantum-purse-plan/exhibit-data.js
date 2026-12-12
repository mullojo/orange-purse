window.quantumPurseExhibitData = {
  "checklists": [
    {
      "heading": "Stage 1 — Q1",
      "context": "Existing Bitcoin",
      "title": "Basic Orange Purse · local wallet",
      "intro": "Objective: a fully functioning local wallet with deliberately minimized quantum exposure.",
      "items": [
        "Standard Bitcoin receive, send and batch send",
        "Fresh P2WSH receiving and change addresses",
        "Independent hardened key derivation",
        "256-bit root entropy and secure randomness",
        "No address reuse by default",
        "Persistent key exposure and retirement registry",
        "Quantum-aware coin selection",
        "Detection of late payments to retired addresses",
        "Encrypted local storage and portable recovery backup",
        "PSBT import, export and transaction inspection",
        "Regtest and signet integration"
      ],
      "notes": [
        "Release gate: successful restore-and-spend tests, transaction validation against Bitcoin Core, correct fee estimation, and no unintended address or key reuse.",
        "Q1 reduces exposure. It does not make a classical Bitcoin signature quantum safe once its public key is revealed."
      ]
    },
    {
      "heading": "Stage 2 — Q2",
      "context": "Existing Bitcoin + PQ controls",
      "title": "Orange Purse · browser + Satellite",
      "intro": "Objective: add independent protective mechanisms, recovery capabilities and quantum migration readiness.",
      "items": [
        "Local workerd and R2 development environment",
        "Independent signer A and signer B roots",
        "2-of-2 P2WSH multisig transaction flow",
        "Evaluate 2-of-3 and independent recovery branches",
        "PQ-authenticated browser–Satellite pairing",
        "Hybrid ML-KEM + classical key establishment",
        "ML-DSA signed transaction authorization requests",
        "PQ-wrapped encrypted backups",
        "Watchtower exposure and mempool monitoring",
        "Timelocked vault and recovery experiments",
        "Automated migration planning and transaction preparation",
        "Cloudflare deployment of the same Satellite code",
        "Disaster recovery and compromised-node simulations"
      ],
      "notes": [
        "Release gate: demonstrate that either node can be compromised independently without unauthorized spending under the declared classical threat model; verify recovery, backup integrity and protocol authentication.",
        "PQ authorization and monitoring do not prevent a quantum attacker from bypassing classical Bitcoin signature requirements. Q2 claims must be scoped to controls that are actually enforceable."
      ]
    },
    {
      "heading": "Stage 3 — Q3",
      "context": "Experimental upgraded Bitcoin",
      "title": "Orange Purse PQ3 · post-quantum spending",
      "intro": "Objective: demonstrate actual consensus-enforced post-quantum transaction security on experimental networks.",
      "items": [
        "Versioned consensus adapters for experimental upgrades",
        "P2MR address and script-tree implementation",
        "PQ public-key and signature serialization",
        "ML-DSA spending experiments",
        "SLH-DSA spending experiments",
        "SHRINCS reference implementation experiments",
        "Falcon and additional candidate benchmarks",
        "PQ multisig and hybrid spending policies",
        "Experimental PQ PSBT coordination",
        "Updated coin selection and witness weight calculations",
        "Migration from Q1/Q2 wallet policies",
        "Bitcoin Core fork and Orange Node interoperability",
        "Cross-language validation against independent implementations"
      ],
      "notes": [
        "Release gate: an upgraded experimental node validates PQ-authorized spends and rejects spends that lack the required PQ authorization, including attacks using compromised classical keys."
      ]
    },
    {
      "heading": "Stage 4 — Q4",
      "context": "End-to-end system",
      "title": "Orange Purse PQ4 · Orange Grid integration",
      "intro": "Objective: remove essential dependencies on quantum-vulnerable cryptography throughout the defined system.",
      "items": [
        "Quantum-resistant Bitcoin spending paths",
        "Quantum-resistant recovery and fallback policies",
        "PQ node identities and authenticated communications",
        "End-to-end PQ-protected backup and restoration",
        "Multi-Satellite and independent signer coordination",
        "Orange Grid payment and receipt integration",
        "PQ-safe Layer 2 settlement and unilateral exit mechanisms",
        "Off-chain quantum data layer and availability checks",
        "Versioned algorithm migration protocols",
        "Stateful signature rollback and concurrency safeguards",
        "Dependency and cryptographic supply-chain review",
        "Independent security audits and adversarial testing",
        "Documented end-to-end threat model and Q4 assessment"
      ],
      "notes": [
        "Release gate: demonstrate that all essential spending, recovery, settlement and authentication paths meet the stated quantum threat model, including dependencies outside the wallet itself."
      ]
    },
    {
      "heading": "Orange Node · QWit milestones",
      "items": [
        "v0.0.1",
        "v0.0.2",
        "v0.0.3",
        "v0.0.4",
        "v0.0.5",
        "v0.0.6",
        "v0.0.7",
        "v0.0.8",
        "v0.0.9",
        "v0.1.0"
      ],
      "detail": [
        [
          "QWit specification and codec",
          "Canonical encodings, policy commitments and shared JS/Rust test vectors."
        ],
        [
          "Direct PQ authorization",
          "Rust verifies PQ signatures generated in the browser."
        ],
        [
          "Experimental Bitcoin outputs",
          "A controlled regtest network validates and spends committed PQ outputs."
        ],
        [
          "First STARK authorization proof",
          "Generate and verify a proof of one transaction-bound PQ authorization."
        ],
        [
          "Transaction-level proof aggregation",
          "Prove multiple independent signatures using one transaction proof."
        ],
        [
          "Block-level QWit",
          "Aggregate authorizations across multiple transactions with exact coverage checks."
        ],
        [
          "Private QWit",
          "Generate owner-side proofs and aggregate without exposing raw authorization evidence."
        ],
        [
          "Orange Purse integration",
          "Browser and Satellite perform complete PQ wallet transactions on the experimental network."
        ],
        [
          "Quantum evidence layer",
          "Optional encrypted archives, portable evidence packages and recovery tests."
        ],
        [
          "Public Orange Node research testnet",
          "Multi-node reference implementation with published benchmarks and threat model."
        ]
      ],
      "notes": [
        "Proposed research releases, not existing releases or committed delivery dates."
      ]
    }
  ],
  "notes": [
    "This is not a complete transaction fee estimate. It assumes unaggregated public keys and signatures in witness data, excludes other overhead and does not establish Bitcoin consensus validity.",
    "Compares raw signatures with a hypothetical shared proof and per-authorization overhead. Excludes public keys, transaction data and other common costs. Proof sizes may grow with workload. Some selections exceed current Bitcoin block limits."
  ],
  "keyLifecycle": [
    {
      "title": "Generated",
      "description": "Fresh key material created locally"
    },
    {
      "title": "Backed up",
      "description": "Recoverability verified before funding"
    },
    {
      "title": "Reserved",
      "description": "Address and spending policy committed"
    },
    {
      "title": "Funded",
      "description": "UTXO associated with the key"
    },
    {
      "title": "Exposed",
      "description": "Public key revealed or exposure suspected"
    },
    {
      "title": "Retired",
      "description": "Never allocated to a fresh receiving address"
    },
    {
      "title": "Archived",
      "description": "Retained securely for recovery and late deposits"
    }
  ],
  "journey": [
    {
      "title": "Wallet constructs transaction",
      "description": "Orange Purse selects UTXOs and commits to the complete spending intent.",
      "context": "Orange Purse"
    },
    {
      "title": "Independent signers authorize",
      "description": "Browser and Satellite provide the required PQ authorizations.",
      "context": "Browser + Satellite"
    },
    {
      "title": "Mempool validates candidate",
      "description": "Nodes check direct evidence or an independently verifiable transaction proof.",
      "context": "Mempool"
    },
    {
      "title": "Prover aggregates authorizations",
      "description": "Constructs a canonical set of all covered PQ authorization checks.",
      "context": "Prover"
    },
    {
      "title": "Miner includes proof",
      "description": "Block contains the transactions and consensus-committed aggregate proof.",
      "context": "Miner"
    },
    {
      "title": "Orange Node independently validates",
      "description": "Reconstructs the expected authorization set and verifies the proof.",
      "context": "Orange Node"
    },
    {
      "title": "Chain state updates",
      "description": "UTXOs change only after every required consensus check succeeds.",
      "context": "Chain state"
    },
    {
      "title": "Archive",
      "description": "The wallet optionally retains encrypted evidence locally or through the Satellite.",
      "context": "IndexedDB / R2"
    }
  ]
};
