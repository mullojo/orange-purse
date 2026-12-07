window.publicationSocial = {
  "slug": "hybrid-post-quantum-cryptography",
  "theme": "hybrid",
  "cards": [
    {
      "topic": "Two approvals for one action",
      "title": [
        "Give both signatures",
        "a say."
      ],
      "detail": "Require two proofs before approving a payment or record change. One uses today’s signing method. The other uses a method designed for quantum resistance.",
      "diagram": {
        "type": "matrix",
        "items": [
          [
            "Both approvals",
            "Accept under the policy"
          ],
          [
            "Current method only",
            "Needs quantum-resistant approval"
          ],
          [
            "Quantum-resistant only",
            "Needs approval using today’s method"
          ],
          [
            "Neither",
            "Wait for both approvals"
          ]
        ]
      }
    },
    {
      "topic": "Verifiable payment records",
      "title": [
        "Keep the receipt.",
        "Save its fingerprint."
      ],
      "detail": "Save a short fingerprint of the signed receipt. Later, anyone with the receipt can check that it matches what was recorded.",
      "diagram": {
        "type": "flow",
        "items": [
          [
            "Sign",
            "Approve one action"
          ],
          [
            "Record",
            "Store its fingerprint"
          ],
          [
            "Check",
            "Compare the receipt"
          ]
        ]
      }
    },
    {
      "topic": "Monitored Bitcoin vaults",
      "title": [
        "Give recovery",
        "time to work."
      ],
      "detail": "A delayed withdrawal gives a separate recovery signer time to respond. Test the full process, including what happens if the alert service goes offline.",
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
