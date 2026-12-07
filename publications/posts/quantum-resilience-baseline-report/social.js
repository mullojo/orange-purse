window.publicationSocial = {
  "slug": "quantum-resilience-baseline-report",
  "theme": "baseline",
  "cards": [
    {
      "topic": "Exposure-aware selection",
      "title": [
        "Spend siblings.",
        "Retire the key."
      ],
      "detail": "The prototype groups known outputs by signing key. Spending them together avoids leaving a known sibling funded under the revealed key.",
      "diagram": {
        "type": "illustration",
        "items": [
          "keys",
          "Retired key → fresh change key"
        ]
      }
    },
    {
      "topic": "Encrypted wallet storage",
      "title": [
        "Two routes",
        "back to the vault."
      ],
      "detail": "The passkey and recovery passphrase can each unwrap the same vault key. Rehearse recovery on a separate device.",
      "diagram": {
        "type": "illustration",
        "items": [
          "vault",
          "Passkey or recovery passphrase"
        ]
      }
    },
    {
      "topic": "From code to evidence",
      "title": [
        "Show what recovery",
        "looks like."
      ],
      "detail": "Phase 1 validation calls for a public Testnet4 rehearsal with receipts, fresh change, and proof that backup recovery works.",
      "diagram": {
        "type": "matrix",
        "items": [
          [
            "Receive",
            "Use a fresh address"
          ],
          [
            "Spend",
            "Verify sibling selection"
          ],
          [
            "Retire",
            "Track disclosed keys"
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
