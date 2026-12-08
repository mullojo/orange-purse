window.publicationSocial = {
  slug: 'post-quantum-bitcoin-layer-2',
  theme: 'hybrid',
  cards: [
    {
      topic: 'Bitcoin Layer 2',
      title: ['Anchor data.', 'Protect funds.'],
      detail: 'Bitcoin can establish the history of a commitment. A bridge also needs secure authorization for custody and withdrawals.',
      diagram: { type: 'compare', items: [['Data anchor', 'History', 'Verify a commitment'], ['Monetary bridge', 'Custody', 'Control how BTC leaves']], icons: ['Fingerprint', 'Shield'] }
    },
    {
      topic: 'The Orange Purse quantum scale',
      title: ['Give quantum safety', 'a clear scope.'],
      detail: 'Use the Q level to describe the guarantee you can actually defend.',
      diagram: { type: 'flow', items: [['Q1', 'Reduce exposure'], ['Q2', 'Add active defense'], ['Q3', 'Protect a defined scope']], icons: ['EyeOff', 'ShieldPlus', 'ScanLine'] }
    },
    {
      topic: 'Bitcoin anchoring',
      title: ['Many records.', 'One 32-byte root.'],
      detail: 'A signed record can stay with its owner. A Merkle proof lets a reader verify it against the root anchored to Bitcoin.',
      diagram: { type: 'focus', items: ['32 B', 'SHA-256 root', 'Commit a batch with one digest', 'Verify records with inclusion proofs'], icons: ['GitMerge'] }
    },
    {
      topic: 'Assess the whole system',
      title: ['Check the paths', 'that move money.'],
      detail: 'Assess custody, withdrawals, and recovery individually. An essential weak path can define the safety of the whole system.',
      diagram: { type: 'matrix', items: [['Custody', 'Who controls the funds?'], ['Withdrawals', 'What authorizes a spend?'], ['Recovery', 'How is access restored?'], ['Verification', 'What can users check?']], icons: ['Wallet', 'ArrowUpRight', 'KeyRound', 'ListChecks'] }
    },
    {
      topic: 'Document the evidence',
      title: ['Three labels.', 'Three questions.'],
      detail: 'A clear profile keeps the protection guarantee, deployment stage, and algorithm strength visible.',
      diagram: { type: 'flow', items: [['Q level', 'What is protected?'], ['R level', 'How far is deployment?'], ['NIST category', 'What algorithm strength?']], icons: ['ShieldCheck', 'ListChecks', 'Gauge'] }
    }
  ]
};
