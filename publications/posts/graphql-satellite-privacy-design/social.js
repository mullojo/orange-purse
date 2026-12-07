window.publicationSocial = {
  "slug": "graphql-satellite-privacy-design",
  "theme": "privacy",
  "cards": [
    {
      "topic": "Personal data privacy",
      "title": [
        "What should a",
        "profile card fetch?"
      ],
      "detail": "A profile card needs a name and photo. Leave private fields in storage unless a person asks for them and has permission to see them.",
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
      "topic": "Requesting only the data needed",
      "title": [
        "Ask for just",
        "the fields you need."
      ],
      "detail": "GraphQL lets an app name the fields it wants. A small service can check permission before reading each private field from storage.",
      "diagram": {
        "type": "flow",
        "items": [
          [
            "Choose",
            "Name the fields"
          ],
          [
            "Check",
            "Verify permission"
          ],
          [
            "Read",
            "Fetch those fields"
          ]
        ]
      }
    },
    {
      "topic": "Payment history privacy",
      "title": [
        "Show the history.",
        "Load proof on demand."
      ],
      "detail": "A wallet can show the amount and status first, then fetch the signed receipt when someone opens a payment to check it.",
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
