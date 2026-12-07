window.publicationSocial = {
  "slug": "graphql-satellite-privacy-design",
  "theme": "privacy",
  "cards": [
    {
      "topic": "Selective disclosure",
      "title": [
        "What should a",
        "profile card fetch?"
      ],
      "detail": "Return the fields needed for the screen. Fetch private fields only when the request is authorized.",
      "diagram": {
        "type": "matrix",
        "items": [
          [
            "Display name",
            "Requested"
          ],
          [
            "Avatar",
            "Requested"
          ],
          [
            "Birth data",
            "Separate permission"
          ],
          [
            "Private contacts",
            "Separate permission"
          ]
        ],
        "icons": [
          "ContactRound",
          "Image",
          "CalendarDays",
          "LockKeyhole"
        ]
      }
    },
    {
      "topic": "Worker architecture",
      "title": [
        "Start with",
        "GraphQL.js."
      ],
      "detail": "Share schema, resolvers, and field policies across a Worker, local storage, and authenticated peer transport.",
      "diagram": {
        "type": "flow",
        "items": [
          [
            "Select",
            "Parse the fields"
          ],
          [
            "Authorize",
            "Check field scope"
          ],
          [
            "Fetch",
            "Read what is needed"
          ]
        ]
      }
    },
    {
      "topic": "Orange Grid receipts",
      "title": [
        "Load history.",
        "Verify on demand."
      ],
      "detail": "A payment list needs four small fields. The full receipt becomes useful when a payment is opened or verified.",
      "diagram": {
        "type": "compare",
        "items": [
          [
            "Payment list",
            "Summary",
            "Amount, ID, timestamp, and status."
          ],
          [
            "Receipt view",
            "Evidence",
            "Signed offer, claim, confirmation, and proof."
          ]
        ]
      }
    }
  ]
};
