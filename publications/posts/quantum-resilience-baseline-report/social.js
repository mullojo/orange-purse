window.publicationSocial = {
  "slug": "quantum-resilience-baseline-report",
  "theme": "baseline",
  "cards": [
    {
      "topic": "Safer Bitcoin change",
      "title": [
        "Spend coins that",
        "share a key together."
      ],
      "detail": "Spending one coin can reveal its public key. The test wallet groups coins that share a key and sends any change to a fresh address.",
      "diagram": {
        "type": "illustration",
        "items": [
          "keys",
          "Old key retired. Change gets a new key."
        ]
      }
    },
    {
      "topic": "Getting back into a wallet",
      "title": [
        "Two ways back",
        "into the vault."
      ],
      "detail": "Open the encrypted wallet with a passkey or a recovery passphrase. Practice the recovery route on another device before you need it.",
      "diagram": {
        "type": "illustration",
        "items": [
          "vault",
          "Passkey or recovery passphrase"
        ]
      }
    },
    {
      "topic": "A public wallet test",
      "title": [
        "Show what recovery",
        "looks like."
      ],
      "detail": "Testnet4 is a practice Bitcoin network. Use it to show that a wallet can receive, pay, use fresh change, and recover from a backup.",
      "diagram": {
        "type": "matrix",
        "items": [
          [
            "Receive",
            "Create a fresh address"
          ],
          [
            "Spend",
            "Group coins by key"
          ],
          [
            "Retire",
            "Stop reusing the old key"
          ],
          [
            "Restore",
            "Recover from backup"
          ]
        ],
        "icons": [
          "QrCode",
          "Layers3",
          "KeyRound",
          "RotateCcw"
        ]
      }
    }
  ]
};
