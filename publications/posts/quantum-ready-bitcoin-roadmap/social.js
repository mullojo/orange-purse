window.publicationSocial = {
  "slug": "quantum-ready-bitcoin-roadmap",
  "theme": "roadmap",
  "cards": [
    {
      "topic": "Preparing Bitcoin wallets",
      "title": [
        "Wallets can",
        "prepare now."
      ],
      "detail": "A wallet can use a fresh address for each payment today. Changing the kinds of signatures Bitcoin accepts takes a network-wide upgrade.",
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
      "topic": "Wallet backups",
      "title": [
        "What do 24 words",
        "actually buy?"
      ],
      "detail": "The words encode the secret that restores a wallet. A longer random backup is harder to guess. Bitcoin still checks the same kind of signature.",
      "diagram": {
        "type": "compare",
        "items": [
          [
            "12 backup words",
            "128 bits",
            "Randomness in the backup"
          ],
          [
            "24 backup words",
            "256 bits",
            "Randomness in the backup"
          ]
        ]
      }
    },
    {
      "topic": "Orange Frame collaboration",
      "title": [
        "One security toolkit.",
        "Four projects."
      ],
      "detail": "Orange Frame brings together identity, contribution records, payments, and discussion. Shared tools help all four projects upgrade as standards change.",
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
            "Hold and send Bitcoin"
          ],
          [
            "Bubbles chat",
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
