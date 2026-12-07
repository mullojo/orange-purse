window.publicationSocial = {
  "slug": "assess-bitcoin-resilience",
  "theme": "resilience",
  "cards": [
    {
      "topic": "Bitcoin key exposure",
      "title": [
        "When does a",
        "key become visible?"
      ],
      "detail": "Spending can reveal the public key that Bitcoin uses to check signatures. Some address types reveal a public key while the funds are still sitting there.",
      "diagram": {
        "type": "compare",
        "items": [
          [
            "Taproot",
            "Key visible",
            "The output commits to a tweaked public key."
          ],
          [
            "Fresh script-hash address",
            "Script hidden",
            "Bitcoin records a fingerprint of the spending rules."
          ]
        ]
      }
    },
    {
      "topic": "Bitcoin wallet recovery",
      "title": [
        "Plan for a lost",
        "signing device."
      ],
      "detail": "A wallet can require two devices to sign a spend. If it accepts any two of three devices, the owner can still pay after losing one.",
      "diagram": {
        "type": "compare",
        "items": [
          [
            "2-of-2",
            "0 keys",
            "Can be lost while retaining access."
          ],
          [
            "2-of-3",
            "1 key",
            "Can be lost while retaining access."
          ]
        ],
        "icons": [
          "KeyRound",
          "ShieldCheck"
        ]
      }
    },
    {
      "topic": "Bitcoin exposure model",
      "title": [
        "What if wallets",
        "stop reusing keys?"
      ],
      "detail": "This model estimates how much Bitcoin would still sit under visible public keys after wallets fix practices such as address reuse.",
      "diagram": {
        "type": "bars",
        "items": [
          [
            "Exposure before changes",
            35.4,
            "35.4%"
          ],
          [
            "Fix 75% of avoidable exposure",
            16.05,
            "16.1%"
          ],
          [
            "Fix all modeled avoidable exposure",
            9.6,
            "9.6%"
          ]
        ]
      }
    }
  ]
};
