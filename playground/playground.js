(() => {
  const quantumLevels = {
    Q0: ['Quantum vulnerable', 'The guarantee depends on cryptography a sufficiently powerful quantum computer could break.'],
    Q1: ['Quantum resilient', 'Reduces exposure while classical cryptography still controls an essential action.'],
    Q2: ['Quantum protected', 'An independent, enforceable defense protects selected operations.'],
    Q3: ['Quantum safe · scoped', 'A specific guarantee is designed to withstand the stated quantum threat.'],
    Q4: ['Quantum safe · end-to-end', 'All essential security paths, dependencies, and recovery mechanisms withstand the stated quantum threat.'],
    Q5: ['Quantum hardened', 'End-to-end protection with conservative margins, tested migration, the ability to change algorithms, and independent review.'],
    'N/A': ['Supporting utility', 'Provides an input or a representation used by cryptography.']
  };

  const experimentProfiles = {
    hashing: [['Q3'], 'The hash choices produce digital fingerprints with different security margins.'],
    signatures: [['Q0', 'Q3'], 'Signature authenticity depends on a trusted public key. Compare classical and post-quantum options below. Falcon uses its Round 3 format.'],
    'key-establishment': [['Q0', 'Q3'], 'These algorithms derive a shared secret. The surrounding protocol checks peer identity.'],
    randomness: [['N/A'], 'Secure randomness supplies bytes. Encodings show those same bytes in different forms.'],
    encryption: [['Q3'], 'Message privacy and integrity depend on strong keys, correct nonce handling, and usage limits.'],
    derivation: [['Q3', 'Q3*'], 'HKDF starts with a strong secret to derive keys. Argon2id relies on passphrase strength and its cost settings.'],
    'merkle-proofs': [['Q3'], 'A trusted root hash lets you check that a field belongs to a record.'],
    'signed-batches': [['Q3'], 'A trusted publisher key lets you check who approved a batch and verify whether a record belongs to it.'],
    'hybrid-cryptography': [['Q3'], 'These mechanisms establish a confidential shared secret. X-Wing combines a Q0 component (X25519) and a Q3 component (ML-KEM-768).'],
    'signed-records': [['Q3'], 'Trusted signer keys let you check the receipt’s signatures and links. Spending and settlement have separate rules.'],
    'key-rotation': [['Q0', 'Q2*', 'Q3*'], 'Each step protects a different part of the recovery and signing workflow. The original registration uses Ed25519. A real migration needs an independently trusted checkpoint.'],
    'wallet-recovery': [['Q1*', 'Q2*'], 'The Q1 target reduces key exposure. Q2 requires an independent recovery defense that can enforce its rules.']
  };

  const algorithmProfiles = {
    sha256: ['Q3', 'Fixed-size fingerprint with the smaller digest in this comparison.'],
    sha512: ['Q3', 'Larger SHA-2 digest and security margins.'],
    sha3: ['Q3', 'Larger digest with a different hash construction.'],
    classicalSignature: ['Q0', 'Signature security relies on an elliptic curve.'],
    mldsa: ['Q3', 'Post-quantum signing · NIST category 3.'],
    falcon: ['Q3*', 'Round 3 padded format · category 1 design target.'],
    slhdsa: ['Q3', 'Stateless hash-based signing · NIST category 1.'],
    x25519: ['Q0', 'Shared-secret security relies on an elliptic curve.'],
    mlkem: ['Q3', 'Post-quantum key establishment · NIST category 3.'],
    xwing: ['Q3', 'Hybrid shared-secret confidentiality · Internet-Draft.'],
    rng: ['N/A', 'Supplies random bytes for cryptographic operations.'],
    encoding: ['N/A', 'A reversible representation of the same bytes.'],
    aes: ['Q3', 'Requires strong keys, unique nonces per key, and usage limits.'],
    xchacha: ['Q3', 'Requires strong keys and correct nonce handling.'],
    hkdf: ['Q3', 'Derives separate keys from a strong starting secret.'],
    argon: ['Q3*', 'Depends on passphrase strength and memory and time costs.'],
    merkle: ['Q3', 'Checks membership against a trusted root hash.'],
    batch: ['Q3', 'ML-DSA-65 signatures and SHA-256 membership proofs.'],
    receipt: ['Q3', 'ML-DSA-65 approval and SHA-256 links between records.'],
    rotationStart: ['Q0', 'The original identity uses Ed25519.'],
    rotationRecovery: ['Q2*', 'Requires an independently trusted registration and enforceable recovery rules.'],
    rotationNew: ['Q3*', 'ML-DSA-65 protects new signatures. Trust in the cutover depends on the registration.'],
    rotationHistory: ['Q0', 'The original history still relies on Ed25519 signatures. Freshness is a separate check.']
  };

  const experimentAlgorithms = {
    hashing: [['SHA-256', 'sha256'], ['SHA-512', 'sha512'], ['SHA3-512', 'sha3']],
    signatures: [
      ['BIP340 Schnorr', 'classicalSignature'], ['Ed25519', 'classicalSignature'],
      ['ML-DSA-65', 'mldsa'], ['Falcon-512 padded', 'falcon'], ['SLH-DSA-SHA2-128s', 'slhdsa']
    ],
    'key-establishment': [['X25519', 'x25519'], ['ML-KEM-768', 'mlkem']],
    randomness: [['Browser secure randomness', 'rng'], ['Hex', 'encoding'], ['Base58', 'encoding'], ['Base64', 'encoding']],
    encryption: [['AES-256-GCM', 'aes'], ['XChaCha20-Poly1305', 'xchacha']],
    derivation: [['HKDF-SHA-256', 'hkdf'], ['Argon2id', 'argon']],
    'merkle-proofs': [['SHA-256', 'sha256'], ['Merkle inclusion proof', 'merkle']],
    'signed-batches': [['ML-DSA-65', 'mldsa'], ['SHA-256 Merkle tree', 'merkle']],
    'hybrid-cryptography': [['ML-KEM-768', 'mlkem'], ['X-Wing', 'xwing'], ['X25519 component', 'x25519']],
    'signed-records': [['ML-DSA-65', 'mldsa'], ['SHA-256 record IDs', 'sha256']],
    'key-rotation': [['Ed25519', 'classicalSignature'], ['ML-DSA-65', 'mldsa'], ['SHA-256 key-list IDs', 'sha256']]
  };

  function addQuantumBadge(parent, level, planned = false) {
    const code = level.replace(/\*$/, '');
    const badge = add(parent, 'span', level, 'lab-q-badge');
    const note = level === code ? '' : planned ? ' · Planned target' : ' · Conditional';
    badge.dataset.qLevel = code;
    badge.title = code + ' · ' + quantumLevels[code][0] + note;
    return badge;
  }

  function addQuantumProfile(parent, heading, key) {
    const [level, scope] = algorithmProfiles[key];
    heading.classList.add('lab-q-heading');
    addQuantumBadge(heading, level);
    add(parent, 'p', scope, 'lab-q-profile');
  }

  const previews = {
    'wallet-recovery': [
      'Bitcoin backups and recovery',
      'Explore how wallet keys, addresses, and encrypted recovery exports fit together.',
      'Generate a disposable wallet, inspect its addresses, and rehearse backup and restore using sample data.',
      'BIP32 derivation, Bitcoin address formats, and Orange Purse recovery'
    ]
  };

  const livePanels = [...document.querySelectorAll('.lab-panel:not(#planned-preview)')];
  const plannedPanel = document.querySelector('#planned-preview');
  const directoryLinks = [...document.querySelectorAll('.lab-directory a')];

  function applyExperimentProfiles() {
    const guideTitle = document.querySelector('#quantum-levels-title');
    const colorKey = document.querySelector('[data-quantum-key]');
    const legend = document.querySelector('[data-quantum-legend]');
    for (const [code, [label, description]] of Object.entries(quantumLevels)) {
      const swatch = add(colorKey, 'li');
      swatch.dataset.qLevel = code;
      addQuantumBadge(swatch, code);
      add(swatch, 'span', label);
      const row = add(legend, 'div');
      const term = add(row, 'dt');
      addQuantumBadge(term, code);
      add(term, 'span', label);
      add(row, 'dd', description);
    }

    for (const link of directoryLinks) {
      const slug = link.hash.slice(1);
      const [levels, scope] = experimentProfiles[slug];
      const planned = Object.hasOwn(previews, slug);
      const header = (planned ? plannedPanel : document.getElementById(slug)).querySelector('.lab-panel-head');
      const panelProfile = add(header, 'div', undefined, 'lab-panel-quantum');
      const profileHead = add(panelProfile, 'div', undefined, 'lab-q-summary-head');
      const title = add(profileHead, 'p', 'Quantum levels', 'lab-q-caption');
      const guideLink = add(profileHead, 'button', 'Color key', 'lab-q-guide-link');
      guideLink.type = 'button';
      guideLink.addEventListener('click', () => {
        guideTitle.focus({ preventScroll: true });
        guideTitle.scrollIntoView({ block: 'start' });
      });
      const badges = add(link, 'span', undefined, 'lab-q-tags');
      for (const level of levels) {
        addQuantumBadge(badges, level, planned);
        addQuantumBadge(title, level, planned);
      }
      const summary = add(panelProfile, 'ul', undefined, 'lab-algorithm-summary');
      summary.setAttribute('aria-label', planned ? 'Planned protection levels' : 'Algorithms and their quantum levels');
      const items = planned
        ? [['Reduce key exposure', levels[0]], ['Independent recovery defense', levels[1]]]
        : experimentAlgorithms[slug].map(([name, profile]) => [name, algorithmProfiles[profile][0]]);
      for (const [name, level] of items) {
        const item = add(summary, 'li');
        add(item, 'span', name);
        addQuantumBadge(item, level, planned);
      }
      add(panelProfile, 'p', scope);
    }
  }

  function showExperiment(scrollToExperiment) {
    const slug = location.hash.slice(1);
    const livePanel = livePanels.find(panel => panel.id === slug);
    const preview = Object.hasOwn(previews, slug) ? previews[slug] : null;
    const selectedPanel = preview ? plannedPanel : (livePanel ?? livePanels[0]);
    const selectedSlug = preview ? slug : selectedPanel.id;

    if (preview) {
      const [title, description, activity, algorithms] = preview;
      plannedPanel.querySelector('h2').textContent = title;
      plannedPanel.querySelector('[data-preview]').textContent = description;
      plannedPanel.querySelector('[data-activity]').textContent = activity;
      plannedPanel.querySelector('[data-algorithms]').textContent = algorithms;
    }

    for (const panel of [...livePanels, plannedPanel]) panel.hidden = panel !== selectedPanel;
    for (const link of directoryLinks) {
      if (link.hash === '#' + selectedSlug) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }

    if (scrollToExperiment && (livePanel || preview)) {
      selectedPanel.querySelector('h2').focus({ preventScroll: true });
      selectedPanel.scrollIntoView({ block: 'start' });
    }
  }

  for (const link of [...directoryLinks, plannedPanel.querySelector('a')]) {
    link.addEventListener('click', event => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      showExperiment(true);
    });
  }
  window.addEventListener('hashchange', () => showExperiment(true));
  applyExperimentProfiles();
  showExperiment(Boolean(location.hash));

  if (!globalThis.playgroundCrypto) {
    for (const panel of livePanels) {
      panel.querySelector('.lab-status').textContent = 'The local cryptography library could not load. Reload the page and try again.';
    }
    return;
  }

  const {
    sha256, sha512, sha3_512, schnorr, ed25519, ml_dsa65, falcon512padded, slh_dsa_sha2_128s, x25519, ml_kem768, ml_kem768_x25519,
    base16, base58, base64: base64Codec, gcm, xchacha20poly1305, hkdf, argon2idAsync
  } = playgroundCrypto;
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const number = new Intl.NumberFormat('en-US');
  const bytes = value => number.format(value) + ' B';
  const { encode: base64 } = base64Codec;
  const hex = value => base16.encode(value).toLowerCase();
  const time = value => value < 0.01 ? '<0.01 ms' : value.toFixed(2) + ' ms';

  const hashes = [
    { name: 'SHA-256', family: 'SHA-2', quantum: 'sha256', digest: sha256 },
    { name: 'SHA-512', family: 'SHA-2', quantum: 'sha512', digest: sha512 },
    { name: 'SHA3-512', family: 'SHA-3', quantum: 'sha3', digest: sha3_512 }
  ];
  const signatureOptions = {
    schnorr: { name: 'BIP340 Schnorr', family: 'Classical · Bitcoin', quantum: 'classicalSignature', algorithm: schnorr },
    'ml-dsa': { name: 'ML-DSA-65', family: 'Post-quantum · FIPS 204', quantum: 'mldsa', algorithm: ml_dsa65 },
    ed25519: { name: 'Ed25519', family: 'Classical · Solana accounts', quantum: 'classicalSignature', algorithm: ed25519 },
    falcon: { name: 'Falcon-512 padded', family: 'Post-quantum · Round 3', quantum: 'falcon', algorithm: falcon512padded },
    'slh-dsa': { name: 'SLH-DSA-SHA2-128s', family: 'Hash-based · FIPS 205', quantum: 'slhdsa', algorithm: slh_dsa_sha2_128s }
  };
  const exchanges = [
    { name: 'X25519', family: 'Classical · Web', quantum: 'x25519', exchange: runX25519 },
    { name: 'ML-KEM-768', family: 'Post-quantum · FIPS 203', quantum: 'mlkem', exchange: () => runKem(ml_kem768) }
  ];
  const encodings = [
    { name: 'Hex', family: '16 symbols', quantum: 'encoding', codec: base16 },
    { name: 'Base58', family: '58 symbols', quantum: 'encoding', codec: base58 },
    { name: 'Base64', family: '64 symbols + padding', quantum: 'encoding', codec: base64Codec }
  ];
  const ciphers = [
    { name: 'AES-256-GCM', family: 'Block cipher', quantum: 'aes', cipher: gcm, nonceLength: 12 },
    { name: 'XChaCha20-Poly1305', family: 'Stream cipher', quantum: 'xchacha', cipher: xchacha20poly1305, nonceLength: 24 }
  ];
  const derivations = [
    { name: 'HKDF-SHA-256', family: 'From a random key', quantum: 'hkdf' },
    { name: 'Argon2id', family: 'From a passphrase', quantum: 'argon' }
  ];
  const argonOptions = { m: 19456, t: 2, p: 1, dkLen: 32 };

  function measure(operation) {
    const start = performance.now();
    const value = operation();
    return [value, performance.now() - start];
  }

  function fingerprint(digest, message) {
    return digest(message);
  }

  function signWithFreshKey(algorithm, message) {
    const [keys, keyTime] = measure(() => algorithm.keygen());
    const [signature, signTime] = measure(() => algorithm.sign(message, keys.secretKey));
    return { publicKey: keys.publicKey, signature, keyTime, signTime };
  }

  function verifySignature(algorithm, message, publicKey, signature) {
    return algorithm.verify(signature, message, publicKey);
  }

  function runX25519() {
    const alice = x25519.keygen();
    const bob = x25519.keygen();
    return {
      alicePublicKey: alice.publicKey,
      bobPublicKey: bob.publicKey,
      aliceSecret: x25519.getSharedSecret(alice.secretKey, bob.publicKey),
      bobSecret: x25519.getSharedSecret(bob.secretKey, alice.publicKey)
    };
  }

  function runKem(kem) {
    const bob = kem.keygen();
    const { cipherText, sharedSecret } = kem.encapsulate(bob.publicKey);
    return {
      bobPublicKey: bob.publicKey,
      bobSecretKey: bob.secretKey,
      cipherText,
      aliceSecret: sharedSecret,
      bobSecret: kem.decapsulate(cipherText, bob.secretKey)
    };
  }

  function randomBytes(length) {
    return crypto.getRandomValues(new Uint8Array(length));
  }

  function encodeSample(codec, sample) {
    const encoded = codec.encode(sample);
    const decoded = codec.decode(encoded);
    return { encoded, decoded };
  }

  function encryptSample({ cipher, nonceLength }, message) {
    const key = randomBytes(32);
    const nonce = randomBytes(nonceLength);
    const [ciphertext, elapsed] = measure(() => cipher(key, nonce).encrypt(message));
    return { key, nonce, ciphertext, elapsed };
  }

  function flipBit(ciphertext) {
    const modified = ciphertext.slice();
    modified[0] ^= 1;
    return modified;
  }

  function decryptSample(cipher, { key, nonce }, ciphertext) {
    return cipher(key, nonce).decrypt(ciphertext);
  }

  function deriveContextKey(inputKey, salt, context) {
    return hkdf(sha256, inputKey, salt, context, 32);
  }

  function derivePassphraseKey(passphrase, salt) {
    return argon2idAsync(passphrase, salt, argonOptions);
  }

  function merkleLeaf(field, value) {
    const data = encoder.encode(JSON.stringify([field, value]));
    return sha256.create().update(Uint8Array.of(0)).update(data).digest();
  }

  function merkleBranch(left, right) {
    return sha256.create().update(Uint8Array.of(1)).update(left).update(right).digest();
  }

  function buildFourFieldProof(fields, index) {
    const leaves = fields.map(([field, value]) => merkleLeaf(field, value));
    const branches = [merkleBranch(leaves[0], leaves[1]), merkleBranch(leaves[2], leaves[3])];
    const branchIndex = index >> 1;
    return {
      root: merkleBranch(...branches),
      siblings: [
        { isLeft: index % 2 === 1, hash: leaves[index ^ 1] },
        { isLeft: branchIndex === 1, hash: branches[branchIndex ^ 1] }
      ]
    };
  }

  function rootFromProof(leaf, siblings) {
    return siblings.reduce((child, { isLeft, hash }) =>
      isLeft ? merkleBranch(hash, child) : merkleBranch(child, hash), leaf);
  }

  function rootFromDisclosure(field, value, siblings) {
    return rootFromProof(merkleLeaf(field, value), siblings);
  }

  function batchSample(index) {
    return 'Sample journal entry ' + (index + 1);
  }

  function batchLeaf(index, text) {
    return merkleLeaf('Record ' + (index + 1), text);
  }

  function buildBatchTree(count) {
    const paddedCount = 2 ** Math.ceil(Math.log2(count));
    const padding = sha256(Uint8Array.of(2));
    const leaves = Array.from({ length: paddedCount }, (_, index) =>
      index < count ? batchLeaf(index, batchSample(index)) : padding);
    const levels = [leaves];
    while (levels.at(-1).length > 1) {
      const previous = levels.at(-1);
      levels.push(Array.from({ length: previous.length / 2 }, (_, index) =>
        merkleBranch(previous[2 * index], previous[2 * index + 1])));
    }
    return levels;
  }

  function batchPath(levels, index) {
    return levels.slice(0, -1).map((level, depth) => {
      const position = index >> depth;
      return { isLeft: position % 2 === 1, hash: level[position ^ 1] };
    });
  }

  function batchCommitment(count, root) {
    return encoder.encode(JSON.stringify(['orange-purse-batch-v1', count, hex(root)]));
  }

  function createSignedBatch(count) {
    const levels = buildBatchTree(count);
    const root = levels.at(-1)[0];
    const signedRoot = signWithFreshKey(ml_dsa65, batchCommitment(count, root));
    return { count, levels, root, signedRoot };
  }

  function checkBatchRecord(batch, index, text) {
    const { count, levels, root, signedRoot } = batch;
    const path = batchPath(levels, index);
    const computedRoot = rootFromProof(batchLeaf(index, text), path);
    return {
      signatureValid: verifySignature(ml_dsa65, batchCommitment(count, root), signedRoot.publicKey, signedRoot.signature),
      proofValid: hex(computedRoot) === hex(root),
      computedRoot
    };
  }

  function gridBody(type, fields) {
    return JSON.stringify(['orange-grid-demo-v1', type, fields]);
  }

  function offerBody(amount) {
    return gridBody('offer', ['Alice', 'Bob', amount, 'demo-output-01']);
  }

  function signGridRecord(body, signer) {
    const [signature, elapsed] = measure(() => ml_dsa65.sign(encoder.encode(body), signer.secretKey));
    return { body, signature, elapsed };
  }

  function gridRecordId({ body, signature }) {
    return hex(sha256(encoder.encode(JSON.stringify([body, hex(signature)]))));
  }

  function createGridReceipt(amount) {
    const alice = ml_dsa65.keygen();
    const bob = ml_dsa65.keygen();
    const offer = signGridRecord(offerBody(amount), alice);
    const claim = signGridRecord(gridBody('claim', [gridRecordId(offer)]), bob);
    const confirmation = signGridRecord(gridBody('confirmation', [gridRecordId(claim)]), alice);
    return { records: [offer, claim, confirmation], publicKeys: [alice.publicKey, bob.publicKey, alice.publicKey] };
  }

  function verifyGridReceipt(records, publicKeys) {
    return records.map((record, index) => {
      const [valid, elapsed] = measure(() =>
        ml_dsa65.verify(record.signature, encoder.encode(record.body), publicKeys[index]));
      const linkValid = index === 0 || JSON.parse(record.body)[2][0] === gridRecordId(records[index - 1]);
      return { valid, elapsed, linkValid };
    });
  }

  function keyListId(entry) {
    return hex(sha256(encoder.encode(JSON.stringify([entry.body, hex(entry.signature)]))));
  }

  function signKeyList({ identity, activeKey, recoveryKey, previous }, signer, algorithm) {
    const body = {
      type: 'orange-purse-key-list-v1',
      identity,
      version: previous ? previous.body.version + 1 : 1,
      previous: previous ? keyListId(previous) : null,
      activeKey,
      recoveryKey
    };
    const signature = algorithm.sign(encoder.encode(JSON.stringify(body)), signer.secretKey);
    return { body, signature };
  }

  function checkKeyList(history, originalKey, checkpoint) {
    const identity = hex(sha256(originalKey));
    const authorized = history.length >= 1 && history.length <= 3 && history.every(({ body, signature }, index) => {
      const previous = history[index - 1];
      if (body.type !== 'orange-purse-key-list-v1' || body.identity !== identity || body.version !== index + 1 ||
          body.previous !== (previous ? keyListId(previous) : null)) return false;
      const payload = encoder.encode(JSON.stringify(body));
      if (index < 2) {
        if (body.activeKey !== hex(originalKey) || (index === 0 ? body.recoveryKey !== null : !body.recoveryKey)) return false;
        return ed25519.verify(signature, payload, originalKey);
      }
      if (body.activeKey === previous.body.activeKey || body.recoveryKey !== previous.body.recoveryKey) return false;
      const registeredRecoveryKey = base16.decode(previous.body.recoveryKey.toUpperCase());
      return ml_dsa65.verify(signature, payload, registeredRecoveryKey);
    });
    const candidate = history.at(-1);
    let freshness = 'Unknown';
    if (checkpoint && candidate) {
      freshness = candidate.body.version === checkpoint.body.version && keyListId(candidate) === keyListId(checkpoint)
        ? 'Current'
        : 'Out of date';
    }
    return { authorized, freshness };
  }

  function add(parent, tag, content, className) {
    const element = document.createElement(tag);
    if (content !== undefined) element.textContent = content;
    if (className) element.className = className;
    parent.append(element);
    return element;
  }

  function renderResults(panel, algorithms, results = []) {
    const grid = panel.querySelector('.lab-results');
    const outputWasOpen = [...grid.children].map(card => card.querySelector('details')?.open);
    grid.replaceChildren();
    algorithms.forEach(({ name, family, quantum }, index) => {
      const card = add(grid, 'article', undefined, 'lab-result');
      add(card, 'p', family, 'lab-family');
      const heading = add(card, 'h3', name);
      card.dataset.qLevel = algorithmProfiles[quantum][0].replace(/\*$/, '');
      addQuantumProfile(card, heading, quantum);
      const result = results[index];
      if (!result) return;

      const metrics = add(card, 'dl');
      for (const [label, value] of Object.entries(result.metrics)) {
        const row = add(metrics, 'div');
        add(row, 'dt', label);
        add(row, 'dd', value);
      }
      if (result.verdict) {
        const verdict = add(card, 'p', result.verdict.text, 'lab-verdict');
        verdict.dataset.match = String(result.verdict.match);
      }
      if (!Object.keys(result.outputs).length) return;
      const details = add(card, 'details');
      details.open = outputWasOpen[index] ?? false;
      add(details, 'summary', 'Inspect output');
      for (const [label, value] of Object.entries(result.outputs)) {
        add(details, 'p', label, 'output-label');
        add(details, 'pre', value).tabIndex = 0;
      }
    });
  }

  function setupMessage(panel, onEdit) {
    const input = panel.querySelector('textarea');
    const button = panel.querySelector('[data-action="edit"]');
    function update() {
      panel.querySelector('[data-count]').textContent = bytes(encoder.encode(input.value).length) + ' UTF-8';
    }
    input.addEventListener('input', () => {
      update();
      onEdit();
    });
    if (button) button.disabled = false;
    button?.addEventListener('click', () => {
      const first = input.value.startsWith('!') ? '?' : '!';
      input.value = first + input.value.replace(/^./su, '');
      update();
      onEdit();
    });
    update();
    return input;
  }

  function enableAction(panel, name, status, failure, run) {
    const button = panel.querySelector('[data-action="' + name + '"]');
    button.disabled = false;
    button.addEventListener('click', async () => {
      try {
        await run();
      } catch (error) {
        console.error(error);
        status.textContent = failure;
      }
    });
    return button;
  }

  function setCode(panel, lines) {
    const code = panel.querySelector('.lab-code code');
    code.textContent = lines.join('\n\n');
    code.classList.add('language-javascript');
    code.parentElement.tabIndex = 0;
    globalThis.playgroundHighlight?.highlightElement(code);
  }

  function setupHashing(panel) {
    const status = panel.querySelector('.lab-status');
    let hasRun = false;
    const input = setupMessage(panel, () => {
      if (!hasRun) return;
      renderResults(panel, hashes);
      status.textContent = 'Message changed. Hash again to see the new fingerprints.';
    });

    renderResults(panel, hashes);
    enableAction(panel, 'hash', status, 'Hashing failed. Try again.', () => {
      const message = encoder.encode(input.value);
      const results = hashes.map(({ digest }) => {
        const [output, elapsed] = measure(() => fingerprint(digest, message));
        const encoded = hex(output);
        return {
          metrics: { 'Raw digest': bytes(output.length), 'Hex characters': number.format(encoded.length), 'Hash time': time(elapsed) },
          outputs: { 'Digest · hex': encoded }
        };
      });
      renderResults(panel, hashes, results);
      hasRun = true;
      status.textContent = 'Three fingerprints generated. Timings are for this run on your device.';
    });
    setCode(panel, [
      "import { sha256, sha512 } from '@noble/hashes/sha2.js';",
      "import { sha3_512 } from '@noble/hashes/sha3.js';",
      fingerprint.toString(),
      "const message = new TextEncoder().encode('Hello, Orange Purse!');\nconst digests = [sha256, sha512, sha3_512].map(digest => fingerprint(digest, message));"
    ]);
  }

  function setupSignatures(panel) {
    const status = panel.querySelector('.lab-status');
    const choices = [...panel.querySelectorAll('[data-signature-options] input')];
    const signersSelected = () => choices.filter(choice => choice.checked).map(choice => signatureOptions[choice.value]);
    let signed = [];
    let busy = false;

    function updateChoices() {
      const count = signersSelected().length;
      panel.querySelector('[data-signature-count]').textContent = count + ' selected';
      for (const choice of choices) {
        choice.disabled = busy || (choice.checked ? count === 1 : count === 3);
      }
    }

    function drawSignatures(verifications = []) {
      renderResults(panel, signersSelected(), signed.map(({ publicKey, signature, keyTime, signTime }, index) => {
        const encoded = base64(signature);
        const verification = verifications[index];
        const metrics = {
          'Public key': bytes(publicKey.length), 'Signature': bytes(signature.length),
          'Base64 characters': number.format(encoded.length), 'Key generation': time(keyTime), 'Sign time': time(signTime)
        };
        if (verification) metrics['Verify time'] = time(verification.elapsed);
        return {
          metrics,
          outputs: { 'Public key · Base64': base64(publicKey), 'Signature · Base64': encoded },
          verdict: verification && {
            match: verification.valid, text: verification.valid ? 'Signature verified' : 'Signature does not match'
          }
        };
      }));
    }

    const input = setupMessage(panel, () => {
      if (!signed.length) return;
      drawSignatures();
      status.textContent = 'Message edited. Verify the existing signatures against the current text.';
    });
    const verify = enableAction(panel, 'verify', status, 'Verification failed to run. Try signing again.', () => {
      const message = encoder.encode(input.value);
      const verifications = signersSelected().map(({ algorithm }, index) => {
        const { publicKey, signature } = signed[index];
        const [valid, elapsed] = measure(() => verifySignature(algorithm, message, publicKey, signature));
        return { valid, elapsed };
      });
      drawSignatures(verifications);
      const validCount = verifications.filter(verification => verification.valid).length;
      status.textContent = `${validCount} of ${verifications.length} signatures match the current message.`;
    });
    verify.disabled = true;
    const sign = enableAction(panel, 'sign', status, 'Signing failed. Try generating fresh demo keys again.', async () => {
      const message = encoder.encode(input.value);
      const edit = panel.querySelector('[data-action="edit"]');
      busy = true;
      sign.disabled = verify.disabled = input.disabled = edit.disabled = true;
      updateChoices();
      status.textContent = 'Generating keys and signing the sample…';
      try {
        // Let the browser show progress before the slower algorithms start.
        await new Promise(resolve => requestAnimationFrame(() => setTimeout(resolve, 0)));
        signed = signersSelected().map(({ algorithm }) => signWithFreshKey(algorithm, message));
        drawSignatures();
        status.textContent = 'Signed with fresh demo keys. Verify now, or change a character and verify again.';
      } finally {
        busy = false;
        sign.disabled = input.disabled = edit.disabled = false;
        verify.disabled = !signed.length;
        updateChoices();
      }
    });
    for (const choice of choices) {
      const [level] = algorithmProfiles[signatureOptions[choice.value].quantum];
      const name = choice.parentElement.querySelector('strong');
      name.classList.add('lab-q-heading');
      addQuantumBadge(name, level);
      choice.addEventListener('change', () => {
        signed = [];
        verify.disabled = true;
        updateChoices();
        drawSignatures();
        status.textContent = 'Selection changed. Sign the sample to compare the chosen algorithms.';
      });
    }
    updateChoices();
    drawSignatures();
    setCode(panel, [
      "import { schnorr } from '@noble/curves/secp256k1.js';",
      "import { ml_dsa65 } from '@noble/post-quantum/ml-dsa.js';",
      "import { ed25519 } from '@noble/curves/ed25519.js';",
      "import { falcon512padded } from '@noble/post-quantum/falcon.js';",
      "import { slh_dsa_sha2_128s } from '@noble/post-quantum/slh-dsa.js';",
      measure.toString(), signWithFreshKey.toString(), verifySignature.toString(),
      "const message = new TextEncoder().encode('Hello, Orange Purse!');\n// Use the algorithms chosen in the picker.\nconst selected = [schnorr, ml_dsa65];\nfor (const algorithm of selected) {\n  const { publicKey, signature } = signWithFreshKey(algorithm, message);\n  console.log(verifySignature(algorithm, message, publicKey, signature));\n}"
    ]);
  }

  function setupExchanges(panel) {
    const status = panel.querySelector('.lab-status');
    renderResults(panel, exchanges);
    enableAction(panel, 'exchange', status, 'The exchanges failed. Try again.', () => {
      const results = exchanges.map(({ exchange }) => {
        const [result, elapsed] = measure(exchange);
        const { alicePublicKey, bobPublicKey, cipherText, aliceSecret, bobSecret } = result;
        const alice = hex(aliceSecret);
        const bob = hex(bobSecret);
        const match = alice === bob;
        const sent = alicePublicKey ?? cipherText;
        return {
          metrics: {
            'Bob sends public key': bytes(bobPublicKey.length),
            [alicePublicKey ? 'Alice sends public key' : 'Alice sends ciphertext']: bytes(sent.length),
            'Shared secret': bytes(aliceSecret.length),
            'Exchange time': time(elapsed)
          },
          outputs: {
            'Bob’s public key · Base64': base64(bobPublicKey),
            [alicePublicKey ? 'Alice’s public key · Base64' : 'Alice’s ciphertext · Base64']: base64(sent),
            'Alice’s demo secret · hex': alice,
            'Bob’s demo secret · hex': bob
          },
          verdict: { match, text: match ? 'Alice and Bob derived the same secret' : 'Secrets differ' }
        };
      });
      renderResults(panel, exchanges, results);
      status.textContent = results.every(result => result.verdict.match)
        ? 'Both exchanges produced matching secrets for Alice and Bob.'
        : 'At least one exchange produced different secrets.';
    });
    setCode(panel, [
      "import { x25519 } from '@noble/curves/ed25519.js';",
      "import { ml_kem768 } from '@noble/post-quantum/ml-kem.js';",
      runX25519.toString(), runKem.toString(),
      'const classical = runX25519();\nconst postQuantum = runKem(ml_kem768);'
    ]);
  }

  function setupRandomness(panel) {
    const status = panel.querySelector('.lab-status');
    const size = panel.querySelector('select');
    renderResults(panel, encodings);
    size.addEventListener('change', () => {
      renderResults(panel, encodings);
      status.textContent = 'Generate a fresh sample at this size.';
    });
    enableAction(panel, 'generate', status, 'Random bytes could not be generated. Try again.', () => {
      const [sample, elapsed] = measure(() => randomBytes(Number(size.value)));
      const results = encodings.map(({ codec }) => {
        const [{ encoded, decoded }, encodeTime] = measure(() => encodeSample(codec, sample));
        const match = hex(decoded) === hex(sample);
        return {
          metrics: {
            'Raw sample': bytes(sample.length),
            'Encoded characters': number.format(encoded.length),
            'Encode and decode': time(encodeTime)
          },
          outputs: { 'Encoded sample': encoded },
          verdict: { match, text: match ? 'Decodes to the original bytes' : 'Decoded bytes differ' }
        };
      });
      renderResults(panel, encodings, results);
      status.textContent = 'Generated ' + bytes(sample.length) + ' of random data in ' + time(elapsed) + '.';
    });
    setCode(panel, [
      "import { base16, base58, base64 } from '@scure/base';",
      randomBytes.toString(), encodeSample.toString(),
      'const sample = randomBytes(32);\nconst representations = [base16, base58, base64].map(codec => encodeSample(codec, sample));'
    ]);
  }

  function setupEncryption(panel) {
    const status = panel.querySelector('.lab-status');
    let sealed = [];

    function drawCiphertexts(decryptions = []) {
      renderResults(panel, ciphers, sealed.map(({ nonce, ciphertext, elapsed, messageLength }, index) => {
        const outputs = {
          'Nonce · Base64': base64(nonce),
          'Ciphertext and tag · Base64': base64(ciphertext)
        };
        const metrics = {
          'Nonce': bytes(nonce.length), 'Ciphertext and tag': bytes(ciphertext.length),
          'Authentication tag': bytes(ciphertext.length - messageLength), 'Encrypt time': time(elapsed)
        };
        const decryption = decryptions[index];
        if (decryption?.modified) outputs['Modified ciphertext and tag · Base64'] = base64(decryption.modified);
        if (decryption?.plaintext !== undefined) outputs['Recovered text'] = decryption.plaintext || '(empty text)';
        if (decryption) metrics['Decrypt time'] = time(decryption.elapsed);
        return { metrics, outputs, verdict: decryption?.verdict };
      }));
    }

    function checkCiphertexts(tamper) {
      const decryptions = sealed.map((sample, index) => {
        const modified = tamper ? flipBit(sample.ciphertext) : null;
        const start = performance.now();
        try {
          const plaintext = decryptSample(ciphers[index].cipher, sample, modified ?? sample.ciphertext);
          return {
            modified, plaintext: decoder.decode(plaintext), elapsed: performance.now() - start,
            verdict: { match: !tamper, text: tamper ? 'Modified data was accepted' : 'Authenticated and decrypted' }
          };
        } catch (error) {
          if (!tamper || !(error instanceof Error) || !error.message.endsWith('invalid tag')) throw error;
          return {
            modified, elapsed: performance.now() - start,
            verdict: { match: true, text: 'Authentication rejected modified data' }
          };
        }
      });
      drawCiphertexts(decryptions);
      const expected = decryptions.filter(result => result.verdict.match).length;
      status.textContent = tamper
        ? expected + ' of ' + ciphers.length + ' ciphers rejected the modified data.'
        : 'Both original ciphertexts authenticated and decrypted.';
    }

    const input = setupMessage(panel, () => {
      if (!sealed.length) return;
      sealed = [];
      decrypt.disabled = tamper.disabled = true;
      drawCiphertexts();
      status.textContent = 'Message changed. Encrypt again to try the new text.';
    });
    const decrypt = enableAction(panel, 'decrypt', status, 'Decryption could not run. Try encrypting again.', () => checkCiphertexts(false));
    const tamper = enableAction(panel, 'tamper', status, 'The tamper test could not run. Try encrypting again.', () => checkCiphertexts(true));
    decrypt.disabled = tamper.disabled = true;
    enableAction(panel, 'encrypt', status, 'Encryption failed. Try again.', () => {
      const message = encoder.encode(input.value);
      sealed = ciphers.map(config => ({ ...encryptSample(config, message), messageLength: message.length }));
      decrypt.disabled = tamper.disabled = false;
      drawCiphertexts();
      status.textContent = 'Both ciphers encrypted the message. Try decrypting the originals or flipping a bit.';
    });
    drawCiphertexts();
    setCode(panel, [
      "import { gcm } from '@noble/ciphers/aes.js';",
      "import { xchacha20poly1305 } from '@noble/ciphers/chacha.js';",
      randomBytes.toString(), measure.toString(), encryptSample.toString(), flipBit.toString(), decryptSample.toString(),
      "const message = new TextEncoder().encode('Hello, Orange Purse!');\nconst examples = [\n  { cipher: gcm, nonceLength: 12 },\n  { cipher: xchacha20poly1305, nonceLength: 24 }\n];\n\nfor (const config of examples) {\n  const sample = encryptSample(config, message);\n  decryptSample(config.cipher, sample, sample.ciphertext);\n  try {\n    decryptSample(config.cipher, sample, flipBit(sample.ciphertext));\n  } catch (error) {\n    console.log(error.message);\n  }\n}"
    ]);
  }

  function setupDerivation(panel) {
    const status = panel.querySelector('.lab-status');
    const context = panel.querySelector('#derivation-context');
    const passphrase = panel.querySelector('#derivation-passphrase');
    let inputKey;
    let salt;
    let previousKeys;

    renderResults(panel, derivations);
    for (const input of [context, passphrase]) {
      input.addEventListener('input', () => {
        renderResults(panel, derivations);
        status.textContent = 'Input changed. Derive both keys to compare the outputs.';
      });
    }

    const newSalt = enableAction(panel, 'salt', status, 'A new salt could not be generated. Try again.', () => {
      salt = randomBytes(16);
      renderResults(panel, derivations);
      status.textContent = 'New random salt ready. Derive both keys to use it.';
    });
    const derive = enableAction(panel, 'derive', status, 'Key derivation failed. Try again.', async () => {
      const controls = [derive, newSalt, context, passphrase];
      for (const control of controls) control.disabled = true;
      try {
        inputKey ??= randomBytes(32);
        salt ??= randomBytes(16);
        const contextBytes = encoder.encode(context.value);
        const passphraseBytes = encoder.encode(passphrase.value);
        const [contextKey, hkdfTime] = measure(() => deriveContextKey(inputKey, salt, contextBytes));
        status.textContent = 'Deriving the sample passphrase key with Argon2id…';
        const start = performance.now();
        const passphraseKey = await derivePassphraseKey(passphraseBytes, salt);
        const argonTime = performance.now() - start;
        const encodedKeys = [hex(contextKey), hex(passphraseKey)];
        const results = [
          {
            metrics: {
              'Random input key': bytes(inputKey.length), 'Context label': bytes(contextBytes.length),
              'Derived key': bytes(contextKey.length), 'Derive time': time(hkdfTime)
            },
            outputs: { 'Salt · hex': hex(salt), 'Derived key · hex': encodedKeys[0] }
          },
          {
            metrics: {
              'Sample passphrase': bytes(passphraseBytes.length), 'Memory cost': number.format(argonOptions.m) + ' KiB',
              'Passes': number.format(argonOptions.t), 'Derived key': bytes(passphraseKey.length), 'Derive time': time(argonTime)
            },
            outputs: { 'Salt · hex': hex(salt), 'Derived key · hex': encodedKeys[1] }
          }
        ];
        if (previousKeys) {
          results.forEach((result, index) => {
            result.metrics['Previous run'] = previousKeys[index] === encodedKeys[index] ? 'Same key' : 'Different key';
          });
        }
        renderResults(panel, derivations, results);
        previousKeys = encodedKeys;
        status.textContent = 'Both keys derived. Change one input or derive again with the same settings.';
      } finally {
        for (const control of controls) control.disabled = false;
      }
    });
    setCode(panel, [
      "import { hkdf } from '@noble/hashes/hkdf.js';",
      "import { sha256 } from '@noble/hashes/sha2.js';",
      "import { argon2idAsync } from '@noble/hashes/argon2.js';",
      'const argonOptions = {\n' + Object.entries(argonOptions).map(([name, value]) => '  ' + name + ': ' + value).join(',\n') + '\n};',
      randomBytes.toString(), deriveContextKey.toString(), derivePassphraseKey.toString(),
      "const encoder = new TextEncoder();\nconst salt = randomBytes(16);\nconst inputKey = randomBytes(32);\nconst contextKey = deriveContextKey(inputKey, salt, encoder.encode('Orange Purse backup'));\nconst passphraseKey = await derivePassphraseKey(encoder.encode('orange paper wallet'), salt);"
    ]);
  }

  function setupMerkleProof(panel) {
    const fields = [
      ['Project', 'Orange Purse'],
      ['Role', 'Research collaborator'],
      ['Region', 'Pacific'],
      ['Cohort', 'Demo group A']
    ];
    const algorithm = [{ name: 'SHA-256 inclusion proof', family: 'Selective disclosure', quantum: 'merkle' }];
    const selection = panel.querySelector('#merkle-field');
    const value = panel.querySelector('#merkle-value');
    const status = panel.querySelector('.lab-status');
    let current;

    function draw(verification) {
      if (!current) {
        renderResults(panel, algorithm);
        return;
      }
      const { field, original, proof, elapsed } = current;
      const metrics = {
        'Root': bytes(proof.root.length), 'Sibling hashes': proof.siblings.length,
        'Raw sibling hashes': bytes(proof.siblings.reduce((size, sibling) => size + sibling.hash.length, 0)),
        'Build time': time(elapsed)
      };
      const outputs = { 'Original disclosed field · JSON': JSON.stringify([field, original]), 'Trusted root · hex': hex(proof.root) };
      for (const [index, sibling] of proof.siblings.entries()) {
        outputs['Step ' + (index + 1) + ' · ' + (sibling.isLeft ? 'left' : 'right') + ' sibling · hex'] = hex(sibling.hash);
      }
      if (verification) {
        metrics['Verify time'] = time(verification.elapsed);
        outputs['Checked field · JSON'] = JSON.stringify([field, value.value]);
        outputs['Recomputed root · hex'] = hex(verification.root);
      }
      renderResults(panel, algorithm, [{
        metrics, outputs,
        verdict: verification && {
          match: verification.valid,
          text: verification.valid ? 'Proof matches the trusted root' : 'Proof does not match the trusted root'
        }
      }]);
    }

    const verify = enableAction(panel, 'check', status, 'The proof could not be verified.', () => {
      const [root, elapsed] = measure(() => rootFromDisclosure(current.field, value.value, current.proof.siblings));
      const valid = hex(root) === hex(current.proof.root);
      draw({ root, elapsed, valid });
      status.textContent = valid
        ? 'Verified. The revealed value belongs to the original sample record.'
        : 'Verification failed. The revealed value produces a different root.';
    });
    verify.disabled = true;
    enableAction(panel, 'prove', status, 'The proof could not be built.', () => {
      const index = Number(selection.value);
      const [field, original] = fields[index];
      const [proof, elapsed] = measure(() => buildFourFieldProof(fields, index));
      current = { field, original, proof, elapsed };
      value.value = original;
      value.disabled = verify.disabled = false;
      draw();
      status.textContent = 'Proof ready. Verify the original value or edit it and verify again.';
    });
    selection.disabled = false;
    selection.addEventListener('change', () => {
      current = undefined;
      value.value = fields[Number(selection.value)][1];
      value.disabled = verify.disabled = true;
      draw();
      status.textContent = 'Build a proof for the newly selected field.';
    });
    value.addEventListener('input', () => {
      draw();
      status.textContent = 'Revealed value edited. Verify it against the same proof and root.';
    });
    draw();
    setCode(panel, [
      "import { sha256 } from '@noble/hashes/sha2.js';",
      'const encoder = new TextEncoder();',
      merkleLeaf.toString(), merkleBranch.toString(), buildFourFieldProof.toString(), rootFromProof.toString(), rootFromDisclosure.toString(),
      'const fields = ' + JSON.stringify(fields, null, 2) + ';',
      "const { root, siblings } = buildFourFieldProof(fields, 1);\nconst computed = rootFromDisclosure('Role', 'Research collaborator', siblings);\nconsole.log(root.every((byte, i) => byte === computed[i]));"
    ]);
  }

  function setupHybrid(panel) {
    const mechanisms = [
      { name: 'ML-KEM-768', family: 'Post-quantum · FIPS 203', quantum: 'mlkem', kem: ml_kem768 },
      { name: 'X-Wing', family: 'Hybrid · ML-KEM-768 + X25519', quantum: 'xwing', kem: ml_kem768_x25519 }
    ];
    const status = panel.querySelector('.lab-status');
    let exchanges = [];

    function draw(tampered = []) {
      const standalone = exchanges[0];
      renderResults(panel, mechanisms, exchanges.map((sample, index) => {
        const test = tampered[index];
        const bobSecret = test?.secret ?? sample.bobSecret;
        const match = hex(sample.aliceSecret) === hex(bobSecret);
        const metrics = {
          'Bob’s public key': bytes(sample.bobPublicKey.length), 'Alice’s ciphertext': bytes(sample.cipherText.length),
          'Shared secret': bytes(sample.aliceSecret.length), 'Full exchange time': time(sample.elapsed)
        };
        if (index > 0) {
          metrics['Extra public-key bytes'] = bytes(sample.bobPublicKey.length - standalone.bobPublicKey.length);
          metrics['Extra ciphertext bytes'] = bytes(sample.cipherText.length - standalone.cipherText.length);
        }
        const outputs = {
          'Bob’s public key · Base64': base64(sample.bobPublicKey),
          'Alice’s original ciphertext · Base64': base64(sample.cipherText),
          'Alice’s original secret · hex': hex(sample.aliceSecret),
          'Bob’s secret · hex': hex(bobSecret)
        };
        if (test) {
          metrics['Modified decapsulation'] = time(test.elapsed);
          outputs['Modified ciphertext · Base64'] = base64(test.modified);
        }
        return { metrics, outputs, verdict: { match, text: match ? 'Alice and Bob derived the same secret' : 'Alice and Bob derived different secrets' } };
      }));
    }

    const tamper = enableAction(panel, 'tamper', status, 'Modified decapsulation failed. Try a fresh run.', () => {
      const changed = mechanisms.map(({ kem }, index) => {
        const { cipherText, bobSecretKey } = exchanges[index];
        const modified = flipBit(cipherText);
        const [secret, elapsed] = measure(() => kem.decapsulate(modified, bobSecretKey));
        return { modified, secret, elapsed };
      });
      draw(changed);
      const mismatches = changed.filter(({ secret }, index) => hex(secret) !== hex(exchanges[index].aliceSecret)).length;
      status.textContent = mismatches + ' of ' + mechanisms.length + ' modified ciphertexts produced a different secret for Bob.';
    });
    tamper.disabled = true;
    enableAction(panel, 'exchange', status, 'The encapsulation runs failed. Try again.', () => {
      exchanges = mechanisms.map(({ kem }) => {
        const [sample, elapsed] = measure(() => runKem(kem));
        return { ...sample, elapsed };
      });
      tamper.disabled = false;
      draw();
      const matches = exchanges.filter(({ aliceSecret, bobSecret }) => hex(aliceSecret) === hex(bobSecret)).length;
      status.textContent = matches + ' of ' + mechanisms.length + ' original exchanges produced matching secrets.';
    });
    draw();
    setCode(panel, [
      "import { ml_kem768 } from '@noble/post-quantum/ml-kem.js';",
      "import { ml_kem768_x25519 } from '@noble/post-quantum/hybrid.js';",
      runKem.toString(), flipBit.toString(),
      'for (const kem of [ml_kem768, ml_kem768_x25519]) {\n  const sample = runKem(kem);\n  const modified = flipBit(sample.cipherText);\n  const changedSecret = kem.decapsulate(modified, sample.bobSecretKey);\n  console.log(sample.aliceSecret, sample.bobSecret, changedSecret);\n}'
    ]);
  }

  function setupSignedRecords(panel) {
    const stages = [
      { name: 'Offer', family: 'Alice · payer', quantum: 'receipt' },
      { name: 'Claim', family: 'Bob · recipient', quantum: 'receipt' },
      { name: 'Confirmation', family: 'Alice · payer', quantum: 'receipt' }
    ];
    const amount = panel.querySelector('#receipt-amount');
    const status = panel.querySelector('.lab-status');
    let receipt;

    function draw(records = [], verdicts = []) {
      renderResults(panel, stages, records.map((record, index) => {
        const { body, signature, elapsed } = record;
        const publicKey = receipt.publicKeys[index];
        const verdict = verdicts[index];
        const metrics = {
          'Payload': bytes(encoder.encode(body).length), 'Public key': bytes(publicKey.length),
          'Signature': bytes(signature.length), 'Sign time': time(elapsed)
        };
        if (verdict) {
          metrics['Signature check'] = verdict.valid ? 'Pass' : 'Fail';
          if (index > 0) metrics['Previous record link'] = verdict.linkValid ? 'Pass' : 'Fail';
          metrics['Verify time'] = time(verdict.elapsed);
        }
        const match = verdict?.valid && verdict.linkValid;
        return {
          metrics,
          outputs: {
            'Payload · exact JSON': body,
            'Record ID · SHA-256 hex': gridRecordId(record),
            'Signer’s public key · Base64': base64(publicKey),
            'Signature · Base64': base64(signature)
          },
          verdict: verdict && { match, text: match ? 'Record checks passed' : 'Record checks failed' }
        };
      }));
    }

    const verify = enableAction(panel, 'verify', status, 'The receipt could not be verified.', () => {
      if (!amount.reportValidity()) return;
      const [offer, claim, confirmation] = receipt.records;
      const candidate = [{ ...offer, body: offerBody(amount.valueAsNumber) }, claim, confirmation];
      const verdicts = verifyGridReceipt(candidate, receipt.publicKeys);
      draw(candidate, verdicts);
      const signatures = verdicts.filter(result => result.valid).length;
      const links = verdicts.slice(1).filter(result => result.linkValid).length;
      status.textContent = signatures === 3 && links === 2
        ? 'Receipt verified. All three signatures and both links passed.'
        : 'Receipt rejected. ' + signatures + ' of 3 signatures and ' + links + ' of 2 links passed.';
    });
    verify.disabled = true;
    enableAction(panel, 'create', status, 'The receipt could not be signed. Try again.', () => {
      if (!amount.reportValidity()) return;
      receipt = createGridReceipt(amount.valueAsNumber);
      draw(receipt.records);
      verify.disabled = false;
      status.textContent = 'Signed receipt ready. Verify it as issued or edit the offered amount first.';
    });
    amount.disabled = false;
    amount.addEventListener('input', () => {
      if (!receipt) return;
      draw(receipt.records);
      status.textContent = 'Offer edited. Verify against the original signatures and links.';
    });
    draw();
    setCode(panel, [
      "import { ml_dsa65 } from '@noble/post-quantum/ml-dsa.js';",
      "import { sha256 } from '@noble/hashes/sha2.js';",
      "import { base16 } from '@scure/base';",
      'const encoder = new TextEncoder();\nconst hex = ' + hex.toString() + ';',
      measure.toString(), gridBody.toString(), offerBody.toString(), signGridRecord.toString(),
      gridRecordId.toString(), createGridReceipt.toString(), verifyGridReceipt.toString(),
      'const { records, publicKeys } = createGridReceipt(2500);\nconst original = verifyGridReceipt(records, publicKeys);\nrecords[0] = { ...records[0], body: offerBody(5000) };\nconst edited = verifyGridReceipt(records, publicKeys);'
    ]);
  }

  function setupSignedBatches(panel) {
    const size = panel.querySelector('#batch-size');
    const checkFields = panel.querySelector('[data-batch-fields]');
    const indexInput = panel.querySelector('#batch-index');
    const value = panel.querySelector('#batch-value');
    const status = panel.querySelector('.lab-status');
    const cards = [
      { name: 'One signature per entry', family: 'Storage comparison', quantum: 'mldsa' },
      { name: 'One signature for the batch', family: 'Storage comparison', quantum: 'batch' },
      { name: 'Result for this entry', family: 'Verification', quantum: 'batch' }
    ];
    let batch;

    function draw(check) {
      if (!batch) {
        renderResults(panel, []);
        return;
      }
      const { count, root, signedRoot, levels, buildTime } = batch;
      const rawProof = root.length * (levels.length - 1);
      const signatureBytes = signedRoot.signature.length;
      const results = [
        {
          metrics: {
            'Signatures': number.format(count), 'Signature per entry': bytes(signatureBytes),
            'Total bytes': bytes(count * signatureBytes)
          },
          outputs: {}
        },
        {
          metrics: {
            'Shared signature': bytes(signatureBytes), 'Proof per entry': bytes(rawProof),
            'Total bytes': bytes(signatureBytes + count * rawProof),
            'Batch setup time': time(buildTime), 'Sign root': time(signedRoot.signTime)
          },
          outputs: {
            'Signed batch header · JSON': decoder.decode(batchCommitment(count, root)),
            'Publisher’s public key · Base64': base64(signedRoot.publicKey),
            'Root signature · Base64': base64(signedRoot.signature)
          }
        }
      ];
      if (check) {
        const { signatureValid, proofValid, elapsed, computedRoot } = check;
        const recordNumber = indexInput.valueAsNumber;
        const path = batchPath(levels, recordNumber - 1);
        results.push({
          metrics: {
            'Record number': number.format(recordNumber),
            'Publisher signature': signatureValid ? 'Valid' : 'Invalid',
            'Entry belongs to batch': proofValid ? 'Yes' : 'No',
            'Check time': time(elapsed)
          },
          outputs: {
            'Root from this entry · hex': hex(computedRoot),
            'Proof hashes in order · JSON': JSON.stringify(path.map(({ isLeft, hash }) =>
              [isLeft ? 'left' : 'right', hex(hash)]), null, 2)
          },
          verdict: {
            match: signatureValid && proofValid,
            text: signatureValid && proofValid ? 'Entry verified' : 'Entry could not be verified'
          }
        });
      }
      renderResults(panel, cards, results);
    }

    size.disabled = false;
    size.addEventListener('change', () => {
      batch = undefined;
      checkFields.hidden = true;
      draw();
      status.textContent = 'Create a signed batch at the new size.';
    });
    enableAction(panel, 'build', status, 'Could not create the signed batch. Try again.', () => {
      const [created, buildTime] = measure(() => createSignedBatch(Number(size.value)));
      batch = { ...created, buildTime };
      indexInput.max = batch.count;
      indexInput.value = 1;
      value.value = batchSample(0);
      edit.textContent = 'Change the sample text';
      checkFields.hidden = false;
      draw();
      status.textContent = 'Batch signed. Check the first entry or choose another record number.';
    });
    enableAction(panel, 'verify', status, 'Could not check the entry. Try again.', () => {
      if (!indexInput.reportValidity()) return;
      const [check, elapsed] = measure(() => checkBatchRecord(batch, indexInput.valueAsNumber - 1, value.value));
      draw({ ...check, elapsed });
      status.textContent = check.signatureValid && check.proofValid
        ? 'Both checks passed. This entry belongs to the signed batch.'
        : check.signatureValid
          ? 'The publisher’s signature is valid. The edited entry failed its membership check.'
          : 'The publisher’s signature could not be verified.';
    });
    const edit = enableAction(panel, 'edit', status, 'Could not change the sample text.', () => {
      if (!indexInput.reportValidity()) return;
      const original = batchSample(indexInput.valueAsNumber - 1);
      value.value = value.value === original ? original + ' (edited)' : original;
      updateEditLabel();
      draw();
      status.textContent = 'Check the entry again to see whether this text belongs to the batch.';
    });
    function updateEditLabel() {
      const hasChanged = indexInput.validity.valid && value.value !== batchSample(indexInput.valueAsNumber - 1);
      edit.textContent = hasChanged ? 'Restore the sample text' : 'Change the sample text';
    }
    indexInput.addEventListener('input', () => {
      value.value = indexInput.validity.valid ? batchSample(indexInput.valueAsNumber - 1) : '';
      updateEditLabel();
      draw();
      status.textContent = 'Check this record number against the signed batch.';
    });
    value.addEventListener('input', () => {
      updateEditLabel();
      draw();
      status.textContent = 'Entry edited. Check it again against the same signed batch.';
    });
    draw();
    setCode(panel, [
      "import { sha256 } from '@noble/hashes/sha2.js';",
      "import { ml_dsa65 } from '@noble/post-quantum/ml-dsa.js';",
      "import { base16 } from '@scure/base';",
      'const encoder = new TextEncoder();\nconst hex = ' + hex.toString() + ';',
      measure.toString(), signWithFreshKey.toString(), verifySignature.toString(),
      merkleLeaf.toString(), merkleBranch.toString(), rootFromProof.toString(),
      batchSample.toString(), batchLeaf.toString(), buildBatchTree.toString(), batchPath.toString(),
      batchCommitment.toString(), createSignedBatch.toString(), checkBatchRecord.toString(),
      "const batch = createSignedBatch(4);\nconsole.log(checkBatchRecord(batch, 0, batchSample(0)));\nconsole.log(checkBatchRecord(batch, 0, 'Changed entry'));"
    ]);
  }

  function setupKeyRotation(panel) {
    const status = panel.querySelector('.lab-status');
    const checkControls = panel.querySelector('[data-rotation-controls]');
    const checkpoint = panel.querySelector('[data-checkpoint]');
    const steps = [...panel.querySelectorAll('[data-rotation-step]')];
    const stepProfiles = ['rotationStart', 'rotationRecovery', 'rotationNew'];
    const nextActions = ['Create Alex’s identity', 'Register recovery key', 'Switch to a new signing key'];
    steps.forEach((step, index) => addQuantumProfile(step, step.querySelector('.lab-q-heading'), stepProfiles[index]));
    let history = [];
    let original;
    let recovery;

    function draw(checked, result) {
      const latest = history.at(-1);
      if (!latest) {
        renderResults(panel, []);
        return;
      }
      const { body } = latest;
      const cards = [{ name: 'Alex’s identity', family: 'Current key list', quantum: stepProfiles[body.version - 1] }];
      const results = [{
        metrics: {
          'Person': 'Alex', 'Version': body.version,
          'Signing key': body.version === 3 ? 'New · ML-DSA-65' : 'Original · Ed25519',
          'Recovery key': body.recoveryKey ? 'Registered' : 'Still to register'
        },
        outputs: {
          'Stable identity ID · hex': body.identity,
          'Current key list · JSON': JSON.stringify(body, null, 2)
        }
      }];
      if (result) {
        cards.push({ name: 'What the verifier sees', family: 'Verification', quantum: 'rotationHistory' });
        results.push({
          metrics: {
            'Copy checked': 'Version ' + checked.body.version,
            'Signatures and key changes': result.authorized ? 'Valid' : 'Invalid',
            'Freshness': result.freshness
          },
          outputs: {
            'Checked key list · JSON': JSON.stringify(checked.body, null, 2),
            'Signature · Base64': base64(checked.signature)
          }
        });
      }
      renderResults(panel, cards, results);
    }

    function updateSteps() {
      const version = history.length;
      steps.forEach((step, index) => {
        step.toggleAttribute('data-done', index < version);
        if (index === version) step.setAttribute('aria-current', 'step');
        else step.removeAttribute('aria-current');
      });
      advance.hidden = version === 3;
      if (version < 3) advance.textContent = nextActions[version];
      reset.hidden = version === 0;
      checkControls.hidden = version !== 3;
      draw();
    }

    function checkCopy(version) {
      const copy = history.slice(0, version);
      const result = checkKeyList(copy, original.publicKey, checkpoint.checked ? history.at(-1) : null);
      draw(copy.at(-1), result);
      if (!result.authorized) status.textContent = 'This copy could not be authenticated.';
      else if (result.freshness === 'Unknown') status.textContent = 'The signatures are valid. Without a known latest version, the verifier cannot tell how current this copy is.';
      else if (result.freshness === 'Out of date') status.textContent = 'This backup is authentic. It predates the switch to Alex’s new signing key.';
      else status.textContent = 'This copy is authentic and current. It shows Alex’s new signing key.';
    }

    const current = enableAction(panel, 'current', status, 'Could not check the current copy.', () => checkCopy(3));
    enableAction(panel, 'backup', status, 'Could not check the older backup.', () => checkCopy(2));
    const advance = enableAction(panel, 'advance', status, 'Could not complete this step. Try again.', () => {
      const previous = history.at(-1);
      if (!previous) {
        original = ed25519.keygen();
        history.push(signKeyList({
          identity: hex(sha256(original.publicKey)), activeKey: hex(original.publicKey), recoveryKey: null
        }, original, ed25519));
        status.textContent = 'Alex’s identity is ready. Register a recovery key while the original key is available.';
      } else if (history.length === 1) {
        recovery = ml_dsa65.keygen();
        history.push(signKeyList({ ...previous.body, recoveryKey: hex(recovery.publicKey), previous }, original, ed25519));
        original = { publicKey: original.publicKey };
        status.textContent = 'Recovery key registered. The lab has set aside the original secret key to simulate losing access.';
      } else {
        const replacement = ml_dsa65.keygen();
        history.push(signKeyList({ ...previous.body, activeKey: hex(replacement.publicKey), previous }, recovery, ml_dsa65));
        status.textContent = 'Alex’s signing key changed and the identity stayed the same. Check the latest copy or the older backup.';
      }
      updateSteps();
      if (history.length === 3) current.focus();
    });
    const reset = enableAction(panel, 'reset', status, 'Could not restart the demo.', () => {
      history = [];
      original = recovery = undefined;
      checkpoint.checked = true;
      updateSteps();
      status.textContent = 'Ready to create a new demo identity.';
      advance.focus();
    });
    checkpoint.addEventListener('change', () => {
      draw();
      status.textContent = 'Check either copy again with this verifier setting.';
    });
    updateSteps();
    setCode(panel, [
      "import { ed25519 } from '@noble/curves/ed25519.js';",
      "import { ml_dsa65 } from '@noble/post-quantum/ml-dsa.js';",
      "import { sha256 } from '@noble/hashes/sha2.js';",
      "import { base16 } from '@scure/base';",
      'const encoder = new TextEncoder();\nconst hex = ' + hex.toString() + ';',
      keyListId.toString(), signKeyList.toString(), checkKeyList.toString(),
      'const original = ed25519.keygen();\nconst recovery = ml_dsa65.keygen();\nconst replacement = ml_dsa65.keygen();',
      'const first = signKeyList({\n  identity: hex(sha256(original.publicKey)),\n  activeKey: hex(original.publicKey),\n  recoveryKey: null\n}, original, ed25519);',
      'const backup = signKeyList({\n  ...first.body, recoveryKey: hex(recovery.publicKey), previous: first\n}, original, ed25519);',
      'const latest = signKeyList({\n  ...backup.body, activeKey: hex(replacement.publicKey), previous: backup\n}, recovery, ml_dsa65);',
      'console.log(checkKeyList([first, backup, latest], original.publicKey, latest));\nconsole.log(checkKeyList([first, backup], original.publicKey, latest));'
    ]);
  }

  setupHashing(document.querySelector('#hashing'));
  setupSignatures(document.querySelector('#signatures'));
  setupExchanges(document.querySelector('#key-establishment'));
  setupRandomness(document.querySelector('#randomness'));
  setupEncryption(document.querySelector('#encryption'));
  setupDerivation(document.querySelector('#derivation'));
  setupMerkleProof(document.querySelector('#merkle-proofs'));
  setupHybrid(document.querySelector('#hybrid-cryptography'));
  setupSignedRecords(document.querySelector('#signed-records'));
  setupSignedBatches(document.querySelector('#signed-batches'));
  setupKeyRotation(document.querySelector('#key-rotation'));
})();
