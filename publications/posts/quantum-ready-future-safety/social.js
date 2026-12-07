window.publicationSocial = {
  slug: 'quantum-ready-future-safety',
  theme: 'future',
  cards: [
    {
      topic: 'Quantum-ready future',
      title: ['A safer future', 'for Bitcoin.'],
      detail: 'Wallets can get safer today. New cryptography and upgrades in stages give Bitcoin a path toward quantum readiness.',
      diagram: {
        type: 'horizon',
        items: [],
        icons: ['Bitcoin', 'Sparkles']
      }
    },
    {
      topic: 'Post-quantum standards',
      title: ['The tools are', 'already here.'],
      detail: 'NIST has finalized three post-quantum standards. Engineers already have tools to build and test with.',
      diagram: {
        type: 'rows',
        items: [
          ['ML-KEM', 'Establishes a shared secret.'],
          ['ML-DSA', 'Signs using lattice-based math.'],
          ['SLH-DSA', 'Signs using hash functions.']
        ],
        icons: ['LockKeyhole', 'Signature', 'Fingerprint']
      }
    },
    {
      topic: 'Bitcoin wallets today',
      title: ['Safer wallets', 'can start today.'],
      detail: 'Wallet teams can reduce avoidable key exposure and improve self-custody under today’s Bitcoin rules.',
      diagram: {
        type: 'tiles',
        items: [
          ['Fresh addresses', 'Avoid reusing the same address for new payments.'],
          ['Local signing', 'Keep signing keys on the owner’s device.']
        ],
        icons: ['KeyRound', 'Wallet']
      }
    },
    {
      topic: 'Bitcoin’s upgrade path',
      title: ['Bitcoin can', 'upgrade in steps.'],
      detail: 'Draft proposals like BIP 360 give the community a starting point. Changes to Bitcoin’s rules depend on network consensus.',
      diagram: {
        type: 'rows',
        items: [
          ['Prepare now', 'Reduce key exposure in wallets.'],
          ['Test new protections', 'Review proposals and rehearse upgrades.'],
          ['Migrate in stages', 'Adopt new protections as support arrives.']
        ],
        icons: ['ShieldCheck', 'FlaskConical', 'ArrowUpRight']
      }
    },
    {
      topic: 'Orange Purse on Testnet4',
      title: ['Confidence', 'you can test.'],
      detail: 'A recovery rehearsal on Bitcoin’s test network lets you see a wallet restore work before real funds are involved.',
      diagram: {
        type: 'tiles',
        items: [
          ['Make a backup', 'Start with a wallet holding only test bitcoin.'],
          ['Restore and verify', 'Use a second device and check the balance.']
        ],
        icons: ['Archive', 'CircleCheck']
      }
    }
  ]
};
