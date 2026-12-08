window.publicationArticle = [
  {
    id: 'links',
    title: 'Start by asking what Bitcoin actually guarantees',
    parts: [
      'A Bitcoin anchor can make a statement about data. A Bitcoin bridge can hold and release money. Both can link a Layer 2 system to Bitcoin, but they answer different questions. A commitment can help a reader verify that particular bytes existed by a point in the chain. Spending authority depends on the rules that control an actual Bitcoin output.',
      [0, 11], [0, 12],
      'The same distinction applies to proofs. An inclusion proof shows that a transaction appears in a particular block. A validity proof answers whether a computation followed its rules. A fraud-proof system offers a way to challenge an incorrect claim. Exits, custody, and the availability of the records needed to verify them each deserve their own assessment.'
    ]
  },
  {
    id: 'levels',
    title: 'Use three labels for three different questions',
    parts: [
      '**Q0–Q5** is Orange Purse’s proposed classification of what a system or component protects under a specified quantum threat. **R0–R5** tracks migration and deployment progress. **NIST categories** describe reference security strengths for cryptographic algorithms. A production wallet can already use a strong post-quantum primitive for one operation while its Bitcoin spending path still depends on a classical signature. [NIST evaluation criteria](https://csrc.nist.gov/projects/post-quantum-cryptography/post-quantum-cryptography-standardization/evaluation-criteria)',
      [0, 25], [0, 31],
      'A practical shorthand is **Q1 reduces exposure**, **Q2 adds an enforceable independent defense**, and **Q3 replaces the vulnerable primitive for a defined guarantee**. A watch that only warns someone is useful monitoring. The Q2 claim applies where an independent defense can actually prevent the harmful action. Q4 and Q5 extend the claim across all essential paths and add evidence such as tested migration and independent review.',
      [2, 1]
    ]
  },
  {
    id: 'anchors',
    title: 'Commit a batch to Bitcoin with one small root',
    parts: [
      'A Merkle tree hashes records together until it produces one root. Anchoring that root to Bitcoin lets someone with one record and its sibling hashes verify membership against the anchored value. With SHA-256 the root remains 32 bytes as the batch grows. A larger batch generally needs a somewhat longer inclusion path.',
      [0, 123],
      'Publishing a hash, timestamping a commitment, verifying Bitcoin transaction inclusion, and anchoring post-quantum-signed receipts can all provide scoped guarantees. They leave open separate questions about who authorized an action, who can retrieve the underlying data, and which Bitcoin rules control a spend. For browser experiments, public tools such as OpenTimestamps are a starting point. [OpenTimestamps](https://opentimestamps.org/)'
    ]
  },
  {
    id: 'networks',
    title: 'Compare networks by how they connect',
    parts: [
      'The December 7, 2026 research snapshot groups documented designs by the work their Bitcoin link performs. The scores in the comparison are the conversation’s technical assessments of the designs and dependencies it examined.',
      '**Payments and shared outputs.** Lightning uses signed commitments and Bitcoin funding outputs. Ark and statechain designs use other constructions around shared outputs or off-chain ownership. A hash-based condition still sits alongside whatever is required to authorize a Bitcoin spend. [Lightning specifications](https://github.com/lightning/bolts)',
      [0, 49],
      '**Sidechains and bridged systems.** Merge-mining, Bitcoin checkpoints, and pegged custody can serve different parts of the same system. Rootstock’s proof-of-work link and its peg, for example, need their own assessments. [Rootstock documentation](https://dev.rootstock.io/) · [Liquid documentation](https://docs.liquid.net/)',
      [0, 54],
      '**Rollups and computational bridges.** A hash-based proof may protect computation while a proof wrapper, dispute path, or custody rule still introduces a classical dependency. BitVM research shows how optimistic verification can connect a computation to Bitcoin. Assess the exact architecture and which steps are in production. [BitVM research](https://github.com/BitVM/BitVM)',
      [0, 59],
      '**Client-side assets, digital cash, and staking.** A client can verify a commitment to history, while control of the asset follows another rule. A digital cash mint or Bitcoin staking contract likewise has its own authorization and reserve or spending assumptions.',
      [0, 66], [0, 73]
    ]
  },
  {
    id: 'grid',
    title: 'Give Orange Grid four independently testable links',
    parts: [
      '**Anchor:** establish independently verifiable integrity and history for off-chain records. **Deposit proof:** verify that a particular transaction output was included, then check current chain and spending state as needed. **State proof:** show that ledger updates follow the rules. **Monetary bridge:** control the actual BTC held and released. Each part can evolve on its own schedule.',
      [0, 99],
      'Start with better exposure management on the Bitcoin side and scoped post-quantum protection for signing, communications, and records on the Grid side. BIP 360’s proposed Pay-to-Merkle-Root output addresses long-exposure risks and remains draft work. An end-to-end claim depends on all essential paths, including Bitcoin authorization, withdrawals, and recovery. [BIP 360](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki)',
      [0, 136],
      'In the model, five of eight components start at Q3, yet the weakest essential component starts at Q1. Raise custody alone and the other Q1 paths still set the minimum. Then raise recovery and withdrawals as well to see when the overall profile changes.'
    ]
  },
  {
    id: 'playground',
    title: 'Turn each label into something readers can test',
    parts: [
      'The Playground map groups the source snapshot’s experiments by Q level. A signature demo can include both classical Ed25519 and post-quantum ML-DSA, so a single row may show more than one tag. Encoding has no Q score of its own. Planned backup and recovery targets carry an asterisk.',
      [1, 10],
      'Key rotation is the clearest example of why scope matters. Adding a recovery key creates a potential defense. Later verification still needs a trustworthy record of who registered that key and when. Anchoring a registration can provide evidence of its history, while the migration rules must determine who is allowed to use it.',
      'A compact publication profile can name the operation, threat model, Q level, readiness, algorithm category where relevant, and the assumptions that keep the guarantee valid. Use the same fields for a Playground experiment, a wallet component, or a proposed bridge.'
    ]
  },
  {
    id: 'q4-and-q5',
    title: 'What it takes to show Q4 or Q5',
    parts: [
      'Q3 can describe the security of a single operation. Q4 requires evidence that the essential protections work together across a named system boundary. An encrypted vault with post-quantum signing and sharing still needs a trustworthy recovery process, authenticated software updates, and safeguards against falling back to a vulnerable path.',
      [3, 8],
      'There are useful production examples to study. QRL has used XMSS on its mainnet since 2018. Configured Cloudflare edge-to-origin connections can combine post-quantum key agreement with post-quantum authentication. IBM z16 brings post-quantum protection to multiple firmware layers. Each example has a different boundary, so the related Q4 assessments apply to the named system or channel. The review found promising Q5 practices and did not verify a complete Q5 implementation. [QRL architecture](https://www.theqrl.org/project-zond/) · [Cloudflare origin documentation](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-to-origin/) · [IBM quantum-safe systems](https://research.ibm.com/projects/quantum-safe-systems)',
      'Q5 adds evidence that the system can preserve its protection over time. An Orange Purse reference vault could rehearse restoring an encrypted backup, rotating a key, and re-verifying earlier records. Independent review, conservative security margins, and a tested way to replace a cryptographic algorithm would help establish the stronger claim. [NIST crypto-agility guidance](https://csrc.nist.gov/pubs/cswp/39/upd1/considerations-for-achieving-crypto-agility/final)',
      [3, 150]
    ]
  }
];
