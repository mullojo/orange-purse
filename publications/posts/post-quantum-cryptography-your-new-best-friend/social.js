window.publicationSocial = {
  "slug": "post-quantum-cryptography-your-new-best-friend",
  "theme": "crypto",
  "cards": [
    {
      "topic": "Quantum-resistant security tools",
      "title": [
        "Match the tool",
        "to the job."
      ],
      "detail": "Cryptography helps devices agree on a secret, prove who approved something, or keep a record private. Each tool has a different job.",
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
      "topic": "Digital signature sizes",
      "title": [
        "How much space",
        "does a signature use?"
      ],
      "detail": "A digital signature is a small proof of who approved a record. Newer quantum-resistant methods can produce bigger proofs, which wallets need to store and send.",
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
      "topic": "Storage for Orange Grid",
      "title": [
        "What would a day",
        "of signatures take?"
      ],
      "detail": "At 100,000 payments a day, saving three ML-DSA-65 signatures per payment would use about 1 GB daily, before any other payment data.",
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
