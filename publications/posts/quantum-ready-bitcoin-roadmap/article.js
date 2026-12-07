window.publicationArticle = [
  {
    "id": "start-here",
    "title": "What can a wallet change today?",
    "parts": [
      "A Bitcoin wallet can change how it handles addresses, keys, and backups today. It takes a network-wide change to accept a new kind of signature. This roadmap separates those jobs so a wallet team can make progress without waiting for Bitcoin to change.\n\nA **private key** is the secret that lets a wallet approve a payment. A **digital signature** is the proof Bitcoin checks. **Post-quantum cryptography** is designed to keep that kind of proof secure against known attacks from a sufficiently capable quantum computer."
    ]
  },
  {
    "id": "bitcoin",
    "title": "Give Bitcoin and its wallets separate upgrade paths",
    "parts": [
      "Shor’s algorithm threatens the classical public-key signatures Bitcoin uses if sufficiently powerful quantum hardware becomes available. Grover’s algorithm affects the theoretical cost of brute-force search against symmetric cryptography and hashes in a different way. A wallet should track what keys are already visible, what a spend reveals, and which protections can be enforced by Bitcoin itself.",
      [
        0,
        9
      ],
      "Fresh addresses, fewer reused keys, and concealed scripts can reduce exposure under current consensus. BIP 360’s proposed Pay-to-Merkle-Root approach and research into post-quantum signatures are longer-term paths. Mining is a separate question about the economics of SHA-256 search and network incentives. Miners can signal or adopt changes, but changes to what transactions count as valid depend on consensus adoption more broadly.",
      [
        0,
        62
      ]
    ]
  },
  {
    "id": "shared-toolkit",
    "title": "Build one upgradeable cryptographic toolkit",
    "parts": [
      "The go-to plan separates hashing, authenticated encryption, key establishment, signatures, and key derivation. SHA-512, SHA3-512, HKDF-SHA512, and 256-bit symmetric encryption can be useful today. TweetNaCl’s secretbox and hashing are still useful for compatibility. Its classical key agreement and signing interfaces need an upgrade strategy. Noble’s libraries provide a JavaScript route to ML-KEM for shared secrets and ML-DSA for signatures, with SLH-DSA worth evaluating for hash-based signing.",
      [
        2,
        9
      ],
      [
        0,
        42
      ],
      "Give the profile a version, encode keys and signatures with named algorithms and purposes, and bind them to the operation being approved. Hybrid authorization can help during transitions if verifiers enforce the policy, including key bindings and migration rules. Start with official test vectors, interoperability, benchmarks, and an independent review before trusting the implementation with valuable assets."
    ]
  },
  {
    "id": "records",
    "title": "Keep identity, receipts, and settlement upgradeable",
    "parts": [
      "A People Record can retain a stable identity while signing keys rotate through versioned epochs. Value Blocks need authenticated authorship and verification history. Compact commitments and fetching full signatures only when needed can help avoid storing every proof on every device. The storage model shows why signature sizing belongs in the design early.",
      [
        0,
        118
      ],
      "Orange Grid can upgrade its own authorization and encrypted peer communications while the Bitcoin Bridge follows base-layer settlement rules. Lightning offers one example of frequent off-chain interaction and comparatively infrequent settlement. Orange Purse and New Web can share libraries and conventions while keeping each system’s actual authority and recovery policy explicit."
    ]
  },
  {
    "id": "orange-frame",
    "title": "Organize a global team around the work",
    "parts": [
      "Orange Frame is the collaboration space for People, Value Blocks, Orange Purse, and Bubbles. People establish identities and roles. Value Blocks record work and evidence. Bubbles provide the conversation layer. Orange Purse handles support and settlement integration. A Quantum Readiness sub-frame tracks cryptography policy, wallet experiments, migration, protocol research, testing, and public collaboration.\nThe stack connects those experiences to signed protocols, a versioned New Web crypto layer, local and remote data storage, and settlement adapters. An MVP can begin with membership and signed contribution records, add a shared crypto package and wallet support, then publish reproducible experiments and a funding and collaboration path. The proposed Quantum Lab budget links engineering workstreams to public outputs rather than one undifferentiated research request.",
      [
        0,
        148
      ]
    ]
  },
  {
    "id": "bitcoin-sdk",
    "title": "Make Bitcoin wallet policy explicit in the SDK",
    "parts": [
      "The SDK review treats Bitcoin-SDK-JS as a useful starting point for addresses, scripts, and signing, with a small wallet surface that can be extended or wrapped. Before committing to a fork, compare it with Scure BTC Signer for PSBT, scripts, compatibility, and audit scope. Preserve ordinary Bitcoin behavior and isolate experiments such as P2MR behind distinctly named profiles and tests.",
      [
        4,
        68
      ],
      "A 24-word BIP39 mnemonic encodes 256 bits of initial entropy. That strengthens the seed representation, while the resulting Bitcoin signature still follows its original scheme. Scure BIP39 and BIP32 can provide mnemonic and deterministic-key support. Separate mnemonic recovery, derivation, script construction, signing, and migration so each can evolve and be tested independently.",
      [
        4,
        24
      ],
      [
        4,
        107
      ]
    ]
  },
  {
    "id": "prototype",
    "title": "Use the original Orange Purse as the migration test",
    "parts": [
      "The original 1-of-1 prototype used a raw 32-byte random seed with BIP32, local encrypted storage, a separate vault key, a passkey envelope, and an encrypted recovery export. It already had a strong seed source even without encoding that seed as a mnemonic. The immediate path is to retain backward-compatible recovery and make new encryption and KDF profiles explicit. A reusable New Web Vault can separate encrypted storage, unlock methods, versioning, and export from the Bitcoin wallet.",
      [
        5,
        17
      ],
      "The prototype also batches Testnet4 payments, which is worth keeping as transaction construction gets more policy-aware. The fee model illustrates how sharing transaction overhead can change what users pay. Test fresh receiving and change, recover from an export, validate old backups, and compare signer behavior before introducing broader multisig, migration, or post-quantum application credentials.",
      [
        5,
        50
      ],
      [
        5,
        68
      ]
    ]
  }
];
