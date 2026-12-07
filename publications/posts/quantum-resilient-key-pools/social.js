window.publicationSocial = {
  slug: 'quantum-resilient-key-pools',
  theme: 'keyPools',
  cards: [
    {
      topic: 'A simpler Bitcoin wallet',
      title: ['Keys on demand.', 'Recovery built in.'],
      detail: 'Create a fresh Bitcoin destination when it’s needed. Verify that it can be recovered before anyone can send money to it.',
      diagram: { type: 'pathway', items: [], icons: ['KeyRound', 'Archive', 'CircleCheck'] }
    },
    {
      topic: 'Independent hardened key families',
      title: ['Give each family', 'its own root.'],
      detail: 'A root is the secret that lets a wallet recreate a group of keys. Separate roots keep recovery for every group from relying on one secret.',
      diagram: {
        type: 'tiles',
        items: [
          ['Within a family', 'Recreate its keys from its own starting secret.'],
          ['Across families', 'Use separate secrets and protect their backups separately.']
        ],
        icons: ['GitBranch', 'Layers']
      }
    },
    {
      topic: 'Backup before funding',
      title: ['Verify recovery', 'before receiving.'],
      detail: 'A wallet should wait to share a receiving address until it has saved and checked the encrypted records needed to recover it.',
      diagram: {
        type: 'rows',
        items: [
          ['Create', 'Generate or allocate a fresh key.'],
          ['Verify', 'Encrypt and check the recovery records.'],
          ['Release', 'Show the receiving address.']
        ],
        icons: ['KeyRound', 'ShieldCheck', 'ArrowUpRight']
      }
    },
    {
      topic: 'An example with 1 BTC total',
      title: ['One key exposed.', 'Limit what it holds.'],
      detail: 'Equal balances under ten independent keys leave 0.1 BTC exposed when one key is revealed. Funding more outputs can raise future fees.',
      diagram: {
        type: 'budget', maximum: 100,
        items: [
          ['1 funded key', 100, '100% exposed'],
          ['10 funded keys', 10, '10% exposed'],
          ['100 funded keys', 1, '1% exposed']
        ]
      }
    },
    {
      topic: 'Recovery when services are offline',
      title: ['Keep a small', 'emergency reserve.'],
      detail: 'A few already verified destinations can give a wallet somewhere recoverable to move funds if its backup provider goes offline.',
      diagram: {
        type: 'tiles',
        items: [
          ['Everyday', 'Create destinations as people need them.'],
          ['Emergency', 'Keep a small independently protected reserve.']
        ],
        icons: ['Zap', 'LifeBuoy']
      }
    }
  ]
};
