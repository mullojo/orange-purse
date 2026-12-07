window.publicationSocial = {
  slug: 'quantum-readiness-updates',
  theme: 'readiness',
  cards: [
    {
      topic: 'Quantum readiness · December 2026',
      title: ['Quantum upgrades', 'are underway.'],
      detail: 'Privacy upgrades are shipping. Bitcoin developers are drafting proposals, and Orange Purse has a live browser lab to explore the tools.',
      diagram: {
        type: 'pathway',
        items: [],
        icons: ['Globe', 'FlaskConical', 'Bitcoin']
      },
      photo: {
        file: 'sunrise-above-clouds.jpg',
        creator: 'Tat Linh Nguyen',
        provider: 'Unsplash',
        source: 'https://unsplash.com/photos/sunrise-over-a-sea-of-clouds-from-above-jArY5z8DZzg',
        license: 'https://unsplash.com/license'
      }
    },
    {
      topic: 'Cloudflare · December 2026',
      title: ['Connections are', 'already changing.'],
      detail: 'Cloudflare reported this share of browser-generated connections to its network. Certificates were on a separate upgrade path.',
      diagram: {
        type: 'metric',
        items: ['73%', 'Post-quantum key agreement', 'Cloudflare’s reported share in December 2026.'],
        icons: ['Globe'],
        percent: 73
      }
    },
    {
      topic: 'Bitcoin’s path to new signatures',
      title: ['Draft. Review.', 'Then decide.'],
      detail: 'Nine developers aimed to have drafts by the end of January 2027. Public review and adoption would follow their own timelines.',
      diagram: {
        type: 'rows',
        icons: ['Signature', 'CodeXml', 'Layers'],
        items: [
          ['Signatures', 'Choose a way to authorize spending.'],
          ['Bitcoin Script', 'Specify how Bitcoin checks the signature.'],
          ['Output types', 'Define how funds can use the new rules.']
        ]
      }
    },
    {
      topic: 'Funding announced by December 2026',
      title: ['Follow the', 'funding routes.'],
      detail: 'The original chat tracks developer grants, research commitments, and member-directed pledges. Check each program’s terms.',
      diagram: {
        type: 'rows',
        items: [
          ['Galaxy', 'Announced up to $5M in developer grants.'],
          ['Binance', 'Announced support for research, tools, and pilots.'],
          ['Bitcoin Security Consortium', 'Founding members direct their own pledges.']
        ],
        icons: ['HandCoins', 'FlaskConical', 'UsersRound']
      }
    },
    {
      topic: 'The live Orange Purse Playground',
      title: ['Try post-quantum', 'tools for yourself.'],
      detail: 'The live Orange Purse Playground runs with demo data in your browser. Inspect the results and the JavaScript behind them.',
      diagram: {
        type: 'sequence',
        icons: ['Signature', 'Handshake', 'GitBranch'],
        items: [
          ['Sign', 'Compare signature sizes'],
          ['Agree', 'Establish a shared secret'],
          ['Prove', 'Reveal a field and verify its proof']
        ]
      }
    }
  ]
};
