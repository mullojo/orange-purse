window.publicationSocial = {
  slug: 'quantum-resilient-bitcoin-wallets',
  theme: 'wallets',
  cards: [
    {
      topic: 'Bitcoin wallet design',
      title: ['Better defaults.', 'Less key exposure.'],
      detail: 'Bitcoin wallets can reduce public-key exposure today while sending and receiving still feel familiar.',
      diagram: {
        type: 'orbit',
        items: [],
        icons: ['KeyRound', 'Coins', 'Wallet']
      }
    },
    {
      topic: 'Two deposits under one key',
      title: ['See what a spend', 'leaves behind.'],
      detail: 'Spending one deposit can reveal the public key for both. If fees and privacy allow, a wallet can spend both and send change to a fresh address.',
      diagram: {
        type: 'tiles',
        items: [
          ['200,000 sats left', 'Spending one deposit leaves the other under the known key.'],
          ['0 sats left', 'Spending both clears the old key’s balance once confirmed.']
        ],
        icons: ['KeyRound', 'CircleCheck']
      }
    },
    {
      topic: 'Keep address history through recovery',
      title: ['Retire the address.', 'Remember it.'],
      detail: 'Retiring an address means the wallet stops handing it out. Its history needs to survive a phone replacement or a restore from backup.',
      diagram: {
        type: 'rows',
        items: [
          ['Use a fresh address', 'Stop offering the old one for payments.'],
          ['Save the history', 'Keep retirement records in encrypted backups.'],
          ['Keep watching', 'Spot any funds that still arrive there.']
        ],
        icons: ['KeyRound', 'Archive', 'Eye']
      }
    },
    {
      topic: 'When someone pays an old address',
      title: ['An old address', 'gets paid. Now what?'],
      detail: 'A friend may still have an old address saved. Your wallet can catch the payment and show what it would cost to move it to a fresh address.',
      diagram: {
        type: 'sequence',
        items: [
          ['Spot the payment', 'Watch retired addresses'],
          ['Check the fee', 'Weigh cost against the amount'],
          ['Choose when', 'Approve a move or wait']
        ],
        icons: ['Eye', 'Coins', 'ArrowRightLeft']
      }
    },
    {
      topic: 'Illustrative Bitcoin wallet balance',
      title: ['Show what the', 'wallet knows.'],
      detail: 'An exposure indicator tells you which public keys are known to be visible and where the wallet lacks evidence. Teams can use it to measure their progress.',
      diagram: {
        type: 'budget',
        maximum: 100,
        items: [
          ['No known exposure', 85, '85%'],
          ['Exposed public keys', 12, '12%'],
          ['Unknown exposure', 3, '3%']
        ]
      }
    }
  ]
};
