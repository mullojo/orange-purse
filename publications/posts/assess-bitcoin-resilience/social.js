window.publicationSocial = {
  "slug": "assess-bitcoin-resilience",
  "theme": "resilience",
  "cards": [
    {
      "topic": "Assess Bitcoin resilience",
      "title": [
        "When does your",
        "key become visible?"
      ],
      "detail": "Some Bitcoin outputs publish a public key up front. Others can keep it hidden until spending reveals it.",
      "diagram": {
        "type": "orbit",
        "items": [],
        "icons": [
          "Search",
          "EyeOff",
          "KeyRound"
        ]
      }
    },
    {
      "topic": "Address reuse",
      "title": [
        "One spend can",
        "expose the rest."
      ],
      "detail": "If two payments share an address, spending one can reveal the public key controlling the other.",
      "diagram": {
        "type": "sequence",
        "items": [
          [
            "Receive twice",
            "Two deposits use one address."
          ],
          [
            "Spend one",
            "The spend can reveal the public key."
          ],
          [
            "Check the rest",
            "The other deposit still uses that key."
          ]
        ],
        "icons": [
          "Inbox",
          "Send",
          "Eye"
        ]
      }
    },
    {
      "topic": "Independent multisig",
      "title": [
        "Plan for a",
        "missing signer."
      ],
      "detail": "Separate signing roots, devices, and backups so one failure is less likely to affect multiple signers.",
      "diagram": {
        "type": "tiles",
        "items": [
          [
            "2 of 2",
            "Both signers are required. Losing one can lock the funds."
          ],
          [
            "2 of 3",
            "Two signatures can still authorize after one loss."
          ]
        ],
        "icons": [
          "KeyRound",
          "ShieldCheck"
        ]
      }
    },
    {
      "topic": "Exposure and custody",
      "title": [
        "Look past the",
        "wallet label."
      ],
      "detail": "An exposure estimate is only as good as its evidence. Look at the actual output type and how the keys are used.",
      "diagram": {
        "type": "rows",
        "items": [
          [
            "Output type",
            "Check what it publishes before spending."
          ],
          [
            "Key reuse",
            "Check what remains under a revealed key."
          ],
          [
            "Custody",
            "Check how signing authority is shared."
          ]
        ],
        "icons": [
          "FileSearch",
          "Repeat2",
          "Network"
        ]
      }
    },
    {
      "topic": "What wallets can do now",
      "title": [
        "Give keys a",
        "fresh start."
      ],
      "detail": "Wallets can reduce avoidable exposure today by using fresh addresses and tracking what happens to old keys.",
      "diagram": {
        "type": "sequence",
        "items": [
          [
            "Receive fresh",
            "Issue a new address for payments."
          ],
          [
            "Group spends",
            "Spend known funds that share a key."
          ],
          [
            "Track old keys",
            "Watch retired addresses for late deposits."
          ]
        ],
        "icons": [
          "QrCode",
          "Layers3",
          "ListChecks"
        ]
      }
    }
  ]
};
