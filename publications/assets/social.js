(() => {
  const { slug, theme: themeName, cards } = window.publicationSocial || {};
  if (!cards?.length) return;

  const width = 1080;
  const height = 1350;
  const font = 'Helvetica Neue, Arial, sans-serif';
  const measure = document.createElement('canvas').getContext('2d');
  // Background, gradient end, headline, body, annotation, diagram glow.
  const themes = {
    roadmap: ['#fff3df', '#f4c997', '#2b1930', '#593e4b', '#922f0e', '#ffad62'],
    resilience: ['#192537', '#142e33', '#f1fff4', '#c6e5da', '#9ce5bf', '#358f84'],
    hybrid: ['#211934', '#442451', '#fff2ff', '#e9cee8', '#efaaf5', '#b867d6'],
    privacy: ['#eef8f4', '#ccece3', '#113936', '#365551', '#0e6c60', '#75d2b9'],
    grid: ['#132637', '#133b54', '#f2faff', '#c7e7f6', '#8ee7ff', '#4b9fd7'],
    funding: ['#352219', '#583224', '#fff5df', '#ffe0b7', '#ffca77', '#dd7f40'],
    crypto: ['#fff1f2', '#eddaff', '#391a47', '#573e65', '#86156f', '#d68be8'],
    baseline: ['#332010', '#6d2916', '#fff6e8', '#ffdbbc', '#ffc079', '#ff763d'],
    future: ['#f6f5dc', '#dcecbb', '#243916', '#465936', '#486823', '#adce6c']
  };
  const [background, gradient, ink, muted, accent, glow] = themes[themeName] || themes.roadmap;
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

  function icon(name, x, y, size) {
    const lucide = window.lucide;
    const node = name && lucide?.icons?.[name];
    if (!node || !lucide.createElement) return '';
    const [tag, attrs, children] = node;
    const svg = lucide.createElement([tag, {
      ...attrs, x, y, width: size, height: size,
      stroke: accent, 'stroke-width': 1.75, class: 'social-lucide', 'aria-hidden': 'true'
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
    return items.map(item => (type === 'bars' ? [item[0], item[2]] : item).join(', ')).join('. ');
  }

  function poster(card, index) {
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
          <path d="M19 14c8-7 21 0 21 12 0 11-8 18-19 18S2 37 2 26c0-12 10-19 17-12Z" fill="url(#orange-mark)"/>
          <path d="M20 14 18 7" fill="none" stroke="#824616" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M20 11C23 3 30 0 39 2c-3 8-9 12-19 9Z" fill="#6b9b44"/>
          <path d="M9 24c0-3 2-6 5-8" fill="none" stroke="#ffdd9a" stroke-width="2.8" stroke-linecap="round"/>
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
      const previews = Vue.reactive(cards.map((card, index) => {
        const svg = poster(card, index);
        return {
          title: card.title.join(' '),
          detail: card.detail + ' ' + describeDiagram(card.diagram),
          filename: slug + '-' + String(index + 1).padStart(2, '0'),
          svg,
          url: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg),
          busy: false,
          status: ''
        };
      }));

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

      return { previews, downloadPng, downloadSvg, width, height };
    },
    template: `
      <section class="shell social-studio" aria-labelledby="social-title">
        <header class="social-intro">
          <h2 id="social-title">Share the highlights</h2>
          <p>4:5 portrait graphics for Instagram · 1080 × 1350 pixels</p>
        </header>
        <div class="social-gallery">
          <figure v-for="card in previews" :key="card.filename" class="social-card">
            <img :src="card.url" :alt="card.title + ' ' + card.detail" :width="width" :height="height">
            <figcaption>
              <h3>{{ card.title }}</h3>
              <div class="social-downloads">
                <button class="social-primary" type="button" :disabled="card.busy" :aria-label="'Download PNG: ' + card.title" @click="downloadPng(card)">{{ card.busy ? 'Preparing PNG…' : 'Download PNG' }}</button>
                <button type="button" :disabled="card.busy" :aria-label="'Download SVG: ' + card.title" @click="downloadSvg(card)">SVG</button>
              </div>
              <p class="social-feedback" role="status">{{ card.status }}</p>
            </figcaption>
          </figure>
        </div>
      </section>`
  };
})();
