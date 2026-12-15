(() => {
  const union = (...probabilities) => 1 - probabilities.reduce((product, value) => product * (1 - value), 1);
  const cumulative = (probability, years) => -Math.expm1(years * Math.log1p(-probability));
  const chance = (value, digits) => (100 * value).toFixed(digits) + '%';
  const odds = value => value > 0 ? '1 in ' + Math.round(1 / value).toLocaleString('en-US') : '0 under these assumptions';
  const metric = (label, value, digits) => ({ label, value: chance(value, digits), note: odds(value) });
  const compare = (label, loss, theft, digits) => ({ label, metrics: [metric('Loss', loss, digits), metric('Theft', theft, digits)] });
  const ratio = (first, second) => second ? (first / second).toLocaleString('en-US', { maximumFractionDigits: 1 }) + '×' : '—';

  function atLeast(number, required, probability) {
    let coefficient = 1;
    let result = 0;
    for (let matches = 0; matches <= number; matches++) {
      if (matches >= required) result += coefficient * probability ** matches * (1 - probability) ** (number - matches);
      coefficient *= (number - matches) / (matches + 1);
    }
    return result;
  }

  const configs = {
    '0:37': {
      title: '🍊 Orange Safety Playground v0.1',
      intro: 'Illustrative annual probabilities — adjust the assumptions to see how custody architectures respond.',
      fields: [
        ['Individual signer loss', 1, 0, 10, .01, 2, '%', ['0%', '10%']],
        ['Individual signer compromise', .5, 0, 10, .01, 2, '%', ['0%', '10%']],
        ['System-wide failure probability', .1, 0, 2, .01, 2, '%', ['Independent systems', '2%']]
      ],
      reset: true,
      note: 'This is an exact threshold-probability demonstration, not a calibrated wallet safety prediction. The common-cause slider represents separate, equally probable system-wide loss and compromise events. Compromise of sufficient signers is assumed to result in theft; actual systems may have additional controls.',
      evaluate([loss, compromise, common]) {
        const estimates = [[1, 1], [2, 2], [2, 3], [3, 5]].map(([needed, total]) => ({
          label: needed + '-of-' + total,
          loss: union(atLeast(total, total - needed + 1, loss), common),
          theft: union(atLeast(total, needed, compromise), common)
        }));
        return {
          groups: estimates.map(entry => compare(entry.label, entry.loss, entry.theft, 4)),
          highlights: [
            { label: '2-of-3 loss risk reduction', value: ratio(estimates[0].loss, estimates[2].loss), note: 'Compared with 1-of-1' },
            { label: '2-of-3 theft risk reduction', value: ratio(estimates[0].theft, estimates[2].theft), note: 'Compared with 1-of-1' }
          ]
        };
      }
    },
    '1:173': {
      title: '🍊 Orange Safety Explorer',
      intro: 'Change annual assumptions and see how the three architectures respond.',
      options: ['No backups', 'One shared encrypted vault', 'Independent encrypted backups'],
      optionLabel: 'Backup architecture',
      defaultOption: 2,
      fields: [
        ['iPhone key unavailability', 3.752, 0, 10, .001, 3],
        ['Mac key unavailability', 2.453, 0, 10, .001, 3],
        ['iPhone key compromise', .257, 0, 5, .001, 3],
        ['Mac key compromise', .806, 0, 5, .001, 3],
        ['Backup inaccessible', 3, 0, 20, .01, 2],
        ['Backup key exposure', .1, 0, 2, .001, 3],
        ['Shared attack succeeds', .03, 0, 1, .001, 3],
        ['Signing deception succeeds', .08, 0, 1, .001, 3]
      ],
      reset: true,
      note: "This interactive submodel excludes the complete model's physical co-theft, common disaster, shared wipe and reconstruction branches. Independent-backup mode assumes independent backup failure and exposure. Its results therefore differ from the full results above.",
      evaluate([phoneLoss, macLoss, phoneTheft, macTheft, backupLoss, backupTheft, common, deception], option) {
        const loss = (a, b) => [union(a, b), union(a, b) * backupLoss, union(a * backupLoss, b * backupLoss)][option];
        const theft = (a, b) => [
          a * b, union(a * b, backupTheft), union(a, backupTheft) * union(b, backupTheft)
        ][option];
        return { groups: [
          compare('1-of-1 iPhone', phoneLoss * (option ? backupLoss : 1), union(phoneTheft, option ? backupTheft : 0, common, deception), 4),
          compare('2-of-2 iPhones', loss(phoneLoss, phoneLoss), union(theft(phoneTheft, phoneTheft), common, deception), 4),
          compare('2-of-2 iPhone + Mac', loss(phoneLoss, macLoss), union(theft(phoneTheft, macTheft), common, deception), 4)
        ] };
      }
    },
    '1:198': {
      title: 'Long-term custody risk',
      fields: [['Years', 47, 1, 50, 1, 0, 'years']],
      note: 'Illustrative stationary-risk projection. Real-world risks change with age, behavior, technology and migration. Loss and theft are separate marginal probabilities, not additive.',
      evaluate([years]) {
        // Recover the yearly inputs from the source widget's rounded 47-year snapshot.
        const baseline = [
          ['One iPhone, no backup', .8608, .17],
          ['One iPhone, Proton Pass', .0531, .2595],
          ['Two iPhones, shared offline vault', .1622, .1056],
          ['iPhone + Mac, independent backups', .1221, .0551],
          ['Improved iPhone + Mac', .0097, .0173]
        ];
        return { groups: baseline.map(([label, loss, theft]) => compare(label, cumulative(loss, years / 47), cumulative(theft, years / 47), 2)) };
      }
    },
    '3:64': {
      title: '🍊 Basic Purse Safety Lab',
      options: ['Portable encrypted backup exists'],
      defaultOption: true,
      fields: [
        ['Local vault lost', 4.35, 0, 10, .001, 3],
        ['Passkey unavailable', .5, 0, 5, .001, 3],
        ['Backup file unavailable', .2, 0, 10, .001, 3],
        ['Recovery passphrase unavailable', .1, 0, 10, .001, 3],
        ['Malware successfully exposes seed', .12, 0, 1, .001, 3],
        ['Successful signing deception', .1, 0, 1, .001, 3],
        ['Joint backup and secret compromise', .002, 0, 1, .001, 3]
      ],
      reset: true,
      note: 'Simplified interactive network with fixed residual theft pathways. The complete Python model separately conditions on physical incidents and correlated recovery risks, so the results differ slightly.',
      evaluate([vault, passkey, file, phrase, malware, deception, exposed], hasBackup) {
        const loss = vault * (hasBackup ? union(file, phrase) : 1) + (1 - vault) * passkey * phrase;
        const theft = union(malware, deception, hasBackup ? exposed : 0, .0003, .00005, .000135);
        return { highlights: [metric('Annual loss', loss, 5), metric('Annual theft', theft, 5)] };
      }
    },
    '5:19': {
      title: 'How much does user education matter?',
      fields: [['Wallet migration failure given phone upgrade', 55, 0, 100, 1, 0, '%', ['Careful user', 'Unprepared user']]],
      note: 'Even perfect phone migration does not eliminate physical device loss.',
      evaluate([failure]) {
        return { highlights: [metric('Annual permanent loss without backups', union(.02, .3 * failure, .005), 2)] };
      }
    },
    '6:15': {
      title: '🍊 Recovery Compromise Risk Lab',
      fields: [
        ['Annual probability of word-based secret exposure', 1, .1, 10, .1, 2],
        ['Probability attacker also obtains vault data, given secret exposure', 2.2, .1, 100, .1, 2]
      ],
      note: 'Through this specific recovery-secret exposure pathway, under the selected assumptions.',
      evaluate([phrase, file]) {
        return { highlights: [metric('🔵 Conventional wallet', phrase, 3), metric('🍊 Orange Purse', phrase * file, 4),
          { label: 'Reduction on this pathway', value: ratio(1, file) + ' safer' }] };
      }
    },
    '7:28': {
      title: '⚛️ Orange Safety: Quantum Scenarios',
      presets: [
        ['2029 scenario', [10, 1, .1, 30, 2, .2]],
        ['2032 scenario', [50, 7, 1, 30, 3, .2]],
        ['2036 scenario', [95, 30, 10, 30, .2, .2]],
        ['Severe stress test', [100, 80, 20, 100, 10, .2]]
      ],
      fields: [
        ['Quantum capability exists', 10, 0, 100, .01, 2],
        ['Adversarial access and intent', 1, 0, 100, .01, 2],
        ['Individual targeting and successful attack', .1, 0, 100, .01, 2],
        ['Conventional wallet vulnerability', 30, 0, 100, .01, 2],
        ['Orange Purse remaining vulnerability', 2, 0, 100, .01, 2],
        ["Today's backup-secret compromise risk", .2, 0, 5, .01, 2]
      ],
      note: 'Ratio of annual probabilities through these specific pathways, not overall wallet security.',
      evaluate([capability, adversary, targeting, conventional, purse, backup]) {
        const shared = capability * adversary * targeting;
        return { highlights: [
          metric('🔵 Conventional quantum theft', shared * conventional, 6),
          metric('🍊 Orange Purse quantum theft', shared * purse, 6),
          metric("🔑 Today's conventional backup theft", backup, 6),
          { label: "Today's backup theft risk compared with modeled Orange Purse quantum theft", value: ratio(backup, shared * purse) }
        ] };
      }
    }
  };

  const lab = {
    props: { config: { type: Object, required: true } },
    setup(props) {
      const defaults = props.config.fields.map(field => field[1]);
      const values = Vue.ref([...defaults]);
      const selection = Vue.ref(props.config.defaultOption);
      const result = Vue.computed(() => props.config.evaluate(
        values.value.map((value, index) => props.config.fields[index][6] === 'years' ? value : value / 100),
        selection.value
      ));
      function reset() {
        values.value = [...defaults];
        selection.value = props.config.defaultOption;
      }
      return { values, selection, result, reset };
    },
    template: `
      <section class="risk-lab" :aria-label="config.title">
        <header><h3>{{ config.title }}</h3><p v-if="config.intro">{{ config.intro }}</p></header>
        <fieldset v-if="config.options?.length > 1" class="risk-options">
          <legend>{{ config.optionLabel }}</legend>
          <label v-for="(label, index) in config.options" :key="label"><input type="radio" v-model="selection" :value="index"> {{ label }}</label>
        </fieldset>
        <label v-else-if="config.options" class="risk-toggle"><input type="checkbox" v-model="selection"> {{ config.options[0] }}</label>
        <div v-if="config.presets" class="risk-presets">
          <button v-for="[name, preset] in config.presets" :key="name" type="button"
            :aria-pressed="preset.every((value, index) => value === values[index])" @click="values = [...preset]">{{ name }}</button>
        </div>
        <div class="risk-fields">
          <label v-for="([label, , min, max, step, digits, unit = '%', endpoints], index) in config.fields" :key="label" class="risk-field">
            <span>{{ label }}</span><output>{{ Number(values[index]).toFixed(digits) }}{{ unit === '%' ? unit : ' ' + unit }}</output>
            <input type="range" v-model.number="values[index]" :aria-label="label" :min="min" :max="max" :step="step"
              :aria-valuetext="values[index] + (unit === '%' ? '%' : ' ' + unit)">
            <small v-if="endpoints" class="risk-endpoints"><span>{{ endpoints[0] }}</span><span>{{ endpoints[1] }}</span></small>
          </label>
        </div>
        <div v-if="result.groups" class="risk-groups">
          <div v-for="group in result.groups" :key="group.label" class="risk-result">
            <h4>{{ group.label }}</h4>
            <dl><div v-for="metric in group.metrics" :key="metric.label">
              <dt>{{ metric.label }}</dt><dd><strong>{{ metric.value }}</strong><small>{{ metric.note }}</small></dd>
            </div></dl>
          </div>
        </div>
        <dl v-if="result.highlights" class="risk-highlights">
          <div v-for="metric in result.highlights" :key="metric.label" class="risk-result">
            <dt>{{ metric.label }}</dt><dd><strong>{{ metric.value }}</strong><small v-if="metric.note">{{ metric.note }}</small></dd>
          </div>
        </dl>
        <footer><button v-if="config.reset" type="button" @click="reset">Reset assumptions</button><p>{{ config.note }}</p></footer>
      </section>
    `
  };

  window.publicationExhibits = {
    turnLabels: [
      'The Bitcoin risk model', 'The BlueWallet comparison', 'How much safer could Bitcoin be?',
      'Basic Orange Purse 1-of-1', 'Designing backups into the wallet', 'Designing for ordinary humans',
      'Recovery-secret exposure', 'Quantum theft in perspective', 'Human and Robot Value Blocks',
      'Short titles and comments', 'A record of work done', 'Introducing BTC and OP frame codes'
    ],
    getBlocks(turn, index, render, fromSource) {
      return fromSource(turn.rendered, (fragment, block) => {
        const config = configs[index + ':' + block];
        return config ? { widget: 'orange-risk-lab', props: { config } } : { html: DOMPurify.sanitize(fragment) };
      });
    },
    components: { 'orange-risk-lab': lab }
  };
})();
