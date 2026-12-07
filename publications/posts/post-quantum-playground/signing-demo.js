(() => {
  const algorithms = [
    {
      name: 'Ed25519', family: 'Classical', keyBytes: 32, signatureBytes: 64,
      module: 'https://esm.sh/@noble/curves@2.0.1/ed25519.js?bundle&target=es2022', exportName: 'ed25519'
    },
    {
      name: 'ML-DSA-65', family: 'Post-quantum', keyBytes: 1952, signatureBytes: 3309,
      module: 'https://esm.sh/@noble/post-quantum@0.7.1/ml-dsa.js?bundle&target=es2022', exportName: 'ml_dsa65'
    }
  ];
  const encoder = new TextEncoder();
  const format = new Intl.NumberFormat('en-US');
  const toBase64 = bytes => btoa(String.fromCharCode(...bytes));

  function sign(algorithm, keys, message) {
    return algorithm.sign(encoder.encode(message), keys.secretKey);
  }

  function verify(algorithm, publicKey, signature, message) {
    return algorithm.verify(signature, encoder.encode(message), publicKey);
  }

  window.playgroundSigningDemo = {
    setup() {
      const message = Vue.ref('Thank you for contributing value to humanity.');
      const keys = Vue.shallowRef([]);
      const signed = Vue.shallowRef(null);
      const verdicts = Vue.ref([]);
      const busy = Vue.ref(false);
      const status = Vue.ref('');
      const changed = Vue.computed(() => signed.value !== null && message.value !== signed.value.message);
      const messageBytes = Vue.computed(() => encoder.encode(message.value).length);
      const examples = Vue.computed(() => algorithms.map((example, i) => ({
        ...example,
        keyBytes: keys.value[i]?.keys.publicKey.length ?? example.keyBytes,
        signatureBytes: signed.value?.signatures[i].length ?? example.signatureBytes,
        encoded: signed.value ? toBase64(signed.value.signatures[i]) : ''
      })));
      const source = algorithms.map(a => 'import { ' + a.exportName + ' } from "' + a.module + '";').join('\n') +
        '\n\nconst encoder = new TextEncoder();\n\n' + sign.toString() + '\n\n' + verify.toString() +
        '\n\n// Run these same operations for each algorithm.\nconst message = "Hello, New Web!";\nconst algorithm = ml_dsa65;\nconst keys = algorithm.keygen();\nconst signature = sign(algorithm, keys, message);\nconst valid = verify(algorithm, keys.publicKey, signature, message);';

      Vue.watch(message, () => {
        verdicts.value = [];
        status.value = '';
      }, { flush: 'sync' });

      async function generate() {
        busy.value = true;
        status.value = 'Loading algorithms and generating keys…';
        try {
          keys.value = await Promise.all(algorithms.map(async example => {
            const module = await import(example.module);
            const algorithm = module[example.exportName];
            return { algorithm, keys: algorithm.keygen() };
          }));
          signed.value = null;
          verdicts.value = [];
          status.value = 'Two demo key pairs are ready to sign.';
        } catch {
          status.value = 'Could not load the algorithms or generate keys. Check your connection and try again.';
        } finally {
          busy.value = false;
        }
      }

      function signMessage() {
        try {
          const text = message.value;
          const signatures = keys.value.map(pair => sign(pair.algorithm, pair.keys, text));
          signed.value = { message: text, signatures };
          verdicts.value = [];
          status.value = 'Both signatures are ready. Verify now, or edit the message and verify again.';
        } catch {
          status.value = 'Signing failed. Try generating a fresh pair of demo keys.';
        }
      }

      function verifyMessage() {
        try {
          const text = message.value;
          verdicts.value = keys.value.map((pair, i) =>
            verify(pair.algorithm, pair.keys.publicKey, signed.value.signatures[i], text));
          status.value = verdicts.value.every(Boolean)
            ? 'Both signatures verified against the current message.'
            : 'Verification failed. The signatures do not match the current message.';
        } catch {
          verdicts.value = [];
          status.value = 'Verification could not run. Try signing the message again.';
        }
      }

      return {
        message, keys, signed, verdicts, busy, status, changed, messageBytes, examples, source,
        generate, signMessage, verifyMessage, format: value => format.format(value)
      };
    },
    template: `
      <section id="sign-a-message" class="exhibit signing-demo" aria-labelledby="signing-title">
        <h3 id="signing-title">Sign a message</h3>
        <p class="exhibit-subtitle">Compare two real signatures using temporary keys generated in your browser.</p>
        <label class="signing-message">
          <span>Message <small aria-hidden="true">{{ format(messageBytes) }} UTF-8 bytes</small></span>
          <textarea v-model="message" rows="2" maxlength="4096" spellcheck="false"></textarea>
        </label>
        <div class="signing-actions">
          <button type="button" @click="generate" :disabled="busy">{{ busy ? 'Generating…' : keys.length ? 'Regenerate keys' : 'Generate demo keys' }}</button>
          <button type="button" @click="signMessage" :disabled="busy || !keys.length">Sign message</button>
          <button type="button" @click="verifyMessage" :disabled="busy || !signed">Verify signatures</button>
        </div>
        <p class="signing-status" role="status">{{ status || (changed ? 'Message edited. Verify to test the original signatures against your changes.' : '') }}</p>
        <div class="signing-comparison">
          <section v-for="(example, i) in examples" :key="example.name" class="signing-algorithm">
            <span class="signing-family">{{ example.family }}</span>
            <h4>{{ example.name }}</h4>
            <dl>
              <div><dt>Public key</dt><dd>{{ format(example.keyBytes) }} B</dd></div>
              <div><dt>Signature</dt><dd>{{ format(example.signatureBytes) }} B</dd></div>
              <div><dt>Base64 signature</dt><dd>{{ format(example.encoded.length || 4 * Math.ceil(example.signatureBytes / 3)) }} characters</dd></div>
            </dl>
            <p v-if="verdicts[i] !== undefined" class="signing-verdict" :class="{failed: !verdicts[i]}">
              {{ verdicts[i] ? 'Signature verified' : 'Signature does not match' }}
            </p>
            <details v-if="example.encoded" class="playground-code">
              <summary>View Base64 signature</summary>
              <textarea class="signing-output" :aria-label="example.name + ' Base64 signature'" rows="3" readonly :value="example.encoded"></textarea>
            </details>
          </section>
        </div>
        <details class="playground-code signing-source">
          <summary>View JavaScript</summary>
          <pre><code class="language-javascript">{{ source }}</code></pre>
        </details>
      </section>`
  };
})();
