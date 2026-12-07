window.publicationSocial = {
  slug: 'post-quantum-playground',
  theme: 'playground',
  cards: [
    {
      topic: 'A plan for a browser cryptography lab',
      title: ['Try it. Measure it.', 'Open the code.'],
      detail: 'The proposed playground uses sample data to teach cryptography. See a result, compare it with another algorithm, then read the JavaScript.',
      diagram: { type: 'orbit', items: [], icons: ['FlaskConical', 'ChartNoAxesColumnIncreasing', 'CodeXml'] }
    },
    {
      topic: 'Two ways to sign a message',
      title: ['Same job.', 'Different footprint.'],
      detail: 'Both signatures let a verifier check a message. Their different sizes matter when a wallet or payment system stores millions of them.',
      diagram: {
        type: 'budget', maximum: 3309,
        items: [['Ed25519 raw signature', 64, '64 bytes'], ['ML-DSA-65 raw signature', 3309, '3,309 bytes']]
      }
    },
    {
      topic: 'Selective disclosure with Merkle proofs',
      title: ['Share one record.', 'Prove it belongs.'],
      detail: 'A Merkle proof lets someone verify one record against a shared fingerprint while the other records stay out of view.',
      diagram: {
        type: 'rows', icons: ['FileText', 'GitBranch', 'CircleCheck'],
        items: [['Reveal a record', 'Share the one entry the verifier needs.'], ['Include sibling hashes', 'Supply fingerprints along its path.'], ['Check the root', 'Rebuild and compare the known fingerprint.']]
      }
    },
    {
      topic: 'Independent checks for the same message',
      title: ['Two signatures.', 'Both must pass.'],
      detail: 'A hybrid policy can require a classical signature and a post-quantum signature. Changing the message should fail verification.',
      diagram: {
        type: 'sequence', icons: ['Signature', 'ShieldCheck', 'CircleCheck'],
        items: [['Classical check', 'Verify the first signature'], ['Quantum-ready check', 'Verify the second signature'], ['Accept', 'Require both checks']]
      }
    },
    {
      topic: 'Benchmarking in the browser',
      title: ['Measure the work', 'you actually do.'],
      detail: 'Keep cryptographic timing separate from formatting. Measure several runs and use the full workflow to estimate storage.',
      diagram: {
        type: 'tiles', icons: ['Timer', 'Database'],
        items: [['Timing', 'Report the median and slower runs.'], ['Storage', 'Count bytes per record and multiply by volume.']]
      }
    }
  ]
};
