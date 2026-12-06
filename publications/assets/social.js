(() => {
  const { slug, cards } = window.publicationSocial || {};
  if (!cards?.length) return;

  const width = 1080;
  const height = 1350;
  const font = 'Helvetica Neue, Arial, sans-serif';
  const measure = document.createElement('canvas').getContext('2d');
  const palettes = [
    { top: '#201a30', bottom: '#332047', text: '#fff5e9', secondary: '#edcde8', accent: '#ff9e56', glow: '#f34926', line: '#ad78a7' },
    { top: '#fff5e4', bottom: '#ffd7b6', text: '#291a24', secondary: '#573845', accent: '#982e0b', glow: '#ff622f', line: '#b47457' },
    { top: '#8f210b', bottom: '#521430', text: '#fff6df', secondary: '#ffddd0', accent: '#ffcb75', glow: '#ff8754', line: '#f18173' }
  ];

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
    return lines;
  }

  const pulse = (x, y, r) => `
    <circle cx="${x}" cy="${y}" r="${r + 11}" fill="none" stroke="currentColor" opacity=".33"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none"/>`;
  const artwork = {
    orbit: () => `
      <g transform="translate(456 225)" fill="none">
        <ellipse rx="315" ry="128" transform="rotate(-18)" stroke="currentColor" opacity=".7"/>
        <ellipse rx="305" ry="120" transform="rotate(18)" stroke="currentColor" opacity=".54"/>
        <ellipse rx="278" ry="178" stroke="currentColor" opacity=".25"/>
        <circle r="110" fill="url(#glass)" stroke="currentColor"/>
        <circle r="84" stroke="currentColor" opacity=".4"/>
        <path d="M0-55v110M-55 0h110M-39-39l78 78m0-78-78 78" stroke="currentColor" opacity=".8"/>
        ${pulse(-275, 69, 16)}${pulse(265, 91, 13)}${pulse(0, -178, 10)}
      </g>`,
    shield: () => `
      <g transform="translate(456 230)" fill="none" stroke="currentColor">
        <circle r="204" opacity=".22"/><circle r="170" opacity=".36"/>
        <path d="M0-165c42 31 100 49 161 54v94c0 83-60 151-161 188C-101 134-161 66-161-17v-94c61-5 119-23 161-54Z" fill="url(#glass)"/>
        <path d="M0-126c35 23 77 37 125 43v65c0 63-43 117-125 151C-82 99-125 45-125-18v-65c48-6 90-20 125-43Z" opacity=".56"/>
        <path d="m-54-7 39 40 77-87" stroke-width="13"/>
        ${pulse(-305, -2, 9)}${pulse(305, -2, 9)}
        <path d="M-284-2h80m408 0h80" opacity=".5"/>
      </g>`,
    steps: () => `
      <path d="M114 363h185V265h167V166h167V68h160" fill="none" stroke="currentColor" opacity=".72"/>
      <path d="M114 363h185V265h167V166h167V68h160v306H114Z" fill="url(#glass)" opacity=".84"/>
      <path d="M114 374h679M299 265v109m167-208v208M633 68v306" fill="none" stroke="currentColor" opacity=".38"/>
      ${pulse(114,363,12)}${pulse(299,265,13)}${pulse(466,166,13)}${pulse(633,68,13)}${pulse(793,68,17)}`,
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
    grid: () => `
      <g transform="translate(456 220)" fill="none" stroke="currentColor">
        <path d="m0-186 340 186L0 186-340 0Z" fill="url(#glass)"/>
        <path d="m-255-46 340 186m-255-233 340 186m-255-233 340 186m0-92-340 186m255-233-340 186m255-233-340 186" opacity=".38"/>
        <path d="M-170 0-85-46 0 0 85-47 170 0" stroke-width="8"/>
        ${pulse(-170,0,10)}${pulse(-85,-46,10)}${pulse(0,0,16)}${pulse(85,-47,10)}${pulse(170,0,10)}
      </g>`,
    layers: () => `
      <g transform="translate(456 138)" stroke="currentColor" fill="none">
        <path d="M0-76 294 20 0 116-294 20Z" fill="url(#glass)"/>
        <path d="M-294 103 0 199 294 103m-588 80L0 279l294-96" stroke-width="5"/>
        <path d="M-294 20v163M294 20v163M0 116v163" stroke-dasharray="8 11" opacity=".48"/>
        <path d="M-50 20h100M0-10v60" stroke-width="6"/>
        ${pulse(0,199,12)}${pulse(0,279,12)}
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
    filter: () => `
      <g transform="translate(80 73)" fill="none" stroke="currentColor">
        <rect x="0" y="0" width="164" height="296" rx="29" fill="url(#glass)"/>
        <rect x="590" y="0" width="164" height="296" rx="29" fill="url(#glass)"/>
        <path d="M164 73h118l110 75h198M164 148h218M164 223h118l110-75" opacity=".55"/>
        <path d="M312 0h132v296H312Z" fill="url(#glass)"/>
        <path d="M312 148h132" stroke-width="7"/>
        ${[73,148,223].map(y => pulse(82,y,12)).join('')}
        ${pulse(378,148,16)}${pulse(672,148,15)}
      </g>`,
    nodes: () => `
      <g transform="translate(456 225)" fill="none" stroke="currentColor">
        <path d="M-294-91-147-155 0-99 147-155 294-91v182l-147 64L0 99l-147 56-147-64Z" fill="url(#glass)"/>
        <path d="M-294-91 0 99 294-91M-294 91 0-99 294 91M-147-155v310m294-310v310" opacity=".47"/>
        ${[[-294,-91],[-294,91],[-147,-155],[-147,155],[147,-155],[147,155],[294,-91],[294,91],[0,-99],[0,99]].map(([x,y])=>pulse(x,y,10)).join('')}
        ${pulse(0,0,21)}
      </g>`,
    bars: () => `
      <g transform="translate(139 78)" fill="url(#glass)" stroke="currentColor">
        <rect x="0" y="155" width="92" height="150" rx="14"/>
        <rect x="130" y="115" width="92" height="190" rx="14"/>
        <rect x="260" y="69" width="92" height="236" rx="14"/>
        <rect x="390" y="34" width="92" height="271" rx="14"/>
        <rect x="520" y="0" width="92" height="305" rx="14"/>
        <path d="M-26 305h664" stroke-width="3"/>
      </g>`
  };

  function poster(card, index) {
    const theme = palettes[index % palettes.length];
    const titleSize = fit(card.title, 930, 106, 800);
    const titleGap = Math.ceil(titleSize * 1.04);
    const lastTitleLine = 296 + (card.title.length - 1) * titleGap;
    const body = wrap(card.detail, 878, 36);
    const type = (lines, y, gap) => lines.map((line, i) =>
      `<tspan x="76" y="${y + i * gap}">${esc(line)}</tspan>`).join('');
    const sequence = String(index + 1).padStart(2, '0');
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="card-title card-description">
      <title id="card-title">${esc(card.title.join(' '))}</title><desc id="card-description">${esc(card.detail)}</desc>
      <defs>
        <linearGradient id="background" x2="0" y2="1"><stop stop-color="${theme.top}"/><stop offset="1" stop-color="${theme.bottom}"/></linearGradient>
        <linearGradient id="glass" x2=".86" y2="1"><stop stop-color="${theme.glow}" stop-opacity=".56"/><stop offset="1" stop-color="${theme.accent}" stop-opacity=".06"/></linearGradient>
        <radialGradient id="halo"><stop stop-color="${theme.glow}" stop-opacity=".65"/><stop offset="1" stop-color="${theme.glow}" stop-opacity="0"/></radialGradient>
        <pattern id="graticule" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M0 44V0h44" fill="none" stroke="${theme.line}" stroke-opacity=".25" stroke-width="1.5"/></pattern>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#background)"/>
      <rect x="35" y="35" width="1010" height="1280" rx="27" fill="none" stroke="${theme.line}" stroke-opacity=".66" stroke-width="2"/>
      <ellipse cx="592" cy="973" rx="490" ry="291" fill="url(#halo)" opacity=".55"/>
      <rect x="76" y="723" width="928" height="438" rx="18" fill="url(#graticule)" stroke="${theme.line}" stroke-opacity=".42"/>
      <g transform="translate(84 722)" color="${theme.accent}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${artwork[card.art]()}</g>
      <g font-family="${font}">
        <circle cx="93" cy="97" r="20" fill="${theme.accent}"/>
        <path d="M86 99c6 0 15-6 19-14-9 0-17 5-19 14Z" fill="${theme.top}"/>
        <text x="128" y="106" font-size="26" font-weight="750" letter-spacing="4" fill="${theme.text}">PURSE LAB</text>
        <text x="1004" y="106" text-anchor="end" font-size="22" font-weight="700" letter-spacing="1.5" fill="${theme.secondary}">${sequence} / ${String(cards.length).padStart(2,'0')}</text>
        <path d="M76 136h928" stroke="${theme.line}" stroke-opacity=".65" stroke-width="2"/>
        <text x="76" y="193" font-size="25" font-weight="700" letter-spacing="4" fill="${theme.accent}">${esc(card.topic.toUpperCase())}</text>
        <text font-size="${titleSize}" font-weight="800" letter-spacing="-3" fill="${theme.text}">${type(card.title, 296, titleGap)}</text>
        <text font-size="36" font-weight="500" fill="${theme.secondary}">${type(body, Math.max(503, lastTitleLine + 76), 47)}</text>
        <path d="M76 1224h928" stroke="${theme.line}" stroke-opacity=".65" stroke-width="2"/>
        <text x="76" y="1270" font-size="25" font-weight="730" letter-spacing="1" fill="${theme.text}">ORANGE PURSE</text>
        <text x="1004" y="1270" text-anchor="end" font-size="22" fill="${theme.secondary}">mullojo.github.io/orange-purse</text>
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
          detail: card.detail,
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
