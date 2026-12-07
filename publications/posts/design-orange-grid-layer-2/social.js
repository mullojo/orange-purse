window.publicationSocial = {
  "slug": "design-orange-grid-layer-2",
  "theme": "grid",
  "cards": [
    {
      "topic": "Orange Grid · Layer 2 design",
      "title": [
        "Make payments.",
        "Settle in batches."
      ],
      "detail": "Orange Grid proposes browser-local payments with independent witnesses and a bridge for deposits and withdrawals.",
      "diagram": {
        "type": "pathway",
        "items": [],
        "icons": [
          "Wallet",
          "Network",
          "Bitcoin"
        ]
      }
    },
    {
      "topic": "A portable payment receipt",
      "title": [
        "Three records",
        "tell the story."
      ],
      "detail": "Each record links to the one before it. Together they show what the payer offered and what the recipient accepted.",
      "diagram": {
        "type": "sequence",
        "items": [
          [
            "Offer",
            "Payer names the amount and recipient."
          ],
          [
            "Claim",
            "Recipient accepts that offer."
          ],
          [
            "Confirm",
            "Payer signs the matching claim."
          ]
        ],
        "icons": [
          "Send",
          "Inbox",
          "FileCheck"
        ]
      }
    },
    {
      "topic": "Witness finality",
      "title": [
        "Who decides",
        "which spend counts?"
      ],
      "detail": "Witnesses check that funds are unspent and agree on one result when competing payments try to use the same funds.",
      "diagram": {
        "type": "tiles",
        "items": [
          [
            "Check the spend",
            "Verify who signed and which funds it uses."
          ],
          [
            "Agree on one result",
            "Issue a receipt for the accepted spend."
          ]
        ],
        "icons": [
          "ListChecks",
          "ShieldCheck"
        ]
      }
    },
    {
      "topic": "Deposits and withdrawals",
      "title": [
        "Batch settlement",
        "on Bitcoin."
      ],
      "detail": "The proposed bridge lets payments circulate on the Grid while Bitcoin handles deposits and batched withdrawals.",
      "diagram": {
        "type": "rows",
        "items": [
          [
            "Deposit",
            "Credit Grid funds after Bitcoin confirmation."
          ],
          [
            "Pay on the Grid",
            "Use receipts and witness finality."
          ],
          [
            "Redeem",
            "Batch withdrawals under the reserve policy."
          ]
        ],
        "icons": [
          "ArrowDownToLine",
          "Repeat2",
          "Layers3"
        ]
      }
    },
    {
      "topic": "The first prototype",
      "title": [
        "Start small.",
        "Test the hard part."
      ],
      "detail": "Use simulated payments to see how independent witnesses handle conflicting spends, then test the bridge on Testnet4.",
      "diagram": {
        "type": "sequence",
        "items": [
          [
            "Sign",
            "Use a browser-local wallet."
          ],
          [
            "Disagree",
            "Try two competing spends."
          ],
          [
            "Settle",
            "Test deposits and exits."
          ]
        ],
        "icons": [
          "Wallet",
          "Split",
          "FlaskConical"
        ]
      }
    }
  ]
};
