window.walletResearchExhibits = {
  "scenarios": [
    [
      "Single fresh deposit",
      "No historical key exposure",
      "Expected: Classify as no known exposure."
    ],
    [
      "Two UTXOs under one key",
      "A payment can reveal a shared signing key",
      "Expected: Prefer whole-group selection within policy constraints."
    ],
    [
      "Previously exposed key",
      "Funds remain under a disclosed key",
      "Expected: Prefer eligible remediation candidates."
    ],
    [
      "Late deposit",
      "Payment arrives after retirement",
      "Expected: Detect funds without making the address eligible for receiving."
    ],
    [
      "Pending sibling",
      "One UTXO in a concealed group is unconfirmed",
      "Expected: Avoid newly exposing the remaining pending balance."
    ],
    [
      "Dust flooding",
      "Repeated tiny deposits to an old address",
      "Expected: Preserve spendability and avoid unnecessary privacy links."
    ],
    [
      "Failed broadcast",
      "Network response fails after signing",
      "Expected: Preserve retirement and reconcile transaction state."
    ],
    [
      "Mempool eviction",
      "Previously broadcast transaction disappears",
      "Expected: Retain evidence of possible key disclosure."
    ],
    [
      "Old encrypted backup",
      "Restored state predates several payments",
      "Expected: Recover observable history and never silently reissue uncertain addresses."
    ],
    [
      "Multiple devices",
      "Concurrent reservations and retirement updates",
      "Expected: No allocation collisions or lost retirement events."
    ],
    [
      "Cross-script key reuse",
      "Same public key controls multiple output types",
      "Expected: Propagate exposure to all relevant spending policies."
    ],
    [
      "Extended public key disclosure",
      "Non-hardened child public keys become derivable",
      "Expected: Account for derivable exposed key material."
    ],
    [
      "Multisig shared keys",
      "A key participates in multiple scripts",
      "Expected: Evaluate exposure according to spending thresholds and paths."
    ],
    [
      "Incomplete chain history",
      "Missing, stale or inconsistent backend results",
      "Expected: Classify uncertainty without claiming concealment."
    ],
    [
      "Fee replacement",
      "RBF requires additional inputs or change adjustment",
      "Expected: Re-evaluate exposure and persist additional retirements."
    ],
    [
      "Blockchain reorganization",
      "Previously confirmed spend is reversed",
      "Expected: Restore appropriate UTXO state without forgetting public-key disclosure."
    ]
  ],
  "milestones": [
    [
      "Weeks 1–2",
      "Research and specification",
      [
        "Review and map the BIP362 specification",
        "Define wallet exposure and retirement records",
        "Complete the funded Basic Orange Purse Testnet4 demonstration",
        "Publish shared security invariants"
      ]
    ],
    [
      "Weeks 3–4",
      "Exposure and coin-selection libraries",
      [
        "Extract reusable JavaScript functions",
        "Implement fee-sensitive group selection",
        "Add privacy constraints and dust policies",
        "Develop deterministic regression fixtures"
      ]
    ],
    [
      "Weeks 5–6",
      "Lifecycle and recovery",
      [
        "Implement append-only retirement events",
        "Develop encrypted automatic backups",
        "Test stale backups and device migration",
        "Test concurrent address reservations"
      ]
    ],
    [
      "Weeks 7–8",
      "Late deposits and remediation",
      [
        "Implement fee-aware remediation planning",
        "Add watch-only monitoring interfaces",
        "Develop one-approval self-transfer UX",
        "Add adversarial and pending-deposit tests"
      ]
    ],
    [
      "Weeks 9–10",
      "Metrics and benchmarking",
      [
        "Build reproducible wallet workload simulations",
        "Compare four or more selection strategies",
        "Measure fees, exposure and privacy trade-offs",
        "Implement public-key exposure visualization"
      ]
    ],
    [
      "Weeks 11–13",
      "Interoperability and review",
      [
        "Invite external wallet developers",
        "Develop BDK or independent implementation adapters",
        "Obtain independent security review",
        "Publish reference implementation and benchmark results"
      ]
    ]
  ]
};
