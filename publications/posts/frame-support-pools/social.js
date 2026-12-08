window.publicationSocial = {
  slug: 'frame-support-pools',
  theme: 'funding',
  cards: [
    {
      topic: 'Community funding',
      title: ['Show what each', 'gift makes possible.'],
      detail: 'A project can bring gifts, funded contributions, and upcoming work into one view.',
      diagram: { type: 'flow', items: [['Pool gifts', 'Support a shared goal'], ['Fund work', 'Back specific contributions'], ['Show progress', 'See what comes next']], icons: ['HandHeart', 'Boxes', 'Activity'] }
    },
    {
      topic: 'Sample Frame dashboard',
      title: ['One pool.', 'Two ways to read it.'],
      detail: 'At $100 per block, $32,000 has been allocated to work and $18,000 can still support future contributions.',
      diagram: { type: 'compare', items: [['Work already funded', '320', 'Value Blocks filled'], ['Room for future work', '180', 'More blocks the pool can cover']], icons: ['Box', 'CalendarDays'] }
    },
    {
      topic: 'Illustrative funding mix',
      title: ['Many kinds of gifts.', 'One shared goal.'],
      detail: 'People, foundations, organizations, and groups can support the same project. Public recognition is optional.',
      diagram: { type: 'bars', items: [['Individuals', 18000, '$18K'], ['Foundations', 12000, '$12K'], ['Organizations', 8000, '$8K'], ['Community groups', 7000, '$7K'], ['Anonymous', 5000, '$5K']] }
    },
    {
      topic: 'Planning funded work',
      title: ['How much work', 'can a pool support?'],
      detail: 'A $100,000 pool at $120 per block can cover 833 whole blocks. At 20 per day, that’s about 42 days of support.',
      diagram: { type: 'focus', items: ['833', 'Future Value Blocks', '$120 of support per block', '20 blocks a day · about 42 days'], icons: ['Calculator'] }
    },
    {
      topic: 'Funding transparency',
      title: ['Follow the money', 'through each step.'],
      detail: 'Clear financial states show supporters and contributors exactly where funds stand.',
      diagram: { type: 'flow', items: [['Available', 'Ready for future work'], ['Allocated', 'Assigned to a contribution'], ['Settled', 'Paid to the contributor']], icons: ['CircleDollarSign', 'ClipboardCheck', 'Wallet'] }
    }
  ]
};
