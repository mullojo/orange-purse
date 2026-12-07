window.publicationSocial = {
  "slug": "graphql-satellite-privacy-design",
  "theme": "privacy",
  "cards": [
    {
      "topic": "GraphQL Satellite privacy",
      "title": [
        "Ask for less.",
        "Share less."
      ],
      "detail": "A profile preview needs a name and avatar. A Satellite can send those fields while keeping private details separate.",
      "diagram": {
        "type": "orbit",
        "items": [],
        "icons": [
          "Satellite",
          "Image",
          "LockKeyhole"
        ]
      }
    },
    {
      "topic": "Field-level authorization",
      "title": [
        "Check permission",
        "before fetching."
      ],
      "detail": "Give protected fields their own access rules. Apply those rules even when a request renames or nests a field.",
      "diagram": {
        "type": "sequence",
        "items": [
          [
            "Identify",
            "Authenticate the caller."
          ],
          [
            "Authorize",
            "Check the grant for the field."
          ],
          [
            "Retrieve",
            "Fetch the permitted data."
          ]
        ],
        "icons": [
          "UserRound",
          "ShieldCheck",
          "Database"
        ]
      }
    },
    {
      "topic": "Storage layout",
      "title": [
        "Smaller replies.",
        "Fewer reads."
      ],
      "detail": "GraphQL can trim a response. Storing fields separately can also save storage reads when only a few fields are requested.",
      "diagram": {
        "type": "tiles",
        "items": [
          [
            "Whole record",
            "Load the full object before picking fields."
          ],
          [
            "Separate objects",
            "Load only the selected parts."
          ]
        ],
        "icons": [
          "FileJson",
          "Boxes"
        ]
      }
    },
    {
      "topic": "Orange Grid receipts",
      "title": [
        "Show the summary.",
        "Fetch proof on tap."
      ],
      "detail": "A payment list can stay small while full signed evidence is available when an authorized user opens a receipt.",
      "diagram": {
        "type": "tiles",
        "items": [
          [
            "In the list",
            "Show amount, time, and status."
          ],
          [
            "In the receipt",
            "Load signatures and verification proof."
          ]
        ],
        "icons": [
          "List",
          "FileCheck"
        ]
      }
    },
    {
      "topic": "Prototype and measure",
      "title": [
        "Measure where",
        "the savings are."
      ],
      "detail": "Compare whole records, filtered replies, and selective reads on the same dataset to see where costs change.",
      "diagram": {
        "type": "rows",
        "items": [
          [
            "Network",
            "Count the bytes sent to the browser."
          ],
          [
            "Storage",
            "Count the objects read for each request."
          ],
          [
            "Runtime",
            "Compare latency, CPU, and memory."
          ]
        ],
        "icons": [
          "ArrowDownUp",
          "Database",
          "Timer"
        ]
      }
    }
  ]
};
