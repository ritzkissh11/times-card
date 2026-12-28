// State, navigation and interactions.
const START = () => ({
  scenario: 'app', // app | standard | points | today | overdue
  welcome: true, cardVerified: false, rewardsVerified: false,
  paid: false, blocked: false, tab: 1, open: null,
  amount: 200000, label: 'Paying Total Due', mode: 'Netbanking - HDFC', entry: 0,
  limit: 5000,
  controls: { 'offers-email': true, 'offers-push': true, 'offers-sms': false, 'bills-email': true, 'bills-push': true, 'bills-sms': false },
});

const phone = document.getElementById('phone');
let state = START();
let stack = [];
let layer = null;

const current = () => stack[stack.length - 1];
const screenEl = () => phone.querySelector('.screen:not(.leaving)');

function draw(name) {
  const el = document.createElement('div');
  el.className = 'screen' + (name === 'rewards-otp' ? ' surface' : '');
  el.dataset.screen = name;
  el.innerHTML = SCREENS[name](state);
  return el;
}

function show(name, motion) {
  layer = null;
  phone.querySelectorAll('.leaving').forEach((n) => n.remove());
  const old = screenEl();
  const next = draw(name);
  phone.append(next);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (old && motion && !still) {
    old.classList.add('leaving', 'out-' + motion);
    old.inert = true;
    next.classList.add('in-' + motion);
    next.addEventListener('animationend', () => { old.remove(); next.classList.remove('in-' + motion); }, { once: true });
  } else if (old) old.remove();
}

// Redraw the current screen in place and keep the scroll position.
function refresh() {
  const old = screenEl();
  const top = old.querySelector('.scroll')?.scrollTop || 0;
  const next = draw(current());
  old.replaceWith(next);
  const sc = next.querySelector('.scroll');
  if (sc) sc.scrollTop = top;
}

const go = (name, motion = 'push') => { stack.push(name); show(name, motion); };
const root = (name, motion) => { stack = [name]; show(name, motion); };
const goBack = (motion = 'pull') => {
  if (stack.length < 2) return root('home', motion);
  stack.pop();
  show(current(), motion);
};

function openLayer(name, animate = true) {
  layer = name;
  const host = screenEl();
  host.querySelector('.layer')?.remove();
  host.insertAdjacentHTML('beforeend', LAYERS[name](state));
  if (!animate) host.querySelectorAll('.sheet, .scrim').forEach((n) => { n.style.animation = 'none'; });
  else host.querySelector('.layer button')?.focus({ preventScroll: true });
}
const closeLayer = () => { layer = null; screenEl().querySelector('.layer')?.remove(); };

let toastTimer;
function toast(text) {
  phone.querySelector('.toast')?.remove();
  phone.insertAdjacentHTML('beforeend', `<div class="toast" role="status">${text}</div>`);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => phone.querySelector('.toast')?.remove(), 1800);
}

const openCard = (motion) => (state.cardVerified || state.scenario !== 'app' ? root('card', motion) : go('card-otp'));
const paidWith = (mode) => { state.mode = mode; go('success'); };

function start(scenario) {
  phone.querySelector('.toast')?.remove();
  state = { ...START(), scenario, tab: scenario === 'today' || scenario === 'overdue' ? 0 : 1 };
  root(scenario === 'app' ? 'home' : 'card');
  document.querySelectorAll('[data-start]').forEach((b) => b.setAttribute('aria-current', b.dataset.start === scenario));
}

const ACTIONS = {
  back: () => goBack(current() === 'limit' ? 'fade' : 'pull'),
  'profile-back': () => root('home', 'pull'),
  restart: () => start('app'),
  'next-promo': () => {
    const car = screenEl().querySelector('.spot');
    car.scrollTo({ left: car.scrollLeft > 10 ? 0 : car.scrollWidth, behavior: 'smooth' });
  },
  top: () => screenEl().querySelector('.scroll').scrollTo({ top: 0, behavior: 'smooth' }),
  'dismiss-welcome': () => { state.welcome = false; refresh(); },
  'open-card': () => { if (current() !== 'card') openCard(); },
  'verify-card': () => { state.cardVerified = true; root('card', 'push'); },
  'open-rewards': () => { if (current() !== 'rewards') state.rewardsVerified ? go('rewards') : go('rewards-otp'); },
  'verify-rewards': () => { state.rewardsVerified = true; stack.pop(); go('rewards'); },
  tab: (b) => { state.tab = +b.dataset.tab; refresh(); },

  amount: (b) => { state.amount = +b.dataset.amount; state.label = b.dataset.label; openLayer('method'); },
  'enter-amount': () => { state.entry = 0; openLayer('entry'); },
  key: (b) => typeKey(b.dataset.k),
  proceed: () => { if (state.entry > 0 && state.entry <= 200000) { state.amount = state.entry; state.label = 'Paying Other Amount'; openLayer('method'); } },
  netbanking: () => { state.mode = 'Netbanking - HDFC'; go('bank'); },
  'bank-done': () => go('success'),
  upi: (b) => paidWith('UPI - ' + b.dataset.mode),
  'payment-done': () => { state.cardVerified = true; if (state.amount >= 200000) { state.paid = true; state.scenario = 'app'; } root('card', 'fade'); },
  copy: async (b) => { try { await navigator.clipboard.writeText(b.dataset.copy); toast('Transaction ID copied'); } catch { toast('Copying is not available here'); } },

  toggle: (b) => {
    const k = b.dataset.key, on = !state.controls[k];
    if (k === 'dom-ecom' && on) return go('limit', 'up');
    state.controls[k] = on;
    b.setAttribute('aria-checked', on);
    const word = b.querySelector('span');
    if (word) word.textContent = on ? 'Active' : 'Inactive';
    if (k === 'dom-ecom') refresh();
  },
  'save-limit': () => { state.controls['dom-ecom'] = true; goBack('fade'); },
  expand: (b) => { state.open = state.open === b.dataset.id ? null : b.dataset.id; refresh(); },
  block: () => openLayer('block'),
  'block-yes': () => go('block-otp'),
  blocked: () => { state.blocked = true; state.cardVerified = true; root('card', 'fade'); },
  'close-layer': closeLayer,

  redeem: (b) => {
    const coin = document.getElementById('coin');
    if (coin.dataset.busy) return;
    const from = coin.getBoundingClientRect(), to = b.getBoundingClientRect();
    coin.dataset.busy = 1;
    coin.style.transform = `translate(${to.left + to.width / 2 - from.left - from.width / 2}px, ${to.top + to.height * 0.7 - from.top - from.height / 2}px)`;
    setTimeout(() => { coin.style.transform = ''; delete coin.dataset.busy; }, 1200);
  },
};

function typeKey(k) {
  const next = k === 'del' ? Math.floor(state.entry / 10) : state.entry * 10 + Number(k);
  if (!Number.isFinite(next) || next > 9999999) return;
  state.entry = next;
  openLayer('entry', false);
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-go], [data-act], [data-soon], [data-start]');
  if (!b || b.disabled) return;
  if (b.dataset.start) return start(b.dataset.start);
  if (b.dataset.go) return b.dataset.go === 'home' ? current() !== 'home' && root('home') : go(b.dataset.go);
  if (b.dataset.act) return ACTIONS[b.dataset.act](b);
  toast('This part has not been designed yet.');
});

// Rewards: the points panel shrinks once the vouchers are scrolled up.
document.addEventListener('scroll', (e) => {
  const sc = e.target.closest?.('[data-screen="rewards"]');
  if (sc && e.target.classList.contains('scroll')) sc.classList.toggle('compact', e.target.scrollTop > 80);
}, true);

// Home: the page indicator follows the Spotlight banners.
document.addEventListener('scroll', (e) => {
  if (!e.target.classList?.contains('spot')) return;
  const { scrollLeft, scrollWidth, clientWidth } = e.target;
  e.target.nextElementSibling.style.setProperty('--p', scrollLeft / (scrollWidth - clientWidth));
}, true);

document.addEventListener('input', (e) => {
  if (e.target.dataset.input !== 'limit') return;
  state.limit = +e.target.value;
  e.target.style.setProperty('--p', ((state.limit - 1000) / 49000) * 100 + '%');
  document.getElementById('limit-out').textContent = rupees(state.limit);
});

document.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'Escape') return layer ? closeLayer() : stack.length > 1 && goBack();
  if (layer === 'entry') {
    if (/^\d$/.test(e.key)) typeKey(e.key);
    if (e.key === 'Backspace') typeKey('del');
  }
});

const wanted = location.hash.slice(1);
start(['standard', 'points', 'today', 'overdue'].includes(wanted) ? wanted : 'app');
