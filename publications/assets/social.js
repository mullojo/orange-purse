(() => {
  const { slug, theme: themeName, cards, useSiteLogo } = window.publicationSocial || {};
  if (!cards?.length) return;

  const width = 1080;
  const height = 1350;
  const font = 'Helvetica Neue, Arial, sans-serif';
  const measure = document.createElement('canvas').getContext('2d');
  // Background, gradient end, headline, body, annotation, diagram glow.
  const themes = {
    supportPools: ['#fffaed', '#f6e8cf', '#303221', '#545142', '#9b431e', '#ffac69'],
    vision: ['#fff7eb', '#f5e3cc', '#382820', '#5a483d', '#973d1f', '#f7ab71'],
    roadmap: ['#fff9ed', '#f5e6cb', '#33291f', '#534738', '#9d3d15', '#ffbd70'],
    resilience: ['#f9f9ed', '#e7ecd5', '#293b24', '#495545', '#486126', '#b8cc83'],
    hybrid: ['#fbf6ff', '#ebe2f5', '#31223e', '#544763', '#714181', '#c997d9'],
    privacy: ['#f1fbf8', '#d7eee7', '#113936', '#365551', '#0e6c60', '#75d2b9'],
    grid: ['#f3f8fe', '#ddebf7', '#192f48', '#40546b', '#305da5', '#7caee9'],
    funding: ['#fff8ee', '#f5e2cb', '#3f2b20', '#5e493a', '#9b4322', '#f5a469'],
    crypto: ['#fff5f4', '#f5e1ea', '#41263d', '#62445a', '#8a3767', '#ed9cbf'],
    baseline: ['#f5f8fa', '#dce8ee', '#172f3d', '#354d59', '#9a371b', '#f4a063'],
    future: ['#fff8e9', '#f7e7c9', '#23352b', '#445349', '#a13c1c', '#ffac68'],
    readiness: ['#f3f7fb', '#e4edf4', '#1c3044', '#455c70', '#9b431f', '#ffaa79'],
    playground: ['#fff6f3', '#efe1f2', '#39263e', '#59435c', '#873b64', '#e98da6'],
    keyPools: ['#f6f6fa', '#e7edf3', '#212e3b', '#425464', '#974321', '#f4a878'],
    wallets: ['#fff8ec', '#f5e3d6', '#382822', '#5d473c', '#9b3c21', '#efaa79']
  };
  const [background, gradient, ink, muted, accent, glow] = themes[themeName] || themes.roadmap;
  const editorialStyles = {
    supportPools: {
      footer: 'FRAME SUPPORT POOLS',
      cover: ['#253424', '#4e5032', '#fff8e8', '#f1e9d5', '#ffbb85'],
      rows: ['#fffdf7', '#f8dfc7', '#b79d73'],
      tiles: ['#fff3e5', '#eef3e6', '#f8d6b3', '#dce9cc', '#ab9975', '#4c6942']
    },
    vision: {
      footer: '4.13 BILLION ORANGE PURSES',
      cover: ['#38251c', '#68432d', '#fff6e8', '#f5e4d2', '#ffc18e'],
      rows: ['#fffdf6', '#f7dfca', '#b48b64'],
      tiles: ['#fff7ec', '#edf2e4', '#f6d9bd', '#dae6ca', '#9b9979', '#4a643a']
    },
    readiness: {
      footer: 'QUANTUM READINESS UPDATES',
      cover: ['#162638', '#2b4b67', '#fff6ec', '#dbe7f1', '#ffb18b'],
      rows: ['#fbfdff', '#f8e0d0', '#8199b0'],
      tiles: ['#fff5eb', '#eaf3fb', '#f9dfcf', '#d4e6f5', '#8199b0', '#385c81']
    },
    playground: {
      footer: 'ORANGE PURSE POST-QUANTUM PLAYGROUND',
      cover: ['#302139', '#573956', '#fff4e9', '#f2e0ef', '#ffbc91'],
      rows: ['#fffafd', '#f5dce6', '#a77d96'],
      tiles: ['#fff7ee', '#f3eefb', '#f6dfc9', '#e7ddf4', '#a77d96', '#655088']
    },
    keyPools: {
      footer: 'QUANTUM-RESILIENT KEY POOLS',
      cover: ['#17283c', '#2f475d', '#fff5e9', '#deebf2', '#ffb783'],
      rows: ['#fcfdff', '#f7dfcc', '#889aac'],
      tiles: ['#fff7ed', '#edf5fa', '#f7dece', '#d9e8f0', '#889aac', '#285b77']
    },
    wallets: {
      footer: 'QUANTUM-RESILIENT BITCOIN WALLETS',
      cover: ['#3e241d', '#653c2d', '#fff6e7', '#f5e0d1', '#ffb17e'],
      rows: ['#fffaf3', '#f7dfca', '#a77862'],
      tiles: ['#fff5e7', '#f5f2e6', '#f8dbc1', '#e4e4cb', '#a77862', '#4f6041']
    },
    future: {
      footer: 'QUANTUM READY FUTURE SAFETY',
      cover: ['#143226', '#27513b', '#fff8e7', '#e2ebdc', '#ffc38d'],
      rows: ['#fffcf4', '#f8e1ce', '#b17450'],
      tiles: ['#fcf8ee', '#edf2df', '#f8e1ce', '#d8e4c3', '#838451', '#3f613e']
    },
    baseline: {
      footer: 'QUANTUM RESILIENCE BASELINE',
      cover: ['#102935', '#214455', '#fff7e9', '#d9e8ec', '#ffb580'],
      rows: ['#fbfdff', '#f9e2d3', '#6d8795'],
      tiles: ['#fff8ef', '#edf5f8', '#f9e2d3', '#d5e7ef', '#6d8795', '#2a566c']
    },
    crypto: {
      footer: 'POST-QUANTUM CRYPTOGRAPHY',
      cover: ['#38203d', '#583352', '#fff3f4', '#f2dce8', '#ffb8cf'],
      rows: ['#fffafb', '#f6dbe7', '#996d87'],
      tiles: ['#fff6ef', '#f6e9f6', '#f8ddce', '#eddaef', '#996d87', '#764179']
    },
    funding: {
      footer: 'FUNDING QUANTUM LAYER 2',
      cover: ['#382519', '#684029', '#fff4e1', '#f6e1cc', '#ffbe7c'],
      rows: ['#fffaf2', '#f7ddc6', '#a57855'],
      tiles: ['#fff8ea', '#f1ecda', '#f8dfbc', '#e5dec5', '#a57855', '#5e5635']
    },
    grid: {
      footer: 'DESIGN ORANGE GRID LAYER 2',
      cover: ['#162c48', '#274e74', '#f5f9ff', '#d9e9f7', '#9ecbff'],
      rows: ['#fcfdff', '#dbe9fa', '#7995b2'],
      tiles: ['#faf4eb', '#eff6fc', '#f7dfc5', '#d5e7f9', '#7995b2', '#2c5f8f']
    },
    privacy: {
      footer: 'GRAPHQL SATELLITE PRIVACY',
      cover: ['#123833', '#215b50', '#effbf5', '#d5eee5', '#8ee3c9'],
      rows: ['#fbfdfa', '#d5eee4', '#6b9d90'],
      tiles: ['#fff7ed', '#e9f7f1', '#f7e3ce', '#cfece0', '#6b9d90', '#246959']
    },
    hybrid: {
      footer: 'HYBRID POST-QUANTUM CRYPTOGRAPHY',
      cover: ['#2d2140', '#503962', '#fff6fc', '#eddef5', '#e5b8f2'],
      rows: ['#fffbfe', '#ebdbf3', '#987aa3'],
      tiles: ['#fff5ed', '#f5edf9', '#f6dfcd', '#ead9f3', '#987aa3', '#6c4481']
    },
    resilience: {
      footer: 'ASSESS BITCOIN RESILIENCE',
      cover: ['#263720', '#475838', '#faf9ea', '#e6edd7', '#d3e5a0'],
      rows: ['#fdfdf6', '#e8eed5', '#8a9c76'],
      tiles: ['#faf4e9', '#f1f5e8', '#f2e0bd', '#e1ebce', '#8a9c76', '#496338']
    },
    roadmap: {
      footer: 'QUANTUM READY BITCOIN ROADMAP',
      cover: ['#37271d', '#664838', '#fff7e9', '#f6e7d1', '#ffc387'],
      rows: ['#fffcf6', '#f8e4cb', '#a18264'],
      tiles: ['#fff7e9', '#f7eee7', '#fae2bc', '#eddecf', '#a18264', '#79543d']
    }
  };
  const editorialStyle = editorialStyles[themeName];
  const esc = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;'
  })[char]);

  function fit(lines, maxWidth, maxSize, weight) {
    for (let size = maxSize; size > 1; size--) {
      measure.font = weight + ' ' + size + 'px ' + font;
      if (lines.every(line => measure.measureText(line).width <= maxWidth)) return size;
    }
    return 1;
  }

  function wrap(value, maxWidth, size) {
    measure.font = '500 ' + size + 'px ' + font;
    const lines = [''];
    for (const word of value.split(/\s+/)) {
      const previous = lines.at(-1);
      const next = previous ? previous + ' ' + word : word;
      if (previous && measure.measureText(next).width > maxWidth) lines.push(word);
      else lines[lines.length - 1] = next;
    }
    const last = lines.length - 1;
    if (last > 0 && lines[last].length > 0 && !lines[last].includes(' ')) {
      const previous = lines[last - 1].split(' ');
      const joined = previous.at(-1) + ' ' + lines[last];
      if (previous.length > 1 && measure.measureText(joined).width <= maxWidth) {
        previous.pop();
        lines[last - 1] = previous.join(' ');
        lines[last] = joined;
      }
    }
    return lines;
  }

  function textBlock(lines, size, weight, gap) {
    measure.font = weight + ' ' + size + 'px ' + font;
    const ascent = measure.measureText(lines[0]).actualBoundingBoxAscent || size * .8;
    const descent = measure.measureText(lines.at(-1)).actualBoundingBoxDescent || size * .2;
    return { ascent, height: ascent + gap * (lines.length - 1) + descent };
  }

  function arrangeCard(variant, headline, copy, top) {
    const orders = [['headline', 'copy', 'figure'], ['figure', 'headline', 'copy'], ['headline', 'figure', 'copy']];
    const minimumGaps = [[42, 54], [54, 42], [48, 50]][variant];
    const available = 1168 - top - headline.height - copy.height - minimumGaps[0] - minimumGaps[1];
    const figureHeight = Math.min(522, available);
    const extra = available - figureHeight;
    const regionHeights = { headline: headline.height, copy: copy.height, figure: figureHeight };
    const positions = { figureHeight };
    let cursor = top;
    for (const [i, region] of orders[variant].entries()) {
      positions[region] = cursor;
      cursor += regionHeights[region] + (minimumGaps[i] ?? 0) + extra / 2;
    }
    return positions;
  }

  function text(lines, x, y, { size = 34, weight = 700, fill = ink, gap = size * 1.15, spacing = 0, anchor = 'start' } = {}) {
    const content = lines.map((line, i) => `<tspan x="${x}" y="${y + i * gap}">${esc(line)}</tspan>`).join('');
    return `<text font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" letter-spacing="${spacing}">${content}</text>`;
  }
  const box = (x, y, w, h, radius = 17) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="url(#glass)" stroke="${accent}" stroke-opacity=".66"/>`;
  const path = (d, opacity = 1) =>
    `<path d="${d}" fill="none" stroke="${accent}" stroke-opacity="${opacity}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  const label = (value, x, y, maxWidth = 320) =>
    text([value], x, y, { size: fit([value], maxWidth, 32, 750), weight: 750 });
  const supporting = (value, x, y, maxWidth) => text(wrap(value, maxWidth, 27), x, y, {
    size: 27, gap: 34, weight: 500, fill: muted
  });
  const pulse = (x, y, r) => `
    <circle cx="${x}" cy="${y}" r="${r + 11}" fill="none" stroke="currentColor" opacity=".33"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none"/>`;

  // Lucide 0.468.0, including its Feather attribution. Keep the notice in exported SVGs.
  const iconNotice = `ISC License
Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies.
THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
https://github.com/lucide-icons/lucide/blob/0.468.0/LICENSE`;

  function icon(name, x, y, size, stroke = accent) {
    const lucide = window.lucide;
    const node = name && lucide?.icons?.[name];
    if (!node || !lucide.createElement) return '';
    const [tag, attrs, children] = node;
    const svg = lucide.createElement([tag, {
      ...attrs, x, y, width: size, height: size,
      stroke, 'stroke-width': 1.75, class: 'social-lucide', 'aria-hidden': 'true'
    }, children]);
    return new XMLSerializer().serializeToString(svg);
  }

  const illustrations = {
    keys: () => `
      <g transform="translate(121 92)" fill="none" stroke="currentColor">
        <rect x="0" y="0" width="284" height="258" rx="32" fill="url(#glass)"/>
        <rect x="384" y="0" width="284" height="258" rx="32" fill="url(#glass)"/>
        <g stroke-width="5">
          <path d="M109 106h115l12 12v15l-13 13h-17v16h-20v-16h-18v16h-20v-10h-39a40 40 0 1 1 0-46Z"/>
          <circle cx="76" cy="129" r="12"/>
          <g transform="translate(384 0)">
            <path d="M109 106h115l12 12v15l-13 13h-19v13h-19v13h-24v-20h-52a40 40 0 1 1 0-46Z"/>
            <circle cx="76" cy="129" r="12"/>
          </g>
        </g>
        <path d="M284 129h100" stroke-dasharray="7 13" opacity=".55"/>
        ${pulse(334,129,12)}
      </g>`,
    vault: () => `
      <g transform="translate(456 222)" fill="none" stroke="currentColor">
        <path d="M-191 148v22h58l8-22m316 0v22h-58l-8-22" fill="url(#glass)"/>
        <rect x="-255" y="-148" width="510" height="296" rx="36" fill="url(#glass)"/>
        <rect x="-222" y="-118" width="444" height="236" rx="22" opacity=".63"/>
        <rect x="200" y="-90" width="42" height="48" rx="8" fill="url(#glass)"/>
        <rect x="200" y="42" width="42" height="48" rx="8" fill="url(#glass)"/>
        <path d="M222-90v48m0 84v48" opacity=".64"/>
        <path d="M-159-41h-12a10 10 0 0 0-10 10v62a10 10 0 0 0 10 10h12" stroke-width="6"/>
        <circle r="82" opacity=".3"/>
        <circle r="65" stroke-width="7"/>
        <path d="M0-17v-48M15 8.5l41.3 24M-15 8.5l-41.3 24" stroke-width="7"/>
        <circle r="16" fill="url(#glass)" stroke-width="5"/>
        ${pulse(-329,0,10)}${pulse(329,0,10)}
      </g>`,
  };

  const diagrams = {
    flow(items, icons) {
      return items.map(([name, detail], i) => {
        const x = 37 + i * 294;
        return box(x, 93, 257, 264) +
          (icon(icons[i], x + 22, 120, 36) ||
            text([String(i + 1).padStart(2, '0')], x + 22, 149, { size: 24, fill: accent, spacing: 2 })) +
          label(name, x + 22, 207, 213) + supporting(detail, x + 22, 259, 213) +
          (i < items.length - 1 ? path(`M${x + 264} 226h23m-8-8 8 8-8 8`) : '');
      }).join('');
    },
    compare(items, icons) {
      return items.map(([name, value, detail], i) => {
        const x = 44 + 444 * i;
        const badge = icon(icons[i], x + 29, 106, 30);
        const inset = badge ? 80 : 28;
        return box(x, 75, 400, 294, 21) + badge +
          label(name, x + inset, 132, 372 - inset) +
          text([value], x + 28, 226, { size: fit([value], 345, 77, 800), weight: 800, fill: accent, spacing: -1 }) +
          supporting(detail, x + 28, 280, 342);
      }).join('');
    },
    matrix(items, icons) {
      return items.map(([name, detail], i) => {
        const x = 44 + 444 * (i % 2);
        const y = 53 + 174 * Math.floor(i / 2);
        return box(x, y, 400, 156) +
          (icon(icons[i], x + 24, y + 33, 26) ||
            `<circle cx="${x + 33}" cy="${y + 48}" r="8" fill="${accent}"/>`) +
          label(name, x + 68, y + 58, 302) + supporting(detail, x + 26, y + 103, 347);
      }).join('');
    },
    bars(items) {
      const largest = Math.max(...items.map(([, value]) => value));
      const stride = items.length > 3 ? 91 : 109;
      const start = (450 - stride * items.length) / 2 + 29;
      return items.map(([name, value, formatted], i) => {
        const y = start + i * stride;
        const span = Math.max(5, 824 * value / largest);
        return label(name, 52, y, 615) +
          text([formatted], 876, y, { size: 30, fill: accent, anchor: 'end' }) +
          `<rect x="52" y="${y + 20}" width="824" height="19" rx="9" fill="${accent}" opacity=".15"/>
            <rect x="52" y="${y + 20}" width="${span}" height="19" rx="9" fill="${accent}" opacity="${.62 + i * .1}"/>`;
      }).join('');
    },
    focus([value, title, first, second], icons) {
      return `<circle cx="252" cy="225" r="157" fill="url(#glass)" stroke="${accent}" stroke-width="3"/>
        <circle cx="252" cy="225" r="137" fill="none" stroke="${accent}" stroke-opacity=".44" stroke-dasharray="6 9"/>` +
        icon(icons[0], 231, 116, 42) +
        text([value], 252, 246, { size: fit([value], 254, 90, 800), weight: 800, anchor: 'middle', fill: accent, spacing: -2 }) +
        label(title, 473, 153, 390) +
        path('M472 178h350', .4) +
        supporting(first, 473, 226, 380) + supporting(second, 473, 321, 380);
    },
    illustration([name, caption]) {
      return `<g transform="translate(80 10) scale(.84)" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${illustrations[name]()}</g>` +
        text([caption], 464, 407, { size: fit([caption], 824, 28, 750), fill: accent, anchor: 'middle' });
    }
  };

  function describeDiagram({ type, items }) {
    if (type === 'illustration') return items[1];
    if (type === 'focus') return items.join('. ');
    if (['rows', 'tiles', 'sequence', 'keyFamilies', 'proof'].includes(type)) {
      return items.map(([name, detail]) => `${name}. ${detail}`).join(' ');
    }
    if (type === 'metric') return items.join('. ');
    if (type === 'donut') return items.map(([name, amount]) => `${name}, ${dollarsInThousands(amount)}`).join('. ');
    if (type === 'blockStacks') return items.map(([name, count, amount]) => `${name}, ${count} Value Blocks, ${amount}`).join('. ');
    return items.map(item => (type === 'bars' || type === 'budget' ? [item[0], item[2]] : item).join(', ')).join('. ');
  }

  function futureHorizon([bitcoin, sparkles]) {
    return `
      <clipPath id="horizon-frame"><rect width="936" height="464" rx="36"/></clipPath>
      <g clip-path="url(#horizon-frame)">
        <rect width="936" height="464" fill="#183c30"/>
        <path d="M0 464V383Q220 301 468 362T936 328V464Z" fill="#245442"/>
        <path d="M0 464V430Q240 364 468 425T936 393V464Z" fill="#2f624a"/>
        <g fill="none" stroke="#f1cc98">
          <path d="M218 464V280a250 250 0 0 1 500 0v184" opacity=".28" stroke-width="2"/>
          <path d="M258 464V280a210 210 0 0 1 420 0v184" opacity=".48" stroke-width="2"/>
          <path d="M302 464V280a166 166 0 0 1 332 0v184" opacity=".85" stroke-width="3"/>
        </g>
        <circle cx="468" cy="260" r="116" fill="#fbb777"/>
        <circle cx="468" cy="260" r="100" fill="none" stroke="#9c481f" stroke-opacity=".50" stroke-width="2"/>
        ${icon(bitcoin, 398, 190, 140, '#26382c') ||
          text(['₿'], 468, 303, { size: 122, fill: '#26382c', anchor: 'middle' })}
        ${icon(sparkles, 753, 103, 59, '#f1cc98')}
      </g>
      <rect width="936" height="464" rx="36" fill="none" stroke="#f1cc98" stroke-opacity=".36"/>`;
  }

  function walletPrototype([key, wallet, shield]) {
    return `
      <defs>
        <pattern id="prototype-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M0 32V0h32" fill="none" stroke="#9fb9c4" stroke-opacity=".15"/>
        </pattern>
      </defs>
      <rect width="936" height="464" rx="36" fill="#12313f"/>
      <rect width="936" height="464" rx="36" fill="url(#prototype-grid)" stroke="#90acb8" stroke-opacity=".5"/>
      <path d="M247 210h81m280 0h81" fill="none" stroke="#a1bdc8" stroke-width="3" stroke-dasharray="5 9"/>
      <rect x="89" y="131" width="158" height="158" rx="36" fill="#234c5e" stroke="#7197a7" stroke-width="2"/>
      <rect x="689" y="131" width="158" height="158" rx="36" fill="#234c5e" stroke="#7197a7" stroke-width="2"/>
      <rect x="328" y="63" width="280" height="294" rx="56" fill="#ffb580"/>
      <rect x="343" y="78" width="250" height="264" rx="44" fill="none" stroke="#783f25" stroke-opacity=".42" stroke-width="2"/>
      ${icon(key, 132, 174, 72, '#dbedf1')}
      ${icon(wallet, 397, 113, 142, '#243943')}
      ${icon(shield, 732, 174, 72, '#dbedf1')}
      ${text(['LOCAL KEYS'], 168, 338, { size: 24, spacing: 1.5, fill: '#dbedf1', anchor: 'middle' })}
      ${text(['v0.2.0'], 468, 306, { size: 34, weight: 800, spacing: 1.5, fill: '#243943', anchor: 'middle' })}
      ${text(['RECOVERY'], 768, 338, { size: 24, spacing: 1.5, fill: '#dbedf1', anchor: 'middle' })}`;
  }

  function orbit([center, left, right]) {
    const [paper, field, , line, highlight] = editorialStyle.cover;
    return `
      <rect width="936" height="464" rx="36" fill="${field}" stroke="${line}" stroke-opacity=".38"/>
      <ellipse cx="468" cy="232" rx="376" ry="140" transform="rotate(-9 468 232)" fill="none" stroke="${line}" stroke-opacity=".3" stroke-width="2"/>
      <ellipse cx="468" cy="232" rx="282" ry="154" transform="rotate(15 468 232)" fill="none" stroke="${line}" stroke-opacity=".48" stroke-dasharray="5 10" stroke-width="2"/>
      <circle cx="468" cy="232" r="148" fill="${paper}" stroke="${line}" stroke-opacity=".48" stroke-width="2"/>
      <circle cx="468" cy="232" r="116" fill="${highlight}"/>
      ${icon(center, 402, 166, 132, paper)}
      <circle cx="188" cy="274" r="62" fill="${paper}" stroke="${line}" stroke-width="2"/>
      ${icon(left, 160, 246, 56, line)}
      <circle cx="748" cy="186" r="62" fill="${paper}" stroke="${line}" stroke-width="2"/>
      ${icon(right, 720, 158, 56, line)}
      <circle cx="267" cy="114" r="7" fill="${highlight}"/>
      <circle cx="669" cy="350" r="7" fill="${highlight}"/>`;
  }

  function pathway(icons) {
    const [paper, field, , line, highlight] = editorialStyle.cover;
    const stops = [[196, 300], [468, 232], [740, 164]];
    return `
      <rect width="936" height="464" rx="36" fill="${field}" stroke="${line}" stroke-opacity=".38"/>
      <path d="M64 367H196L468 299L740 231H872M64 233H196L468 165L740 97H872" fill="none" stroke="${line}" stroke-opacity=".25" stroke-width="2"/>
      <path d="M64 300H196L468 232L740 164H872" fill="none" stroke="${line}" stroke-width="3" stroke-dasharray="7 11"/>
      ${stops.map(([x, y], i) => `
        <circle cx="${x}" cy="${y}" r="90" fill="${paper}" stroke="${line}" stroke-opacity=".65" stroke-width="2"/>
        <circle cx="${x}" cy="${y}" r="74" fill="${i === 1 ? highlight : field}"/>
        ${icon(icons[i], x - 38, y - 38, 76, i === 1 ? paper : line)}`).join('')}`;
  }

  function pairedApproval([classical, postQuantum, verified]) {
    const [paper, field, , line, highlight] = editorialStyle.cover;
    return `
      <rect width="936" height="464" rx="36" fill="${field}" stroke="${line}" stroke-opacity=".38"/>
      <path d="M269 231h398" fill="none" stroke="${line}" stroke-opacity=".75" stroke-width="3" stroke-dasharray="6 10"/>
      <rect x="92" y="107" width="234" height="248" rx="48" fill="${paper}" stroke="${line}" stroke-opacity=".6" stroke-width="2"/>
      <rect x="610" y="107" width="234" height="248" rx="48" fill="${paper}" stroke="${line}" stroke-opacity=".6" stroke-width="2"/>
      ${icon(classical, 160, 158, 98, line)}
      ${icon(postQuantum, 678, 158, 98, line)}
      ${text(['CLASSICAL'], 209, 305, { size: 22, spacing: 1.5, fill: line, anchor: 'middle' })}
      ${text(['POST-QUANTUM'], 727, 305, { size: 22, spacing: 1.5, fill: line, anchor: 'middle' })}
      <circle cx="468" cy="231" r="92" fill="${paper}" stroke="${line}" stroke-opacity=".54" stroke-width="2"/>
      <circle cx="468" cy="231" r="74" fill="${highlight}"/>
      ${icon(verified, 425, 188, 86, paper)}`;
  }

  function editorialRows({ items, icons }) {
    const [panel, badge, border] = editorialStyle.rows;
    return `
      <rect width="936" height="464" rx="36" fill="${panel}"/>
      ${items.map(([name, detail], i) => {
        const y = 19 + i * 146;
        return `
          <rect x="28" y="${y + 29}" width="92" height="92" rx="23" fill="${badge}"/>
          ${icon(icons[i], 49, y + 50, 50)}
          ${text([name], 147, y + 65, { size: 38, weight: 800 })}
          ${text([detail], 147, y + 109, { size: 32, weight: 500, fill: muted })}
          ${i < items.length - 1 ? path(`M28 ${y + 140}h880`, .19) : ''}`;
      }).join('')}
      <rect width="936" height="464" rx="36" fill="none" stroke="${border}" stroke-opacity=".38"/>`;
  }

  function editorialTiles({ items, icons }) {
    const [warmPanel, coolPanel, warmBadge, coolBadge, border, coolIcon] = editorialStyle.tiles;
    return items.map(([name, detail], i) => {
      const x = i * 480;
      const size = fit([name], 369, 45, 800);
      return `
        <g transform="translate(${x} 0)">
          <rect width="456" height="464" rx="36" fill="${i === 0 ? warmPanel : coolPanel}" stroke="${border}" stroke-opacity=".40"/>
          <circle cx="104" cy="106" r="58" fill="${i === 0 ? warmBadge : coolBadge}"/>
          ${icon(icons[i], 69, 71, 70, i === 0 ? accent : coolIcon)}
          ${path('M44 188h368', .28)}
          ${text([name], 44, 254, { size, weight: 800 })}
          ${text(wrap(detail, 368, 36), 44, 321, { size: 36, weight: 500, fill: muted, gap: 47 })}
        </g>`;
    }).join('');
  }

  function editorialSequence({ items, icons }) {
    const [panel, badge, border] = editorialStyle.rows;
    return `
      <rect width="936" height="464" rx="36" fill="${panel}" stroke="${border}" stroke-opacity=".5"/>
      ${path('M143 129h650', .36)}
      ${items.map(([name, detail], i) => {
        const x = 143 + i * 325;
        const size = fit([name], 262, 38, 800);
        return `
          <circle cx="${x}" cy="129" r="54" fill="${badge}"/>
          ${icon(icons[i], x - 27, 102, 54)}
          ${text([name], x, 254, { size, weight: 800, anchor: 'middle' })}
          ${text(wrap(detail, 238, 31), x, 309, { size: 31, gap: 41, weight: 500, fill: muted, anchor: 'middle' })}`;
      }).join('')}`;
  }

  function editorialBudget({ items, maximum = Math.max(...items.map(([, value]) => value)) }) {
    const [panel, badge, border] = editorialStyle.rows;
    const stride = items.length < 4 ? 112 : 86;
    const start = items.length < 4 ? (464 - (items.length - 1) * stride) / 2 - 16 : 61;
    return `
      <rect width="936" height="464" rx="36" fill="${panel}" stroke="${border}" stroke-opacity=".5"/>
      ${items.map(([name, value, formatted], i) => {
        const y = start + i * stride;
        return `
          ${text([name], 42, y, { size: 32, weight: 750 })}
          ${text([formatted], 894, y, { size: 32, weight: 800, fill: accent, anchor: 'end' })}
          <rect x="42" y="${y + 17}" width="852" height="12" rx="6" fill="${badge}"/>
          <rect x="42" y="${y + 17}" width="${852 * value / maximum}" height="12" rx="6" fill="${accent}"/>`;
      }).join('')}`;
  }

  const dollarsInThousands = value => `$${value / 1000}K`;

  function editorialDonut({ items }) {
    const [panel, , border] = editorialStyle.rows;
    const total = items.reduce((sum, [, amount]) => sum + amount, 0);
    const colors = ['#ad4920', '#ed8b41', '#4a6947', '#88a973', '#e6b865'];
    let offset = 0;
    const segments = items.map(([, amount], index) => {
      const percent = amount / total * 100;
      const segment = `<circle cx="229" cy="232" r="137" pathLength="100" fill="none" stroke="${colors[index]}"
        stroke-width="57" stroke-dasharray="${percent - .65} ${100 - percent + .65}"
        stroke-dashoffset="${-offset}" transform="rotate(-90 229 232)"/>`;
      offset += percent;
      return segment;
    }).join('');
    return `
      <rect width="936" height="464" rx="36" fill="${panel}" stroke="${border}" stroke-opacity=".55"/>
      <g class="donut-segments">${segments}</g>
      ${text([dollarsInThousands(total)], 229, 240, { size: 70, weight: 800, anchor: 'middle' })}
      ${text(['TOTAL GIFTS'], 229, 286, { size: 24, spacing: 2, anchor: 'middle', fill: muted })}
      ${items.map(([name, amount], index) => {
        const y = 97 + index * 71;
        const value = `${dollarsInThousands(amount)} · ${Math.round(amount / total * 100)}%`;
        return `
          <circle cx="442" cy="${y - 9}" r="10" fill="${colors[index]}"/>
          ${text([name], 468, y, { size: 29, weight: 750 })}
          ${text([value], 891, y, { size: 27, weight: 750, anchor: 'end', fill: muted })}
          ${index === items.length - 1 ? '' : path(`M431 ${y + 22}h460`, .18)}`;
      }).join('')}`;
  }

  function isometricCube(x, y, edge, [top, left, right]) {
    const dx = Math.sqrt(3) * edge / 2;
    const dy = edge / 2;
    return `
      <g class="value-block-cube" transform="translate(${x} ${y})"
        stroke="${right}" stroke-opacity=".58" stroke-width="1.5" stroke-linejoin="round">
        <polygon points="0,0 ${dx},${dy} 0,${edge} ${-dx},${dy}" fill="${top}"/>
        <polygon points="${-dx},${dy} 0,${edge} 0,${edge * 2} ${-dx},${edge + dy}" fill="${left}"/>
        <polygon points="0,${edge} ${dx},${dy} ${dx},${edge + dy} 0,${edge * 2}" fill="${right}"/>
        <path d="M${-dx} ${dy}L0 ${edge}L${dx} ${dy}" fill="none" stroke="${top}" stroke-opacity=".78"/>
      </g>`;
  }

  function editorialBlockStacks({ items }) {
    const [warmPanel, coolPanel, , , border, coolIcon] = editorialStyle.tiles;
    const edge = 72;
    const halfStep = Math.sqrt(3) * edge / 4;
    const back = [228 - halfStep, 111];
    const front = [228 + halfStep, 111 + edge / 2];
    return items.map(([label, count, amount], index) => {
      const colors = index === 0 ? ['#ffd39a', '#f49952', '#ba5425'] : ['#eaf3d0', '#b7ce92', '#698951'];
      const raised = [back[0], back[1] - edge];
      const positions = index === 0 ? [back, front, raised] : [back, front];
      const blocks = positions.map(([x, y]) => isometricCube(x, y, edge, colors)).join('');
      return `
        <g transform="translate(${index * 480} 0)">
          <rect width="456" height="464" rx="36" fill="${index === 0 ? warmPanel : coolPanel}" stroke="${border}" stroke-opacity=".42"/>
          <ellipse cx="228" cy="277" rx="115" ry="24" fill="${colors[2]}" opacity=".16"/>
          ${blocks}
          ${text([String(count)], 228, 366, { size: 66, weight: 800, anchor: 'middle', fill: index === 0 ? accent : coolIcon })}
          ${text([label], 228, 410, { size: 31, weight: 800, anchor: 'middle' })}
          ${text([amount], 228, 442, { size: 23, weight: 600, anchor: 'middle', fill: muted })}
        </g>`;
    }).join('');
  }

  function photoCredit({ creator, provider = 'Pexels' }) {
    return `Photo by ${creator} · ${provider}`;
  }

  function photoPanel(image, photo) {
    const credit = photo ? photoCredit(photo) : '';
    const fontSize = fit([credit], 864, 20, 600);
    const pillWidth = Math.ceil(measure.measureText(credit).width) + 32;
    return `
      <clipPath id="photo-frame"><rect width="936" height="464" rx="34"/></clipPath>
      <g clip-path="url(#photo-frame)">
        <image width="936" height="464" preserveAspectRatio="${esc(photo?.crop || 'xMidYMid')} slice" href="${image}"/>
        ${credit ? `<rect x="20" y="408" width="${pillWidth}" height="38" rx="19" fill="#151827" fill-opacity=".87"/>
        ${text([credit], 36, 434, { size: fontSize, weight: 600, fill: '#fff8ed' })}` : ''}
      </g>
      <rect class="poster-photo-outline" width="936" height="464" rx="34" fill="none" stroke="#fff8ed" stroke-opacity=".33"/>`;
  }

  function editorialMetric({ items: [value, label, detail], percent, icons = [] }) {
    const [panel, badge, border] = editorialStyle.rows;
    const circumference = 2 * Math.PI * 136;
    return `
      <rect width="936" height="464" rx="36" fill="${panel}" stroke="${border}" stroke-opacity=".50"/>
      <circle cx="225" cy="232" r="136" fill="none" stroke="${badge}" stroke-width="20"/>
      <circle cx="225" cy="232" r="136" fill="none" stroke="${accent}" stroke-width="20" stroke-linecap="round"
        transform="rotate(-90 225 232)" stroke-dasharray="${circumference * percent / 100} ${circumference}"/>
      ${text([value], 225, 253, { size: fit([value], 220, 77, 800), weight: 800, fill: accent, anchor: 'middle' })}
      ${icon(icons[0], 444, 110, 52)}
      ${text(wrap(label, 425, 44), 444, 220, { size: 44, gap: 49, weight: 800 })}
      ${text(wrap(detail, 425, 33), 444, 333, { size: 33, gap: 43, weight: 500, fill: muted })}`;
  }

  function editorialKeyFamilies({ items, icons }) {
    const [panel, badge, border] = editorialStyle.rows;
    return `
      ${items.map(([label, detail], i) => {
        const x = i * 480;
        return `<g transform="translate(${x} 0)">
          <rect width="456" height="464" rx="36" fill="${panel}" stroke="${border}" stroke-opacity=".5"/>
          ${text([label], 228, 69, { size: 36, weight: 800, anchor: 'middle' })}
          <path d="M228 208v28H94v29m134-29v29m0-29h134v29" fill="none" stroke="${accent}" stroke-opacity=".55" stroke-width="3"/>
          <circle cx="228" cy="155" r="55" fill="${badge}"/>
          ${icon(icons[i], 201, 128, 54)}
          ${[94, 228, 362].map(cx => `<circle cx="${cx}" cy="298" r="32" fill="${badge}"/>${icon('KeyRound', cx - 16, 282, 32)}`).join('')}
          ${text(wrap(detail, 372, 32), 228, 388, { size: 32, gap: 40, weight: 500, fill: muted, anchor: 'middle' })}
        </g>`;
      }).join('')}`;
  }

  function editorialProof({ items, icons }) {
    const [panel, badge, border] = editorialStyle.rows;
    return `
      <rect width="936" height="464" rx="36" fill="${panel}" stroke="${border}" stroke-opacity=".5"/>
      <path d="M468 138v24H324v27m144-27h144v27M324 236v24H180v25m144-25h144v25"
        fill="none" stroke="${accent}" stroke-opacity=".75" stroke-width="3"/>
      <path d="M612 236v24h-48v25m48-25h144v25" fill="none" stroke="${border}" stroke-dasharray="5 8" stroke-width="3"/>
      <circle cx="468" cy="93" r="45" fill="${badge}"/>
      ${icon(icons[0], 446, 71, 44)}
      ${text([items[0][0]], 532, 107, { size: 36, weight: 800 })}
      <circle cx="324" cy="213" r="24" fill="${badge}" stroke="${accent}"/>
      <circle cx="612" cy="213" r="24" fill="${panel}" stroke="${border}" stroke-dasharray="4 5"/>
      <circle cx="180" cy="285" r="6" fill="${accent}"/>
      <circle cx="468" cy="285" r="6" fill="${accent}"/>
      <circle cx="564" cy="285" r="6" fill="${border}"/>
      <circle cx="756" cy="285" r="6" fill="${border}"/>
      ${items.slice(1).map(([label, detail], i) => {
        const x = 180 + i * 288;
        return `
          ${icon(icons[i + 1], x - 18, 319, 36)}
          ${text([label], x, 394, { size: 31, weight: 800, anchor: 'middle' })}
          ${text([detail], x, 431, { size: 25, weight: 500, fill: muted, anchor: 'middle' })}`;
      }).join('')}`;
  }

  const coverIllustrations = { horizon: futureHorizon, walletPrototype, orbit, pathway, pairedApproval };
  const editorialDiagrams = {
    rows: editorialRows, tiles: editorialTiles, sequence: editorialSequence, budget: editorialBudget,
    metric: editorialMetric, keyFamilies: editorialKeyFamilies, proof: editorialProof,
    donut: editorialDonut, blockStacks: editorialBlockStacks
  };

  function editorialPoster(card, index, image, logo) {
    const { diagram, photo } = card;
    const photoFirst = image && photo?.placement !== 'below';
    const cover = coverIllustrations[diagram.type];
    const [paper, paperEnd, foreground, secondary, highlight] = cover ?
      editorialStyle.cover : [background, gradient, ink, muted, accent];
    const artwork = image ? photoPanel(image, photo) : cover ? cover(diagram.icons) : editorialDiagrams[diagram.type](diagram);
    const description = [card.detail, describeDiagram(diagram)].filter(Boolean).join(' ');
    const attribution = image && photo ? `${photoCredit(photo)}. ${photo.source} · ${photo.license || 'https://www.pexels.com/license/'}` :
      artwork.includes('social-lucide') ? iconNotice : '';
    const credit = attribution ? `<metadata>${esc(attribution)}</metadata>` : '';
    const titleSize = fit(card.title, 936, 120, 800);
    const titleGap = Math.ceil(titleSize * 1.02);
    let bodySize = 42;
    let body = wrap(card.detail, 898, bodySize);
    while (body.length > 3 && bodySize > 36) {
      bodySize--;
      body = wrap(card.detail, 898, bodySize);
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="card-title card-description">
      <title id="card-title">${esc(card.title.join(' '))}</title>
      <desc id="card-description">${esc(description)}</desc>
      ${credit}
      <defs>
        <linearGradient id="paper" x2="0" y2="1">
          <stop stop-color="${paper}"/>
          <stop offset="1" stop-color="${paperEnd}"/>
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#paper)"/>
      <g font-family="${font}">
        ${logo ? `<image class="poster-site-logo" x="65" y="59" width="54" height="54" href="${logo}" aria-hidden="true"/>` :
          `<circle cx="91" cy="87" r="18" fill="${highlight}"/>
        ${text(['₿'], 91, 97, { size: 25, weight: 800, fill: cover ? paper : '#fff8e7', anchor: 'middle' })}`}
        ${text(['PURSE LAB'], 123, 97, { size: 26, spacing: 3, weight: 800, fill: foreground })}
        ${text([`${index + 1} / ${cards.length}`], 1008, 97, { size: 26, anchor: 'end', fill: secondary })}
        <path d="M72 135h936M72 1224h936" fill="none" stroke="${foreground}" stroke-opacity=".28" stroke-width="2"/>
        <g class="poster-topic">${text([card.topic.toUpperCase()], 72, 216, { size: 29, spacing: 3, fill: highlight })}</g>
        <g class="poster-headline">${text(card.title, 72, photoFirst ? 860 : 349, { size: titleSize, weight: 800, spacing: -4, gap: titleGap, fill: foreground })}</g>
        <g class="poster-copy">${text(body, 73, photoFirst ? 1064 : 553, { size: bodySize, weight: 500, gap: 53, fill: secondary })}</g>
        <g class="poster-figure" transform="translate(72 ${photoFirst ? 248 : 709})">${artwork}</g>
        ${text([editorialStyle.footer], 72, 1283, { size: 22, spacing: 1, fill: foreground })}
        ${text(['mullojo.github.io/orange-purse'], 1008, 1283, { size: 23, anchor: 'end', fill: secondary })}
      </g>
    </svg>`;
  }

  function poster(card, index, image, logo) {
    if (editorialStyle && (coverIllustrations[card.diagram.type] || editorialDiagrams[card.diagram.type])) {
      return editorialPoster(card, index, image, logo);
    }

    const position = String(index + 1).padStart(2, '0');
    const variant = index % 3;
    const topic = [card.topic.toUpperCase()];
    const topicY = 174;
    const topicSize = 24;
    const titleSize = fit(card.title, 916, 101, 800);
    const titleGap = Math.ceil(titleSize * 1.08);
    const bodySize = 35;
    const bodyGap = 47;
    const body = wrap(card.detail, 875, bodySize);
    const topicBlock = textBlock(topic, topicSize, 700, 0);
    const headline = textBlock(card.title, titleSize, 800, titleGap);
    const copy = textBlock(body, bodySize, 500, bodyGap);
    const layout = arrangeCard(variant, headline, copy, topicY - topicBlock.ascent + topicBlock.height + 34);
    const radius = variant === 1 ? 34 : 19;
    const art = diagrams[card.diagram.type](card.diagram.items, card.diagram.icons || []);
    const credit = art.includes('social-lucide') ? `<metadata>${esc(iconNotice)}</metadata>` : '';

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="card-title card-description">
      <title id="card-title">${esc(card.title.join(' '))}</title><desc id="card-description">${esc(card.detail + ' ' + describeDiagram(card.diagram))}</desc>
      ${credit}
      <defs>
        <linearGradient id="background" x2="0" y2="1"><stop stop-color="${background}"/><stop offset="1" stop-color="${gradient}"/></linearGradient>
        <linearGradient id="glass" x2=".85" y2="1"><stop stop-color="${glow}" stop-opacity=".25"/><stop offset="1" stop-color="${accent}" stop-opacity=".035"/></linearGradient>
        <linearGradient id="orange-mark" x2=".8" y2="1"><stop stop-color="#ffb765"/><stop offset="1" stop-color="#f47730"/></linearGradient>
        <pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.5" fill="${accent}" opacity=".2"/></pattern>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#background)"/>
      <g font-family="${font}" color="${accent}">
        <g class="purse-orange-mark" transform="translate(67 61)" aria-hidden="true">
          <path d="M21 10C24 2 32 0 40 2c-4 7-11 10-19 8Z" fill="#6b9b44"/>
          <circle cx="21" cy="26" r="18" fill="url(#orange-mark)"/>
          <path d="M9.5 23a12 12 0 0 1 7-8" fill="none" stroke="#ffdd9a" stroke-width="2.6" stroke-linecap="round"/>
        </g>
        ${text(['PURSE LAB'], 123, 93, { size: 23, spacing: 4 })}
        ${text([position + ' / ' + String(cards.length).padStart(2, '0')], 1004, 92, { size: 22, fill: muted, anchor: 'end' })}
        ${path('M72 121h936', .36)}
        <g class="poster-topic">${text(topic, 72, topicY, { size: topicSize, spacing: 3, fill: accent })}</g>
        <g class="poster-headline">${text(card.title, 72, layout.headline + headline.ascent, { size: titleSize, weight: 800, spacing: -3, gap: titleGap })}</g>
        <g class="poster-copy">${text(body, 72, layout.copy + copy.ascent, { size: bodySize, weight: 500, gap: bodyGap, fill: muted })}</g>
        <g class="poster-figure" transform="translate(72 ${layout.figure})">
          ${box(0, 0, 936, layout.figureHeight, radius)}
          <rect width="936" height="${layout.figureHeight}" rx="${radius}" fill="url(#dots)"/>
          <g class="poster-figure-art" transform="translate(0 ${(layout.figureHeight - 450) / 2})">${art}</g>
        </g>
        ${path('M72 1224h936', .36)}
        ${text(['ORANGE PURSE'], 72, 1274, { size: 23, spacing: 1 })}
        ${text(['mullojo.github.io/orange-purse'], 1008, 1274, { size: 22, fill: muted, anchor: 'end' })}
      </g>
    </svg>`;
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const download = document.createElement('a');
    download.href = url;
    download.download = filename;
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  const imageCache = new Map();

  function loadImage(url) {
    if (!imageCache.has(url)) {
      const resource = fetch(url)
        .then(response => {
          if (!response.ok) throw new Error('Card image unavailable');
          return response.blob();
        })
        .then(blob => new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        }))
        .catch(() => {
          imageCache.delete(url);
          return null;
        });
      imageCache.set(url, resource);
    }
    return imageCache.get(url);
  }

  async function savePng(card) {
    const image = new Image();
    image.src = card.url;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas unavailable');
    context.drawImage(image, 0, 0, width, height);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!blob) throw new Error('PNG could not be prepared');
    downloadBlob(blob, card.filename + '.png');
  }

  window.publicationSocialStudio = {
    setup() {
      const siteLogo = useSiteLogo ? loadImage('../../../assets/brand/crystal-orange.webp') : null;
      const previews = Vue.reactive(cards.map((card, index) => {
        const svg = poster(card, index);
        return {
          title: card.title.join(' '),
          detail: [card.detail, describeDiagram(card.diagram)].filter(Boolean).join(' '),
          filename: slug + '-' + String(index + 1).padStart(2, '0'),
          svg,
          url: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg),
          loadingImages: Boolean(siteLogo || card.photo || card.coverArt),
          busy: false,
          status: ''
        };
      }));
      cards.forEach(async (card, index) => {
        if (!siteLogo && !card.photo && !card.coverArt) return;
        const cardImage = card.photo ? loadImage('../../assets/social-images/' + encodeURIComponent(card.photo.file)) :
          card.coverArt ? loadImage('../../assets/covers/' + encodeURIComponent(card.coverArt)) : null;
        const [image, logo] = await Promise.all([cardImage, siteLogo]);
        const preview = previews[index];
        if (image || logo) {
          preview.svg = poster(card, index, image, logo);
          preview.url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(preview.svg);
        }
        preview.loadingImages = false;
      });

      async function downloadPng(card) {
        card.busy = true;
        card.status = '';
        try {
          await savePng(card);
          card.status = 'PNG download started.';
        } catch {
          card.status = 'Could not create a PNG. The SVG is still available.';
        } finally {
          card.busy = false;
        }
      }

      function downloadSvg(card) {
        downloadBlob(new Blob([card.svg], { type: 'image/svg+xml;charset=utf-8' }), card.filename + '.svg');
        card.status = 'SVG download started.';
      }

      return { previews, downloadPng, downloadSvg, width, height, editorialLayout: Boolean(editorialStyle) };
    },
    template: `
      <section class="shell social-studio" aria-labelledby="social-title">
        <header class="social-intro">
          <h2 id="social-title">Share the highlights</h2>
          <p>4:5 portrait graphics for Instagram · 1080 × 1350 pixels</p>
        </header>
        <div class="social-gallery" :class="{ 'social-gallery-editorial': editorialLayout }">
          <figure v-for="card in previews" :key="card.filename" class="social-card">
            <img :src="card.url" :alt="card.title + ' ' + card.detail" :width="width" :height="height">
            <figcaption>
              <h3>{{ card.title }}</h3>
              <div class="social-downloads">
                <button class="social-primary" type="button" :disabled="card.busy || card.loadingImages" :aria-label="'Download PNG: ' + card.title" @click="downloadPng(card)">{{ card.busy ? 'Preparing PNG…' : 'Download PNG' }}</button>
                <button type="button" :disabled="card.busy || card.loadingImages" :aria-label="'Download SVG: ' + card.title" @click="downloadSvg(card)">SVG</button>
              </div>
              <p class="social-feedback" role="status">{{ card.status }}</p>
            </figcaption>
          </figure>
        </div>
      </section>`
  };
})();
