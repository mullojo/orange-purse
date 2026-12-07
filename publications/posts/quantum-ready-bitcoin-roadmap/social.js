window.publicationSocial = {
  "slug": "quantum-ready-bitcoin-roadmap",
  "theme": "roadmap",
  "cards": [
    {
      "topic": "Quantum Ready Bitcoin Roadmap",
      "title": [
        "One future.",
        "Two upgrade paths."
      ],
      "detail": "Wallets can improve addresses, keys, and backups now. Bitcoin needs network-wide adoption to verify new kinds of signatures.",
      "diagram": {
        "type": "pathway",
        "items": [],
        "icons": [
          "Wallet",
          "Milestone",
          "Bitcoin"
        ]
      }
    },
    {
      "topic": "Where upgrades happen",
      "title": [
        "Build now.",
        "Prepare to migrate."
      ],
      "detail": "The roadmap gives wallet teams work they can test today and tracks the protocol research needed for future Bitcoin spending.",
      "diagram": {
        "type": "tiles",
        "items": [
          [
            "Wallets today",
            "Use fresh addresses and test restores."
          ],
          [
            "Bitcoin proposals",
            "Explore key concealment and new signatures."
          ]
        ],
        "icons": [
          "Wallet",
          "Network"
        ]
      }
    },
    {
      "topic": "A shared crypto profile",
      "title": [
        "Make upgrades",
        "explicit."
      ],
      "detail": "Version the toolkit so a signing upgrade can be tested without unexpectedly changing how old backups are unlocked.",
      "diagram": {
        "type": "rows",
        "items": [
          [
            "Identify the version",
            "Name each algorithm and its purpose."
          ],
          [
            "Separate the jobs",
            "Keep signing and recovery distinct."
          ],
          [
            "Verify interoperability",
            "Run shared test vectors before deployment."
          ]
        ],
        "icons": [
          "Tags",
          "KeyRound",
          "TestTube"
        ]
      }
    },
    {
      "topic": "Upgrade the systems separately",
      "title": [
        "Keep each layer",
        "ready to evolve."
      ],
      "detail": "Orange Purse, Orange Grid, and New Web can share tools while setting their own authorization and recovery rules.",
      "diagram": {
        "type": "rows",
        "items": [
          [
            "Orange Purse",
            "Test migration from older wallet backups."
          ],
          [
            "Orange Grid",
            "Upgrade payment authorization and peer sessions."
          ],
          [
            "New Web",
            "Keep identities stable while keys rotate."
          ]
        ],
        "icons": [
          "Wallet",
          "Network",
          "Globe"
        ]
      }
    },
    {
      "topic": "A public starting point",
      "title": [
        "Prove the",
        "migration path."
      ],
      "detail": "Use the original Orange Purse prototype to check that users can keep access as vault and wallet profiles evolve.",
      "diagram": {
        "type": "sequence",
        "items": [
          [
            "Export",
            "Save a recovery backup."
          ],
          [
            "Restore",
            "Check old and new backup formats."
          ],
          [
            "Publish",
            "Share tests others can repeat."
          ]
        ],
        "icons": [
          "Archive",
          "RotateCcw",
          "BookOpenCheck"
        ]
      }
    }
  ]
};
