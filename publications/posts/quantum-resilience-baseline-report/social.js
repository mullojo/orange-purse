window.publicationSocial = {
  slug: 'quantum-resilience-baseline-report',
  theme: 'baseline',
  cards: [
    {
      topic: 'Basic Orange Purse · Phase 1',
      title: ['A safer wallet', 'takes shape.'],
      detail: 'Basic Orange Purse v0.2.0 puts the first phase into code: local keys, fresh addresses, and encrypted recovery.',
      diagram: {
        type: 'walletPrototype',
        items: [],
        icons: ['KeyRound', 'Wallet', 'ShieldCheck']
      }
    },
    {
      topic: 'Exposure-aware spending',
      title: ['Spend the', 'whole key group.'],
      detail: 'Spending can reveal a public key. The prototype spends eligible coins that share a key together to limit what stays exposed.',
      diagram: {
        type: 'rows',
        items: [
          ['Group coins by key', 'Find outputs controlled by the same key.'],
          ['Spend eligible coins together', 'Avoid leaving known coins under a revealed key.'],
          ['Use a fresh address for change', 'Retire the old key from routine use.']
        ],
        icons: ['Layers3', 'Send', 'KeyRound']
      }
    },
    {
      topic: 'Encrypted recovery',
      title: ['Two ways into', 'one encrypted vault.'],
      detail: 'Both unlock methods open the same vault. You can change how you unlock it and keep your Bitcoin signing keys.',
      diagram: {
        type: 'tiles',
        items: [
          ['Passkey', 'Unlock with a compatible passkey.'],
          ['Recovery passphrase', 'Use your passphrase to get back in.']
        ],
        icons: ['Fingerprint', 'KeyRound']
      }
    },
    {
      topic: 'Exposure dashboard',
      title: ['Make key', 'exposure visible.'],
      detail: 'The report’s simulator shows how much of a balance falls into each group. It keeps gaps in the evidence visible.',
      diagram: {
        type: 'rows',
        items: [
          ['No known exposure', 'No revealed public key observed.'],
          ['Exposed or retired', 'Track funds tied to these keys.'],
          ['Unknown', 'More chain data or checks are needed.']
        ],
        icons: ['EyeOff', 'Eye', 'CircleHelp']
      }
    },
    {
      topic: 'Next milestone',
      title: ['Prove it on', 'Testnet4.'],
      detail: 'A live demo on Bitcoin’s practice network is the next milestone. It will put the prototype through the full wallet flow.',
      diagram: {
        type: 'tiles',
        items: [
          ['Receive and spend', 'Confirm that change lands at a fresh address.'],
          ['Restore and verify', 'Recover a backup and check the balance.']
        ],
        icons: ['ArrowRightLeft', 'RotateCcw']
      }
    }
  ]
};
