window.publicationSocial = {
  "slug": "assess-bitcoin-resilience",
  "theme": "resilience",
  "cards": [
    {
      "topic": "Bitcoin output types",
      "title": [
        "When does a",
        "key become visible?"
      ],
      "detail": "Choose outputs according to what they publish while funds are still unspent, and check where earlier spends revealed a key.",
      "diagram": {
        "type": "compare",
        "items": [
          [
            "Taproot output",
            "Key visible",
            "The output commits to a tweaked public key."
          ],
          [
            "Fresh P2WSH",
            "Script hidden",
            "The output commits to a script hash."
          ]
        ]
      }
    },
    {
      "topic": "Independent signing",
      "title": [
        "Plan for a lost",
        "signing device."
      ],
      "detail": "Independent roots and backups matter in both setups. The signature threshold determines which losses the wallet can tolerate.",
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
      "topic": "Exposure reduction model",
      "title": [
        "How much can",
        "migration change?"
      ],
      "detail": "In this illustrative model, reducing operational exposure changes the share of all BTC with public keys already exposed.",
      "diagram": {
        "type": "bars",
        "items": [
          [
            "No operational improvement",
            35.4,
            "35.4%"
          ],
          [
            "75% of operational exposure removed",
            16.05,
            "16.1%"
          ],
          [
            "All modeled operational exposure removed",
            9.6,
            "9.6%"
          ]
        ]
      }
    }
  ]
};
