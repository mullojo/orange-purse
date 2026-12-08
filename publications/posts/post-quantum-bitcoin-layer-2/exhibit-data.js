window.quantumExhibitData = {
  "profile": [
    [
      "Transaction signatures",
      "ML-DSA-87 + SLH-DSA",
      "Q3"
    ],
    [
      "Encryption & key establishment",
      "ML-KEM-1024 + AES-256",
      "Q3"
    ],
    [
      "Record integrity",
      "SHA-512 · Merkle trees",
      "Q3"
    ],
    [
      "Bitcoin anchoring",
      "SHA-256 · Bitcoin inclusion proofs",
      "Q3"
    ],
    [
      "State validity proofs",
      "PQ-parameterized STARKs",
      "Q3"
    ],
    [
      "Bitcoin custody",
      "Fresh P2WSH vaults",
      "Q1"
    ],
    [
      "Recovery & migration",
      "PQ backups · classical BTC recovery",
      "Q1"
    ],
    [
      "Bitcoin withdrawals",
      "Existing Bitcoin spending rules",
      "Q1"
    ]
  ],
  "directory": [
    [
      "Hashing",
      "SHA-256 · SHA-512 · SHA3-512",
      "Q3"
    ],
    [
      "Digital signatures",
      "Schnorr · Ed25519 · ML-DSA · Falcon · SLH-DSA",
      "Q0",
      "Q3"
    ],
    [
      "Key establishment",
      "X25519 · ML-KEM-768",
      "Q0",
      "Q3"
    ],
    [
      "Randomness and encoding",
      "Secure randomness · Hex · Base58 · Base64",
      "N/A"
    ],
    [
      "Encryption",
      "AES-256-GCM · XChaCha20-Poly1305",
      "Q3"
    ],
    [
      "Key derivation",
      "HKDF-SHA-256 · Argon2id (conditional)",
      "Q3"
    ],
    [
      "Merkle proofs",
      "SHA-256 · Merkle inclusion proofs",
      "Q3"
    ],
    [
      "Signed batches",
      "ML-DSA-65 · Merkle trees",
      "Q3"
    ],
    [
      "Hybrid cryptography",
      "ML-KEM-768 · X-Wing",
      "Q3"
    ],
    [
      "Signed records",
      "Orange Grid · ML-DSA-65 · SHA-256",
      "Q3"
    ],
    [
      "Key rotation",
      "Ed25519 → ML-DSA-65 migration",
      "Q0",
      "Q2",
      "Q3"
    ],
    [
      "Bitcoin backups and recovery",
      "Planned · Bitcoin keys · encrypted recovery",
      "Q1*",
      "Q2*"
    ]
  ],
  "ecosystem": [
    [
      "QRL 1.x",
      "Native monetary network · Live since 2018",
      "Q4*",
      "XMSS, hash-based consensus components",
      "Remaining assessment: Recovery, state management and system-wide assurance"
    ],
    [
      "Mochimo",
      "Native monetary network · Live since 2018",
      "Q4*",
      "WOTS+",
      "Remaining assessment: Independent end-to-end assurance"
    ],
    [
      "Abelian",
      "Private monetary network · Live",
      "Q4*",
      "Lattice-based cryptography",
      "Remaining assessment: Complete protocol and dependency review"
    ],
    [
      "IBM z16",
      "Firmware trust chain · Live since 2022",
      "Q4*",
      "Hybrid PQ firmware signatures",
      "Remaining assessment: Full lifecycle and independent assurance"
    ],
    [
      "Cloudflare",
      "Configured edge-to-origin channel · Available in 2026",
      "Q4*",
      "ML-KEM, ML-DSA, TLS",
      "Remaining assessment: Complete certificate chain and operational configuration"
    ],
    [
      "Cisco IOS XE 26.2",
      "Configured site-to-site VPN · Available in 2026",
      "Q4*",
      "ML-KEM, ML-DSA",
      "Remaining assessment: PKI, management and firmware dependencies"
    ],
    [
      "Rosenpass",
      "Configured secure network channel · Open-source implementation",
      "Q4*",
      "McEliece, Kyber, WireGuard",
      "Remaining assessment: Full computational analysis and deployment review"
    ],
    [
      "Algorand",
      "Accounts and state proofs · Live",
      "Q3",
      "Falcon",
      "Remaining assessment: Classical consensus dependencies"
    ],
    [
      "Apple iMessage",
      "Message confidentiality · Live",
      "Q3",
      "PQ3, Kyber",
      "Remaining assessment: Classical device authentication"
    ],
    [
      "Signal",
      "Message confidentiality · Live rollout",
      "Q3",
      "PQXDH, SPQR, ML-KEM",
      "Remaining assessment: Classical authentication in documented PQXDH"
    ],
    [
      "Tuta",
      "Email confidentiality · Live",
      "Q3",
      "Kyber, X25519",
      "Remaining assessment: Complete lifecycle and authentication assurance"
    ],
    [
      "SimpleX",
      "Direct message confidentiality · Live",
      "Q3",
      "PQ hybrid ratchet",
      "Remaining assessment: System-wide coverage"
    ],
    [
      "OpenSSH",
      "Key establishment · Live",
      "Q3",
      "ML-KEM, X25519",
      "Remaining assessment: End-to-end authentication deployment"
    ]
  ],
  "requirements": [
    {
      "label": "Q4 — End-to-end architecture",
      "items": [
        "Quantum-resistant identity and authentication",
        "Quantum-resistant confidentiality and integrity",
        "Quantum-resistant authorization and key establishment",
        "Secure backup, recovery and key lifecycle",
        "Secure dependencies and software trust chain",
        "No vulnerable fallback or bypass paths",
        "Complete composition and threat-model evaluation"
      ]
    },
    {
      "label": "Q5 — Hardened architecture",
      "items": [
        "Conservative security margins",
        "Appropriate independent defenses",
        "Crypto-agility and tested algorithm migration",
        "Independent architecture and implementation review",
        "Continuous security assurance"
      ]
    }
  ]
};
