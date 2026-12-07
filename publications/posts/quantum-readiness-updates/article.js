window.publicationArticle = [
  {
    id: 'adoption',
    title: 'The transition is already visible',
    parts: [
      'When a browser connects to a site, the two sides first agree on a secret to protect the conversation. Some connections already use a post-quantum method for that step. In early December 2026, [Cloudflare reported that 73% of browser-generated connections to its network used post-quantum encryption](https://blog.cloudflare.com/project-quantum-leap). Certificates used to prove the other side’s identity were a separate part of the migration. A single feature can be in use while a system-wide upgrade is still underway.',
      [0, 14], [0, 15],
      'The [December 2 industry statement](https://openai.com/index/joint-statement-post-quantum-cryptography/) backed faster adoption of NIST standards. Look for what has shipped, what population a measurement covers, and what remains a target. The Cloudflare and Firefox figures concern different sets of connections, so they do not add up to a share of the whole internet.',
      [0, 71]
    ]
  },
  {
    id: 'standards',
    title: 'What the new tools actually do',
    parts: [
      'Post-quantum cryptography gives engineers several building blocks. **ML-KEM** helps two parties establish a shared secret. **ML-DSA** and **SLH-DSA** let someone sign data so another party can check who approved it. The first job protects privacy when combined with encryption, and the second supports authentication. Your software needs to use the right tool for the job.',
      [0, 53],
      'Messaging apps, browsers, cloud services, and open-source libraries can adopt individual tools at their own pace. Symmetric encryption and hashes continue to have roles with appropriate parameters. For readers exploring implementations, the source report also lists example software and vendor deployments.',
      [0, 60]
    ]
  },
  {
    id: 'bitcoin',
    title: 'Bitcoin’s migration involves both wallet and network work',
    parts: [
      'Nine developers signed a [December 3 statement](https://delvingbitcoin.org/t/joint-statement-on-post-quantum-signature-prioritization/3166) prioritizing post-quantum signatures. They aimed to draft a signature scheme, a way for Bitcoin Script to check it, and a new output type by the end of January 2027. The proposals would still need public review and adoption. A draft date is a milestone for engineers and reviewers.',
      'The report also describes researchers trying new ways to protect transfers under existing Bitcoin rules. A mainnet experiment demonstrates that a particular construction can work in a particular setup. Wallet improvements can meanwhile reduce unnecessary public-key exposure, make backups easier to verify, and prepare software to handle new spending rules if they are adopted.',
      [0, 38],
      'For a concrete wallet-level example, see [Quantum-Resilient Bitcoin Wallets](../quantum-resilient-bitcoin-wallets/index.html) on why spending one of two deposits under the same key can leave the other deposit exposed.'
    ]
  },
  {
    id: 'funding',
    title: 'Match the work to the kind of funding being offered',
    parts: [
      'The conversation captures funding leads as of December 7, 2026. [Binance announced an initial commitment of at least $10 million](https://www.binance.com/en/support/announcement/detail/b22b2ee7892c40daa7033f7c9298955a) for industry research, migration tools, and pilots. The OKX item describes a proposed industry fund. [Galaxy announced up to $5 million in developer grants](https://www.galaxy.com/newsroom/galaxy-launches-bitcoin-quantum-readiness-initiative), while the [Bitcoin Security Consortium’s founding release](https://www.strategy.com/press/leading-financial-institutions-bitcoin-companies-launch-the-bitcoin-security-consortium_07-23-2026) describes aggregate three-year pledges that members direct individually. The terms and routes in each program’s own material are the place to check eligibility and timing.',
      [1, 4],
      'An open-source project can make each funding conversation concrete by naming what will be delivered and how others can verify it. Wallet migration tools, public test vectors, accessible education, and independent review are distinct deliverables. The proposed budget below shows how those pieces could fit into a year of work.',
      [1, 35]
    ]
  },
  {
    id: 'playground',
    title: 'Try the cryptography in your browser',
    parts: [
      'The [live Orange Purse Playground](../../../playground/index.html) turns the migration into something anyone can explore with demo data. Compare Bitcoin Schnorr and ML-DSA-65 signatures, see how two parties establish the same secret, or use a Merkle proof to reveal one field while leaving others out of view. The experiments run locally and link to libraries, standards, and source.',
      [2, 4],
      'The previous [Playground plan](../post-quantum-playground/index.html) laid out the teaching approach. The live site gives readers and collaborators a way to inspect and compare results themselves. That makes it a concrete starting point for a workshop, a code review, or a funding proposal.'
    ]
  }
];
