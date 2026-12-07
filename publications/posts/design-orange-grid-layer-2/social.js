window.publicationSocial = {
  "slug": "design-orange-grid-layer-2",
  "theme": "grid",
  "cards": [
    {
      "topic": "Peer payment records",
      "title": [
        "Three messages.",
        "One receipt."
      ],
      "detail": "Each signed record refers to the one before it, so payer and recipient can verify what they agreed to.",
      "diagram": {
        "type": "flow",
        "items": [
          [
            "Offer",
            "Payer proposes"
          ],
          [
            "Claim",
            "Recipient accepts"
          ],
          [
            "Confirm",
            "Payer confirms"
          ]
        ],
        "icons": [
          "Send",
          "HandCoins",
          "BadgeCheck"
        ]
      }
    },
    {
      "topic": "Independent witnesses",
      "title": [
        "Settle a conflict",
        "with a quorum."
      ],
      "detail": "A proposed seven-witness configuration illustrates the difference between a signed claim and a finalized transfer.",
      "diagram": {
        "type": "focus",
        "items": [
          "5 of 7",
          "Illustrative quorum",
          "Witnesses agree on one spend.",
          "Peers can verify a finality receipt."
        ],
        "icons": [
          "Network"
        ]
      }
    },
    {
      "topic": "Bitcoin settlement",
      "title": [
        "1,000 grid payments.",
        "Two on-chain events?"
      ],
      "detail": "In this illustrative cycle, a deposit and a redemption reach Bitcoin while the intervening payments stay on Grid.",
      "diagram": {
        "type": "flow",
        "items": [
          [
            "Deposit",
            "Bitcoin layer"
          ],
          [
            "Pay × 1,000",
            "Orange Grid"
          ],
          [
            "Redeem",
            "Bitcoin layer"
          ]
        ]
      }
    }
  ]
};
