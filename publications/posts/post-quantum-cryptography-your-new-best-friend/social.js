window.publicationSocial = {
  "slug": "post-quantum-cryptography-your-new-best-friend",
  "theme": "crypto",
  "cards": [
    {
      "topic": "Post-quantum cryptography",
      "title": [
        "Meet your new",
        "security toolkit."
      ],
      "detail": "Private connections and verified approvals need different tools. Post-quantum standards give builders options for both.",
      "diagram": {
        "type": "orbit",
        "items": [],
        "icons": [
          "ShieldCheck",
          "LockKeyhole",
          "Signature"
        ]
      }
    },
    {
      "topic": "Start with the right primitive",
      "title": [
        "Give each tool",
        "one clear job."
      ],
      "detail": "A shared secret helps two devices communicate privately. A digital signature lets others verify an approval.",
      "diagram": {
        "type": "rows",
        "items": [
          [
            "ML-KEM",
            "Establish a shared secret."
          ],
          [
            "ML-DSA",
            "Sign with a lattice-based scheme."
          ],
          [
            "SLH-DSA",
            "Sign with a hash-based scheme."
          ]
        ],
        "icons": [
          "KeyRound",
          "Signature",
          "Fingerprint"
        ]
      }
    },
    {
      "topic": "Orange Purse and Orange Grid",
      "title": [
        "Start where you",
        "can set the rules."
      ],
      "detail": "Wallet apps and payment systems can adopt new checks in their own workflows. Bitcoin sets the rules for its base layer.",
      "diagram": {
        "type": "tiles",
        "items": [
          [
            "Orange Purse",
            "Strengthen local storage and recovery."
          ],
          [
            "Orange Grid",
            "Design transfers around new signatures."
          ]
        ],
        "icons": [
          "Wallet",
          "Network"
        ]
      }
    },
    {
      "topic": "Signature storage",
      "title": [
        "Bigger proofs.",
        "Smaller receipts."
      ],
      "detail": "The article models nearly 1 GB a day for signatures alone at 100,000 transfers and three ML-DSA-65 signatures each.",
      "diagram": {
        "type": "tiles",
        "items": [
          [
            "Keep lists light",
            "Show amount, time, and status first."
          ],
          [
            "Fetch full proof",
            "Load signed evidence on demand."
          ]
        ],
        "icons": [
          "List",
          "FileCheck"
        ]
      }
    },
    {
      "topic": "From standards to software",
      "title": [
        "Make the next",
        "upgrade easier."
      ],
      "detail": "Give each version of the cryptography profile a name so implementations can agree on what they are using.",
      "diagram": {
        "type": "sequence",
        "items": [
          [
            "Version",
            "Name the algorithms."
          ],
          [
            "Test",
            "Use official test vectors."
          ],
          [
            "Verify",
            "Check that implementations agree."
          ]
        ],
        "icons": [
          "Tags",
          "TestTube",
          "ShieldCheck"
        ]
      }
    }
  ]
};
