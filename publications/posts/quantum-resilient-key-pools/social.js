window.publicationSocial = {
  slug: 'quantum-resilient-key-pools',
  theme: 'keyPools',
  cards: [
    {
      topic: 'A simpler Bitcoin wallet',
      title: ['Keys on demand.', 'Recovery built in.'],
      detail: 'Build a wallet that can manage many keys. Create a destination on demand and verify recovery before showing its address.',
      diagram: {
        type: 'pathway',
        items: [],
        icons: ['KeyRound', 'Archive', 'CircleCheck']
      },
      photo: {
        file: 'brass-key-pool.jpg',
        creator: 'George Becker',
        source: 'https://www.pexels.com/photo/brass-colored-keys-333838/',
        placement: 'below'
      }
    },
    {
      topic: 'Independent hardened key families',
      title: ['Give each family', 'its own root.'],
      detail: 'Each starting secret can recreate its own group of keys. Independent roots and backups limit how much depends on one secret.',
      diagram: {
        type: 'keyFamilies',
        items: [
          ['Family A', 'One root recovers this group.'],
          ['Family B', 'Its own root recovers this group.']
        ],
        icons: ['Fingerprint', 'Fingerprint']
      }
    },
    {
      topic: 'Backup before funding',
      title: ['Verify recovery', 'before receiving.'],
      detail: 'A wallet should wait to share a receiving address until it has saved and checked the encrypted records needed to recover it.',
      diagram: {
        type: 'sequence',
        items: [
          ['Create', 'Allocate a fresh key.'],
          ['Save and verify', 'Check the encrypted backup.'],
          ['Release', 'Show the receiving address.']
        ],
        icons: ['KeyRound', 'ShieldCheck', 'ArrowUpRight']
      }
    },
    {
      topic: 'An example with 1 BTC total',
      title: ['One key exposed.', 'Limit what it holds.'],
      detail: 'With 1 BTC split evenly across ten independent keys, one exposed key covers 0.1 BTC. More outputs can cost more to spend.',
      diagram: {
        type: 'budget',
        maximum: 100,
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
      detail: 'If a backup service goes offline, a small reserve of previously verified destinations gives the wallet a recoverable option.',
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
