window.publicationArticle = [
  {
    "id": "start-here",
    "title": "Why ask for two kinds of approval?",
    "parts": [
      "Think of a payment that needs two separate approvals. If one approval method becomes easy to forge, the other can still protect the payment when the system checks both. That is the idea behind combining today’s cryptography with a quantum-resistant method.\n\nA **hybrid signature policy** combines two methods of verifying approval. A **vault** is a wallet design that adds rules for withdrawals and recovery. A waiting period only helps if the part of the system that actually controls the money enforces it."
    ]
  },
  {
    "id": "two-approvals",
    "title": "Give the second signature real authority",
    "parts": [
      "A hybrid design authorizes one event with two independently controlled keys. A classical signature and a post-quantum signature both cover the same canonical event. The verifier checks both against registered identities, sequence, previous state, and network context. If an attacker can forge the classical signature alone, the second check can still stop that event as long as the enforcing layer has no classical-only fallback.",
      [
        0,
        70
      ],
      "For a wallet record or an Orange Grid transaction, the application or the witness network can enforce the rule. Bitcoin base-layer funds remain governed by the script and transaction paths that actually control them. An independently signed approval stored off-chain cannot veto a spend that Bitcoin already considers valid."
    ]
  },
  {
    "id": "proofs",
    "title": "Keep a small commitment and retain the proof",
    "parts": [
      "A post-quantum linked layer can retain signatures, signer bindings, and revocation or rotation history away from Bitcoin’s main transaction stream. A compact commitment connects the event on one layer to evidence on another. This is useful for record histories, Value Blocks, and high-volume Grid payments, where verifying a single event should not require downloading unrelated private data.",
      [
        0,
        38
      ],
      "A verifier needs authenticated algorithm policy, canonical encoding, the right signing keys for the event’s epoch, and continued access to the evidence. A hash on its own tells a reader whether recovered bytes match the commitment. It does not recover lost bytes, establish finality, or resolve competing events."
    ]
  },
  {
    "id": "vault",
    "title": "Build recovery into the spending path",
    "parts": [
      "An opt-in Quantum Vault gives a monitored withdrawal a pending state and a separate recovery path. Bitcoin exposes absolute and relative timelock mechanisms, and P2WSH can commit to a reviewed policy before spending reveals it. A relative delay on the pending output is useful only if the original deposit cannot be spent through a path that bypasses it. Protection has to be designed from the storage output onward.",
      [
        1,
        15
      ],
      [
        1,
        62
      ],
      "Experimental hash-based Bitcoin signatures and proposed network upgrades offer ways to make more of the authorization policy enforceable. Until the relevant checks can be enforced, treat a Satellite’s post-quantum approval as an application or signer requirement. A separate recovery key and a tested safe destination remain important even if the wallet includes better approvals or monitoring."
    ]
  },
  {
    "id": "monitoring",
    "title": "Give independent monitors time to react",
    "parts": [
      "Orange Purse can watch for pending withdrawals through a node or a provider. A Personal Satellite can retain authenticated public evidence, associate a withdrawal with a signed intention, and alert people on a channel independent of the everyday wallet. Monitoring needs to track mempool observations, confirmation, provider outages, and reorgs without assuming that an unconfirmed broadcast is final.",
      [
        2,
        7
      ],
      "Individual wallets can begin with a local monitor and a separate recovery device. Organizations can add independent signers and redundant monitoring. Automatic responses need narrowly scoped, pre-authorized behavior. Keep private recovery material out of a general-purpose notification service."
    ]
  },
  {
    "id": "recovery",
    "title": "Separate consensus rules from fee policy",
    "parts": [
      "The withdrawal delay determines when the ordinary withdrawal is valid under consensus. A fee strategy can help get a valid recovery transaction confirmed, but it cannot guarantee priority. Relative time locks encoded in time units use 512-second granularity. Fee replacement, child-pays-for-parent, and package relay can help get recovery confirmed. A script rule is what makes an ordinary withdrawal invalid before the delay expires.",
      [
        3,
        8
      ],
      [
        3,
        76
      ],
      "Design the wallet and Satellite to agree on the outpoint, safe destination, delay, and pending status. Test what happens when the monitor is offline, a fee spike delays confirmation, or a signer is unavailable. The simulator shows how monitoring assumptions change the time available to respond.",
      [
        3,
        95
      ]
    ]
  },
  {
    "id": "phases",
    "title": "Start with an opt-in Phase 1 prototype",
    "parts": [
      "The proposed vault starts with fresh P2WSH commitments, independent hardened signing roots, local encrypted storage, and monitored recovery. The Testnet4 work should verify the entire spend path and exercise recovery under realistic failures. An independence model can illustrate the value of different signers, but common dependencies can undermine the assumptions behind it.",
      [
        5,
        11
      ],
      "The first phase improves protection under current Bitcoin rules. The next phase migrates toward enforceable post-quantum authorization as the necessary primitives and rules become available. The advanced phase aims for longer-lived resilience, with wallet recovery, migration, and monitoring built to evolve without putting all authority on one device.",
      [
        5,
        4
      ]
    ]
  }
];
