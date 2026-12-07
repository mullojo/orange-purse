window.publicationArticle = [
  {
    id: 'roadmap',
    title: 'A wallet upgrade and a network upgrade',
    parts: [
      'Solana has two jobs ahead. The first is to let people protect their assets with keys that use post-quantum signatures. The second is to change how validators sign messages as they agree on the state of the network. The Solana Foundation announced separate targets for those jobs on December 3, 2026. These dates are engineering milestones. [Solana Foundation roadmap](https://solana.com/news/solana-is-going-post-quantum)',
      [0, 5],
      'Solana accounts primarily use Ed25519. It is familiar to developers who use TweetNaCl, while Solana’s validator consensus uses a different elliptic-curve scheme, BLS12-381. As a result, the work to migrate an account and the work to migrate consensus can proceed on different schedules. Orange Purse faces a similar distinction between what wallet software can change directly and what requires new Bitcoin rules.'
    ]
  },
  {
    id: 'signatures',
    title: 'Choose a signature for the job it does',
    parts: [
      'A digital signature lets someone verify that the holder of a particular key approved a message. As signatures get larger, publishing, transmitting, and storing them can get more expensive. Verification speed matters when a node checks thousands of messages. Recovery keys, used rarely, have a different set of trade-offs.',
      [0, 15], [0, 18],
      '**ML-DSA** offers a standardized starting point for everyday signing. **Falcon** offers compact signatures and fast verification in some tests. The padded Falcon-1024 representation is 1,280 bytes versus 3,309 bytes for ML-DSA-65. The Noble implementation follows the Round 3 submission, so those experiments should record which format they used while FN-DSA is being standardized. **SLH-DSA** relies on hashes and provides a separate mathematical basis from the two lattice-based choices. Its larger signatures can make sense for occasional identity recovery or emergency key rotation. [ML-DSA standard](https://csrc.nist.gov/pubs/fips/204/final) · [SLH-DSA standard](https://csrc.nist.gov/pubs/fips/205/final) · [Noble post-quantum library](https://github.com/paulmillr/noble-post-quantum)',
      [0, 54],
      'Signing and key establishment are different jobs. ML-KEM helps two parties establish a secret for encryption. A project can evaluate it alongside a signature scheme, including in a reviewed hybrid protocol with a classical method such as X25519. [ML-KEM standard](https://csrc.nist.gov/pubs/fips/203/final)'
    ]
  },
  {
    id: 'benchmarks',
    title: 'Take measurements at the scale you intend to use',
    parts: [
      'Anza replaced several signing paths in its Agave prototype and reported 18,400 simple transfers per second in a controlled test. The prototype varied its tools by role, using Falcon for transactions and several network messages, Ax for votes, and ML-KEM for establishing validator connections. The numbers describe the test setup. [Anza prototype report](https://anza.xyz/blog/solanas-post-quantum-path-in-the-ai-era)',
      [0, 30], [0, 32],
      'Noble’s Apple M4 benchmark gives the browser lab a starting point. Falcon-512 verified more signatures per second than Ed25519 in that run, while generating keys much more slowly. A wallet should measure key generation, signing, and verification on the phones and browsers people will actually use. Running the experiment in a Web Worker can keep the interface responsive.',
      [0, 38]
    ]
  },
  {
    id: 'batching',
    title: 'Sign once and prove each record belongs',
    parts: [
      'Anza’s Quantumglow research takes a protocol-level approach. Ax draws on XMSS, a hash-based scheme. Validators can distribute some signing material ahead of time and use a signed commitment to authenticate a block. This suggests an opportunity for systems that publish many records: decide what a signature needs to cover before paying to sign every piece individually. [Quantumglow research](https://www.anza.xyz/blog/quantumglow-will-solana%E2%80%99s-performance-survive-quantum-computing)',
      'A Merkle tree rolls a batch of records into one short digest called a root. A publisher signs that root once. A reader can then check any one record using a short list of neighboring hashes called an inclusion proof. Try 1,000 records with ML-DSA-65 to see 3,309 KB for individual signatures versus about 323 KB for the shared signature and separate proofs.',
      [0, 80],
      'This gives a verifiable snapshot for a journal, backup manifest, or batch of Value Blocks. A publisher’s signature shows which records the publisher included. A payment still needs the payer’s authorization and the network’s settlement checks. For schemes that use one-time signing state, stale backups or two devices acting independently can reuse a signing slot. A dedicated signer with controlled state is a better research setting than an ordinary multi-device wallet. [NIST guidance for stateful hash-based signatures](https://csrc.nist.gov/pubs/sp/800/208/final)'
    ]
  },
  {
    id: 'recovery',
    title: 'Keep identity stable while keys change',
    parts: [
      'Solana’s proposed registry would let an owner commit to backup keys in advance and later activate an authorized alternative under the migration rules. For the New Web, a People Record could keep the identity stable while a versioned registry lists which keys can act for it and for which purposes. Registering recovery keys early matters because a compromised key alone cannot establish that a replacement belongs to the original owner. Independent roots and checks for stale or conflicting registry versions support that design.',
      [0, 88],
      'Seed-derived legacy accounts may have another migration path. An Ed25519 public key and its signing scalar come from an original seed. If an attacker learns the scalar, the seed can still remain secret. Proof of Knowledge of Seed (PoKoS) explores how an owner might prove knowledge of the original secret without revealing it. Anza’s prototype is an experiment, and the repository explains how much of the relationship is proved in its circuit. [Ed25519-PoKoS research](https://github.com/anza-xyz/cryptography/blob/master/experimental/ed25519-pokos/readme.md)'
    ]
  },
  {
    id: 'bitcoin',
    title: 'Apply the Bitcoin lessons at the right layer',
    parts: [
      'Bitcoin uses proof of work to agree on its chain. The comparable upgrade work is in transaction authorization: which signatures Bitcoin Script can verify, which spending conditions can be committed in an output, and how wallets might migrate older funds. BIP 360 describes a Pay-to-Merkle-Root output and BIP 361 discusses migration. [BIP 360](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki) · [BIP 361](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki)',
      'SHRINCS is a Bitcoin research candidate for compact hash-based signing. It pairs a compact path that needs carefully maintained state with a larger stateless fallback under the same key. Blockstream’s model uses an approximately 580-byte compact signature and illustrates how larger signatures might affect throughput. Measured throughput would depend on the transactions actually used. [Blockstream’s OP_CHECKSHRINCS research](https://blog.blockstream.com/op_checkshrincs-a-hash-based-signature-opcode-for-post-quantum-bitcoin)',
      [0, 117], [0, 122],
      'Orange Purse can already work on reducing unnecessary key exposure and preparing recovery workflows. Orange Grid can prototype account authorization and signed batches off-chain. Any new signature intended to authorize a Bitcoin spend has to be enforced by Bitcoin’s own rules.'
    ]
  },
  {
    id: 'playground',
    title: 'Make the research reproducible',
    parts: [
      'The Playground gives each proposal a concrete experiment. Compare the bytes and verification speed of signature schemes. Simulate a key-registry upgrade and test how it deals with an old backup. Check a single record against a signed batch and see exactly what information the proof carries.',
      [0, 144], [0, 147],
      'Orange Purse can use the results to evaluate recovery manifests, Orange Grid to compare signatures and batch overhead, and New Web records to test long-lived identity and selective verification. Start with demo data and shared test vectors so others can reproduce the results. [Open the Orange Purse Playground](../../../playground/index.html)'
    ]
  }
];
