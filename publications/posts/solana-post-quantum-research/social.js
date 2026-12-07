window.publicationSocial = {
  slug: 'solana-post-quantum-research',
  theme: 'hybrid',
  cards: [
    {
      topic: 'Solana’s roadmap · December 2026',
      title: ['Two upgrades,', 'two milestones.'],
      detail: 'Solana is targeting March 2027 for post-quantum asset protection and the end of 2027 for validator consensus.',
      diagram: { type: 'compare', items: [['Asset security', 'March 2027', 'March 31 mainnet target'], ['Consensus', 'End of 2027', 'Validator upgrade target']], icons: ['Wallet', 'Network'] }
    },
    {
      topic: 'Signature design',
      title: ['Choose a signature', 'for the job.'],
      detail: 'Use a standard for everyday signing, explore compact options for busy networks, and give recovery an independent foundation.',
      diagram: { type: 'matrix', items: [['ML-DSA', 'Everyday signatures'], ['Falcon', 'Compact signing research'], ['SLH-DSA', 'Hash-based recovery']], icons: ['PenLine', 'Feather', 'Shield'] }
    },
    {
      topic: 'Batch signing · 1,000 records',
      title: ['Sign the batch.', 'Verify one record.'],
      detail: 'A signed Merkle root and individual inclusion proofs can cut signature overhead for journals, backups, and receipts.',
      diagram: { type: 'bars', items: [['Separate ML-DSA-65 signatures', 3309, '3,309 KB'], ['One signature + 1,000 proofs', 323.31, '323 KB']] }
    },
    {
      topic: 'Key migration',
      title: ['Keep your identity.', 'Change your keys.'],
      detail: 'Register recovery keys ahead of time. A durable identity can outlive any one signing method.',
      diagram: { type: 'flow', items: [['Create', 'Generate backup keys'], ['Register', 'Authorize them in advance'], ['Activate', 'Switch keys when needed']], icons: ['KeyRound', 'ListChecks', 'RefreshCw'] }
    },
    {
      topic: 'Bitcoin research',
      title: ['Compact signatures', 'open new paths.'],
      detail: 'SHRINCS explores a small hash-based signature for daily use with a larger fallback for recovery. It is a research proposal.',
      diagram: { type: 'focus', items: ['580 B', 'SHRINCS compact path', 'Daily signing keeps state.', 'Recovery uses a larger fallback.'], icons: ['Bitcoin'] }
    }
  ]
};
