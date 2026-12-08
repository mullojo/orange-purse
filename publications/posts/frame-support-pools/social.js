window.publicationSocial = {
  slug: 'frame-support-pools',
  theme: 'supportPools',
  useSiteLogo: true,
  cards: [
    {
      topic: 'Community funding',
      title: ['Pool what you can.', 'See what it builds.'],
      detail: 'Give toward a shared goal and see which contributions the pool can fund, from a neighborhood garden to open-source work.',
      coverArt: 'pool-together-social.jpg',
      diagram: { type: 'pathway', items: [], icons: ['HandHeart', 'Boxes', 'Sprout'] }
    },
    {
      topic: 'Illustrative dashboard · $50K received',
      title: ['See the work.', 'See what’s next.'],
      detail: 'A Value Block records a contribution. At $100 per block, this sample pool shows how much work is allocated and how much more it can fund.',
      diagram: {
        type: 'blockStacks',
        items: [
          ['Allocated blocks', 320, '$32,000 assigned to work'],
          ['More blocks possible', 180, '$18,000 still available']
        ]
      }
    },
    {
      topic: 'Illustrative funding mix',
      title: ['Many kinds of gifts.', 'One shared goal.'],
      detail: 'This sample project received $50,000 from five sources. Supporters can choose whether to be named publicly.',
      diagram: {
        type: 'donut',
        items: [
          ['Individuals', 18000],
          ['Foundations', 12000],
          ['Organizations', 8000],
          ['Community groups', 7000],
          ['Anonymous', 5000]
        ]
      }
    },
    {
      topic: 'Planning funded work · separate example',
      title: ['How far can', 'a pool go?'],
      detail: 'A pool with $100,000 available can fund 833 whole blocks at $120 each. At 20 blocks a day, that’s about 42 days of support.',
      diagram: {
        type: 'tiles',
        items: [
          ['833 whole blocks', 'At $120 of support per block.'],
          ['About 42 days', 'At a pace of 20 blocks per day.']
        ],
        icons: ['Boxes', 'CalendarDays']
      }
    },
    {
      topic: 'Funding transparency',
      title: ['Follow a gift', 'from pool to payout.'],
      detail: 'Show when support is available, when it’s assigned to a contribution, and when the contributor has actually been paid.',
      diagram: {
        type: 'sequence',
        items: [
          ['Available', 'Ready to fund future work.'],
          ['Allocated', 'Assigned to a contribution.'],
          ['Settled', 'Paid to the contributor.']
        ],
        icons: ['CircleDollarSign', 'ClipboardCheck', 'Wallet']
      }
    }
  ]
};
