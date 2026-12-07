window.publicationSocial = {
  slug: 'post-quantum-playground',
  theme: 'playground',
  cards: [
    {
      topic: 'From plan to live browser lab',
      title: ['Try it. Measure it.', 'Open the code.'],
      detail: 'The original plan is now a live browser lab. Change the sample, compare the output, and inspect the JavaScript that ran.',
      diagram: {
        type: 'orbit',
        items: [],
        icons: ['FlaskConical', 'ChartNoAxesColumnIncreasing', 'CodeXml']
      },
      photo: {
        file: 'iridescent-silicon-wafer.jpg',
        creator: 'Laura Ockel',
        provider: 'Unsplash',
        source: 'https://unsplash.com/photos/silicon-wafer-with-iridescent-microchip-grid-qOx9KsvpqcM',
        license: 'https://unsplash.com/license',
        placement: 'below'
      }
    },
    {
      topic: 'Two ways to sign a message',
      title: ['Same job.', 'Different footprint.'],
      detail: 'The live lab compares the raw signatures below. Check their encoded size too, then change the sample and verify again.',
      diagram: {
        type: 'budget',
        maximum: 3309,
        items: [
          ['Bitcoin Schnorr raw signature', 64, '64 bytes'],
          ['ML-DSA-65 raw signature', 3309, '3,309 bytes']
        ]
      }
    },
    {
      topic: 'Selective disclosure with Merkle proofs',
      title: ['Share one field.', 'Prove it belongs.'],
      detail: 'Reveal one field and its sibling hashes. Rebuild the root and compare it with a trusted one, keeping other field values private.',
      diagram: {
        type: 'proof',
        items: [
          ['Trusted root', 'Compare the rebuilt root with a trusted one.'],
          ['One field', 'Reveal its value.'],
          ['Sibling hashes', 'Rebuild the path.'],
          ['Other fields', 'Keep values private.']
        ],
        icons: ['Fingerprint', 'FileText', 'GitBranch', 'EyeOff']
      }
    },
    {
      topic: 'The live key exchange experiments',
      title: ['Same secret.', 'Different exchange.'],
      detail: 'The browser lab lets you inspect what goes over the wire. Both parties should end up with the same shared secret.',
      diagram: {
        type: 'tiles',
        items: [
          ['X25519', 'Both parties send a public key.'],
          ['ML-KEM-768', 'One sends a public key, the other sends ciphertext.']
        ],
        icons: ['ArrowRightLeft', 'LockKeyhole']
      }
    },
    {
      topic: 'Benchmarking in the browser',
      title: ['Measure the work', 'you actually do.'],
      detail: 'Measure the cryptographic operation apart from setup and formatting. Use the actual record sizes to model storage at scale.',
      diagram: {
        type: 'tiles',
        icons: ['Timer', 'Database'],
        items: [
          ['Timing', 'Report the median and slower runs.'],
          ['Storage', 'Count bytes per record and multiply by volume.']
        ]
      }
    }
  ]
};
