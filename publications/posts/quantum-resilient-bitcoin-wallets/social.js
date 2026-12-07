window.publicationSocial = {
  slug: 'quantum-resilient-bitcoin-wallets',
  theme: 'wallets',
  cards: [
    {
      topic: 'Bitcoin wallet design',
      title: ['Better defaults.', 'Less key exposure.'],
      detail: 'Wallet software can make receiving, spending, and recovery safer under today’s Bitcoin rules. The original chat lays out four defaults.',
      diagram: {
        type: 'orbit',
        items: [],
        icons: ['KeyRound', 'Coins', 'Wallet']
      },
      photo: {
        file: 'bitcoin-keyboard.jpg',
        creator: 'Kaboompics.com',
        source: 'https://www.pexels.com/photo/selective-focus-of-a-bitcoin-on-laptop-computer-5980739/',
        placement: 'below',
        crop: 'xMidYMax'
      }
    },
    {
      topic: '1 of 4 · Select coins with the key in view',
      title: ['See what a spend', 'leaves behind.'],
      detail: 'In the chat’s example, adding one input costs an estimated 136 sats. It also clears the old key once the spend confirms.',
      diagram: {
        type: 'tiles',
        items: [
          ['Spend one', '200,000 sats remain under the revealed key.'],
          ['Spend both', '0 sats remain. Change goes to a fresh address.']
        ],
        icons: ['KeyRound', 'CircleCheck']
      }
    },
    {
      topic: '2 of 4 · Retire addresses across devices',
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
      topic: '3 of 4 · Handle late deposits',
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
      topic: '4 of 4 · Show exposure and uncertainty',
      title: ['Show what the', 'wallet knows.'],
      detail: 'A wallet can report confirmed exposure and make gaps in its evidence visible. This example uses a simulated balance.',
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
