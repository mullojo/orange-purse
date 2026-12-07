window.publicationArticle = [
  {
    id: 'start-here',
    title: 'A wallet can do more of the security work',
    parts: [
      'Imagine asking your wallet for a fresh Bitcoin address. Before it shows you the address, it creates or allocates a key and verifies that you can recover it if you lose your device. You get a familiar receiving screen. The wallet handles the key generation, the encrypted backup, and the record of where that address came from.\n\nA **private key** is a secret used to authorize a spend. A **key pool** is a supply of keys a wallet can use for new destinations. The proposal starts with a large pool and arrives at a simpler rule: build the capacity to manage many keys, then create them when there is a reason to use them. **Quantum resilience** here means reducing avoidable exposure and preparing for future changes to how Bitcoin itself verifies spends.',
      [0, 15],
      'Early Bitcoin wallets used inventories of independently generated keys, and stale backups could miss keys generated later. Today’s HD wallets can recreate many keys from one starting secret. This proposal combines that recoverability with separate starting secrets for different groups.'
    ]
  },
  {
    id: 'families',
    title: 'Keep recovery predictable within each key family',
    parts: [
      'There are three design choices. Independent random keys offer maximum separation and require individual recovery records. A single hardened HD root makes recovery compact because the same seed and paths recreate the keys. Independent hardened key families, the conversation’s Model C, use several independently generated roots, with hardened paths inside each one.',
      [0, 44],
      'A **root** is a secret from which the wallet can recreate a family of keys. **Hardened derivation** adds a boundary to how child keys can be derived or linked back to their parent. Each family can be recovered predictably without making all families depend on one root. Isolation also depends on how the wallet protects the roots and where it signs. A shared runtime or one recovery credential for every family can still create a common point of failure.',
      [1, 5],
      'The design calls the ability to adjust family size **Adaptive Cryptographic Compartmentalization**. An everyday wallet might share a family among a small group of keys, while a high-value vault may use a separate root for each signer. The proposal also notes that Bitcoin’s draft BIP 361 discusses recovery based on knowledge of a hardened parent. That is a possible future migration path, not a capability currently enforced by Bitcoin.'
    ]
  },
  {
    id: 'provisioning',
    title: 'Create a destination only when it’s needed',
    parts: [
      '**Just-in-time provisioning** creates or allocates a key when there is a receive request, a change output, or a new vault to protect. The wallet can select a security policy at that moment, so older unused inventory does not dictate which algorithms or backup rules get applied.',
      [2, 4],
      'The rule is **backup before funding**. Build the address, seal the material needed for recovery, verify that it was durably saved, and only then release the address. A retry after a dropped network request or closed browser tab should complete the same operation safely. A record of pending requests and explicit verification keeps an interrupted operation from releasing an address that could be impossible to recover.\n\nAn optional exception is a small emergency reserve of already verified destinations that can be used if a backup provider is offline. Higher-risk vaults can also be prepared in advance under their own policy.',
      [2, 11]
    ]
  },
  {
    id: 'fragmentation',
    title: 'Creating keys and funding many Bitcoin outputs cost different things',
    parts: [
      'The first explorer estimates storage for vault records, private keys, and their compressed public keys. Its default of 1,000 vaults with two keys each gives 64 KB of private key material and an illustrative 512 KB of complete vault records. Those estimates reflect storage, independent of how many addresses actually receive bitcoin.',
      [0, 34],
      'Funding many small outputs changes the trade-off. In the equal-balance example, if exactly one independent key becomes known, it can expose 1 BTC when one key controls everything, 0.1 BTC when the balance is split across ten keys, or 0.01 BTC across one hundred. The graphic assumes the output type hides the other public keys and each key controls the same amount.',
      [0, 55],
      'Spending or consolidating many outputs takes more transaction space and can reveal links between payments. The fee model shows the cost of consolidating ordinary native SegWit inputs under a chosen fee rate. Evaluate security, fees, privacy, and the need for spendable balances together when deciding how finely to divide funds.',
      [0, 63]
    ]
  },
  {
    id: 'backups',
    title: 'Protect backup records and keep signers independent',
    parts: [
      'Backups need to preserve more than secrets. They also need the spending policy, derivation paths, address lifecycle, backup versions, and enough history to recover safely. In the design, authenticated symmetric encryption protects the bulk records, a post-quantum key-establishment method such as ML-KEM helps protect the data key, and a signed manifest authenticates the records. Protecting a backup this way does not change the signature rules for Bitcoin spends. The owner still needs a reliable way to recover the credentials.',
      [0, 79],
      'The browser can sign locally. A paired Satellite can monitor deposits or act as an independent signer, depending on the chosen mode. A service that only stores encrypted records has a different trust boundary from one that must access a signing secret. Independent signing environments and independently protected backup credentials help preserve the separation between families.',
      [0, 92],
      'If a public key is unexpectedly exposed, the wallet can mark it retired, identify affected balances, and prepare a transfer to a verified fresh destination. It should apply the owner’s authorization rules before signing and keep watching the retired address for late payments. A Satellite can enforce its own authorization policy. Bitcoin only enforces conditions expressed in the spending rules it validates.'
    ]
  },
  {
    id: 'scale',
    title: 'Prove the design on a wallet before scaling it to value objects',
    parts: [
      'The same infrastructure could support Bitcoin Value Capsules, the conversation’s term for separately managed Bitcoin-associated objects. An object can have its own spending or recovery policy. Giving someone a copy of a private key cannot establish exclusive ownership because another copy could remain. A redeemable object needs an enforceable ownership transition, on Bitcoin or through a protocol with verifiable backing and double-spend protection.',
      [0, 122],
      'The immediate research can use Testnet4 to measure verified recovery coverage, value exposed under public keys, the largest balance under one key, time to detect exposure, and migration fee costs. Existing work in Bitcoin Core, wallet recovery, and vault design offers useful starting points for open-source collaboration. The roadmap treats March 2027, December 2029, and December 2031 as engineering targets.',
      [0, 133],
      'The first demonstration can be very concrete. Request a fresh receive address, simulate an interruption during backup, and show that the wallet releases the address only after recovery has been verified. Then restore on another device and confirm the same spending policy and retirement state. The [previous wallet research publication](../quantum-resilient-bitcoin-wallets/index.html) shows how those lifecycle rules fit with coin selection and late-deposit handling.'
    ]
  }
];
