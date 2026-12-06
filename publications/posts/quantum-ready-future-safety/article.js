window.publicationArticle = [
  {
    "id": "tools",
    "title": "The tools already exist",
    "parts": [
      "The most useful reassurance about quantum computing is that preparation is already possible. Large, fault-tolerant quantum computers would threaten the public-key cryptography behind many systems. The engineering work of replacing that cryptography has already begun, and wallet developers have useful work they can do before Bitcoin’s rules change.\n\nNIST finalized ML-KEM, ML-DSA, and SLH-DSA in August 2024. ML-KEM establishes a shared secret for encrypted communications. ML-DSA signs data so recipients can verify who authorized a change. SLH-DSA provides signatures based on hash functions, a different mathematical foundation from the lattices that underpin ML-KEM and ML-DSA. Established symmetric encryption and hash functions still have important jobs in encrypted storage, record commitments, and recovery.",
      [
        0,
        7
      ],
      [
        0,
        8
      ]
    ]
  },
  {
    "id": "bitcoin-today",
    "title": "Bitcoin wallets have room to improve today",
    "parts": [
      "A wallet can avoid reusing keys, reduce how long it leaves balances under revealed public keys, and separate signing and recovery responsibilities. It can make those protections the default by issuing fresh receiving addresses and moving change to a fresh key. Independent backups and tested recovery paths matter just as much when a device is lost or a signer becomes unavailable.\n\nBitcoin’s BIP 360 proposes Pay-to-Merkle-Root. Removing Taproot’s key-path spend would reduce long-lived exposure for outputs that use it and leave room for future script-based protections. It is a proposal. Wallet improvements can proceed while Bitcoin developers evaluate changes that would require network consensus.",
      [
        0,
        13
      ]
    ]
  },
  {
    "id": "phases",
    "title": "Prepare in three manageable phases",
    "parts": [
      "The Orange Purse roadmap gives the team milestones it can test. The first phase focuses on reducing exposure using current Bitcoin rules, adding hybrid authentication where the application can enforce it, and strengthening monitoring and recovery. The migration phase extends post-quantum cryptography across Orange Grid and its settlement dependencies as those upgrades become available. The advanced phase focuses on independent safeguards, adaptable cryptography, and multiple recovery paths.",
      [
        0,
        18
      ],
      "The dates in the roadmap are engineering targets. Each phase should produce something people can examine, whether that’s a wallet flow, an interoperability test, or a working recovery rehearsal."
    ]
  },
  {
    "id": "layers",
    "title": "Use the upgrade to improve everyday security",
    "parts": [
      "Upgrading cryptography gives a team a reason to revisit who controls keys, how systems recover, and how changes are verified. A local-first wallet can keep signing material on the owner’s device. Separate monitors can report suspicious events. A recovery path can survive the loss of the everyday device. Versioned algorithms allow a future upgrade to be planned and tested as its own migration.",
      [
        0,
        22
      ],
      [
        0,
        23
      ]
    ]
  },
  {
    "id": "projects",
    "title": "Three projects show what preparation looks like",
    "parts": [
      "Orange Purse explores familiar wallet experiences backed by quantum-resilient self-custody. Its Testnet4 prototype and migration research give the team a place to test practical workflows. Orange Grid explores peer-to-peer payments with independent witnesses and Bitcoin settlement. New Web extends upgradeable cryptography to identity, private communications, digital records, and economic infrastructure. Each effort can demonstrate a different part of a shared security model.",
      [
        0,
        29
      ]
    ]
  },
  {
    "id": "message",
    "title": "Confidence comes from preparation",
    "parts": [
      "The public case for feeling safer starts with what people can see. Standards are available. Libraries can be tested. Wallet teams can reduce exposure in today’s software and rehearse recovery. Protocol teams can build and review post-quantum payment designs. Anyone following the work can look for those milestones and see what has moved from a proposal to a demonstration.\n\nThe original conversation ends with this draft message for a wider audience.",
      [
        0,
        37
      ]
    ]
  }
];
