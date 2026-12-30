const fs = require('node:fs'),
  vm = require('node:vm'),
  assert = require('node:assert/strict');
const html = fs.readFileSync('dist/index.html', 'utf8');
const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
const boot = scripts.find((s) => s.includes('document.currentScript.parentElement.style.visibility'));
const animate = scripts.find((s) => s.includes("const root = document.querySelector('.hero-machine')"));
assert(boot && animate, 'Both inline scripts survive the production build');
function element() {
  const classes = new Set();
  return {
    style: {
      removeProperty(k) {
        delete this[k];
      },
    },
    dataset: {},
    attrs: {},
    children: [],
    addEventListener() {},
    querySelectorAll() {
      return [];
    },
    classList: {
      toggle(k, force = !classes.has(k)) {
        if (force) classes.add(k);
        else classes.delete(k);
        return force;
      },
      add: (k) => classes.add(k),
      remove: (k) => classes.delete(k),
      contains: (k) => classes.has(k),
    },
    setAttribute(k, v) {
      this.attrs[k] = v;
    },
    append(...x) {
      this.children.push(...x);
    },
    remove() {},
    replaceChildren() {
      this.children = [];
    },
  };
}
for (const [width, reduced] of [
  [375, false],
  [768, false],
  [834, false],
  [1024, false],
  [1440, false],
  [1440, true],
]) {
  const root = element(),
    scene = element(),
    parts = Array.from({ length: 5 }, element),
    stars = element(),
    inside = element(),
    inputNodes = Array.from({ length: 4 }, element),
    inputGroup = element(),
    canopy = element(),
    ribs = element(),
    umbrella = element();
  inputGroup.querySelectorAll = () => inputNodes;
  umbrella.dataset.phase = '0';
  umbrella.querySelector = (s) => (s === '.canopy' ? canopy : ribs);
  const nodes = {
    '#rh-scene': scene,
    '#rh-particle-route': { getTotalLength: () => 100, getPointAtLength: (n) => ({ x: n, y: n }) },
    '#rh-stars': stars,
    '#rh-contained-stars': inside,
    '.input-ideas': inputGroup,
    '.web-outline': element(),
    '.gauge-pointer': element(),
    '.outlet-echo': element(),
    '#rh-antenna-motion': element(),
  };
  for (const selector of [
    '#rh-web',
    '.web-shadow',
    '#rings',
    '#pulse',
    '#pixels',
    '#wave',
    '#scan',
    '#rh-rocket',
    '#dock',
    '.rocket-trigger',
  ])
    nodes[selector] = element();
  root.querySelector = (s) => nodes[s];
  root.querySelectorAll = (s) =>
    s === '#rh-web .part'
      ? parts
      : s === '.umbrella'
        ? [umbrella]
        : s === '.arrival-echo'
          ? Array.from({ length: 5 }, element)
          : [];
  let observer, frame;
  const context = {
    document: {
      currentScript: { parentElement: root },
      querySelector: () => root,
      createElementNS: () => element(),
      addEventListener() {},
      hidden: false,
    },
    matchMedia: (q) => ({
      matches: q.includes('max-width') ? width <= 600 : q.includes('no-preference') ? !reduced : reduced,
      addEventListener() {},
    }),
    requestAnimationFrame: (cb) => ((frame = cb), 1),
    cancelAnimationFrame() {
      frame = null;
    },
    IntersectionObserver: class {
      constructor(cb) {
        observer = cb;
      }
      observe() {}
      disconnect() {}
    },
  };
  vm.createContext(context);
  vm.runInContext(boot, context);
  assert.equal(root.style.visibility, !reduced ? 'hidden' : undefined);
  vm.runInContext(animate, context);
  assert.equal(root.style.visibility, undefined, 'Initialization releases the initial paint guard');
  assert(!html.includes('data-mode') && !html.includes('data-play'));
  assert(html.includes('id="rh-rocket"'), 'Rocket is present');
  assert.equal(nodes['#rings'].children.length, 3);
  assert.equal(scene.attrs.viewBox, width <= 600 ? '-10 -6 660 800' : '0 -6 1000 536');
  if (!reduced) {
    assert(scene.classList.contains('prepared'));
    assert(root.classList.contains('input-ready'));
    assert(
      inputNodes.every((node) => node.style.opacity === '1'),
      'Four intake cards are visible before motion',
    );
    assert(parts.every((p) => !p.classList.contains('show')));
    assert(canopy.attrs.d.startsWith('M-5 '), 'Umbrella initially closed');
    observer([{ isIntersecting: true, intersectionRatio: 1 }]);
    assert(scene.classList.contains('active'));
    assert.equal(inside.children.length, 15, 'Stars start inside the masked pipe');
    for (let t = 0; t < 21000 && frame; t += 50) {
      const cb = frame;
      frame = null;
      cb(t);
      if (t === 2000) {
        nodes['.rocket-trigger'].onclick();
        assert(nodes['#rh-rocket'].classList.contains('flying'));
      }
      if (t === 5500) assert(!nodes['#rh-rocket'].classList.contains('flying'));
      if (t === 3000) assert(!nodes['#rh-rocket'].attrs.transform.startsWith('translate(118 383)'));
      if (t === 6000) assert(nodes['#rh-rocket'].attrs.transform.startsWith('translate(118 383)'));
      if (t === 7500) assert(nodes['#pixels'].children.every((b) => b.style.display === 'none'));
      if (t === 8200)
        assert(nodes['#pixels'].children.some((b) => b.style.display === '' && b.style.opacity > 0));
    }
  }
  assert.equal(nodes['#pixels'].children.length, 0);
  assert.equal(nodes['#pulse'].children.length, 0);
  assert(scene.classList.contains('finished'));
  assert(parts.every((p) => p.classList.contains('show')));
  assert.equal(stars.children.length, 0);
  assert.equal(inside.children.length, 0);
  assert(
    inputNodes.every((node) => node.style.opacity === '0'),
    'Input cards disappear into the funnel',
  );
  assert(!root.classList.contains('input-ready'));
  assert(canopy.attrs.d.startsWith('M-35 '));
  console.log(`${width}px reduced=${reduced}: startup and final-state logic passed`);
}
assert(/role="img"[^>]*aria-labelledby="rh-title"/.test(html));
assert(html.includes('A pipe machine turns colourful stars into a website'));
assert.equal(
  (html.match(/class="input-idea(?:\s|")/g) || []).length,
  4,
  'The production hero includes two documents and two image cards',
);
assert(html.includes('mask="url(#rh-tube-interior)"'), 'Stars use the pipe interior mask');
assert(
  html.includes('id="wave"') && html.includes('id="scan"'),
  'The hologram includes a trace and scanning dot',
);
console.log('Built HTML includes accessible SVG title and hologram.');
