window.publicationArticle = [
  {
    id: 'foundations',
    title: 'A browser lab for learning by doing',
    parts: [
      'Type a short message into a lesson, change one character, and compare the two hashes. The change is obvious on screen even though the outputs are the same length. That is the idea behind the proposed Orange Purse playground. Let people work with an example, compare the results, and then open the actual JavaScript for the operation. Start with sample or generated data so the lesson needs neither a wallet nor a real recovery phrase.\n\nThe lessons begin with secure randomness, encoding, and hashing. **Encoding** changes how bytes are represented, for example as hexadecimal, Base64, or Base58. **Hashing** creates a fixed-length fingerprint of the input. A hash does not hide a short predictable input from someone who can guess it, and an encoded value can be decoded. The proposed first lesson can make those differences visible.',
      [0, 27],
      [0, 17],
      'The plan uses three categories. Current public-key algorithms such as Ed25519 and Bitcoin’s Schnorr signatures can be threatened by a sufficiently capable quantum computer. Symmetric encryption and hashes can stay useful with suitable parameters. New public-key standards such as ML-KEM, ML-DSA, and SLH-DSA address different parts of the migration.',
      [0, 34]
    ]
  },
  {
    id: 'signatures',
    title: 'Compare two ways to sign the same message',
    parts: [
      'A digital signature lets someone verify a message against a public key. In the example below, Ed25519 uses a 32-byte public key and a 64-byte signature. ML-DSA-65 uses a 1,952-byte public key and a 3,309-byte signature. Base64 renders those signatures as 88 and 4,412 characters respectively. Raw byte counts and printed character counts answer different questions, so the playground should display both.',
      [0, 58],
      [0, 56],
      'The two samples show how similar calls for generating, signing, and verifying can make comparisons easy to build. The underlying algorithms, keys, sizes, and security assumptions still differ. A lesson should invite readers to change the message or the signature and verify again. The larger catalog can add Bitcoin ECDSA and Schnorr, all three ML-DSA parameter sets, hash-based SLH-DSA, and clearly labeled experiments with Falcon.',
      [0, 62],
      [0, 64]
    ]
  },
  {
    id: 'encryption',
    title: 'Set up the secret, then encrypt the data',
    parts: [
      'A shared secret gives two parties material from which to derive encryption keys. X25519 has both parties exchange public keys. With ML-KEM, one party publishes a public key, the other encapsulates a secret, and the first recovers the same secret using its private key. Both examples produce 32-byte shared secrets, with different data sent across the wire.',
      [0, 76],
      'The lab can show what authenticated encryption adds to the message. In the XChaCha20-Poly1305 example, a 1,000-byte encrypted message travels with a 24-byte nonce and a 16-byte authentication tag. AES-GCM can be compared in the same panel using its own nonce and tag. Change a byte and try decrypting again to see the authentication check fail.',
      [0, 91],
      'A key derivation function turns input material into keys for specific jobs. The plan pairs HKDF for high-entropy secrets with password-oriented functions such as Argon2id or scrypt. Different labels let a high-entropy input derive different keys for encryption and authentication. Separate recovery compartments can call for independently generated roots.',
      [0, 101]
    ]
  },
  {
    id: 'composition',
    title: 'Use commitments and signatures together',
    parts: [
      'A Merkle tree groups fingerprints of records into one root. To prove that a record is included, reveal the record and just the sibling hashes needed to rebuild the path to the known root. Select a record below to see which hashes change. The structure shows inclusion against the supplied root. A verifier still needs a trusted root, for example from an authenticated record.',
      [0, 112],
      'Hybrid cryptography combines primitives under an explicit policy. X-Wing is a proposed playground example for hybrid key establishment. A dual-signature lesson can show the difference between accepting either signature and requiring both. For a real protocol, both signatures need to bind the same canonical content and context, including which keys and algorithms the verifier expects.',
      [0, 126]
    ]
  },
  {
    id: 'projects',
    title: 'Apply the lessons to four real design problems',
    parts: [
      'The Bitcoin lab can demonstrate keys, addresses, scripts, multisignature transactions, and what different outputs reveal at funding and spending time. Orange Purse can use the same lessons to explore hardened key families, key retirement, and encrypted backups. These experiments teach what wallet software can improve within current Bitcoin spending rules.',
      [0, 139],
      'Orange Grid can connect signatures into an offer, receipt, and confirmation workflow. Learners can compare the total overhead of the full exchange and see where a separate state-finality mechanism is needed. New Web can apply canonical serialization, signatures, authenticated encryption, and Merkle proofs to People Records and Value Blocks so different software agrees on what was signed and what can be revealed.',
      [0, 147]
    ]
  },
  {
    id: 'measurement',
    title: 'Measure cost with the operation and the workload in view',
    parts: [
      'The performance lab should report key and signature sizes, encryption overhead, throughput, and timing distributions. Compare the same operation and inputs, pin library versions, warm up the implementation, and time the cryptographic operation separately from setup, encoding, and rendering. A distribution with its sample count, median, and 95th percentile says more than a single best time. The chart here is illustrative.',
      [0, 168],
      'Try the storage calculator with a different record count or signature size. Its default models one million records, each carrying three ML-DSA-65 signatures, for 9.927 GB of raw signatures. That total changes again when the data is serialized as Base64 or when more receipts, keys, or indexes are included.',
      [0, 174]
    ]
  },
  {
    id: 'roadmap',
    title: 'Build a small, extensible playground first',
    parts: [
      'The proposal starts with around 20 algorithm configurations and a common interface for each supported operation. A registry would record the library, pinned version, parameters, and standards status. One reusable comparison screen could then discover all registered signing algorithms without needing a new page for each. New lessons can add hash-based signatures, hybrid tools, and entire wallet or record workflows over time.',
      [0, 198],
      'A local-first playground gives learners a place to explore with disposable data. Keep inputs and secrets on the device, use sample data by default, and make exports deliberate. Start with known test vectors to establish correctness. Use the results to teach trade-offs and to guide Orange Purse research. Production key custody and protocol security need their own implementation review.'
    ]
  }
];
