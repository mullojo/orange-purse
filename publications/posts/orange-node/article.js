window.publicationArticle = [
  {
    id: 'architecture',
    title: 'Orange Node is the research effort. QWit is one design to test.',
    parts: [
      'Orange Node is a proposal to build working Bitcoin upgrade examples that developers can inspect, reproduce, and challenge. Its first question is how Bitcoin could enforce post-quantum authorization without permanently recording every large key, signature, or proof used to authorize a spend. QWit, short for Quantum Witness, is the proposed division between a compact on-chain commitment or proof and the supporting authorization material.',
      [3, 14],
      'Bitcoin already has a precedent for separating transaction data from witness data. Segregated Witness changes how witnesses are committed and counted. QWit explores a different step: validating authorization from compact evidence while moving bulk material outside permanent history where the security design allows it. The reference implementation would test that change while retaining Bitcoin’s monetary rules, UTXO accounting, and independent validation. [BIP 141 · Segregated Witness](https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki)',
      'The key design boundary is between evidence needed to decide whether a block is valid and optional evidence that helps people inspect it. A node must be able to obtain or validate the required data under the protocol rules. An owner-held copy or a content-addressed object in cloud storage can help distribute it. The content hash identifies the bytes and verifies integrity when retrieved. Availability needs its own design, especially for new nodes, light clients, and recovery.'
    ]
  },
  {
    id: 'options',
    title: 'Seven complementary tools for different kinds of data',
    parts: [
      '**Proof aggregation** combines many authorizations into one proof. **QWit** defines where the compact proof and supporting witnesses go. **Owner-held zero-knowledge proofs** allow a wallet to show that a spend is authorized while revealing fewer details. **Merkle authorization trees** can commit to many potential authorization paths in one root. These four approaches focus primarily on spending and what needs to be disclosed.',
      '**Recursive proofs** explore verifying earlier work through a compact, continually extended proof. **Utreexo-style commitments** focus on the active set of spendable outputs and the work needed to verify it. **Content-addressed archives** focus on retrieving exact historical or owner-held evidence from multiple storage paths. Optimizing active state, pruning history, and lowering permanent growth are three separate measurements. [Floresta implementation](https://github.com/vinteumorg/Floresta)',
      [2, 58],
      'Treat the techniques as components that can be tested in isolation. The simplest reference path can verify a direct post-quantum witness. A second path can replace many of those checks with aggregate verification and compare results. A later experiment can add owner-held authorization proofs or state commitments with their own performance and privacy measurements.'
    ]
  },
  {
    id: 'data',
    title: 'Measure the break-even point against the same workload',
    parts: [
      'Large savings against native post-quantum signatures can coexist with growth against today’s Bitcoin signatures. The aggregation example compares 6,500 inputs at about 5.26 kB of authorization material each against 32-byte commitments plus one hypothetical 100 kB proof. That takes modeled authorization bytes from about 34.2 MB to 0.308 MB. It compares raw authorization bytes, so transaction overhead, block weight, verification cost, and proof availability still need separate measurements.',
      [0, 98],
      'For a comparison against today’s 64-byte Schnorr signature baseline, multiply the number of inputs by the difference between 64 bytes and any new per-input commitment. That gives a maximum proof budget under the model. At 2,000 inputs, the budget is 128 kB with no added commitment and 64 kB with a 32-byte commitment. A 100 kB proof passes the first comparison and exceeds the second.',
      [3, 78],
      'A decision matrix can make the project’s priorities explicit. Change the weight of privacy, node accessibility, engineering maturity, or long-term agility and the rank can change. Measure privacy separately by asking which keys, scripts, policy branches, and transaction relationships a verifier can learn. A smaller witness can reduce data use without necessarily making transaction history more private.',
      [2, 45]
    ]
  },
  {
    id: 'witness',
    title: 'Start with direct authorization, then test aggregation',
    parts: [
      'The suggested development order starts with a Bitcoin output and a native post-quantum spending path that an independent implementation can validate. The reusable pieces include the proposed Pay-to-Merkle-Root output, a candidate signature verifier, and a canonical definition of the transaction or block context each witness authorizes. P2MR addresses long public-key exposure and is a draft proposal. Defining a post-quantum spending rule is separate work. [BIP 360 · Pay-to-Merkle-Root](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki)',
      'The chat favors exploring SHRINCS for compact hash-based authorization and carrying alternatives such as ML-DSA and SLH-DSA through the same benchmark harness. Evaluate encoding size, verification cost, review status, security margins, and wallet recovery. Stateful schemes also need evidence that backups, concurrent devices, and restored signers cannot accidentally reuse signing state. A promising compact mode and its fallback deserve separate benchmarks. [Blockstream’s SHRINCS research](https://blog.blockstream.com/op_checkshrincs-a-hash-based-signature-opcode-for-post-quantum-bitcoin)',
      [3, 60],
      'Once nodes agree on direct witness validity, the research can compare aggregate proofs. The proof statement needs to bind the authorized transaction, referenced outputs, active rules, and exact set of covered inputs. Any change in byte encoding, transaction ordering, chain context, or accounting should produce the same acceptance or rejection in both independent verification paths.'
    ]
  },
  {
    id: 'migration',
    title: 'Make migration, recovery, and availability part of the design',
    parts: [
      'A complete upgrade needs a workable path for existing funds. An exposure census separates outputs with already visible keys or scripts from outputs whose keys remain concealed until spending. Wallets and hardware signers need to find eligible funds, prepare compatible transactions, back up the new authorization data, and verify recovery. Decisions about older spending rules require a public Bitcoin consensus process. [BIP 361 · Proposed migration path](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki)',
      'The migration model asks how long a fixed set of unspent outputs might take to move at a chosen share of block capacity. With 100 million outputs, 4,000 migration inputs per block at full capacity, and a 50% allocation, the model processes 288,000 inputs per day. Actual capacity depends on witness weight, fee competition, consolidation, and what people do with the resulting outputs.',
      [5, 93],
      'The reference design must also show how a node restarts, syncs, survives unavailable witness storage, handles a reorganization, and validates blocks produced by a different miner or prover. Test those paths before assigning a system-wide safety level. A design can use optional archives while keeping consensus independent of any particular provider.'
    ]
  },
  {
    id: 'testing',
    title: 'Use a Rust reference node to produce evidence the community can check',
    parts: [
      'The proposed Rust work starts with a modular node such as Floresta and a reproducible local test network. Put the canonical wire format and transaction vectors first. Add a direct verifier, a wallet and migration harness, a block builder, and a proof adapter behind explicit interfaces. Compare against Bitcoin Core where the rules overlap and against an independent verifier for the proposed rules. [Floresta](https://github.com/vinteumorg/Floresta) · [Bitcoin Core](https://github.com/bitcoin/bitcoin)',
      'Publish raw measurements and the inputs needed to rerun them. Track authorization bytes per input, block verification and proving time, memory, sync time, fees, and archival fetch and recovery costs. Include unusual and failing cases such as duplicate inputs, incomplete proof coverage, mismatched transaction commitments, unavailable witnesses, and recovery from stale state. A coverage register can distinguish existing foundations from working research and proposed design.',
      [5, 217],
      'Q4 is the proposed end-to-end target. The claim needs evidence across usable spending paths, consensus, software trust, recovery, migration, and independent block verification. It also requires clear treatment of mining and chain-selection assumptions. The checklist puts those conditions next to the engineering work, so people can discuss progress without treating a prototype or a score as an audit.',
      [5, 224]
    ]
  },
  {
    id: 'ecosystem',
    title: 'Give the research its own identity and invite independent work',
    parts: [
      'Orange Node is the name for Bitcoin node research, QWit prototypes, test networks, and reproducible benchmarks. Orange Purse focuses on the user’s wallet, Orange Grid explores peer-to-peer economic infrastructure, and Orange Frame makes open-source work and community support visible. Orange Lightning is a future research initiative for payment channels.',
      [6, 7],
      'The two development horizons can run in parallel. Before any consensus upgrade, teams can prototype on test networks, improve quantum-aware wallet practice, and build tools for public review. After a successful upgrade, future work could use native post-quantum authorization and settlement. AI can help explore and test more designs. Independent engineering review and published evidence remain central to judging whether those designs work.'
    ]
  }
];
