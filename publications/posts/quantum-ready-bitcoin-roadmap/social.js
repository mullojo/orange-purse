window.publicationSocial = {
  "slug": "quantum-ready-bitcoin-roadmap",
  "theme": "roadmap",
  "cards": [
    {
      "topic": "Bitcoin upgrade roadmap",
      "title": [
        "Wallets can start",
        "before Bitcoin."
      ],
      "detail": "Reduce key exposure in wallets now. Follow consensus proposals for new output types and post-quantum spending rules.",
      "diagram": {
        "type": "flow",
        "items": [
          [
            "Wallet",
            "Use fresh keys"
          ],
          [
            "Protocol",
            "Test proposals"
          ],
          [
            "Migration",
            "Move funds safely"
          ]
        ]
      }
    },
    {
      "topic": "Recovery design",
      "title": [
        "What do 24 words",
        "actually buy?"
      ],
      "detail": "More seed entropy strengthens the recovery secret. The signature scheme has its own security properties.",
      "diagram": {
        "type": "compare",
        "items": [
          [
            "12 BIP39 words",
            "128 bits",
            "Initial entropy"
          ],
          [
            "24 BIP39 words",
            "256 bits",
            "Initial entropy"
          ]
        ]
      }
    },
    {
      "topic": "Orange Frame",
      "title": [
        "One toolkit.",
        "Four projects."
      ],
      "detail": "A versioned crypto toolkit gives each Orange Frame project a clear place to adopt and test upgrades.",
      "diagram": {
        "type": "matrix",
        "items": [
          [
            "People",
            "Rotate identity keys"
          ],
          [
            "Value Blocks",
            "Verify contributions"
          ],
          [
            "Orange Purse",
            "Recover the wallet"
          ],
          [
            "Bubbles",
            "Encrypt discussions"
          ]
        ],
        "icons": [
          "Fingerprint",
          "Blocks",
          "WalletCards",
          "MessagesSquare"
        ]
      }
    }
  ]
};
