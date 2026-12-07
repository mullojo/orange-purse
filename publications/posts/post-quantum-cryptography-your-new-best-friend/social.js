window.publicationSocial = {
  "slug": "post-quantum-cryptography-your-new-best-friend",
  "theme": "crypto",
  "cards": [
    {
      "topic": "A practical crypto toolkit",
      "title": [
        "Match the tool",
        "to the job."
      ],
      "detail": "Post-quantum standards cover several distinct tasks. Picking by purpose makes migrations easier to review.",
      "diagram": {
        "type": "matrix",
        "items": [
          [
            "ML-KEM",
            "Establish a shared key"
          ],
          [
            "ML-DSA",
            "Sign and verify records"
          ],
          [
            "SLH-DSA",
            "Hash-based signatures"
          ],
          [
            "XChaCha20-Poly1305",
            "Encrypt local data"
          ]
        ],
        "icons": [
          "KeyRound",
          "Signature",
          "Fingerprint",
          "LockKeyhole"
        ]
      }
    },
    {
      "topic": "Signature sizing",
      "title": [
        "How big is a",
        "signature?"
      ],
      "detail": "Raw signature bytes vary by algorithm. Choosing how to store and retrieve evidence matters as much as the primitive.",
      "diagram": {
        "type": "bars",
        "items": [
          [
            "Ed25519",
            64,
            "64 B"
          ],
          [
            "ML-DSA-44",
            2420,
            "2,420 B"
          ],
          [
            "ML-DSA-65",
            3309,
            "3,309 B"
          ],
          [
            "SLH-DSA-128s",
            7856,
            "7,856 B"
          ]
        ]
      }
    },
    {
      "topic": "Sizing a payment network",
      "title": [
        "What does a day",
        "of signatures weigh?"
      ],
      "detail": "At 100,000 transactions a day, three ML-DSA-65 signatures per transaction add about 0.993 GB of raw signature data.",
      "diagram": {
        "type": "focus",
        "items": [
          "0.99 GB",
          "Illustrative daily total",
          "Three signatures per transaction.",
          "Keys and other payloads are separate."
        ]
      }
    }
  ]
};
