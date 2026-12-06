window.publicationArticle = [
  {
    "id": "key-exposure",
    "title": "Start by asking how long the key is visible",
    "parts": [
      "Bitcoin’s quantum exposure depends on the spending policy and what has already been disclosed. A sufficiently capable implementation of Shor’s algorithm would threaten the elliptic-curve signatures Bitcoin uses. Grover’s algorithm offers a different, idealized speedup against generic hash searches. A 160-bit hash commitment and a 256-bit script commitment give different margins, but those margins only apply to the commitment. They do not change which signature scheme authorizes an eventual spend.",
      [
        0,
        34
      ],
      "Early pay-to-public-key outputs and bare multisig publish public keys at rest. Pay-to-public-key-hash and SegWit public-key-hash outputs can conceal the key until spending. P2WSH can conceal the whole witness script until it is first revealed. Taproot publishes a tweaked output key, making key-path authorization a different quantum-exposure case, even when a wallet offers strong everyday security. The conversation’s scoring scale makes these distinctions visible as an engineering comparison.",
      [
        0,
        19
      ],
      [
        0,
        29
      ]
    ]
  },
  {
    "id": "independent-keys",
    "title": "Separate signing authority and plan for loss",
    "parts": [
      "A fresh P2WSH multisig output looks like one hash commitment while unspent. In a 2-of-2 wallet with independent roots, control of one signer is insufficient, but losing either signer can leave the funds inaccessible. In a 2-of-3 wallet, two independent signatures still authorize a spend and the user can recover from losing one signer. Separate the roots, devices, backups, and failure domains to make the threshold meaningful.",
      [
        0,
        49
      ],
      [
        0,
        56
      ],
      "This also clarifies why a threshold signing arrangement that appears on-chain as a single classical signature is a different exposure case. It can distribute operational trust among participants while Bitcoin still sees one verifying key. Orange Purse can compare independently signed P2WSH policies, keep descriptors private, and test device loss and recovery before relying on either threshold design."
    ]
  },
  {
    "id": "research",
    "title": "What the experimental Bitcoin signatures show",
    "parts": [
      "The research discussion traces a shared problem. Bitcoin must bind a signature to the exact spend it approves. Binohash and related introspection techniques explore how to reuse existing script and ECDSA verification machinery to make hash-based authorization meaningful under current consensus. StarkWare’s QSB, Fireblocks’ PQB, and Espresso’s PQSB compare distinct ways to make such a spend practical, including one-time secrets, precomputation, hybrid authorization, and formal verification.",
      [
        1,
        150
      ],
      "Read the comparison as reported research, with different security assumptions, script sizes, and legitimate signing costs. A test transaction or open-source implementation is an important demonstration. A production wallet additionally needs independent review, usable signer tooling, robust key management, and safe failure handling. Native Bitcoin proposals such as P2MR and hash-based signature research would approach parts of the same problem through protocol changes. A research lab can test browser performance and proofs separately from custody features."
    ]
  },
  {
    "id": "practical-threat",
    "title": "Separate measurable exposure from practical attack risk",
    "parts": [
      "An exposed public key identifies a theoretical opportunity. Turning that into theft would require a fault-tolerant machine capable of executing the relevant computation, access to it, time, and a motive. Costs, availability, watchful custodians, and the visibility of large movements on Bitcoin can change the practical incentives. They provide no replacement for reducing exposure. The conversation treats hardware estimates and threat stages as planning inputs, with the defensive response changing as credible capabilities emerge.",
      [
        2,
        93
      ],
      "The exposure figures in the chat distinguish balances with exposed keys at rest from balances that reveal their keys only when spent. Much of the modeled at-rest exposure comes from operational reuse. Historical outputs and output formats that inherently expose keys require different remedies. Wallet vendors and large operators can reduce reuse while developers evaluate migration paths for harder cases.",
      [
        2,
        66
      ]
    ]
  },
  {
    "id": "custody",
    "title": "Custody concentration makes remediation matter",
    "parts": [
      "Exchanges can concentrate many customers’ funds under common signing policies and operational dependencies. The conversation estimates about 2.33 million BTC of exchange-related exposure in one dated scenario. That is a model based on on-chain classification and custody assumptions. It does not imply that exchanges account for all exposure, or that moving coins off an exchange automatically makes the new custody policy safer.",
      [
        3,
        16
      ],
      "Holding fresh outputs under independent self-custody can distribute control, reduce concentrated targets, and avoid repeating the same exposed key. Exchanges can also improve their own policies by rotating addresses, retiring exposed groups, and using independent signer domains. The simulator separates exchange remediation, other reuse, and structurally exposed outputs to show how each assumption changes the remaining estimate.",
      [
        3,
        59
      ]
    ]
  },
  {
    "id": "wallet-practice",
    "title": "Follow the key from receiving through recovery",
    "parts": [
      "A spend reveals the signing key or script for that output. It need not disclose every independently derived key in the wallet. The common pitfall is receiving several deposits to one address and spending only one. The remaining deposits are then controlled by a revealed key. A wallet can spend known sibling outputs together, route change to a fresh address, and keep retired addresses visible to monitoring and recovery.",
      [
        4,
        32
      ],
      "The Muun comparison illustrates why wallet branding alone cannot answer the exposure question. P2WSH can hide the script at rest, whereas a Taproot key-path output exposes an output key. An address format can narrow down which policy is in use, and the actual spending path determines what becomes visible. The Orange Purse alpha in the conversation already generated fresh change. The next wallet improvements were exposure-aware coin selection, backup rediscovery, and an explicit lifecycle for receiving, exposed, and retired policies."
    ]
  },
  {
    "id": "hardened",
    "title": "Share only the public key each address needs",
    "parts": [
      "Hardened derivation lets each signer derive independent leaf keys privately. A browser and a co-signer can exchange the individual public keys for one receive or change index, construct the same multisig script, and sign without exchanging seeds or a general-purpose xpub. Scure BIP32 can derive the keys, and Scure BTC Signer can construct and handle the P2WSH policy.",
      [
        5,
        18
      ],
      "This trades easy public derivation for explicit coordination. Both signers need the same policy version, branch and index conventions, and recovery metadata. Pregenerating a small set of matching receiving addresses can help. Test restoration and verify that both signers derive the same script before accepting funds.",
      [
        4,
        137
      ]
    ]
  }
];
