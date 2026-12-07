window.publicationArticle = [
  {
    id: 'start-here',
    title: 'Safer Bitcoin wallets can start with better defaults',
    parts: [
      'Imagine two people pay you using the same Bitcoin address. Some address types keep the public key out of sight until you spend a payment. If your wallet spends only one of those two payments, it can reveal the key for both and leave some bitcoin behind under the newly visible key. A smarter wallet notices the connection before it builds the transaction.\n\nA **public key** lets the network verify that a payment was authorized. Your **private key** is the secret that authorizes it. A **UTXO** is an unspent piece of bitcoin that your wallet can use as an input to a payment. Wallet software already chooses which pieces to use, where to send change, and how to recover. Improving those defaults can reduce unnecessary exposure under today’s Bitcoin rules.',
      [0, 10]
    ]
  },
  {
    id: 'coin-selection',
    title: 'Spend with the whole key in view',
    parts: [
      'When a payment can reveal a key, check which other pieces of bitcoin it controls. An exposure-aware wallet can consider already-exposed coins first, try to spend eligible coins from a newly revealed key together, and send change to a fresh address. Treat fees, privacy, confirmations, and dust (very small outputs) as real constraints. Combining unrelated payments can reveal a relationship between them, and adding an input can cost more than it is worth.\n\nThe report compares two ways for Alice to send 100,000 sats. A **sat** is one hundred-millionth of a bitcoin. Spending both inputs in the example adds an estimated 136 sats in fees and leaves no balance under the newly exposed key after confirmation. Spending only the first leaves 200,000 sats there. Try the sliders at a higher fee rate to see how the decision changes.',
      [0, 57],
      [0, 60],
      'Wallets can build on existing work. Bitcoin Core already has grouping and coin-selection tools that help avoid partial spends and balance fee costs. The report proposes extending that research with explicit exposure goals and using repeatable test cases to compare trade-offs. The wallet should account for shared keys across different spending policies as well as repeated addresses.',
      [0, 73]
    ]
  },
  {
    id: 'retirement',
    title: 'Retire old addresses and keep watching them',
    parts: [
      'A retired address is one the wallet no longer hands out for receiving or change. The wallet still needs to watch it, regain access after a device loss, and let the owner spend funds sent there. Keep retirement separate from confirmed public-key exposure. A wallet can retire an address as a precaution without evidence that its key was revealed.',
      [0, 86],
      'Save retirement events and address reservations in encrypted wallet state as well as backups. A restored phone or second device needs enough history to avoid handing out an old address again. Transaction history can recover some useful evidence within the area the wallet scans. It cannot tell the wallet every address someone reserved, every transaction that was briefly broadcast, or what was seen by another device. An authenticated event history and explicit reconciliation rules can preserve those distinctions.',
      [0, 92],
      [0, 106]
    ]
  },
  {
    id: 'late-deposits',
    title: 'Help people handle payments sent to older addresses',
    parts: [
      'A friend may reuse an address you sent months ago, or payroll software may still have it on file. A wallet can detect the new payment at a retired address, show it alongside an estimated fee, and offer a move to a fresh address. It can also suggest waiting for a lower fee or using the coins the next time the owner is already paying someone. The proposed default leaves the actual transfer under the owner’s control.',
      [0, 140],
      'Moving a 50,000-sat deposit costs about 110 sats at 1 sat/vB in the report’s example, or 5,500 sats at 50 sat/vB. That difference can change the right choice. Tiny deposits also deserve separate handling when merging them could reveal private links between payments.',
      [0, 125]
    ]
  },
  {
    id: 'exposure',
    title: 'Show what the wallet actually knows',
    parts: [
      'A wallet can distinguish **no known exposure**, **public key exposed**, and **unknown**. A key may be visible when funds first arrive, when they are spent, or because it was reused elsewhere. The spending policy, chain history, and local records determine what evidence the wallet has. The dashboard shows the state of that evidence and leaves missing information visible.',
      [0, 148],
      'Compare policies by how much value remains exposed, how long it stays exposed, how much additional fee buys a reduction, and what privacy or recovery trade-offs occur. The model below uses identical starting balances for four hypothetical policies. Toggle strategies to compare them and open the underlying numbers. The report also describes a chain-wide exposure census, which measures published material across the network and includes coins beyond the reach of active wallet owners.',
      [0, 192]
    ]
  },
  {
    id: 'collaboration',
    title: 'Make wallet improvements easy to share and test',
    parts: [
      'Basic Orange Purse provides a browser-based Testnet4 starting point. It already experiments with fresh receiving and change addresses, selection by key group, and key retirement. The report proposes a neutral collaboration around shared classification, coin-selection policy, lifecycle records, late-deposit handling, metrics, and test fixtures. Wallet teams can build on Bitcoin Core’s selection research, Bitcoin Dev Kit’s persistence model, and the draft exposure categories instead of each inventing a private vocabulary.',
      [0, 15],
      [0, 219],
      'Start with repeatable cases such as an unconfirmed deposit under a shared key, a dropped transaction, and a stale backup on a second device. Use synthetic fixtures for repeatability, a private regtest chain for controlled scenarios, and public test networks and historical datasets for integration and measurement. Publish expected outcomes so other wallet teams can reproduce them.',
      [0, 222]
    ]
  },
  {
    id: 'roadmap',
    title: 'Prepare now for a longer migration',
    parts: [
      'Start with a funded Testnet4 demonstration using test bitcoin and a small, independently testable selection library. The following work covers backups, coordination across devices, fee-aware late-deposit handling, and comparable benchmarks. Later phases can build on those foundations as Bitcoin’s signature and spending rules evolve. These wallet practices reduce avoidable exposures and improve recovery under current rules. Comprehensive post-quantum spending protection depends on further protocol work.',
      [0, 262],
      'People benefit when the harder decisions happen in the wallet and the important choices stay understandable. The [Basic Orange Purse prototype](https://github.com/mullojo/basic-orange-purse) and the [Phase 1 baseline](../quantum-resilience-baseline-report/index.html) show where that work can start.'
    ]
  }
];
