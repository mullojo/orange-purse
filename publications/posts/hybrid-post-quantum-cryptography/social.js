window.publicationSocial = {
  "slug": "hybrid-post-quantum-cryptography",
  "theme": "hybrid",
  "cards": [
    {
      "topic": "Hybrid post-quantum cryptography",
      "title": [
        "One payment.",
        "Two approvals."
      ],
      "detail": "A hybrid policy asks classical and post-quantum keys to sign the same event. The verifier has to require both.",
      "diagram": {
        "type": "pairedApproval",
        "items": [],
        "icons": [
          "Signature",
          "Fingerprint",
          "ShieldCheck"
        ]
      }
    },
    {
      "topic": "Two checks, one event",
      "title": [
        "Make both",
        "signatures count."
      ],
      "detail": "Independently controlled keys sign the same event. The verifier checks who signed and which payment they approved.",
      "diagram": {
        "type": "tiles",
        "items": [
          [
            "Classical approval",
            "Check the first signature."
          ],
          [
            "Post-quantum approval",
            "Check the second against the same event."
          ]
        ],
        "icons": [
          "Signature",
          "Fingerprint"
        ]
      }
    },
    {
      "topic": "Where the rule applies",
      "title": [
        "Which layer can",
        "enforce the rule?"
      ],
      "detail": "A second signature protects funds only where the system controlling the spend actually checks it.",
      "diagram": {
        "type": "tiles",
        "items": [
          [
            "Apps and Orange Grid",
            "Their verifiers can require both signatures."
          ],
          [
            "Bitcoin base layer",
            "Its spend rules govern deposits and payouts."
          ]
        ],
        "icons": [
          "Network",
          "Bitcoin"
        ]
      }
    },
    {
      "topic": "Opt-in vault design",
      "title": [
        "Give recovery",
        "time to work."
      ],
      "detail": "The proposed vault gives withdrawals a waiting period where the spend policy enforces the delay.",
      "diagram": {
        "type": "sequence",
        "items": [
          [
            "Wait",
            "Put the withdrawal in a pending state."
          ],
          [
            "Alert",
            "Notify through a separate channel."
          ],
          [
            "Recover",
            "Use a separate recovery key."
          ]
        ],
        "icons": [
          "Timer",
          "BellRing",
          "KeyRound"
        ]
      }
    },
    {
      "topic": "Prototype the failure cases",
      "title": [
        "Test recovery",
        "under pressure."
      ],
      "detail": "Testnet4 gives the team a place to rehearse the whole withdrawal and recovery path before relying on the design.",
      "diagram": {
        "type": "rows",
        "items": [
          [
            "Monitor offline",
            "Check how a missed alert is handled."
          ],
          [
            "Fees spike",
            "Check whether recovery still confirms in time."
          ],
          [
            "Signer unavailable",
            "Rehearse recovery with a device missing."
          ]
        ],
        "icons": [
          "WifiOff",
          "Clock3",
          "KeyRound"
        ]
      }
    }
  ]
};
