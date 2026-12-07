window.publicationSocial = {
  "slug": "design-orange-grid-layer-2",
  "theme": "grid",
  "cards": [
    {
      "topic": "How a Grid payment works",
      "title": [
        "Three messages.",
        "One receipt."
      ],
      "detail": "Orange Grid is a proposed Bitcoin payment network. The sender offers a payment, the receiver claims it, and the sender confirms the claim.",
      "diagram": {
        "type": "flow",
        "items": [
          [
            "Offer",
            "Sender proposes"
          ],
          [
            "Claim",
            "Receiver accepts"
          ],
          [
            "Confirm",
            "Sender confirms"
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
      "topic": "Preventing duplicate payments",
      "title": [
        "What decides which",
        "payment goes through?"
      ],
      "detail": "If two payments try to spend the same funds, independent participants agree which one counts. In this proposal, five out of seven must agree.",
      "diagram": {
        "type": "focus",
        "items": [
          "5 of 7",
          "Proposed agreement rule",
          "Five participants agree on one spend.",
          "Peers can check the signed decision."
        ],
        "icons": [
          "Network"
        ]
      }
    },
    {
      "topic": "How Orange Grid uses Bitcoin",
      "title": [
        "1,000 payments.",
        "Two entries on Bitcoin?"
      ],
      "detail": "In this simplified example, people make 1,000 payments on Orange Grid. Bitcoin records the initial deposit and the final withdrawal.",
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
