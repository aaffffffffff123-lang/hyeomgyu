const labels = {
  ko: ['혐규만화', '이전 만화', '다음 만화', '언어'],
  en: ['Hyeomgyu Comics', 'Previous comic', 'Next comic', 'Language'],
  ja: ['ヒョムギュ漫画', '前の漫画', '次の漫画', '言語'],
  'zh-Hans': ['Hyeomgyu 漫画', '上一篇', '下一篇', '语言'],
  'zh-Hant': ['Hyeomgyu 漫畫', '上一篇', '下一篇', '語言']
};
const originals = {
  '0002': '난 자존감이 너무 낮아… 웁.. 우웩- 그치만 내가 원해서 이런 게 아닌걸!! 우-웩!!!!!',
  '0022': '평소 공감능력이 많이 부족한 것을 걱정하던 나는 어느날 문득 깨달았다. 나는 사실 모두 공감하고 있었다는 걸. 단지 그냥 그것들을 무시하는 것뿐이었다. 귀찮아서. 휴 다행.',
  '0029': '퍼즐게임을 좋아한다. 맞추고 난 결과물은 아무것도 아니지만 바로 그, 시간을 들여서 사실 넌 아무것도 아니라는 것을 밝혀내는 일이 좋다.'
};
const pageIds = Object.keys(comicPages).sort();
const page = document.getElementById('page');
const lettering = document.getElementById('lettering');
const language = document.getElementById('language');
const original = document.getElementById('original');
const preference = 'hg_translation_language';

function initialLanguage() {
  const explicit = new URLSearchParams(location.search).get('lang');
  if (Object.hasOwn(labels, explicit)) return explicit;
  try {
    const saved = localStorage.getItem(preference);
    if (Object.hasOwn(labels, saved)) return saved;
  } catch {}
  for (const locale of navigator.languages || [navigator.language]) {
    if (/^zh\b/i.test(locale)) return /^zh-(hant|tw|hk|mo)\b/i.test(locale) ? 'zh-Hant' : 'zh-Hans';
    const base = locale.split('-')[0].toLowerCase();
    if (Object.hasOwn(labels, base)) return base;
  }
  return 'ko';
}

function comicURL(id, lang) {
  const url = new URL(location.href);
  url.searchParams.set('lang', lang);
  url.hash = id;
  return url.href;
}

function svgElement(name, attrs) {
  const node = document.createElementNS(page.namespaceURI, name);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}

function fitLines() {
  for (const text of lettering.querySelectorAll('text')) {
    text.removeAttribute('textLength');
    const width = Number(text.dataset.maxWidth);
    if (text.getComputedTextLength() > width) text.setAttribute('textLength', width);
  }
}

function render() {
  const lang = initialLanguage();
  const requested = location.hash.slice(1);
  const id = Object.hasOwn(comicPages, requested) ? requested : pageIds[0];
  const edition = comicPages[id];
  const {height, lines} = edition;
  const [name, previous, next, choose] = labels[lang];
  const index = pageIds.indexOf(id);
  document.documentElement.lang = language.value = lang;
  language.setAttribute('aria-label', choose);
  document.title = name + ' · #' + id;
  document.getElementById('archive').href = '../#' + id;
  document.getElementById('archiveLabel').textContent = name;
  document.getElementById('comicTitle').textContent = document.title;
  document.getElementById('comicScript').textContent = lang === 'ko' ? (edition.original || originals[id]) : lines.map(line => line[lang]).join(' ');
  document.getElementById('position').textContent = (index + 1) + ' / ' + pageIds.length;
  const before = document.getElementById('prev');
  const after = document.getElementById('next');
  before.href = comicURL(pageIds[(index + pageIds.length - 1) % pageIds.length], lang);
  after.href = comicURL(pageIds[(index + 1) % pageIds.length], lang);
  before.setAttribute('aria-label', previous);
  after.setAttribute('aria-label', next);
  const canonical = comicURL(id, lang);
  if (location.href !== canonical) history.replaceState(null, '', canonical);
  page.setAttribute('viewBox', '0 0 900 ' + height);
  page.style.setProperty('--ratio', 900 / height);
  original.setAttribute('height', height);
  original.setAttribute('href', '../img/' + id + '.png');
  lettering.replaceChildren();
  lettering.style.visibility = '';
  lettering.classList.toggle('masked-edition', Boolean(edition.mask));
  if (lang === 'ko') return;
  if (edition.mask) {
    lettering.style.visibility = 'hidden';
    const mask = svgElement('image', {x:0, y:0, width:900, height});
    mask.addEventListener('load', () => {
      if (lettering.contains(mask)) lettering.style.visibility = '';
    }, {once:true});
    lettering.append(mask);
    mask.setAttribute('href', edition.mask);
  } else {
    lettering.append(svgElement('path', {d:edition.masks.join(' '), fill:'#fff'}));
  }
  for (const line of lines) {
    line[lang].split('\n').forEach((part, index) => {
      const y = line.y + index * line.size * 1.18;
      const text = svgElement('text', {x:line.x, y, 'font-size':line.size,
        'font-weight':line.weight || 400, 'text-anchor':line.align || 'start',
        lengthAdjust:'spacingAndGlyphs', 'data-max-width':line.width});
      if (line.angle) text.setAttribute('transform', 'rotate(' + line.angle + ' ' + line.x + ' ' + line.y + ')');
      text.textContent = part;
      lettering.append(text);
    });
  }
  fitLines();
}

language.addEventListener('change', () => {
  const lang = language.value;
  try { localStorage.setItem(preference, lang); } catch {}
  history.replaceState(null, '', comicURL(location.hash.slice(1), lang));
  render();
});
window.addEventListener('hashchange', render);
render();
document.fonts.ready.then(fitLines);
