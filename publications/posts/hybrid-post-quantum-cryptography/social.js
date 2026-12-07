window.publicationSocial = {
  "slug": "hybrid-post-quantum-cryptography",
  "theme": "hybrid",
  "cards": [
    {
      "topic": "Hybrid authorization",
      "title": [
        "Give both signatures",
        "a say."
      ],
      "detail": "A verifier can require independent classical and post-quantum approvals of the same event before accepting it.",
      "diagram": {
        "type": "matrix",
        "items": [
          [
            "Both approvals",
            "Accept under the policy"
          ],
          [
            "Classical only",
            "Needs PQ approval"
          ],
          [
            "PQ only",
            "Needs classical approval"
          ],
          [
            "Neither",
            "Wait for both approvals"
          ]
        ]
      }
    },
    {
      "topic": "Linked evidence",
      "title": [
        "Keep the receipt.",
        "Anchor the evidence."
      ],
      "detail": "A compact commitment can link to a larger proof. Keep the proof retrievable and bind it to the right keys and event.",
      "diagram": {
        "type": "flow",
        "items": [
          [
            "Authorize",
            "Sign one event"
          ],
          [
            "Commit",
            "Anchor a hash"
          ],
          [
            "Verify",
            "Fetch full proof"
          ]
        ]
      }
    },
    {
      "topic": "Monitored vaults",
      "title": [
        "Rehearse the",
        "recovery window."
      ],
      "detail": "A useful drill covers the full spend path, a separate recovery signer, and what happens when monitoring goes offline.",
      "diagram": {
        "type": "flow",
        "items": [
          [
            "Detect",
            "See a withdrawal"
          ],
          [
            "Check",
            "Verify approval"
          ],
          [
            "Recover",
            "Use the safe path"
          ]
        ],
        "icons": [
          "ScanEye",
          "ShieldCheck",
          "RotateCcw"
        ]
      }
    }
  ]
};
