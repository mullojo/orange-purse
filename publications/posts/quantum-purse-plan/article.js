window.publicationArticle = [
  {
    id: 'wallet-generations',
    title: 'Build practical quantum resilience first',
    parts: [
      'Orange Purse can start with a browser wallet that reduces public-key exposure under today’s Bitcoin rules. In parallel, Orange Node can test new spending rules on an isolated network. The two projects meet at the spending policy. The wallet constructs and authorizes a payment, and the node independently checks that it satisfies the rules.',
      'The plan uses Q-levels to describe the protection a specific design can demonstrate. Q1 reduces exposure through practices such as using fresh receiving keys and retiring keys after exposure. Q2 brings in independent signing and recovery protections. Q3 introduces scoped post-quantum protection, such as a spending rule an experimental node actually enforces. Q4 is the end-to-end target, covering spending, communication, settlement and recovery together.',
      [0, 7],
      'Each generation can use the same wallet engine. Changing the spending policy, signer or network behind a clear interface keeps users from having to learn a new wallet for each generation. Proposed Bitcoin changes such as Pay-to-Merkle-Root and legacy-output migration belong on the research track while the wallet team works with the rules Bitcoin already enforces. [BIP 360](https://bips.dev/360/) · [BIP 361](https://bips.dev/361/)'
    ]
  },
  {
    id: 'shared-libraries',
    title: 'Turn the wallet into reusable tools',
    parts: [
      'The wallet engine needs to track what it can spend, which signing keys control those funds and what the blockchain has already revealed. A UTXO is an unspent transaction output, a discrete amount the wallet can use as an input to a future payment. Several UTXOs may depend on the same key. Spending one can expose the public key used by the others, so the coin selector needs to consider those groups alongside fees, change and privacy.',
      'Build reusable libraries around that decision. The Bitcoin SDK constructs transactions. The coin selector evaluates spendable outputs and their exposure. The key library owns the lifecycle from generation through retirement. Script, Merkle proof and signer interfaces handle spending policies and commitments. A PSBT, or Partially Signed Bitcoin Transaction, gives signers a common format for coordinating a spend.',
      [0, 97],
      'A retired address can still receive late deposits. The wallet should discover those funds after restoration and keep the keys needed for recovery while excluding the address from future receiving allocations. Test that behavior across backups, reinstalls and chain reorganizations. The same test fixtures can then help other wallets adopt just the pieces they need.'
    ]
  },
  {
    id: 'local-satellite',
    title: 'Pair the browser with an independent Satellite',
    parts: [
      'Start in a static browser app with local signing, then add a Satellite running separately under `workerd`. Connect both to a local Bitcoin Core regtest network, which lets developers create blocks and reproduce failures on demand. Wrangler and Miniflare provide a local path for testing Cloudflare Worker code and simulating its R2 storage. The app can use a narrow chain API while developers keep Bitcoin Core’s administrative credentials on the backend. [Cloudflare Workers development and testing](https://developers.cloudflare.com/workers/development-testing/)',
      [0, 72],
      'The browser and Satellite each control their own signing key. Every signer checks the destination, amount, fees, inputs and spending policy before approving the same transaction intent. The first useful tests include a stalled Satellite, a replayed request, a mismatch between destinations, and a restored wallet receiving funds at a retired address. Simulating a second Satellite later gives the lab a way to test synchronization and failure without giving several processes shared control of the same key.'
    ]
  },
  {
    id: 'qwit',
    title: 'Give Orange Node three ways to verify authorization',
    parts: [
      'QWit, short for Segregated Quantum Witness, is a proposed way to carry evidence that a spend was authorized. **Direct** verification checks the post-quantum signatures themselves. **Aggregate** verification checks a shared proof that covers many authorization checks. **Private** verification starts with owner-generated proofs that can establish authorization without exposing the underlying signing evidence. Each mode gives the node a different representation of the same core question. Did the right parties authorize these specific inputs under the committed policy?',
      [1, 18],
      'Direct verification is the reference path for the Rust prototype. Start with a canonical encoding and shared JavaScript and Rust test vectors. Have the browser sign and the Rust verifier accept or reject the same bytes. Then use identical transactions to test proof verification. Bind each authorization to its transaction, input and policy. Have the node reconstruct the required set independently so tests can catch missing, duplicated or misplaced authorizations before any chain state changes.',
      [1, 157],
      'A wallet can keep encrypted evidence in IndexedDB and optionally replicate a copy through the Satellite to R2. That archive helps recovery and inspection. The consensus design still needs to specify which evidence nodes must have to validate a block and how they obtain it independently. Private authorization also has a defined scope. Hiding a key or signature leaves any amounts and transaction relationships disclosed by the rest of the protocol visible.'
    ]
  },
  {
    id: 'proof-economics',
    title: 'Measure when sharing a proof pays off',
    parts: [
      'For a batch of 500 ML-DSA-65 authorizations, the article’s interactive model starts with 3,309 bytes per raw signature. Direct authorization therefore uses 1,654,500 bytes in this example. A hypothetical 64 KiB proof with 40 bytes of overhead per authorization uses 85,536 bytes, a modeled reduction of 94.8% in authorization payload. The break-even point is 21 authorizations at those settings. Change the algorithm, batch size or proof size to see how quickly the result moves. [NIST FIPS 204](https://csrc.nist.gov/pubs/fips/204/final)',
      [1, 115],
      'The prototype needs to measure complete transaction and block sizes once public keys, scripts and commitments are included. It also needs to measure proof generation time, verification time and peak memory. Larger batches can make verification data smaller while raising the cost of producing blocks. Publish small batches and stress cases together so readers can see which configurations fit real workloads and ordinary hardware.'
    ]
  },
  {
    id: 'parallel-roadmap',
    title: 'Make each milestone independently demonstrable',
    parts: [
      'The wallet track can deliver its local key lifecycle and recovery tests, then connect the browser and Satellite on regtest. The node track can publish the QWit codec and direct verifier, then graduate from one proven authorization to transaction and block aggregation. The first milestone that connects both tracks is a browser-generated authorization that the Rust verifier validates against a fixed transaction, with public fixtures for both a valid spend and representative failures.',
      [1, 205],
      'Follow that milestone with experimental outputs, independently verified blocks and wallet recovery tests. Record which security guarantees each release exercises and publish enough data for others to reproduce the results. The Playground can show those milestones as they become demonstrable, from fresh-key wallet behavior through independent verification of a post-quantum spend.'
    ]
  }
];
