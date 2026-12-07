window.publicationArticle = [
  {
    "id": "start-here",
    "title": "How can two people tell whether a payment is settled?",
    "parts": [
      "A payment app should be able to show what the sender offered, what the receiver accepted, and whether that payment is final. Orange Grid explores how to record those steps so people can make routine payments without recording every one on Bitcoin.\n\nA **Layer 2** is a separate payment system that uses Bitcoin for tasks such as deposits and withdrawals. A **witness** checks a proposed payment as part of the group that decides which spend counts. **Finality** is the point when the system treats the result as settled under its rules."
    ]
  },
  {
    "id": "architecture",
    "title": "Give each layer a clear job",
    "parts": [
      "Orange Grid is a proposed Bitcoin Layer 2 for routine peer-to-peer payments. Orange Purse remains the browser-local wallet. Grid nodes maintain the shared spend state and issue finality evidence. A Bitcoin Bridge handles deposits, redemptions, and the reserve policy. The design applies post-quantum signatures to Grid events and keeps Bitcoin settlement subject to Bitcoin’s current rules.",
      [
        0,
        7
      ],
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
      "New Web’s earlier Gratitude design gives Orange Grid a useful pattern. Every transfer creates three linked records. The payer signs an offer tied to the output being spent. The recipient signs a claim for that exact offer. The payer then confirms the claim. Together, those records form a portable receipt that shows what each party agreed to.",
      "| Signed record | Signer | What the record binds |\n| --- | --- | --- |\n| Offer | Payer | The amount, recipient, and previous output |\n| Claim | Recipient | The exact offer being accepted |\n| Confirmation | Payer | The specific claim to finalize |",
      "Two recipients could hold correctly signed claims against the same output. Independent witnesses issue a finality receipt for one accepted confirmation and mark the output spent. The other recipient can receive evidence that the output was already claimed. When the accepted output is spent again, the next offer links back to that new ownership record.",
      "The same envelope can serve currencies beyond Orange Grid. Each currency can define its own source of value, issuance rules, and finality checks while reusing the signed peer-to-peer exchange."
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
