(() => {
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
  showExperiment(Boolean(location.hash));

  if (!globalThis.playgroundCrypto) {
    for (const panel of livePanels) {
      panel.querySelector('.lab-status').textContent = 'The local cryptography library could not load. Reload the page and try again.';
    }
    return;
  }

  const {
    sha256, sha512, sha3_512, schnorr, ml_dsa65, x25519, ml_kem768, ml_kem768_x25519,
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
    { name: 'SHA-256', family: 'SHA-2', digest: sha256 },
    { name: 'SHA-512', family: 'SHA-2', digest: sha512 },
    { name: 'SHA3-512', family: 'SHA-3', digest: sha3_512 }
  ];
  const signers = [
    { name: 'BIP340 Schnorr', family: 'Classical · Bitcoin', algorithm: schnorr },
    { name: 'ML-DSA-65', family: 'Post-quantum', algorithm: ml_dsa65 }
  ];
  const exchanges = [
    { name: 'X25519', family: 'Classical · Web', exchange: runX25519 },
    { name: 'ML-KEM-768', family: 'Post-quantum', exchange: () => runKem(ml_kem768) }
  ];
  const encodings = [
    { name: 'Hex', family: '16 symbols', codec: base16 },
    { name: 'Base58', family: '58 symbols', codec: base58 },
    { name: 'Base64', family: '64 symbols + padding', codec: base64Codec }
  ];
  const ciphers = [
    { name: 'AES-256-GCM', family: 'Block cipher', cipher: gcm, nonceLength: 12 },
    { name: 'XChaCha20-Poly1305', family: 'Stream cipher', cipher: xchacha20poly1305, nonceLength: 24 }
  ];
  const derivations = [
    { name: 'HKDF-SHA-256', family: 'From a random key' },
    { name: 'Argon2id', family: 'From a passphrase' }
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

  function rootFromDisclosure(field, value, siblings) {
    return siblings.reduce((child, { isLeft, hash }) =>
      isLeft ? merkleBranch(hash, child) : merkleBranch(child, hash), merkleLeaf(field, value));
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
    algorithms.forEach(({ name, family }, index) => {
      const card = add(grid, 'article', undefined, 'lab-result');
      add(card, 'p', family, 'lab-family');
      add(card, 'h3', name);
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
    let signed = [];

    function drawSignatures(verifications = []) {
      renderResults(panel, signers, signed.map(({ publicKey, signature, keyTime, signTime }, index) => {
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
      const verifications = signers.map(({ algorithm }, index) => {
        const { publicKey, signature } = signed[index];
        const [valid, elapsed] = measure(() => verifySignature(algorithm, message, publicKey, signature));
        return { valid, elapsed };
      });
      drawSignatures(verifications);
      const validCount = verifications.filter(verification => verification.valid).length;
      status.textContent = `${validCount} of ${signers.length} signatures match the current message.`;
    });
    verify.disabled = true;
    enableAction(panel, 'sign', status, 'Signing failed. Try generating fresh demo keys again.', () => {
      const message = encoder.encode(input.value);
      signed = signers.map(({ algorithm }) => signWithFreshKey(algorithm, message));
      verify.disabled = false;
      drawSignatures();
      status.textContent = 'Signed with fresh demo keys. Verify now, or change a character and verify again.';
    });
    drawSignatures();
    setCode(panel, [
      "import { schnorr } from '@noble/curves/secp256k1.js';",
      "import { ml_dsa65 } from '@noble/post-quantum/ml-dsa.js';",
      measure.toString(), signWithFreshKey.toString(), verifySignature.toString(),
      "const message = new TextEncoder().encode('Hello, Orange Purse!');\nfor (const algorithm of [schnorr, ml_dsa65]) {\n  const { publicKey, signature } = signWithFreshKey(algorithm, message);\n  console.log(verifySignature(algorithm, message, publicKey, signature));\n}"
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
    const algorithm = [{ name: 'SHA-256 inclusion proof', family: 'Selective disclosure' }];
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
      merkleLeaf.toString(), merkleBranch.toString(), buildFourFieldProof.toString(), rootFromDisclosure.toString(),
      'const fields = ' + JSON.stringify(fields, null, 2) + ';',
      "const { root, siblings } = buildFourFieldProof(fields, 1);\nconst computed = rootFromDisclosure('Role', 'Research collaborator', siblings);\nconsole.log(root.every((byte, i) => byte === computed[i]));"
    ]);
  }

  function setupHybrid(panel) {
    const mechanisms = [
      { name: 'ML-KEM-768', family: 'Post-quantum', kem: ml_kem768 },
      { name: 'X-Wing', family: 'ML-KEM-768 + X25519', kem: ml_kem768_x25519 }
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
      { name: 'Offer', family: 'Alice · payer' },
      { name: 'Claim', family: 'Bob · recipient' },
      { name: 'Confirmation', family: 'Alice · payer' }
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

  setupHashing(document.querySelector('#hashing'));
  setupSignatures(document.querySelector('#signatures'));
  setupExchanges(document.querySelector('#key-establishment'));
  setupRandomness(document.querySelector('#randomness'));
  setupEncryption(document.querySelector('#encryption'));
  setupDerivation(document.querySelector('#derivation'));
  setupMerkleProof(document.querySelector('#merkle-proofs'));
  setupHybrid(document.querySelector('#hybrid-cryptography'));
  setupSignedRecords(document.querySelector('#signed-records'));
})();
