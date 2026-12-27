const ComicLettering = (() => {
  const ns = 'http://www.w3.org/2000/svg';
  function element(tag, attrs) {
    const node = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    return node;
  }
  function edition(id) {
    return typeof comicPages === 'undefined' ? undefined : comicPages[id];
  }
  function has(id, lang) {
    const page = edition(id);
    // Wordless pages have localized descriptions but no visible lettering.
    if (page?.wordless === true && page.lines?.length === 0) {
      return !page.original && !!page.transcript?.[lang]?.trim();
    }
    const lines = page?.lines;
    return !!lines?.length && lines.every(line => typeof line[lang] === 'string' && line[lang].trim());
  }
  function transcript(id, lang) {
    const page = edition(id);
    if (lang === 'ko') return page?.transcript?.ko?.trim() ? page.transcript.ko : page?.original || '';
    return page?.transcript?.[lang] || (page?.lines || []).map(line => line[lang] || '').join(' ');
  }
  function fit(svg) {
    for (const text of svg.querySelectorAll('text')) {
      text.removeAttribute('textLength');
      const width = Number(text.dataset.maxWidth);
      if (text.getComputedTextLength() > width) text.setAttribute('textLength', width);
    }
  }
  // Resampling a tight mask and the art separately can leave Korean outlines.
  // Compose at original resolution, as the PNG exporter does, on opted-in pages.
  async function paintBase(container, svg, mask) {
    const art = container.querySelector('img');
    const [, cover] = await Promise.all([art.decode(), image(mask.getAttribute('href'))]);
    if (!svg.isConnected || svg.parentNode !== container) return;
    const base = document.createElement('canvas');
    base.width = art.naturalWidth;
    base.height = art.naturalHeight;
    const ctx = base.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(art, 0, 0);
    ctx.drawImage(cover, 0, 0, base.width, base.height);
    // Let the browser downsample a regular image, preserving fine pencil lines.
    const layer = await image(base.toDataURL('image/png'));
    if (!svg.isConnected || svg.parentNode !== container) return;
    layer.className = 'lettering-base';
    layer.alt = '';
    layer.draggable = false;
    layer.setAttribute('aria-hidden', 'true');
    container.insertBefore(layer, svg);
    mask.style.display = 'none'; // Retain its URL for the existing PNG exporter.
  }
  let clipSerial = 0;
  function paint(container, id, lang, onError) {
    container.querySelector('.lettering')?.remove();
    container.querySelector('.lettering-base')?.remove();
    if (lang === 'ko' || !has(id, lang) || edition(id).wordless) return;
    const data = edition(id);
    const svg = element('svg', {viewBox:'0 0 900 ' + data.height, class:'lettering', 'aria-hidden':'true', lang});
    if (data.mask) {
      svg.classList.add('masked-edition');
      svg.style.visibility = 'hidden';
      const mask = element('image', {x:0, y:0, width:900, height:data.height});
      mask.addEventListener('load', async () => {
        if (data.precompose && container.classList.contains('comic-page')) {
          try { await paintBase(container, svg, mask); }
          catch { /* Keep the SVG mask if native-resolution rendering fails. */ }
        }
        svg.style.visibility = '';
      }, {once:true});
      mask.addEventListener('error', () => {
        if (!svg.isConnected) return;
        svg.remove();
        if (onError) onError();
      }, {once:true});
      mask.setAttribute('href', 'translations/' + data.mask);
      svg.append(mask);
    } else {
      svg.append(element('path', {d:data.masks.join(' '), fill:'#fff'}));
    }
    for (const source of data.lines) {
      // Some translations need a different text box to keep the artwork visible.
      const layout = source.layout?.[lang];
      const line = layout ? {...source, ...layout} : source;
      // An overlapping balloon can hide part of a line while the transcript stays whole.
      let clipId;
      if (line.clip) {
        clipId = 'comic-clip-' + (++clipSerial);
        const clip = element('clipPath', {id:clipId, clipPathUnits:'userSpaceOnUse'});
        clip.append(element('path', {d:line.clip}));
        svg.append(clip);
      }
      line[lang].split('\n').forEach((part, index) => {
        const y = line.y + index * line.size * 1.18;
        const text = element('text', {x:line.x, y, 'font-size':line.size,
          'font-weight':line.weight || 400, 'text-anchor':line.align || 'start',
          lengthAdjust:'spacingAndGlyphs', 'data-max-width':line.width});
        if (clipId) text.setAttribute('clip-path', 'url(#' + clipId + ')');
        if (line.opacity != null) text.setAttribute('opacity', line.opacity);
        if (line.fill) text.style.fill = line.fill;
        if (line.stroke) text.style.stroke = line.stroke;
        if (line.angle) text.setAttribute('transform', 'rotate(' + line.angle + ' ' + line.x + ' ' + line.y + ')');
        text.textContent = part;
        svg.append(text);
      });
    }
    container.append(svg);
    fit(svg);
  }
  async function image(url) {
    const img = new Image();
    img.src = url;
    await img.decode();
    return img;
  }
  async function png(container, id) {
    const overlay = container.querySelector('.lettering');
    if (!overlay) throw new Error('Missing lettering');
    const svg = overlay.cloneNode(true);
    const font = getComputedStyle(overlay).fontFamily;
    svg.style.visibility = 'visible';
    svg.style.fontFamily = font;
    svg.style.fill = '#090909';
    svg.removeAttribute('class');
    const mask = svg.querySelector('image');
    const maskURL = mask?.getAttribute('href');
    mask?.remove();
    if (maskURL) for (const text of svg.querySelectorAll('text')) {
      text.setAttribute('paint-order','stroke fill');
      text.setAttribute('stroke','#fff');
      text.setAttribute('stroke-width','2.2');
      text.setAttribute('stroke-linejoin','round');
    }
    const [original, backgroundMask] = await Promise.all([image('img/'+id+'.png'), maskURL ? image(maskURL) : null]);
    const canvas = document.createElement('canvas');
    canvas.width = original.naturalWidth;
    canvas.height = original.naturalHeight;
    svg.setAttribute('width',canvas.width);
    svg.setAttribute('height',canvas.height);
    const ctx = canvas.getContext('2d');
    ctx.drawImage(original,0,0);
    if (backgroundMask) ctx.drawImage(backgroundMask,0,0,canvas.width,canvas.height);
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], {type:'image/svg+xml;charset=utf-8'}));
    try {
      ctx.drawImage(await image(url),0,0);
      return await new Promise((resolve,reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PNG encoding failed')), 'image/png'));
    } finally { URL.revokeObjectURL(url); }
  }
  return {edition, has, transcript, paint, fit, png};
})();
