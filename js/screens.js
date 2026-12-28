// Screen templates. Each function takes the app state and returns HTML.
// Buttons carry data-go (screen), data-act (action) or data-soon (not designed yet).

// Placeholder person: the public repo holds no real contact details.
const USER = { first: 'Aarav', name: 'Aarav Mehta', initials: 'AM', phone: '+91 - 98XXXXXX10', email: 'aarav@example.com' };

const icon = (name, size = '', colour = '') =>
  `<span class="i ${size}"${colour ? ` style="color:var(--tc-${colour})"` : ''}>${ICONS[name]}</span>`;
const img = (name, w, h, alt = '') => `<img src="assets/img/${name}.png" width="${w}" height="${h}" alt="${alt}">`;
const rupees = (n) => '₹' + n.toLocaleString('en-IN');
const dec = '<span class="dec">.00</span>';

/* ---------- Shared parts ---------- */
const status = () => `<div class="status" aria-hidden="true"><span>5:44</span>
  <svg width="58" height="14" viewBox="0 0 58 14" fill="none"><path d="M5 3h5v8H5zM2 5v4M13 5v4" stroke="#fff" stroke-width="1.3"/><path d="M18 4.5C22 1.5 28 1.5 32 4.5L25 12zM44 2v10H34zM49 3h1.5V1.8h3V3H55v9.5h-6z" fill="#fff"/></svg></div>`;
const back = (title, extra = '', act = 'back') => `<header class="appbar"><button class="hit" data-act="${act}" aria-label="Back">${icon('arrow-back')}</button><h2>${title}</h2>${extra}</header>`;
const close = () => `<header class="appbar"><button class="hit" data-act="back" aria-label="Close">${icon('close')}</button></header>`;
const pill = (label, attrs, ic = 'arrow-right', cls = '') => `<button class="pill ${cls}" ${attrs}>${label}${icon(ic, cls ? 's10' : 's12')}</button>`;
const nav = (active) => `<nav class="bottomnav" aria-label="Main">${[['Home', 'home', 'data-go="home"'], ['Memberships', 'memberships', 'data-soon'], ['My Card', 'card', 'data-act="open-card"'], ['Rewards', 'rewards', 'data-act="open-rewards"']]
  .map(([l, i, a]) => `<button ${a} ${l === active ? 'aria-current="page"' : ''}>${icon(i)}${l}</button>`).join('')}</nav>`;
const tabs = (items, on, act) => `<div class="tabs" role="tablist">${items.map((t, i) => `<button role="tab" aria-selected="${i === on}" ${act[i]}>${t}</button>`).join('')}</div>`;

const summary = (s, { tier = 'platinum', available = 75000, limit = 100000, outstanding = true } = {}) => `
  <div class="pad"><div class="card ${tier} ${outstanding ? '' : 'tall'}">
    <div class="top">
      <div class="row">${img('logo-' + tier, 85, 18, 'Times Card')}<div class="num">****6175
        ${s.blocked ? `<span class="badge blocked">${icon('card-block', 's10')}Blocked</span>` : `<span class="badge active">${icon('check', 's10')}Active</span>`}</div></div>
      <div class="row end"><div><span class="big">${rupees(available)}${dec}</span><span class="cap">Available to spend</span></div>
        <div><span class="mid-amt">${rupees(limit)}</span><span class="cap">Total spend limit</span></div></div>
    </div>
    ${outstanding ? `<div class="foot row mid"><div><span class="mid-amt">₹25,000${dec}</span><span class="cap">Total Outstanding</span></div>
      <div><div class="progress"><i style="width:25%"></i></div><span class="cap">25% of Card limit utilized</span></div></div>` : ''}
  </div></div>`;

const billSheet = (text, tone, caption, decimals) => `
  <section class="billsheet"><div class="handle"></div>
    <div class="row mid"><span class="label">Bill Due</span><span>16 Sept - 15 Oct</span></div>
    <div class="row mid"><div><span class="due">₹2,00,000${decimals ? dec : ''}</span><span class="cap">${caption}</span></div><button class="btn md" data-go="pay">Pay now</button></div>
    <div class="row mid"><span class="state ${tone}">${icon('bill', 's20')}${text}</span>${pill('View Bill', 'data-go="bill"')}</div>
  </section>`;
const rewardBanner = ({ pending = 0, points = '2,223' } = {}) => `<div style="padding:8px 16px 16px"><button class="reward" data-act="open-rewards">
  ${pending ? `<span class="wait">${img('coin', 28, 28)}<span class="grow"><b>${pending} pts</b> on the way<span class="sub t-reward-caption">This will be added to the available reward balance once bill is generated</span></span></span>` : ''}
  <span class="have">${img('coin', 28, 28)}<span class="grow"><span class="pts t-reward-points">${points}<small class="t-reward-unit">pts</small>${pending ? '' : icon('info', 's8')}</span><span class="sub t-reward-caption">Available for redemption</span></span>
  <span class="pill">Redeem${icon('arrow-right', 's10')}</span></span></button></div>`;

const MERCHANT = { Zomato: 'm-zomato', Amazon: 'm-amazon', 'eBay Refund': 'm-ebay', Flipkart: 'm-flipkart', Starbucks: 'm-starbucks', 'Dinesh Grocery': 'm-dinesh-grocery', Bigbasket: 'm-bigbasket' };
const txn = ([name, amount, time]) => `<div class="txn">${img(MERCHANT[name], 32, 32)}<span class="grow">${name}${time ? `<small>${time}</small>` : ''}</span>
  <span class="${amount < 0 ? 'debit' : 'credit'}">${amount < 0 ? '-' : '+'}${rupees(Math.abs(amount))}.00</span></div>`;
const day = (d) => `<p class="day">${d}</p>`;
const listHead = (t, filter = true) => `<div class="row mid"><h3 class="h3">${t}</h3>${filter ? `<button class="hit" data-soon aria-label="Filter">${icon('filter')}</button>` : ''}</div>`;
const billed = [['Zomato', -3000], ['Amazon', -3000], ['eBay Refund', 5000], ['Flipkart', -3000]];
const unbilled = [['Starbucks', -3000], ['Flipkart', -3000], ['eBay Refund', 5000], ['Dinesh Grocery', -3000]];

const lrow = (title, desc, tile, attrs, trailing = icon('chevron-right', 's20'), cls = '') =>
  `<button class="lrow ${desc ? '' : 'center'} ${cls}" ${attrs}>${tile}<span class="grow"><b>${title}</b>${desc ? `<span class="d">${desc}</span>` : ''}</span>${trailing}</button>`;
const tile = (ic, cls = '') => `<span class="tile ${cls}">${icon(ic, cls.includes('lg') ? '' : 's20')}</span>`;
const switchRow = (key, on, title, desc, tl, status = true, cls = '') =>
  `<div class="lrow ${cls}">${tl}<span class="grow"><b>${title}</b><span class="d">${desc}</span></span>
   <button class="toggle" role="switch" aria-checked="${on}" aria-label="${title}" data-act="toggle" data-key="${key}"><i></i>${status ? `<span>${on ? 'Active' : 'Inactive'}</span>` : ''}</button></div>`;

const otp = (art, title, after, label, act) => `${close()}<div class="scroll"><div class="focus">${art}
  ${title ? `<h2 class="t-title-m">${title}</h2>` : '<span style="height:8px"></span>'}<p>Enter OTP sent to your registered mobile</p><p class="t-amount-m">${USER.phone}</p>${after ? `<p>${after}</p>` : ''}
  <div class="stack g12" style="padding-top:12px;text-align:left"><div class="otp" aria-label="One-time password, filled in">${[...'234540'].map((d) => `<span>${d}</span>`).join('')}</div>
  <span class="t-body-s">OTP expires in <b>01:59</b> m</span></div><button class="btn lg" style="margin-top:12px" data-act="${act}">${label}</button></div></div>`;

/* ---------- Screens ---------- */
const SCREENS = {
  home: (s) => `${status()}<div class="scroll">
    <div class="row mid" style="padding:16px 16px 16px 24px"><button class="row mid" data-go="profile" style="gap:8px;justify-content:flex-start"><span class="avatar">${USER.initials}</span>
      <span><span style="font:400 20px/24px var(--tc-font-family)">hi <b style="font-weight:600">${USER.first}</b></span><span class="cap" style="font-weight:400">Platinum Card Member **** 6175</span></span></button>
      <button class="hit" data-soon aria-label="Notifications">${icon('bell')}</button></div>
    <div class="quick">${[['Pay Bills', 'bill', 'status-positive', 'data-go="pay"'], ['Bill History', 'bill', 'tile-pink', 'data-go="bill"'], ['My Card', 'card', 'tile-purple', 'data-act="open-card"'], ['Rewards', 'trophy', 'tile-orange', 'data-act="open-rewards"']]
      .map(([l, i, c, a]) => `<button ${a}><i style="background:var(--tc-${c})">${icon(i)}</i>${l}</button>`).join('')}</div>
    <div class="home"><div class="handle"></div>
      <section>${s.welcome ? `<div class="info">${icon('info')}<div class="grow"><b class="label">Welcome to Times Card!</b><p>To get the most out of your Times Card, we recommend the following actions.</p></div><button class="hit" data-act="dismiss-welcome" aria-label="Dismiss" style="margin-top:-12px;margin-right:-12px">${icon('close', 's16')}</button></div>` : ''}
        <div><h3 class="h3">In the Spotlight!</h3><p class="t-body-s" style="color:var(--tc-text-secondary);margin-top:4px">Explore exciting offers tailored<br>just for you!</p></div>
        <div class="car spot"><div class="promo" style="background-image:url(assets/img/promo-travel.png)"><b>Treat yourself with that much needed break...</b><span>with Times Card’s Travel Offers</span></div><div class="promo peach" style="background-image:url(assets/img/promo-travel-peach.png)"><b>Treat yourself with that much needed break...</b><span>...with Times Card’s Travel Offers</span></div></div><button class="dots" data-act="next-promo" aria-label="Show the other offer"><i></i></button></section>
      <section><div class="row mid"><h3 class="h3">Membership Benefits</h3>${pill('View All', 'data-soon')}</div>
        <div class="partner"><div>${img('prime-logo', 60, 60)}Prime</div><div>${img('dining-logo', 53, 53)}Dining</div><div>${img('movies-logo', 53, 53)}Movies</div></div>
        <div class="prime"><div class="row">${img('times-prime-logo', 167, 41, 'Times Prime')}<button class="pill" data-soon>${icon('info', 's14')}Details</button></div><p class="t-body-l">Get access to exclusive memberships, offers &amp; events</p>
          <div class="car">${[['sonyliv-card', 'Get 6 months SonyLIV Premium subscription.', 1200], ['gaana-card', '1 Year Gaana Plus Subscription', 399]].map(([i, t, w]) => `<div class="mini">${img(i, 48, 48)}<span>${t}</span><span class="badge value">Worth ₹${w}</span></div>`).join('')}</div>
          <button class="btn lg full" data-soon>Activate now</button></div></section>
      <section><div class="unbox"><h3 class="h3">Unbox Welcome Offers<br>Worth ₹5000</h3>${img('gift', 106, 108)}<p>Valid till 31st Dec, 2021</p><button class="btn lg full" data-soon>Unbox now</button></div></section>
      <section><div class="row mid"><h3 class="h3">Top Offers in Delhi NCR</h3>${pill('View All', 'data-soon')}</div>
        <div class="car">${[['crocs', 'Flat 25% off on online purchase'], ['livpure', '₹100 Off']].map(([n, t]) => `<div class="offer"><img class="ph" src="assets/img/offer-${n}.png" alt=""><span class="lg">${img('brand-' + n, 50, 50)}</span><p>${t}</p></div>`).join('')}</div></section>
      <section style="border:0"><button class="field" data-soon>${icon('search', 's20')}Search brand or category</button><h3 class="h3">Discover Offers by Brands</h3>
        <div class="brands">${['Dineout Passport', 'Myntra', 'TOI', 'Uber', 'Cult', 'Zee5', 'SonyLIV', 'Momo', 'Unacademy', 'PharmEasy'].map((b) => `<span>${img('b-' + b.toLowerCase().replace(/\W+/g, '-'), 58, 58, b)}</span>`).join('')}</div>
        <h3 class="h3">Discover Exciting Offers</h3><div class="cats">${['Top Offers', 'Shopping', 'e-commerce', 'Wellness', 'Travel', 'View All'].map((c) => `<button class="cat" data-soon><span>${img('cat-' + c.toLowerCase().replace(' ', '-'), 48, 48)}</span>${c}</button>`).join('')}</div></section>
    </div></div>${nav('Home')}`,

  'card-otp': () => status() + otp(img('art-otp', 140, 140), 'Verify OTP', '', 'Verify &amp; save', 'verify-card'),

  card: (s) => {
    const head = `${status()}<header class="appbar"><h2>My Card</h2><button class="link" data-go="manage">${icon('settings', 's16')}Manage Card</button></header>`;
    if (s.scenario === 'app' && s.paid) return `${head}<div class="scroll">${summary(s, { available: 100000, outstanding: false })}
      <section class="billsheet"><div class="handle"></div><div class="row mid" style="gap:12px">${img('bill-art', 60, 60)}<div class="grow"><b class="mid-amt">No Pending Bills at this time</b><p style="margin-top:4px">Start spending using your HDFC Bank Times Credit Card</p></div></div></section>
      <div class="pad"><div class="group stack g12" style="padding:16px"><div class="row mid" style="gap:12px">${img('cards-art', 40, 40)}<p class="grow">Start spending using your HDFC Bank Times Credit Card</p></div>
      ${[['Get access to exclusive memberships, offers &amp; exclusive events'], ['Flat 25% off at top 2000+ restaurants'], ['Save big on movie tickets! Buy 1 get 1 free'], ['Earn &amp; Redeem Reward Points', 'Earn 3 points for every ₹100 spent']].map(([t, d], i) => `<div class="row mid" style="gap:12px;padding:12px;border-radius:12px;background:var(--tc-bg-surface-overlay)">${img('offer-' + (i + 1), 48, 48)}<div class="grow">${t}${d ? `<p class="t-caption" style="margin-top:4px">${d}</p>` : ''}</div></div>`).join('')}</div></div></div>${nav('My Card')}`;
    const overdue = s.scenario === 'overdue', today = s.scenario === 'today', std = s.scenario === 'standard';
    const bill = overdue ? billSheet('Your bill is overdue', 'overdue', 'Last Bill Due', true) : today ? billSheet('Your bill is due today', 'overdue', 'Last Bill Due', true) : billSheet('Payment due date 30th Aug', 'muted', 'Total due');
    const empty = `<div class="stack g16 center" style="padding:16px 0">${img('art-empty', 80, 73)}<p class="t-body-l">No unbilled transactions yet.</p></div>`;
    const rows = s.tab ? `<div class="cycle"><span class="grow">October (16 Sep - 15 Oct)</span>${pill('View Summary', 'data-go="bill"', 'arrow-right', 'sm')}</div>${day('12 Oct')}${billed.map(txn).join('')}`
      : overdue ? empty : `${day('12 Oct')}${unbilled.map(txn).join('')}${day('6 Oct')}${txn(['Bigbasket', -5000])}`;
    const list = std ? `${day('12 Oct')}${[['Starbucks', -5000, '11:20 PM'], ['Flipkart', -3000, '10:39 PM'], ['eBay Refund', 5000, '11:20 AM'], ['Dinesh Grocery', -3000, '10:39 AM']].map(txn).join('')}`
      : `${listHead('Recent Transactions', !overdue)}${tabs(['Unbilled', 'Billed'], s.tab, ['data-act="tab" data-tab="0"', 'data-act="tab" data-tab="1"'])}${rows}`;
    return `${head}<div class="scroll">${summary(s, std ? { tier: 'standard', limit: 300000 } : {})}${bill}${overdue || today ? '' : rewardBanner(s.scenario === 'points' ? { pending: 200, points: '1,223' } : {})}<section class="list">${list}</section></div>${nav('My Card')}`;
  },

  bill: () => `${status()}${back('Current Bill', `<button class="link" data-soon>${img('recent-bills', 15, 16)}Recent Bills</button>`)}
    <div class="scroll"><div class="pad stack g24"><div class="group stack g16" style="padding:16px">
      <div class="row mid"><span class="label">Bill Due</span><span>16 Sept - 15 Oct</span></div>
      <div class="row mid"><div><span class="due">₹2,00,000${dec}</span><span class="cap">Last Bill Due</span></div><button class="btn md" data-go="pay">Pay now</button></div>
      <div class="row mid"><div><b class="h3">₹20,000</b><span class="cap">Min amount due</span></div>${pill('Download Bill', 'data-soon', 'download')}</div>
      <span class="state overdue" style="font-size:14px">${icon('bill', 's20')}Your bill is overdue. ${icon('info', 's14', 'icon-default')}</span></div>
      <button class="group row mid" style="gap:12px;padding:24px 12px 24px 16px;width:100%" data-soon>${img('smart-statement', 48, 48)}<span class="grow"><b class="mid-amt">View Smart Statement</b><span class="t-body-s" style="display:block;margin-top:4px">View spends on Top Merchants and categories</span></span>${icon('chevron-right', 's20')}</button></div>
      <section class="list">${listHead('Transactions')}${day('12 Oct')}${[['Starbucks', -5000], ['Flipkart', -3000], ['eBay Refund', 5000], ['Dinesh Grocery', -3000]].map(txn).join('')}${day('6 Oct')}${txn(['Bigbasket', -5000])}</section></div>
    <button class="round fab" data-act="top" aria-label="Back to top">${icon('arrow-up', 's20')}</button>${nav('My Card')}`,

  pay: () => `${status()}<header class="appbar" style="align-items:flex-start;padding-top:8px"><button class="hit" data-act="back" aria-label="Back">${icon('arrow-back')}</button><div class="grow" style="padding-top:0"><h2>Select Payable Amount</h2><span class="t-body-s">Due on 4 Feb</span></div></header>
    <div class="scroll stack g16" style="padding:20px 24px">${[['Pay total due', 200000, 'Paying Total Due'], ['Pay minimum due', 20000, 'Paying Minimum Due'], ['Pay total outstanding', 25000, 'Paying Total Outstanding']]
      .map(([l, a, h]) => `<button class="opt" data-act="amount" data-amount="${a}" data-label="${h}"><span class="grow">${l}</span><b class="h3">${rupees(a)}</b>${icon('chevron-right', 's16')}</button>`).join('')}
      <button class="opt" data-act="enter-amount"><span class="grow">Enter amount</span>${icon('chevron-right', 's16')}</button></div>`,

  bank: (s) => `${status()}<div class="scroll"><div class="focus" style="padding-top:140px;gap:16px"><span class="tile lg blue">${icon('lock')}</span><h2 class="t-title-m">Continue at your bank</h2>
    <p class="t-body-l">In the live product, HDFC Bank NetBanking opens here to approve ${rupees(s.amount)}. That page belongs to the bank, so it is not reproduced in this prototype.</p>
    <button class="btn lg" data-act="bank-done" style="margin-top:16px">Continue</button><button class="btn lg outline" data-act="back">Go back</button></div></div>`,

  success: (s) => `${status()}<div class="scroll"><div class="focus" style="padding:32px 24px 16px;gap:8px;border-bottom:1px solid var(--tc-border-strong)">${img('success', 70, 70)}<h2 class="t-amount-m">Payment Successful</h2>
    <p class="t-body-l" style="width:270px">Payment of your credit card bill ${rupees(s.amount)} was successful</p><span class="t-body-s" style="color:var(--tc-text-secondary)">23 Jan 2022 | 03:12 PM</span></div>
    <div class="stack g8" style="padding:16px 24px"><span class="label">Transaction Details</span>${[['Transaction ID', 'HDFC1234567890', 1], ['Payment Mode', s.mode]].map(([l, v, c]) => `<div class="group row mid" style="padding:8px 16px;box-shadow:none"><div><span class="t-body-s">${l}</span><b class="label" style="display:block;margin-top:2px">${v}</b></div>${c ? `<button class="hit" data-act="copy" data-copy="${v}" aria-label="Copy transaction ID">${icon('copy', '', 'icon-link')}</button>` : ''}</div>`).join('')}</div></div>
    <button class="btn dock" data-act="payment-done">Done</button>`,

  manage: () => `${status()}${back('Manage Card')}<div class="scroll"><div class="pad"><div class="group">
    ${lrow('Spend Controls', 'Modify your spend controls and limits across spend modes', tile('card-controls'), 'data-go="controls"')}
    ${lrow('Lock/Unlock Card', 'Temporarily block all online &amp; offline spends', tile('lock'), 'data-soon')}
    ${lrow('Reset Card Pin', 'Change your Card Pin to keep it secure', tile('reset-pin'), 'data-go="pin"')}
    ${lrow('Request Add-on Card', 'Add another HDFC Bank Times card to your account', tile('card-add'), 'data-soon')}
    ${lrow('Block &amp; Re-issue Card', 'Permanently block your card for any further spends', tile('card-block'), 'data-act="block"', '')}</div></div></div>`,

  controls: (s) => {
    const rows = (p) => [['ecom', 'E-commerce Spends', 'Turning this on will enable all transactions on e-commerce websites', 'cart'], ['atm', 'ATM Withdrawals', 'Turning this on will enable cash withdrawal from ATMs', 'atm'], ['pos', 'POS Spends', 'Turning this on will enable point of sale transactions', 'pos'], ['tap', 'Contactless Spends', 'Turning this on will enable tap &amp; pay feature on your card\n(No PIN is required for transactions upto ₹5000)', 'contactless']]
      .map(([k, t, d, i]) => { const key = p + '-' + k; return switchRow(key, !!s.controls[key], t, key === 'dom-ecom' && s.controls[key] ? `${rupees(s.limit)} limit per transaction` : d, tile(i)); }).join('');
    return `${status()}<header class="appbar" style="min-height:64px"><button class="hit" data-act="back" aria-label="Back">${icon('arrow-back')}</button><div><h2>Spend Controls</h2><span class="sub">Primary Card ****6175</span></div></header>
      <div class="scroll"><div class="pad stack g12"><span class="label">Domestic Spend Controls</span><div class="group">${rows('dom')}</div><span class="label" style="margin-top:4px">International Spend Controls</span><div class="group">${rows('int')}</div></div></div>`;
  },

  limit: (s) => `${status()}${close()}<div class="scroll"><div class="stack g16" style="padding:16px 24px"><h2 class="t-title-m">E-commerce Spend limit</h2><p class="t-body-l">Per transaction limit applies to all types of domestic e-commerce transactions. You can change it anytime.</p>
    <output class="t-amount-xl" id="limit-out">${rupees(s.limit)}</output><div><input type="range" min="1000" max="50000" step="1000" value="${s.limit}" aria-label="Limit per transaction" data-input="limit" style="--p:${((s.limit - 1000) / 49000) * 100}%"><div class="row t-body-s" style="margin-top:12px"><span>₹1,000</span><span>₹50,000</span></div></div>
    <p class="t-body-s">Values should be in multiples of ₹1,000</p><button class="btn lg" style="align-self:center;margin-top:8px" data-act="save-limit">Done</button></div></div>`,

  'block-otp': () => status() + otp(img('art-block', 136, 108), 'Block &amp; Re-issue Card', 'to block your card', 'Block card', 'blocked'),

  pin: () => `${status()}${back('Reset PIN')}<div class="scroll"><div class="focus" style="padding-top:48px;gap:24px">${img('art-phone', 124, 121)}<p>You can reset your pin by making a call at HDFC Bank customer care number at</p><p class="t-amount-l">1860-266-0333</p><button class="btn lg" data-soon>Make a call</button></div></div>`,

  profile: () => `${status()}${back('', '', 'profile-back')}<div class="scroll"><div class="stack g16" style="padding:0 16px 16px"><div class="row mid"><div class="stack g4"><h2 class="t-title-l">${USER.name}</h2><span class="t-body-s" style="color:var(--tc-text-tertiary)">${USER.phone}  •  Platinum Card</span><span class="t-body-s" style="color:var(--tc-text-tertiary)">${USER.email}</span></div><span class="avatar lg">${USER.initials}</span></div>
    <div class="row mid" style="justify-content:flex-start">${icon('location', 's16')}Delhi NCR<button class="btn sm outline" data-soon style="margin-left:4px">Change City</button></div>
    <div class="group">${lrow('My Offers', '', tile('offers-colour', 'purple'), 'data-soon')}${lrow('My Rewards', '', tile('star-colour', 'orange'), 'data-act="open-rewards"', `<span class="v">20,225<span class="cap">Points</span></span>${icon('chevron-right', 's20')}`)}${lrow('Settings', '', tile('settings-colour', 'teal'), 'data-go="settings"')}${lrow('Help &amp; Support', '', tile('support-colour', 'blue'), 'data-soon')}${lrow('Logout', '', tile('logout-colour', 'red'), 'data-act="restart"', '')}</div>
    <div class="stack g8 t-body-s" style="padding-left:16px"><span>Terms &amp; conditions  •  Privacy policy</span><span>Version 01.1</span></div></div></div>`,

  settings: (s) => {
    const block = (id, title, ic, tone, c) => `<div class="group">${lrow(title, '', tile(ic, tone), `data-act="expand" data-id="${id}" aria-expanded="${s.open === id}"`, icon(s.open === id ? 'chevron-up' : 'chevron-down', 's20'))}
      ${s.open === id ? [['email', 'Email', 'Turn on to receive all updates via your email', 'megaphone'], ['push', 'Push Notifications', 'Turn on to get notified when there are offers &amp; promotions for you', 'bell'], ['sms', 'SMS', 'Receive SMS about your offers &amp; promotions', 'message']].map(([k, t, d, i], n) => switchRow(id + '-' + k, s.controls[id + '-' + k], t, d, tile(i, 'bare ' + c), false, n ? '' : 'nodiv')).join('') : ''}</div>`;
    return `${status()}${back('Settings')}<div class="scroll"><div class="stack g16" style="padding:4px 16px 16px"><span class="label">Card Controls</span><div class="group">${lrow('Manage Card', '', tile('card', 'orange'), 'data-go="manage"')}</div><span class="label">Notification Settings</span>${block('offers', 'Offers &amp; Promotions', 'percent', 'green', 'g')}${block('bills', 'Transaction Statements &amp; Bill Reminders', 'transfer', 'pink', 'p')}</div></div>`;
  },

  'rewards-otp': () => status() + otp(img('art-rewards', 184, 184), '', 'to view &amp; redeem rewards', 'Verify OTP', 'verify-rewards'),

  rewards: () => {
    const V = [['FASHION', [['lifestyle', '₹100 - ₹5,000'], ['max', '₹100 - ₹800'], ['central', '₹1,000 - ₹15,000']]], ['ESSENTIALS', [['spar', '₹800 - ₹5,000', 1], ['big-bazaar', '₹800 - ₹5,000', 1], ['bigbasket', '₹1,500 - ₹5,000']]], ['FOOD', [['mcdonalds', '₹800 - ₹5,000', 1], ['starbucks', '₹800 - ₹5,000', 1], ['zomato', '₹1,500 - ₹5,000']]], ['TRAVEL', [['spar', '₹800 - ₹5,000', 1], ['uber', '₹200 - ₹2,000'], ['ola', '₹800 - ₹2,000']]]];
    return `${status()}<div class="scroll"><header class="appbar"><h2>Rewards</h2></header><div class="stack g12" style="padding:0 16px 24px"><span class="cap">RECENT REDEMPTIONS</span><div class="redeemed">${[['₹100', 'crocs', 53, '200'], ['₹250', 'max', 45, '500'], ['₹2,000', 'sbi-bank', 60, '+1,777'], ['₹1,000', 'dineout-passport', 43, '2,000']].map(([a, l, w, p]) => `<div><span class="c">${a}${img('r-' + l, w, 16)}</span><span class="p ${p[0] === '+' ? 'hot' : ''}">${icon('trophy', 's14')}${p}</span></div>`).join('')}</div></div>
      <div class="vouch"><div class="handle"></div>${tabs(['Buy Voucher', 'Bank Transfer'], 0, ['', 'data-soon'])}${V.map(([t, items]) => `<span class="label">${t}</span><div class="vgrid">${items.map(([n, r, low]) => `<button class="ticket" data-act="redeem">${img('v-' + n, 68, 30, n.replace('-', ' '))}<span>${r}</span>${low ? '<em>1 left!</em>' : ''}</button>`).join('')}</div>`).join('')}</div></div>
      <div class="points" id="points"><div class="body"><div class="bal"><div><span class="big">2,225</span><span class="cap">Points Available</span></div><div><span class="mid-amt">₹0.5</span><span class="t-caption" style="display:block;margin-top:2px">1 Reward points</span></div></div><p class="cap more">300 pts expiring on 31 Jan, 2021</p></div><button class="pass more" data-soon>View Passbook${icon('arrow-right', 's14')}</button></div>
      <img class="coin" id="coin" src="assets/img/coin.png" alt="">${nav('Rewards')}`;
  },
};

/* ---------- Layers over a screen ---------- */
const LAYERS = {
  entry: (s) => {
    const over = s.entry > 200000, ready = s.entry > 0 && !over;
    const key = (k, label, inner = k, cls = '', dis = '') => `<button class="${cls}" data-act="key" data-k="${k}" aria-label="${label}" ${dis}>${inner}</button>`;
    return `<div class="layer"><div class="scrim" data-act="close-layer"></div><div class="sheet" role="dialog" aria-label="Pay other amount"><div class="in" style="padding-top:16px"><div class="row">${img('card-image', 65, 43)}<button class="round" data-act="close-layer" aria-label="Close">${icon('close', 's20')}</button></div><h3 class="h3">Pay Other Amount</h3>
      <div><div class="field ${over ? 'err' : 'on'}"><b class="val">₹</b><span id="entry" class="${s.entry ? 'val' : ''}">${s.entry ? s.entry.toLocaleString('en-IN') : 'Enter amount'}</span></div><p class="t-body-s" style="margin-top:8px;${over ? 'color:var(--tc-text-overdue)' : 'color:var(--tc-text-secondary)'}">${over ? 'Amount is more than your total due' : 'Enter up to ₹2,00,000'}</p></div></div>
      <button class="btn dock" data-act="proceed" ${ready ? '' : 'disabled'}>Proceed to pay</button>
      <div class="keys">${key(1, '1')}${key(2, '2')}${key(3, '3')}${key('-', 'Minus', '−', '', 'disabled')}${key(4, '4')}${key(5, '5')}${key(6, '6')}${key('space', 'Space', '␣', '', 'disabled')}${key(7, '7')}${key(8, '8')}${key(9, '9')}${key('del', 'Delete', '⌫')}${key(',', 'Comma', ',', '', 'disabled')}${key(0, '0')}${key('.', 'Point', '.', '', 'disabled')}<button class="ok" data-act="proceed" aria-label="Done" ${ready ? '' : 'disabled'}>${icon('check')}</button></div></div></div>`;
  },
  method: (s) => `<div class="layer"><div class="scrim" data-act="close-layer"></div><div class="sheet" role="dialog" aria-label="Choose how to pay"><div class="in"><div class="row mid"><div>${s.label}<b class="t-title-m" style="display:block;margin-top:4px">${rupees(s.amount)}</b></div><button class="round" data-act="close-layer" aria-label="Close">${icon('close', 's20')}</button></div>
    <div class="stack g12"><h3 class="h3">Pay Via</h3><button class="opt sel" data-act="netbanking" style="padding:12px 16px 16px"><span class="grow"><b class="mid-amt" style="display:block;margin-bottom:4px">HDFC Bank Netbanking</b><span class="badge rec">Recommended</span></span>${icon('chevron-right', 's16', 'icon-link')}</button>
    <div class="opt block"><div class="row mid"><div><b class="mid-amt">UPI</b><p class="t-body-s" style="color:var(--tc-text-secondary);margin-top:4px">No payment gateway charges</p></div>${icon('chevron-up', 's16')}</div>${['GPay', 'PhonePe', 'Paytm'].map((u) => `<button class="upi" data-act="upi" data-mode="${u}">${img('upi-' + u.toLowerCase(), 32, 32)}${u}</button>`).join('')}<button class="upi" data-soon><span class="add">${icon('plus', 's16')}</span>Add UPI ID</button></div>
    ${['Other Netbanking', 'Debit Card'].map((t) => `<button class="opt" data-soon style="padding:12px 16px"><span class="grow"><b class="mid-amt">${t}</b><span class="t-body-s" style="display:block;color:var(--tc-text-secondary);margin-top:4px">No payment gateway charges</span></span>${icon('chevron-down', 's16')}</button>`).join('')}</div></div></div></div>`,
  block: () => `<div class="layer mid"><div class="scrim" data-act="close-layer"></div><div class="dialog" role="alertdialog" aria-labelledby="bt"><h3 id="bt">Block &amp; Re-issue card</h3><p>Are you sure you want to block all future transactions to your card number ****6175 and issue a replacement card?</p><div class="acts"><button class="btn lg full outline-inverse" data-act="close-layer">No</button><button class="btn lg full" data-act="block-yes">Yes</button></div></div></div>`,
};
