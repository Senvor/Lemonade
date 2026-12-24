{
const $ = id => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const INK = '#1B1A10', LEMON = '#FFD93B', ZEST = '#F2BE00', DEEP = '#D9A400', LEAF = '#2F7D4F';

/* ---------- People ---------- */
// Drawn facing left, feet at 0,0, about 170 units tall.
const HAIR = {
  short: c => `<path class="o" fill="${c}" d="M-19-150c-4-16 8-26 22-25 14 0 21 11 19 24-1 6-4 11-8 14 0-9-3-15-9-19-8 5-16 6-24 6z"/>`,
  long: c => `<path class="o" fill="${c}" d="M-19-151c-3-16 8-25 22-24 16 1 22 13 21 28 0 15 2 26 6 35-10 4-20 2-23-2 2-12 0-32-4-43-7 5-14 6-22 6z"/>`,
  bun: c => `<circle class="o" cx="17" cy="-177" r="11" fill="${c}"/>` + HAIR.short(c),
  curly: c => [`class="o" style="stroke-width:6"`, `fill="${c}"`].map(k => `<g ${k}><circle cx="-13" cy="-164" r="10"/><circle cx="0" cy="-172" r="12"/><circle cx="14" cy="-167" r="12"/><circle cx="20" cy="-153" r="11"/><circle cx="17" cy="-140" r="8"/></g>`).join(''),
  cap: c => `<path fill="${INK}" d="M4-155h18c2 8-1 16-6 20-1-8-5-14-12-20z"/><path class="o" fill="${c}" d="M-20-155c-1-15 9-23 22-23 14 0 22 9 21 23z"/><rect class="o" x="-36" y="-159" width="36" height="7" rx="3.5" fill="${c}"/>`
};
const LOOKS = [
  ['short', '#F2B58C', '#5B2A1A', '#2F6FDB', '#27305C'],
  ['long', '#A9643A', '#24110C', '#FFFFFF', LEAF],
  ['curly', '#7A4425', '#1D0E0A', ZEST, '#2C2A4A'],
  ['cap', '#D9935F', LEAF, '#FFFFFF', '#2F6FDB'],
  ['bun', '#F6C9A5', '#B4481E', LEAF, '#33204A'],
  ['short', '#8F5430', '#24110C', '#FF8A3C', '#4A2238'],
  ['long', '#F2B58C', '#E0A32E', '#2F6FDB', '#FFFFFF'],
  ['curly', '#D9935F', '#5B2A1A', '#FFFFFF', LEAF]
];
const body = ([hair, skin, hc, top, legs]) => `<g class="face">
  <g class="leg a"><rect class="o" x="2" y="-64" width="14" height="60" rx="6" fill="${legs}"/><rect x="-4" y="-9" width="21" height="9" rx="4.5" fill="${INK}"/></g>
  <g class="leg b"><rect class="o" x="-14" y="-64" width="14" height="60" rx="6" fill="${legs}"/><rect x="-20" y="-9" width="21" height="9" rx="4.5" fill="${INK}"/></g>
  <g class="bod">
    <path class="o" fill="${top}" d="M-20-56v-44c0-16 8-25 21-25s21 9 21 25v44c-12 5-30 5-42 0z"/>
    <path fill="${INK}" opacity=".13" d="M8-124c9 2 14 11 14 24v44c-5 2-10 3-15 4 4-22 5-50 1-72z"/>
    <rect class="o" x="-6" y="-134" width="14" height="16" rx="6" fill="${skin}"/>
    <circle class="o" cx="1" cy="-150" r="20" fill="${skin}"/>
    ${HAIR[hair](hc)}
    <circle cx="-12" cy="-149" r="2.6" fill="${INK}"/><circle cx="-2" cy="-149" r="2.6" fill="${INK}"/>
    <path d="M-13-141q5 5 11 0" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    <g class="cup"><path class="o" fill="#FFF" d="M-42-108h22l-3 27h-16z"/><path fill="${LEMON}" d="M-41-100h20l-2 17h-16z"/><path d="M-29-104l6-19" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/></g>
    <path d="M6-110l-8 24-22 -6" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M6-110l-8 24-22 -6" fill="none" stroke="${top}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M6-110l-8 24-22 -6" fill="none" stroke="${INK}" opacity=".13" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
    <circle class="o" cx="-26" cy="-93" r="6.5" fill="${skin}"/>
  </g></g>`;

/* ---------- Scenery ---------- */
const lemon = (x, y, s = 1, r = -18) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path class="o" style="stroke-width:${3 / s}" fill="${ZEST}" d="M-17 0C-17-8-9-12 0-12S14-9 17-3l4 1v4l-4 1C14 9 8 12 0 12S-17 8-17 0z"/><path fill="${LEMON}" d="M-15-1C-14-8-8-11 0-11S13-8 15-3C10 3 4 6-4 6S-14 4-15-1z"/><path fill="#FFF" opacity=".75" d="M-9-5c2-2 5-3 9-3-3 2-6 3-9 3z"/></g>`;
const slice = (x, y, r, rind, pith, flesh, cls = '') => {
  let s = '';
  for (let i = 0; i < 9; i++) s += `<path transform="rotate(${i * 40})" fill="${flesh}" d="M0 ${-r * .09}L${r * .22} ${-r * .66}Q0 ${-r * .92} ${-r * .22} ${-r * .66}z" stroke="${flesh}" stroke-width="${r * .05}" stroke-linejoin="round"/>`;
  return `<g transform="translate(${x} ${y})"><g class="${cls}"><circle r="${r}" fill="${rind}"/><circle r="${r * .92}" fill="${pith}"/>${s}</g></g>`;
};
// Striped awning: top edge x1..x2 at y, flaring by f, height h
const awning = (x1, x2, y, h, n, f, a = LEMON, b = '#FFF') => {
  let s = '', w1 = (x2 - x1) / n, w2 = (x2 - x1 + 2 * f) / n;
  for (let i = 0; i < n; i++) {
    const c = i % 2 ? b : a, t = x1 + i * w1, l = x1 - f + i * w2, y2 = y + h;
    s += `<path class="o" fill="${c}" d="M${t} ${y}h${w1 + .4}L${l + w2 + .4} ${y2}v8a${w2 / 2} ${w2 / 2} 0 0 1 ${-w2 - .4} 0v-8z"/>`;
  }
  return `<g class="awn">` + s + `<path fill="${INK}" opacity=".1" d="M${x1 - f} ${y + h}h${x2 - x1 + 2 * f}v8${[...Array(n)].map(() => `a${w2 / 2} ${w2 / 2} 0 0 1 ${-w2} 0`).join('')}z"/><rect x="${x1 - 6}" y="${y - 8}" width="${x2 - x1 + 12}" height="12" rx="6" fill="${INK}"/></g>`;
};

$('scene').innerHTML = `
  <defs><clipPath id="jarclip"><path d="M272 278h64v58a10 10 0 0 1-10 10h-44a10 10 0 0 1-10-10z"/></clipPath></defs>
  <g class="rays" stroke="${LEMON}" stroke-width="8" stroke-linecap="round">${[-84, -56, -28, 0, 28, 56, 84].map(d => `<path transform="rotate(${d} 232 278)" d="M232 56V36"/>`).join('')}</g><circle cx="232" cy="278" r="200" fill="#FFE27A"/>
  <ellipse cx="236" cy="482" rx="200" ry="9" fill="${INK}" opacity=".18"/>
  <path d="M232 150V92" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <path class="flag o" d="M234 92c18-8 30 8 50 0v28c-20 8-32-8-50 0z" fill="${LEMON}"/>
  <rect x="78" y="160" width="10" height="210" fill="${INK}"/><rect x="376" y="160" width="10" height="210" fill="${INK}"/>
  <path fill="${INK}" opacity=".1" d="M90 214h284v34H90z"/>
  <g id="seller"><g transform="translate(168 438) scale(-1 1)">${body(['curly', '#A9643A', '#24110C', '#FFFFFF', INK])}<path class="o" fill="${LEMON}" d="M-15-108h30l4 54h-38z"/><path d="M-12-108l4-14M12-108l-3-15" stroke="${INK}" stroke-width="4"/></g></g>
  ${awning(76, 388, 156, 58, 9, 26)}
  <path class="o" fill="#FFF" d="M70 372h324v108H70z"/>
      <path fill="${INK}" opacity=".14" d="M70 372h324v10H70z"/>
  <rect x="54" y="358" width="356" height="16" rx="5" fill="${INK}"/>
  <g id="sign" class="hot"><rect class="o" id="plate" x="104" y="390" width="180" height="74" rx="7" fill="${INK}"/><text id="name" x="194" y="423" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="27" fill="${LEMON}">LEMONADE</text><text id="state" x="194" y="449" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-weight="600" font-size="17" letter-spacing="3" fill="#FFF">OPEN</text></g>
  <g id="cups"><path class="o" fill="#FFF" d="M208 322h26l-4 36h-18z"/><path class="o" fill="#FFF" d="M207 312h28l-1 10h-26zM207 302h28l-1 10h-26z"/></g>
  <g id="jar" class="hot">
    <rect x="262" y="262" width="84" height="98" fill="transparent"/>
    <path d="M282 346h44l6 12h-56z" fill="${INK}"/>
    <path d="M272 278h64v58a10 10 0 0 1-10 10h-44a10 10 0 0 1-10-10z" fill="#FFF"/>
    <g clip-path="url(#jarclip)"><g id="juice"><path fill="${LEMON}" d="M260 288c14-6 24 4 44 0s28-4 44 0v66h-88z"/>${slice(290, 308, 13, ZEST, '#FFF6C9', '#FFE04D')}${slice(319, 324, 13, ZEST, '#FFF6C9', '#FFE04D')}</g></g>
    <path class="o" d="M272 278h64v58a10 10 0 0 1-10 10h-44a10 10 0 0 1-10-10z" fill="none"/><path d="M281 290v38" stroke="#FFF" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    <rect x="266" y="268" width="76" height="12" rx="5" fill="${INK}"/><circle cx="304" cy="264" r="6" fill="${INK}"/>
    <path d="M336 334h12v8" stroke="${INK}" stroke-width="6" fill="none"/>
  </g>
  <g id="tin"><path class="o" fill="${ZEST}" d="M366 328h32v30h-32z"/><ellipse cx="382" cy="328" rx="16" ry="4.5" fill="${INK}"/></g>
  <g id="crate" class="hot">${lemon(338, 440)}${lemon(366, 434, 1, 12)}${lemon(394, 441, 1, -30)}<path class="o" fill="#D98B4A" d="M318 446h96v34h-96z"/><path fill="#B96E33" d="M318 461h96v4h-96zM318 476h96v4h-96zM402 446h12v34h-12z"/></g>
  <g id="board" class="hot"><path d="M-6 480 8 398h42l14 82" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path fill="${INK}" d="M6 398h46l11 70H-5z"/><text id="tag" x="29" y="446" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="30" fill="${LEMON}">$2</text></g>
  <g id="crowd"></g>
  <g id="coin" opacity="0"><circle class="o" r="10" fill="${ZEST}"/><circle r="7" fill="${LEMON}"/></g>`;

/* ---------- Running the stand ---------- */
const SPOT = [468, 556, 640], OFF = 900, FULL = 6;
const WILL_STOP = { 1: 1, 2: .92, 3: .72, 4: .45, 5: .2 };
const LINES = ['Too much!', 'Hmm, no.', 'Maybe later'];
let price = 2, level = FULL, sold = 0, made = 0, open = true, queue = [], looks = 0, browsing = false;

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
  el.innerHTML = body(LOOKS[looks++ % LOOKS.length]) + `<g class="say"><rect class="o" x="-58" y="-218" width="108" height="34" rx="10" fill="#FFF"/><path fill="#FFF" stroke="${INK}" stroke-width="3" d="M-12-184l8 12 8-12"/><text x="-4" y="-195" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="17" fill="${INK}">${line}</text></g>`;
  el.style.transform = `translate(${x}px,480px)`;
  $('crowd').prepend(el);
  void el.getBoundingClientRect();
  return { el, x, here: true };
}
const leave = c => walk(c, OFF, () => c.el.remove());
const shuffle = () => queue.forEach((c, i) => { if (c.x !== SPOT[i]) walk(c, SPOT[i], i ? null : ready); });
function ready() {
  if (open && level && sold < 5) say(sold ? 'Next customer is waiting.' : 'You have a customer. Pour them a cup.');
}
function tick() {
  if (!open || document.hidden || !inView || queue.length > 2) return;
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
  if (!open) return say('The sign says closed. Flip it to open the stand.');
  if (!level) return squeeze();
  const c = queue[0];
  if (!c) return say(price > 3 ? `Nobody's biting at $${price}. Try a lower price.` : 'Nobody in line yet. Give it a sec.');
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
    : sold === 5 ? 'Five customers! Okay, now do it for real. Come join #lemonade.'
    : sold > 5 ? `$${made} so far. You're good at this.` : 'Sold! Keep going.');
  show();
  c.here = false;
  setTimeout(() => leave(c), still ? 0 : 350);
  setTimeout(shuffle, still ? 0 : 500);
}
function flip() {
  open = !open;
  $('plate').setAttribute('fill', open ? INK : LEMON);
  $('name').setAttribute('fill', open ? LEMON : INK);
  $('state').setAttribute('fill', open ? '#FFF' : INK);
  $('state').textContent = open ? 'OPEN' : 'CLOSED';
  $('flip').textContent = 'Sign: ' + (open ? 'open' : 'closed');
  if (!open) { queue.forEach(leave); queue = []; }
  say(open ? 'Open for business. Customers are on their way.' : 'Closed. Everyone went home.');
}
function setPrice(p) {
  price = Math.min(5, Math.max(1, p)); show();
  say({ 1: '$1: everyone stops, but you make less on each cup.', 2: '$2: most people stop.', 3: '$3: some people will pass.', 4: '$4: half of them walk away.', 5: '$5: better be great lemonade.' }[price]);
}
$('pour').onclick = $('jar').onclick = pour;
$('crate').onclick = squeeze;
$('sign').onclick = $('flip').onclick = flip;
$('down').onclick = () => setPrice(price - 1);
$('up').onclick = () => setPrice(price + 1);
$('board').onclick = () => setPrice(price % 5 + 1);

let inView = true;
const watch = new IntersectionObserver(e => { inView = e[0].isIntersecting; });
watch.observe($('scene'));
queue = [arrive(SPOT[0]), arrive(SPOT[1])];
show();
setInterval(tick, 1700);

/* ---------- Idea machine ---------- */
const IDEAS = [
  ['Stickers', 'your school’s bands'], ['A website', 'a nearby bakery'], ['Match posters', 'your football team'],
  ['Short videos', 'a local gym'], ['Name keychains', 'rare names'], ['A logo', 'your friend’s channel'],
  ['Photo shoots', 'people’s pets'], ['Custom T-shirts', 'your school clubs'], ['A booking page', 'your barber'],
  ['Maths tutoring', 'younger kids'], ['3D-printed stands', 'headphones'], ['Digital menus', 'food stalls'],
  ['Revision notes', 'younger students'], ['Tote bags', 'your art']
];
$('press').innerHTML = `
  <path fill="${ZEST}" d="M0 440a260 260 0 0 1 520 0z"/>
  <rect x="130" y="70" width="22" height="350" class="o" fill="#FFF"/><rect x="368" y="70" width="22" height="350" class="o" fill="#FFF"/>
  <g class="arm"><rect x="250" y="82" width="216" height="20" rx="10" fill="${INK}"/><circle class="o" cx="462" cy="92" r="21" fill="#FFF"/></g>
  <g class="ram"><rect x="248" y="92" width="24" height="76" fill="${INK}"/><path class="o" fill="#FFF" d="M196 164h128v12c0 14-22 20-64 20s-64-6-64-20z"/></g>
  <rect x="112" y="54" width="296" height="30" rx="10" fill="${INK}"/>
  <g class="lem">${lemon(256, 222, 2.7, 0)}</g>
  <path class="o" fill="#FFF" d="M172 240h176l-54 54h-68z"/><rect x="246" y="290" width="28" height="16" fill="${INK}"/>
  <rect class="drip" x="256" y="306" width="8" height="82" rx="4" fill="${LEMON}"/>
  <clipPath id="gc"><path d="M216 324h88l-10 90h-68z"/></clipPath>
  <path d="M212 320h96l-11 98h-74z" fill="#FFF" />
  <g clip-path="url(#gc)"><g id="glass"><rect x="205" y="324" width="110" height="96" fill="${LEMON}"/>${slice(284, 346, 17, ZEST, '#FFF6C9', '#FFE04D')}</g></g><path class="o" d="M212 320h96l-11 98h-74z" fill="none"/>
  <rect x="96" y="414" width="328" height="26" rx="8" fill="${INK}"/>`;
let squeezes = 0, a = 0;
const fillGlass = () => { $('glass').style.transform = `translateY(${72 - squeezes % 5 * 18}px)`; };
fillGlass();
const other = (n, last) => (last + 1 + Math.floor(Math.random() * (n - 1))) % n;
$('squeeze').onclick = $('press').onclick = () => {
  squeezes++;
  $('press').classList.add('go');
  setTimeout(() => {
    a = other(IDEAS.length, a);
    $('what').textContent = IDEAS[a][0]; $('who').textContent = IDEAS[a][1];
    fillGlass(); $('press').classList.remove('go');
  }, still ? 0 : 260);
};

/* ---------- From an idea to a shop ---------- */
const still1 = (x, look, flip, y = 452) => `<g transform="translate(${x} ${y}) scale(${flip ? -1 : 1} 1)">${body(look)}</g>`;
const ME = ['curly', '#A9643A', '#24110C', '#FFFFFF', '#2F6FDB'];
const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${INK}"/><rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" fill="#FFF"/><path fill="${LEMON}" opacity=".5" d="M${x + 6} ${y + h - 22}L${x + w - 22} ${y + 6}h16L${x + 6} ${y + h - 6}z"/>`;
$('lot').innerHTML = `
  <circle cx="330" cy="240" r="200" fill="#FFE27A"/>
  <path fill="#FFF" d="M-3000 452H3600V520H-3000z"/><path fill="${INK}" d="M-3000 452H3600v4H-3000z"/>
  <g id="tree"><path d="M572 452v-150" stroke="${INK}" stroke-width="18"/><path d="M572 452v-148" stroke="#B96E33" stroke-width="12"/><g fill="none" stroke="${INK}" stroke-width="7"><circle cx="572" cy="240" r="66"/><circle cx="528" cy="284" r="42"/><circle cx="616" cy="284" r="42"/></g><g fill="${LEAF}"><circle cx="572" cy="240" r="66"/><circle cx="528" cy="284" r="42"/><circle cx="616" cy="284" r="42"/></g><g fill="#45A971"><circle cx="556" cy="222" r="44"/><circle cx="520" cy="276" r="26"/></g>${lemon(540, 250, .9)}${lemon(596, 230, .9, 10)}${lemon(616, 288, .9)}${lemon(572, 288, .9, 20)}</g>
  <g class="s s1">
    ${still1(230, ME, true)}
    <path class="o" fill="#FFF" d="M290 110h200a26 26 0 0 1 26 26v92a26 26 0 0 1-26 26H330l-52 38 14-42a26 26 0 0 1-24-26v-88a26 26 0 0 1 22-26z"/>
    ${lemon(350, 182, 2.1)}<path d="M410 164h70M410 184h50M410 204h62" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
  </g>
  <g class="s s2">
    <path d="M190 452V200M430 452V200M190 206h240" stroke="#D98B4A" stroke-width="14" stroke-linecap="round" fill="none"/><path d="M190 256l50-50M430 256l-50-50" stroke="#B96E33" stroke-width="10"/>
    <path class="o" fill="#FFF" d="M186 352h122v100H186z"/><path d="M226 352v100M266 352v100" stroke="${INK}" stroke-width="2"/><path d="M308 380h126M308 416h126" stroke="#D98B4A" stroke-width="12"/><rect x="172" y="338" width="276" height="16" rx="5" fill="${INK}"/>
    <g fill="${LEMON}"><path class="o" d="M136 420h42l-5 32h-32z"/><rect x="132" y="412" width="50" height="10" rx="4" fill="${INK}"/></g>
    <g transform="translate(330 322) rotate(-24)"><rect x="-6" y="-8" width="64" height="9" rx="4" fill="#B96E33"/><rect x="-22" y="-20" width="20" height="34" rx="4" fill="${INK}"/></g>
    ${still1(488, ME, false)}
  </g>
  <g class="s s3">
    <rect x="166" y="200" width="10" height="160" fill="${INK}"/><rect x="384" y="200" width="10" height="160" fill="${INK}"/>
    ${still1(240, ME, true, 442)}
    ${awning(160, 400, 182, 50, 7, 22)}
    <path class="o" fill="#FFF" d="M156 352h248v100H156z"/><rect x="194" y="376" width="172" height="54" rx="7" fill="${INK}"/><rect x="142" y="338" width="276" height="16" rx="5" fill="${INK}"/>
    <text x="280" y="412" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="26" fill="${LEMON}">LEMONADE</text>
    <path class="o" fill="#FFF" d="M318 302h22l-3 36h-16z"/><path fill="${LEMON}" d="M319 312h20l-2 26h-16z"/>
    <g class="got p">${still1(474, LOOKS[4], false)}</g>
  </g>
  <g class="s s4">
    <path class="o" fill="${LEMON}" d="M112 96h360v356H112z"/><path fill="${ZEST}" d="M446 98h24v352h-24z"/>
    <rect x="100" y="80" width="384" height="22" rx="5" fill="${INK}"/>
    ${win(146, 128, 72, 80)}${win(256, 128, 72, 80)}${win(366, 128, 72, 80)}
    <rect x="128" y="282" width="190" height="134" rx="4" fill="${INK}"/><rect x="136" y="290" width="174" height="118" fill="#FFF"/>
    <path fill="${INK}" d="M136 380h174v8H136z"/>${lemon(166, 367)}${lemon(204, 367, 1, 10)}<path fill="#FFF" d="M236 344h22l-3 36h-16zM272 344h22l-3 36h-16z"/><path fill="${LEMON}" d="M237 354h20l-2 26h-16zM273 354h20l-2 26h-16z"/>
    <rect x="342" y="286" width="90" height="166" rx="4" fill="${INK}"/><rect x="354" y="300" width="66" height="96" fill="#FFF"/><circle cx="414" cy="414" r="5" fill="${LEMON}"/>
    ${awning(118, 466, 226, 42, 9, 18)}
    <rect class="o" x="168" y="26" width="248" height="62" rx="10" fill="${INK}"/><text x="292" y="70" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="37" fill="${LEMON}">LEMONADE</text>
    ${still1(84, LOOKS[1], true)}${still1(500, ME, false)}
  </g>`;
const steps = [...$('steps').children];
steps.forEach((b, i) => b.onclick = () => {
  $('lot').dataset.stage = i + 1;
  mark(i);
});
function mark(n) { steps.forEach((s, k) => { s.setAttribute('aria-pressed', k === n); s.classList.toggle('done', k <= n); }); }
mark(0);

/* ---------- Sponsor jars ---------- */
const JARS = [
  ['Funding', 'Money for someone who’s got their first customers and wants more.'],
  ['Ads', 'Ads, so a two-week-old business can actually get found.'],
  ['Tools', 'Tools and credits, so nobody gets stuck on setup costs.']
];
$('jars').innerHTML = JARS.map(([n], i) => `<button type="button" id="jar${i}" aria-pressed="false" aria-label="${n} jar"><svg viewBox="0 0 160 200" aria-hidden="true">
  <clipPath id="jc${i}"><path d="M22 44h116v132a20 20 0 0 1-20 20H42a20 20 0 0 1-20-20z"/></clipPath>
  <path d="M16 40h128v140a20 20 0 0 1-20 20H36a20 20 0 0 1-20-20z" fill="#FFF" opacity=".2"/>
  <g clip-path="url(#jc${i})"><g class="fill"><path fill="${LEMON}" d="M0 66c26-12 48 8 80 0s54-8 80 0v230H0z"/><path fill="${ZEST}" d="M118 66c14-3 28-3 42 0v230h-42z"/>${slice(54, 92, 17, ZEST, '#FFF6C9', '#FFE04D')}${slice(104, 168, 17, ZEST, '#FFF6C9', '#FFE04D')}</g></g>
  <path d="M32 58v104" stroke="#FFF" stroke-width="8" stroke-linecap="round" opacity=".7"/>
  <rect x="10" y="22" width="140" height="22" rx="8" fill="${LEMON}"/>
  <rect x="26" y="106" width="108" height="44" rx="7" fill="#FFF"/><text x="80" y="136" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="21" fill="${INK}">${n}</text></svg></button>`).join('');
const jars = [...$('jars').children];
jars.forEach((b, i) => b.onclick = () => {
  const on = b.getAttribute('aria-pressed') !== 'true';
  b.setAttribute('aria-pressed', on);
  const n = jars.filter(j => j.getAttribute('aria-pressed') === 'true').length;
  $('jarmsg').textContent = n === 3 ? "All three full! That’s the dream. Come talk to us." : on ? JARS[i][1] : 'Go on, tap one.';
});

}

// Header: shadow once you scroll, and highlight the section you're reading
(function(){
var head=document.querySelector('.site-head');
var links=[].slice.call(document.querySelectorAll('.nav-link'));
function onScroll(){head.classList.toggle('scrolled',window.scrollY>8);}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
if(!('IntersectionObserver' in window)) return;
var byId={};links.forEach(function(a){var s=document.querySelector(a.getAttribute('href'));if(s)byId[s.id]=a;});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.remove('active');a.removeAttribute('aria-current');});var a=byId[e.target.id];if(a){a.classList.add('active');a.setAttribute('aria-current','true');}}});},{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('main > section').forEach(function(s){io.observe(s);});
})();
