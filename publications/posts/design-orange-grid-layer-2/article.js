window.publicationArticle = [
  {
    "id": "architecture",
    "title": "Give each layer a clear job",
    "parts": [
      "Orange Grid is a proposed Bitcoin Layer 2 for routine peer-to-peer payments. Orange Purse remains the browser-local wallet. Grid nodes maintain the shared spend state and issue finality evidence. A Bitcoin Bridge handles deposits, redemptions, and the reserve policy. The design applies post-quantum signatures to Grid events and keeps Bitcoin settlement subject to Bitcoin’s current rules.",
      [
        0,
        13
      ],
      "The same browser can hold an encrypted IndexedDB vault, sign locally, and cache receipts. It should keep Bitcoin reserve authority separate from ordinary Grid keys. The proposed New Web profile uses ML-DSA-65 for signatures, hybrid key establishment with ML-KEM-768 for encrypted sessions, authenticated symmetric encryption for private records, and domain-separated hashes over canonical transaction bytes. Those tools protect messages and signatures. They leave shared transaction ordering to the witness network."
    ]
  },
  {
    "id": "peer-signing",
    "title": "Reuse the offer, claim, and confirmation flow",
    "parts": [
      "New Web’s earlier Gratitude design gives Orange Grid a useful pattern. Bob signs an offer and binds it to the ownership record being spent. Alice signs a claim for that exact offer. Bob confirms the claim. Each later message refers to the prior signed message, giving the participants a portable receipt that records what they each agreed to.",
      [
        1,
        8
      ],
      "If Bob offers the same coins to both Alice and Eve, both offers and both claims could be correctly signed. A witness finality receipt has to name one accepted confirmation and consume the underlying output. The rejected peer can receive evidence that the output was already claimed. That same offer–claim–confirmation envelope can work for currencies beyond Orange Grid, while each currency retains its own rules for issuance and finality.",
      [
        1,
        19
      ]
    ]
  },
  {
    "id": "finality",
    "title": "Make a double spend converge on one result",
    "parts": [
      "A proposed Grid transaction identifies its input outputs, conditions, new outputs, and crypto profile. The witness set checks that authorization covers the transaction, that inputs exist and remain unspent, and that their value supports the outputs and fee. Witnesses must agree on which spend consumes an input, even when network delays let different nodes receive two candidates in different orders.",
      [
        0,
        39
      ],
      "The report illustrates seven independent witnesses with five required signatures and a target of tolerating two faulty nodes. Those numbers describe a quorum configuration. A real protocol still needs authenticated membership, ordering and view changes, data availability, recovery across partitions, and rules for changing the witness set. A browser can prepare transactions offline, but it should distinguish a local signature or queued claim from final settlement.",
      [
        0,
        45
      ]
    ]
  },
  {
    "id": "bitcoin-settlement",
    "title": "Use Bitcoin for deposits and withdrawals",
    "parts": [
      "The bridge can place Bitcoin deposits under independently controlled reserve policies, credit corresponding Grid outputs after confirmation, and batch redemptions. Separating reserves into compartments limits how much one signer group controls. Withdrawal rules, reserve reconciliation, proofs and data availability, and viable exit paths remain central to testing the bridge.",
      [
        0,
        82
      ],
      [
        0,
        95
      ],
      "The model compares routine base-layer payments with a cycle in which payments circulate on Grid and only deposits, redemptions, or settlement checkpoints reach Bitcoin. A reduction in on-chain events lowers how often classical authorization is exercised per payment. The amount and duration of funds exposed at individual reserve keys still have to be measured independently."
    ]
  },
  {
    "id": "scale",
    "title": "Plan for signatures, verification, and adoption",
    "parts": [
      "A billion annual transactions average about 32 per second. A trillion averages about 31,710, before allowing for peaks or multiple signatures per transfer. The post-quantum signatures themselves are larger than classical signatures. A scalable design needs compact summaries, retrieval of signed evidence on demand, caching, and a way to verify older receipts without storing an entire global history on every browser.",
      [
        0,
        114
      ],
      "Lightning offers lessons about amortizing settlement, Cashu about spent-token checks, and Fedimint about federated custody. A first experiment can stay small. Reuse the existing browser-local wallet, sign simulated payments, demonstrate conflicting spends against a small independent witness network, and then test a compartmentalized Testnet4 bridge. Native post-quantum Cloud and peer authorization can make progress while the Bitcoin base-layer migration remains a separate workstream.",
      [
        0,
        125
      ]
    ]
  }
];
