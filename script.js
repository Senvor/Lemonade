{
const $ = id => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const INK = '#420B28', PINK = '#E3265F', ROSE = '#C21A4E', LEMON = '#FFD42A', ZEST = '#FFB800', BLUSH = '#FFC3D2';

/* ---------- People ---------- */
// Drawn facing left, feet at 0,0, about 170 units tall.
const HAIR = {
  short: c => `<path fill="${c}" d="M-19-150c-4-16 8-26 22-25 14 0 21 11 19 24-1 6-4 11-8 14 0-9-3-15-9-19-8 5-16 6-24 6z"/>`,
  long: c => `<path fill="${c}" d="M-19-151c-3-16 8-25 22-24 16 1 22 13 21 28 0 15 2 26 6 35-10 4-20 2-23-2 2-12 0-32-4-43-7 5-14 6-22 6z"/>`,
  bun: c => `<circle cx="17" cy="-177" r="11" fill="${c}"/>` + HAIR.short(c),
  curly: c => `<g fill="${c}"><circle cx="-13" cy="-164" r="10"/><circle cx="0" cy="-172" r="12"/><circle cx="14" cy="-167" r="12"/><circle cx="20" cy="-153" r="11"/><circle cx="17" cy="-140" r="8"/></g>`,
  cap: c => `<path fill="${INK}" d="M4-155h18c2 8-1 16-6 20-1-8-5-14-12-20z"/><path fill="${c}" d="M-20-155c-1-15 9-23 22-23 14 0 22 9 21 23z"/><rect x="-36" y="-159" width="36" height="7" rx="3.5" fill="${c}"/>`
};
const LOOKS = [
  ['short', '#F2B58C', '#5B2A1A', '#2F6FDB', '#27305C'],
  ['long', '#A9643A', '#24110C', '#FFFFFF', '#E3265F'],
  ['curly', '#7A4425', '#1D0E0A', '#F6557F', '#2C2A4A'],
  ['cap', '#D9935F', '#E3265F', '#FFFFFF', '#2F6FDB'],
  ['bun', '#F6C9A5', '#B4481E', '#7B3FA0', '#33204A'],
  ['short', '#8F5430', '#24110C', '#FF8A3C', '#4A2238'],
  ['long', '#F2B58C', '#E0A32E', '#2F6FDB', '#FFFFFF'],
  ['curly', '#D9935F', '#5B2A1A', '#FFFFFF', '#7B3FA0']
];
const body = ([hair, skin, hc, top, legs]) => `<g class="face">
  <g class="leg a"><rect x="2" y="-64" width="14" height="60" rx="6" fill="${legs}"/><rect x="-4" y="-9" width="21" height="9" rx="4.5" fill="${INK}"/></g>
  <g class="leg b"><rect x="-14" y="-64" width="14" height="60" rx="6" fill="${legs}"/><rect x="-20" y="-9" width="21" height="9" rx="4.5" fill="${INK}"/></g>
  <g class="bod">
    <path fill="${top}" d="M-20-56v-44c0-16 8-25 21-25s21 9 21 25v44c-12 5-30 5-42 0z"/>
    <path fill="${INK}" opacity=".13" d="M8-124c9 2 14 11 14 24v44c-5 2-10 3-15 4 4-22 5-50 1-72z"/>
    <rect x="-6" y="-134" width="14" height="16" rx="6" fill="${skin}"/>
    <circle cx="1" cy="-150" r="20" fill="${skin}"/>
    ${HAIR[hair](hc)}
    <circle cx="-12" cy="-149" r="2.6" fill="${INK}"/><circle cx="-2" cy="-149" r="2.6" fill="${INK}"/>
    <path d="M-13-141q5 5 11 0" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    <g class="cup"><path fill="#FFF" d="M-42-108h22l-3 27h-16z"/><path fill="${LEMON}" d="M-41-100h20l-2 17h-16z"/><path d="M-29-104l6-19" stroke="${PINK}" stroke-width="3.4" stroke-linecap="round"/></g>
    <path d="M6-110l-8 24-22 -6" fill="none" stroke="${top}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M6-110l-8 24-22 -6" fill="none" stroke="${INK}" opacity=".13" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="-26" cy="-93" r="6.5" fill="${skin}"/>
  </g></g>`;

/* ---------- Scenery ---------- */
const lemon = (x, y, s = 1, r = -18) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path fill="${ZEST}" d="M-17 0C-17-8-9-12 0-12S14-9 17-3l4 1v4l-4 1C14 9 8 12 0 12S-17 8-17 0z"/><path fill="${LEMON}" d="M-15-1C-14-8-8-11 0-11S13-8 15-3C10 3 4 6-4 6S-14 4-15-1z"/><path fill="#FFF" opacity=".75" d="M-9-5c2-2 5-3 9-3-3 2-6 3-9 3z"/></g>`;
const slice = (x, y, r, rind, pith, flesh, cls = '') => {
  let s = '';
  for (let i = 0; i < 9; i++) s += `<path transform="rotate(${i * 40})" fill="${flesh}" d="M0 ${-r * .09}L${r * .22} ${-r * .66}Q0 ${-r * .92} ${-r * .22} ${-r * .66}z" stroke="${flesh}" stroke-width="${r * .05}" stroke-linejoin="round"/>`;
  return `<g transform="translate(${x} ${y})"><g class="${cls}"><circle r="${r}" fill="${rind}"/><circle r="${r * .92}" fill="${pith}"/>${s}</g></g>`;
};
// Striped awning: top edge x1..x2 at y, flaring by f, height h
const awning = (x1, x2, y, h, n, f, a = PINK, b = '#FFF') => {
  let s = '', w1 = (x2 - x1) / n, w2 = (x2 - x1 + 2 * f) / n;
  for (let i = 0; i < n; i++) {
    const c = i % 2 ? b : a, t = x1 + i * w1, l = x1 - f + i * w2, y2 = y + h;
    s += `<path fill="${c}" d="M${t} ${y}h${w1 + .4}L${l + w2 + .4} ${y2}v8a${w2 / 2} ${w2 / 2} 0 0 1 ${-w2 - .4} 0v-8z"/>`;
  }
  return s + `<path fill="${INK}" opacity=".14" d="M${x1 - f} ${y + h}h${x2 - x1 + 2 * f}v8${[...Array(n)].map(() => `a${w2 / 2} ${w2 / 2} 0 0 1 ${-w2} 0`).join('')}z"/><rect x="${x1 - 6}" y="${y - 8}" width="${x2 - x1 + 12}" height="12" rx="6" fill="${INK}"/>`;
};

$('scene').innerHTML = `
  <defs><clipPath id="jarclip"><path d="M272 278h64v58a10 10 0 0 1-10 10h-44a10 10 0 0 1-10-10z"/></clipPath></defs>
  ${slice(232, 278, 208, '#FFC20A', '#FFF1B0', '#FFD028', 'slice')}
  <ellipse cx="236" cy="482" rx="200" ry="9" fill="${INK}" opacity=".18"/>
  <path d="M232 150V92" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <path class="flag" d="M234 92c18-8 30 8 50 0v28c-20 8-32-8-50 0z" fill="${PINK}"/>
  <rect x="78" y="160" width="12" height="210" fill="#FFF"/><rect x="374" y="160" width="12" height="210" fill="#F2D9E0"/>
  <path fill="${INK}" opacity=".1" d="M90 214h284v34H90z"/>
  <g id="seller"><g transform="translate(168 438) scale(-1 1)">${body(['curly', '#A9643A', '#24110C', '#FFFFFF', INK])}<path fill="${PINK}" d="M-15-108h30l4 54h-38z"/><path d="M-12-108l4-14M12-108l-3-15" stroke="${PINK}" stroke-width="5"/></g></g>
  ${awning(76, 388, 156, 58, 9, 26)}
  <path fill="#FFF" d="M70 372h324v108H70z"/>
  <path fill="#F7E3E9" d="M330 372h64v108h-64z"/>
  <path d="M124 384v96M178 384v96M232 384v96M286 384v96M340 384v96" stroke="#F2D9E0" stroke-width="3"/>
  <path fill="${INK}" opacity=".14" d="M70 372h324v10H70z"/>
  <rect x="54" y="358" width="356" height="16" rx="5" fill="${INK}"/>
  <text x="194" y="440" text-anchor="middle" font-family="Shrikhand,Georgia,serif" font-size="43" fill="${PINK}">Lemonade</text>
  <g id="cups"><path fill="#FFF" d="M208 322h26l-4 36h-18z"/><path fill="#FFF" d="M207 312h28l-1 10h-26zM207 302h28l-1 10h-26z"/><path d="M208 312h26M208 322h26" stroke="#E9C3CF" stroke-width="2"/></g>
  <g id="jar" class="hot">
    <rect x="262" y="262" width="84" height="98" fill="transparent"/>
    <path d="M282 346h44l6 12h-56z" fill="${INK}"/>
    <path d="M272 278h64v58a10 10 0 0 1-10 10h-44a10 10 0 0 1-10-10z" fill="#FFF" opacity=".72"/>
    <g clip-path="url(#jarclip)"><g id="juice"><path fill="${LEMON}" d="M260 288c14-6 24 4 44 0s28-4 44 0v66h-88z"/>${slice(290, 308, 13, ZEST, '#FFF6C9', '#FFE04D')}${slice(319, 324, 13, ZEST, '#FFF6C9', '#FFE04D')}</g></g>
    <path d="M280 286v44" stroke="#FFF" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    <rect x="266" y="268" width="76" height="12" rx="5" fill="${INK}"/><circle cx="304" cy="264" r="6" fill="${INK}"/>
    <path d="M336 334h12v8" stroke="${INK}" stroke-width="6" fill="none"/>
  </g>
  <g id="tin"><path fill="${PINK}" d="M366 328h32v30h-32z"/><path fill="${ROSE}" d="M386 328h12v30h-12z"/><ellipse cx="382" cy="328" rx="16" ry="4.5" fill="${INK}"/></g>
  <g id="crate" class="hot">${lemon(338, 440)}${lemon(366, 434, 1, 12)}${lemon(394, 441, 1, -30)}<path fill="#D98B4A" d="M318 446h96v34h-96z"/><path fill="#B96E33" d="M318 461h96v4h-96zM318 476h96v4h-96zM402 446h12v34h-12z"/></g>
  <g id="board" class="hot"><path d="M-6 480 8 398h42l14 82" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path fill="${INK}" d="M6 398h46l11 70H-5z"/><text id="tag" x="29" y="446" text-anchor="middle" font-family="Shrikhand,Georgia,serif" font-size="31" fill="${LEMON}">$2</text></g>
  <g id="crowd"></g>
  <g id="coin" opacity="0"><circle r="10" fill="${ZEST}"/><circle r="7" fill="${LEMON}"/></g>`;

/* ---------- Running the stand ---------- */
const SPOT = [468, 556, 640], OFF = 900, FULL = 6;
const WILL_STOP = { 1: 1, 2: .92, 3: .72, 4: .45, 5: .2 };
const LINES = ['Too much!', 'Hmm, no.', 'Maybe later'];
let price = 2, level = FULL, sold = 0, made = 0, queue = [], looks = 0, browsing = false;

const say = t => { $('msg').textContent = t; };

function walk(c, x, then) {
  const far = Math.abs(c.x - x), ms = still ? 0 : far * 5.2;
  clearTimeout(c.t);
  c.el.classList.toggle('walk', ms > 0);
  c.el.classList.toggle('back', x > c.x);
  c.el.style.transitionDuration = ms + 'ms';
  c.el.style.transform = `translate(${x}px,480px)`;
  c.x = x; c.here = false;
  c.t = setTimeout(() => { c.el.classList.remove('walk', 'back'); c.here = true; then && then(); }, ms);
}
function arrive(x = OFF) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  const line = LINES[looks % 3];
  el.setAttribute('class', 'p');
  el.innerHTML = body(LOOKS[looks++ % LOOKS.length]) + `<g class="say"><rect x="-58" y="-218" width="108" height="34" rx="10" fill="#FFF"/><path fill="#FFF" d="M-12-186h16l-8 11z"/><text x="-4" y="-195" text-anchor="middle" font-family="Figtree,sans-serif" font-weight="700" font-size="17" fill="${INK}">${line}</text></g>`;
  el.style.transform = `translate(${x}px,480px)`;
  $('crowd').prepend(el);
  void el.getBoundingClientRect();
  return { el, x, here: true };
}
const leave = c => walk(c, OFF, () => c.el.remove());
const shuffle = () => queue.forEach((c, i) => { if (c.x !== SPOT[i]) walk(c, SPOT[i], i ? null : ready); });
function ready() {
  if (level && sold < 5) say(sold ? 'Next customer is waiting.' : 'You have a customer. Pour them a cup.');
}
function tick() {
  if (document.hidden || !inView || queue.length > 2) return;
  if (Math.random() < WILL_STOP[price]) { queue.push(arrive()); shuffle(); return; }
  if (browsing) return;
  browsing = true;
  const c = arrive();
  walk(c, SPOT[queue.length], () => {
    c.el.classList.add('pricey');
    say(price > 3 ? `$${price} scared one off. Try a lower price?` : 'That one kept walking. It happens.');
    setTimeout(() => { c.el.classList.remove('pricey'); browsing = false; leave(c); }, 1500);
  });
}
function show() {
  $('price').textContent = $('tag').textContent = '$' + price;
  $('down').disabled = price < 2; $('up').disabled = price > 4;
  $('sold').textContent = sold; $('made').textContent = '$' + made;
  $('juice').style.transform = `translateY(${(FULL - level) * 10.5}px)`;
  $('pour').textContent = level ? 'Pour a cup' : 'Squeeze lemons';
}
function squeeze() {
  if (level === FULL) return say('The jar is already full.');
  level = FULL; show(); say('Fresh jar. Back to work.');
}
function pour() {
  if (!level) return squeeze();
  const c = queue[0];
  if (!c) return say(price > 3 ? `Nobody's biting at $${price}. Try a lower price.` : 'Nobody in line yet. Give it a second.');
  if (!c.here) return say("Hang on, they're walking over.");
  queue.shift(); level--; sold++; made += price;
  c.el.classList.add('got');
  $('seller').classList.add('go'); setTimeout(() => $('seller').classList.remove('go'), 200);
  if (!still && $('coin').animate) $('coin').animate([
    { transform: 'translate(440px,386px)', opacity: 1 },
    { transform: 'translate(412px,290px)', opacity: 1, offset: .55 },
    { transform: 'translate(382px,326px)', opacity: 1, offset: .98 },
    { transform: 'translate(382px,326px)', opacity: 0 }], { duration: 480, easing: 'ease-in-out' });
  say(!level ? 'Jar is empty. Squeeze some more lemons.'
    : sold === 1 ? "First customer! That's how every business starts."
    : sold === 5 ? 'Five customers. Now do it with something you made: join #lemonade.'
    : sold > 5 ? `$${made} so far. You're good at this.` : 'Sold! Keep going.');
  show();
  c.here = false;
  setTimeout(() => leave(c), still ? 0 : 350);
  setTimeout(shuffle, still ? 0 : 500);
}
function setPrice(p) {
  price = Math.min(5, Math.max(1, p)); show();
  say({ 1: '$1: everyone stops, but you make less on each cup.', 2: '$2: most people stop.', 3: '$3: some people will pass.', 4: '$4: half of them walk away.', 5: '$5: better be great lemonade.' }[price]);
}
$('pour').onclick = $('jar').onclick = pour;
$('crate').onclick = squeeze;
$('down').onclick = () => setPrice(price - 1);
$('up').onclick = () => setPrice(price + 1);
$('board').onclick = () => setPrice(price % 5 + 1);

let inView = true;
const watch = new IntersectionObserver(e => { inView = e[0].isIntersecting; });
watch.observe($('scene'));
queue = [arrive(SPOT[0]), arrive(SPOT[1])];
show();
setInterval(tick, 1700);

/* ---------- From an idea to a shop ---------- */
const still1 = (x, look, flip, y = 452) => `<g transform="translate(${x} ${y}) scale(${flip ? -1 : 1} 1)">${body(look)}</g>`;
const ME = ['curly', '#A9643A', '#24110C', '#FFFFFF', '#2F6FDB'];
const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${INK}"/><rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" fill="#FFE68A"/><path fill="#FFF" opacity=".55" d="M${x + 6} ${y + h - 22}L${x + w - 22} ${y + 6}h16L${x + 6} ${y + h - 6}z"/>`;
$('lot').innerHTML = `
  <circle cx="330" cy="240" r="200" fill="#FFD9E3"/>
  <path fill="#F797AF" d="M-900 452H1600V520H-900z"/><path fill="#FFF" d="M-900 452H1600v8H-900z"/>
  <g id="tree"><path d="M572 452v-150" stroke="#7A3B2A" stroke-width="16" stroke-linecap="round"/><g fill="#2E8B57"><circle cx="572" cy="240" r="66"/><circle cx="528" cy="284" r="42"/><circle cx="616" cy="284" r="42"/></g><g fill="#45A971"><circle cx="556" cy="222" r="44"/><circle cx="520" cy="276" r="26"/></g>${lemon(540, 250, .9)}${lemon(596, 230, .9, 10)}${lemon(616, 288, .9)}${lemon(572, 288, .9, 20)}</g>
  <g class="s s1">
    ${still1(230, ME, true)}
    <path fill="#FFF" d="M290 110h200a26 26 0 0 1 26 26v92a26 26 0 0 1-26 26H330l-52 38 14-42a26 26 0 0 1-24-26v-88a26 26 0 0 1 22-26z"/>
    ${lemon(350, 182, 2.1)}<path d="M410 164h70M410 184h50M410 204h62" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
  </g>
  <g class="s s2">
    <path d="M190 452V200M430 452V200M190 206h240" stroke="#D98B4A" stroke-width="14" stroke-linecap="round" fill="none"/><path d="M190 256l50-50M430 256l-50-50" stroke="#B96E33" stroke-width="10"/>
    <path fill="#FFF" d="M186 352h122v100H186z"/><path d="M226 352v100M266 352v100" stroke="#F2D9E0" stroke-width="3"/><path d="M308 380h126M308 416h126" stroke="#D98B4A" stroke-width="12"/><rect x="172" y="338" width="276" height="16" rx="5" fill="${INK}"/>
    <g fill="${PINK}"><path d="M136 420h42l-5 32h-32z"/><rect x="132" y="412" width="50" height="10" rx="4" fill="${INK}"/></g>
    <g transform="translate(330 322) rotate(-24)"><rect x="-6" y="-8" width="64" height="9" rx="4" fill="#B96E33"/><rect x="-22" y="-20" width="20" height="34" rx="4" fill="${INK}"/></g>
    ${still1(488, ME, false)}
  </g>
  <g class="s s3">
    <rect x="166" y="200" width="11" height="160" fill="#FFF"/><rect x="383" y="200" width="11" height="160" fill="#F2D9E0"/>
    ${still1(240, ME, true, 442)}
    ${awning(160, 400, 182, 50, 7, 22)}
    <path fill="#FFF" d="M156 352h248v100H156z"/><path fill="#F7E3E9" d="M356 352h48v100h-48z"/><rect x="142" y="338" width="276" height="16" rx="5" fill="${INK}"/>
    <text x="280" y="418" text-anchor="middle" font-family="Shrikhand,Georgia,serif" font-size="38" fill="${PINK}">Lemonade</text>
    <path fill="#FFF" d="M318 302h22l-3 36h-16z"/><path fill="${LEMON}" d="M319 312h20l-2 26h-16z"/>
    <g class="got p">${still1(474, LOOKS[4], false)}</g>
  </g>
  <g class="s s4">
    <path fill="${PINK}" d="M112 96h360v356H112z"/><path fill="${ROSE}" d="M416 96h56v356h-56z"/>
    <rect x="100" y="80" width="384" height="22" rx="5" fill="${INK}"/>
    ${win(146, 128, 72, 80)}${win(256, 128, 72, 80)}${win(366, 128, 72, 80)}
    <rect x="128" y="282" width="190" height="134" rx="4" fill="${INK}"/><rect x="136" y="290" width="174" height="118" fill="#FFE68A"/>
    <path fill="${INK}" d="M136 380h174v8H136z"/>${lemon(166, 367)}${lemon(204, 367, 1, 10)}<path fill="#FFF" d="M236 344h22l-3 36h-16zM272 344h22l-3 36h-16z"/><path fill="${LEMON}" d="M237 354h20l-2 26h-16zM273 354h20l-2 26h-16z"/>
    <rect x="342" y="286" width="90" height="166" rx="4" fill="${INK}"/><rect x="354" y="300" width="66" height="96" fill="#FFE68A"/><circle cx="414" cy="414" r="5" fill="${LEMON}"/>
    ${awning(118, 466, 226, 42, 9, 18, LEMON)}
    <rect x="168" y="28" width="248" height="62" rx="10" fill="#FFF"/><text x="292" y="73" text-anchor="middle" font-family="Shrikhand,Georgia,serif" font-size="42" fill="${PINK}">Lemonade</text>
    ${still1(84, LOOKS[1], true)}${still1(500, ME, false)}
  </g>`;
const steps = [...$('steps').children];
steps.forEach((b, i) => b.onclick = () => {
  $('lot').dataset.stage = i + 1;
  steps.forEach(s => s.setAttribute('aria-pressed', s === b));
});

/* ---------- Sponsor jars ---------- */
const JARS = [
  ['Funding', 'Funding helps a teen grow a business that already has customers.'],
  ['Ads', 'Ad credits put new businesses in front of people who need them.'],
  ['Tools', 'Tools and credits get a new business set up for free.']
];
$('jars').innerHTML = JARS.map(([n], i) => `<button type="button" id="jar${i}" aria-pressed="false" aria-label="${n} jar"><svg viewBox="0 0 160 200" aria-hidden="true">
  <clipPath id="jc${i}"><path d="M22 44h116v132a20 20 0 0 1-20 20H42a20 20 0 0 1-20-20z"/></clipPath>
  <path d="M16 40h128v140a20 20 0 0 1-20 20H36a20 20 0 0 1-20-20z" fill="#FFF" opacity=".62"/>
  <g clip-path="url(#jc${i})"><g class="fill"><path fill="${PINK}" d="M0 66c26-12 48 8 80 0s54-8 80 0v230H0z"/><path fill="${ROSE}" d="M118 66c14-3 28-3 42 0v230h-42z"/>${slice(54, 92, 17, ZEST, '#FFF6C9', '#FFE04D')}${slice(104, 168, 17, ZEST, '#FFF6C9', '#FFE04D')}</g></g>
  <path d="M32 58v104" stroke="#FFF" stroke-width="8" stroke-linecap="round" opacity=".7"/>
  <rect x="10" y="22" width="140" height="22" rx="8" fill="${INK}"/>
  <rect x="26" y="106" width="108" height="44" rx="7" fill="#FFF"/><text x="80" y="136" text-anchor="middle" font-family="Shrikhand,Georgia,serif" font-size="21" fill="${INK}">${n}</text></svg></button>`).join('');
const jars = [...$('jars').children];
jars.forEach((b, i) => b.onclick = () => {
  const on = b.getAttribute('aria-pressed') !== 'true';
  b.setAttribute('aria-pressed', on);
  const n = jars.filter(j => j.getAttribute('aria-pressed') === 'true').length;
  $('jarmsg').textContent = n === 3 ? "All three full. That's the dream, so come talk to us." : on ? JARS[i][1] : 'Three jars, ready to fill.';
});

/* ---------- Header: underline the section you're reading ---------- */
const links = [...document.querySelectorAll('.head nav a')];
const spy = new IntersectionObserver(es => es.forEach(e => {
  const a = links.find(l => l.hash === '#' + e.target.id);
  if (e.isIntersecting) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
}), { rootMargin: '-45% 0px -54% 0px' });
links.forEach(a => spy.observe(document.querySelector(a.hash)));
}
