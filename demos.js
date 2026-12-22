// Five small versions of the live apps. The rules and data come from each app's own repository:
// CareerPilotAI career_profiles.json, fairsplit server/src/lib/money.ts, FinSight-AI ml/merchant_rules.json,
// weather-data-analyzer analytics/normals.py (15-day window, 1991 to 2020) and FORAGE's shelf lives and 3-day rule.
(() => {
  'use strict';
  const PROFILES = {"Data Scientist":{"python":1.12,"tableau":0.8,"r":0.62,"machine learning":0.55,"sql":0.5,"visualization":0.37,"statistics":0.33,"data analysis":0.32},"Data Analyst":{"power bi":1.5,"tableau":1.5,"excel":1.1,"sql":1.0,"statistics":1.0,"data cleaning":1.0,"data visualization":1.0,"business intelligence":1.0,"dashboards":0.6,"python":0.5},"Python Developer":{"python":1.44,"django":1.08,"javascript":1.07,"git":0.89,"linux":0.88,"sql":0.63,"aws":0.42,"flask":0.34},"React Developer":{"javascript":1.21,"react":1.08,"git":0.9,"node.js":0.86,"html":0.54,"css":0.51,"redux":0.39,"rest":0.38},"Web Designer":{"javascript":1.04,"photoshop":0.84,"jquery":0.81,"html":0.5,"css":0.49,"wordpress":0.3,"responsive":0.24,"seo":0.19},"Java Developer":{"java":1.49,"javascript":1.26,"junit":1.03,"spring":0.74,"sql":0.67,"hibernate":0.6,"j2ee":0.51,"rest":0.47},"DevOps Engineer":{"docker":1.19,"linux":1.15,"git":1.13,"aws":0.81,"jenkins":0.76,"ansible":0.6,"ci/cd":0.58,"kubernetes":0.58},"Software Engineer (Fresher)":{"git":1.5,"java":1.1,"python":1.1,"c++":1.1,"javascript":1.1,"debugging":1.0,"data structures and algorithms":1.0,"sql":0.6,"object-oriented programming":0.6},"QA/Test Engineer":{"selenium":1.1,"java":1.1,"python":1.1,"manual testing":1.0,"test cases":1.0,"bug reporting":1.0,"regression testing":1.0,"unit testing":1.0,"sql":0.6,"test plans":0.6,"jira":0.5}};
  const RULES = [["Income",["SALARY","STIPEND","REFUND","CASHBACK"]],["Entertainment",["NETFLIX","SPOTIFY","HOTSTAR","JIOHOTSTAR","AMAZON PRIME","PRIME VIDEO","PRIMEVIDEO","YOUTUBE","BOOKMYSHOW","PVR","INOX","SONYLIV","ZEE5"]],["Groceries",["BIGBASKET","BIG BASKET","ZEPTO","BLINKIT","INSTAMART","DMART","D MART","AVENUE SUPERMARTS","JIOMART","RELIANCE FRESH","KIRANA","SUPERMARKET","GROCERY","GROCERIES"]],["Rent",["RENT","HOSTEL","MESS FEE","MESS BILL","PG FEE","PAYING GUEST"]],["Education",["COLLEGE","UNIVERSITY","TUITION","SCHOOL","EXAM FEE","COURSERA","UDEMY","UNACADEMY"]],["Healthcare",["PHARMACY","HOSPITAL","CLINIC","APOLLO","PHARMEASY","NETMEDS","1MG"]],["Cash",["ATM","CASH WDL","CASH WITHDRAWAL","NFS"]],["Transport",["UBER","OLA","RAPIDO","AUTO","METRO","IRCTC","PETROL","FUEL","HPCL","IOCL","BPCL","INDIAN OIL","BHARAT PETROLEUM","FASTAG","REDBUS","NAMMA YATRI"]],["Utilities",["JIO","AIRTEL","VI RECHARGE","VI PREPAID","VI POSTPAID","VODAFONE","BSNL","ELECTRICITY","BESCOM","TNEB","TANGEDCO","BSES","BROADBAND","WIFI","WI FI","FIBERNET","GAS","LPG","INDANE"]],["Dining",["ZOMATO","SWIGGY","RESTAURANT","CAFE","DOMINOS","MCDONALDS","KFC","STARBUCKS","PIZZA HUT","BURGER KING"]],["Shopping",["AMAZON","FLIPKART","MYNTRA","AJIO","MEESHO","NYKAA","CROMA","DECATHLON"]]];
  // Per city: [10th percentile, mean, 90th percentile] of the daily mean temperature, every 5th day of the year.
  const NORMALS = {"Chennai":{"lat":13.0878,"lon":80.2785,"n":[[23.3,24.3,25.2],[23.2,24.2,25.1],[23.0,24.1,25.1],[22.9,24.1,25.2],[22.9,24.2,25.5],[23.1,24.4,25.7],[23.4,24.6,25.7],[23.7,24.8,25.9],[23.9,25.1,26.3],[24.2,25.4,26.6],[24.5,25.6,26.9],[24.5,25.9,27.2],[24.7,26.1,27.5],[25.1,26.5,27.9],[25.6,26.9,28.1],[26.1,27.3,28.5],[26.6,27.8,29.0],[27.1,28.3,29.5],[27.4,28.7,29.9],[27.9,29.1,30.2],[28.2,29.3,30.5],[28.4,29.6,30.9],[28.6,29.9,31.3],[29.0,30.3,31.6],[29.2,30.6,32.2],[29.5,31.0,32.6],[29.4,31.2,32.9],[29.9,31.5,33.2],[29.9,31.6,33.3],[30.0,31.7,33.3],[29.7,31.5,33.3],[29.6,31.3,33.0],[29.5,31.0,32.8],[29.3,31.0,32.6],[29.1,30.9,32.5],[28.8,30.8,32.3],[28.8,30.6,32.2],[28.5,30.3,32.0],[28.4,30.1,32.0],[28.3,30.0,31.6],[28.2,29.8,31.5],[27.9,29.7,31.2],[27.9,29.6,31.2],[28.0,29.6,30.9],[28.0,29.4,30.8],[27.8,29.3,30.7],[27.7,29.1,30.7],[27.6,29.0,30.7],[27.5,29.0,30.5],[27.5,28.9,30.4],[27.5,28.8,30.1],[27.4,28.8,30.0],[27.4,28.8,30.0],[27.1,28.6,29.9],[26.8,28.3,29.6],[26.5,28.0,29.3],[26.4,27.9,29.1],[26.1,27.6,28.9],[25.8,27.2,28.6],[25.3,26.7,28.1],[25.1,26.4,27.7],[24.8,26.1,27.3],[24.8,25.9,27.1],[24.6,25.8,26.9],[24.6,25.7,26.7],[24.5,25.5,26.5],[24.2,25.3,26.3],[23.9,25.0,26.0],[23.8,24.9,25.9],[23.8,24.7,25.8],[23.5,24.6,25.7],[23.3,24.4,25.4],[23.3,24.3,25.2]]},"London":{"lat":51.5085,"lon":-0.1257,"n":[[-0.4,4.7,9.3],[-0.2,5.1,9.2],[0.3,5.1,9.0],[0.4,4.9,9.1],[0.4,4.6,8.9],[0.3,4.4,9.3],[0.2,4.5,9.3],[0.1,4.6,9.3],[0.5,4.7,8.7],[0.9,4.8,8.6],[1.0,5.2,8.9],[1.0,5.3,9.1],[1.8,5.7,9.3],[2.1,6.1,9.8],[3.1,6.9,10.3],[3.4,7.1,10.4],[3.8,7.2,10.5],[4.1,7.6,10.9],[4.7,8.0,11.3],[5.0,8.4,11.7],[5.1,8.6,11.9],[5.5,9.2,12.8],[6.1,9.8,13.4],[7.4,10.4,13.6],[7.8,10.9,14.0],[8.0,11.4,15.4],[8.2,11.9,16.0],[9.1,12.5,16.1],[10.0,13.1,17.2],[10.8,13.9,17.5],[11.2,14.2,17.6],[11.6,14.6,17.6],[12.2,14.9,17.8],[12.5,15.4,18.7],[13.3,16.0,19.1],[13.8,16.5,19.8],[14.3,16.9,20.0],[14.4,17.1,20.3],[14.8,17.3,20.4],[14.8,17.6,20.6],[15.2,18.0,21.4],[15.4,18.2,21.6],[15.7,18.3,21.3],[15.6,18.2,21.4],[15.4,17.9,21.1],[15.1,17.7,20.9],[14.7,17.3,20.3],[14.1,16.8,19.8],[13.9,16.3,19.1],[13.5,15.8,18.3],[13.0,15.5,18.3],[12.4,15.0,17.9],[11.8,14.5,17.3],[11.4,14.1,16.7],[10.9,13.6,16.4],[10.3,13.1,16.0],[9.5,12.4,15.4],[8.6,11.7,15.1],[7.4,11.1,14.7],[6.5,10.6,14.1],[6.1,10.2,14.0],[5.5,9.5,13.4],[5.0,8.8,12.4],[3.7,8.0,11.6],[2.8,7.2,11.4],[2.3,6.8,11.0],[2.0,6.5,10.4],[1.4,6.1,10.3],[1.0,5.5,10.2],[0.8,5.2,10.1],[0.6,5.2,10.3],[0.2,5.0,10.0],[-0.4,4.9,9.8]]},"Tokyo":{"lat":35.6895,"lon":139.6917,"n":[[1.9,4.3,7.0],[1.7,4.0,6.5],[1.2,3.7,6.3],[0.9,3.4,5.9],[0.7,3.2,5.9],[0.5,3.2,5.8],[0.5,3.3,6.4],[0.8,3.5,6.5],[1.1,3.9,7.1],[1.2,4.2,7.7],[1.6,4.8,8.8],[2.2,5.4,8.8],[2.9,6.1,9.6],[3.5,6.6,10.3],[3.8,7.4,11.8],[4.5,8.0,12.0],[5.2,8.7,12.7],[5.7,9.4,13.3],[6.3,10.3,14.1],[7.4,11.2,15.0],[8.3,12.2,15.6],[9.3,13.0,16.5],[10.7,13.9,17.2],[11.5,14.8,17.9],[12.5,15.8,18.8],[13.2,16.6,19.4],[13.8,17.1,19.8],[14.8,17.6,20.4],[15.6,18.3,20.7],[16.3,18.9,21.3],[17.1,19.5,21.7],[17.5,19.9,22.1],[18.1,20.5,22.4],[18.3,21.0,23.4],[18.7,21.5,24.1],[19.6,22.3,25.0],[20.3,23.0,26.1],[20.6,23.7,26.6],[20.9,24.3,27.4],[21.1,24.7,27.9],[21.5,25.3,28.1],[22.6,25.6,28.2],[23.5,26.2,28.5],[23.8,26.5,28.7],[24.0,26.6,28.9],[23.7,26.4,28.9],[23.4,26.1,28.6],[22.7,25.7,28.4],[22.3,25.4,28.1],[22.2,25.0,27.4],[21.3,24.4,26.9],[20.5,23.5,26.3],[19.2,22.4,25.8],[18.0,21.2,24.7],[17.3,20.3,23.3],[16.6,19.4,22.4],[16.0,18.8,21.9],[14.8,17.7,20.8],[14.2,16.8,19.8],[13.2,15.7,18.2],[12.4,14.9,17.4],[11.1,14.1,16.9],[10.4,13.3,16.3],[9.0,12.3,15.4],[8.0,11.2,14.5],[7.4,10.3,13.5],[6.7,9.4,12.5],[5.5,8.6,11.7],[4.5,7.6,10.7],[3.6,6.7,9.8],[3.1,6.0,9.3],[2.4,5.3,8.1],[2.2,4.9,7.6]]},"Dubai":{"lat":25.0772,"lon":55.3093,"n":[[17.4,19.4,21.5],[17.2,19.3,21.4],[16.6,19.0,21.4],[16.4,18.7,21.3],[16.0,18.3,20.9],[16.3,18.5,21.1],[16.3,18.8,21.5],[16.6,19.2,22.1],[16.8,19.5,22.8],[17.2,19.9,23.0],[17.7,20.5,23.9],[18.1,20.8,24.1],[18.4,21.1,24.3],[18.7,21.6,25.1],[19.1,22.3,26.1],[19.8,23.2,26.7],[20.4,23.7,27.5],[20.8,24.2,28.5],[21.1,25.0,29.4],[21.8,25.9,29.7],[23.4,26.6,30.0],[24.1,27.2,30.4],[24.4,27.8,31.1],[25.4,28.8,32.0],[26.5,29.6,32.7],[27.4,30.5,33.4],[28.2,31.0,33.6],[29.1,31.5,33.8],[29.6,31.9,33.9],[30.1,32.4,34.5],[30.8,32.9,35.1],[31.0,33.2,35.4],[31.0,33.4,35.6],[31.5,33.6,35.7],[31.8,33.7,35.9],[32.2,34.0,36.0],[32.4,34.2,36.2],[32.7,34.7,37.0],[32.9,35.1,37.6],[33.4,35.6,38.0],[33.6,35.8,38.1],[33.7,35.9,38.1],[33.9,35.9,38.0],[34.0,35.9,37.9],[34.2,35.9,37.7],[34.2,35.8,37.5],[33.9,35.6,37.3],[33.7,35.3,36.9],[33.3,34.9,36.4],[32.8,34.4,36.0],[32.3,33.8,35.5],[31.9,33.2,34.7],[31.3,32.7,34.1],[30.7,32.2,33.7],[30.3,31.7,33.1],[29.8,31.2,32.5],[29.2,30.6,32.1],[28.4,29.9,31.4],[27.8,29.2,30.6],[26.9,28.5,29.9],[26.1,27.9,29.2],[25.5,27.2,28.8],[24.6,26.4,28.0],[23.7,25.5,27.3],[22.6,24.6,26.5],[21.9,23.7,25.4],[21.3,23.0,24.7],[20.7,22.4,24.3],[19.5,21.8,23.8],[18.8,21.2,23.4],[18.4,20.6,22.9],[18.0,20.1,22.3],[17.6,19.7,21.9]]}};

  const el = (tag, props = {}, ...kids) => {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...kids);
    return n;
  };
  const rupees = (n) => '\u20B9' + n.toLocaleString('en-IN');
  const used = (box) => box.dispatchEvent(new Event('demo-used', { bubbles: true }));
  const note = (t) => el('p', { className: 'note', textContent: t });

  const career = (box) => {
    const LABEL = { sql: 'SQL', html: 'HTML', css: 'CSS', aws: 'AWS', r: 'R', 'node.js': 'Node.js', javascript: 'JavaScript', 'power bi': 'Power BI', jquery: 'jQuery', junit: 'JUnit', 'c++': 'C++', 'ci/cd': 'CI/CD', rest: 'REST', j2ee: 'J2EE', seo: 'SEO' };
    const label = (s) => LABEL[s] || s[0].toUpperCase() + s.slice(1);
    const have = new Set(['python', 'java', 'javascript', 'html', 'css', 'flask', 'sql', 'git']); // the ones listed on this page
    const chips = el('div', { className: 'chips' });
    const bars = el('div', { className: 'bars' });
    const next = el('p', { className: 'note' });
    const out = el('div', {}, bars, next);
    const render = () => {
      const ranked = Object.entries(PROFILES).map(([name, key]) => {
        const all = Object.values(key).reduce((a, b) => a + b, 0);
        const got = Object.entries(key).reduce((a, [s, w]) => a + (have.has(s) ? w : 0), 0);
        return { name, key, score: got / all };
      }).sort((a, b) => b.score - a.score);
      const top = ranked.slice(0, 3);
      if (!bars.children.length) top.forEach(() => bars.append(el('div', { className: 'barrow' }, el('i'), el('span'), el('span'))));
      top.forEach((t, i) => {
        const [fill, name, pct] = bars.children[i].children;
        fill.style.transform = `scaleX(${t.score})`;
        name.textContent = t.name; pct.textContent = `${Math.round(t.score * 100)}%`;
      });
      const gap = Object.entries(top[0].key).filter(([s]) => !have.has(s)).sort((a, b) => b[1] - a[1])[0];
      next.textContent = !have.size ? 'Pick a skill to start.' : gap ? `To get closer to ${top[0].name}, learn ${label(gap[0])} next.` : `Every key skill for ${top[0].name} is covered.`;
    };
    for (const s of ['python', 'sql', 'javascript', 'git', 'java', 'html', 'css', 'flask', 'react', 'node.js', 'linux', 'docker', 'aws', 'django', 'machine learning', 'statistics', 'tableau', 'power bi', 'excel', 'selenium']) {
      const chip = el('button', { type: 'button', className: 'chip', textContent: label(s) });
      chip.setAttribute('aria-pressed', have.has(s));
      chip.onclick = () => { have.has(s) ? have.delete(s) : have.add(s); chip.setAttribute('aria-pressed', have.has(s)); render(); used(box); };
      chips.append(chip);
    }
    box.replaceChildren(chips, out, note("It starts with my skills. This adds up the app's skill weights for 9 careers; the real app reads a whole resume with a trained model."));
    render();
  };

  const split = (box) => {
    const who = ['Priya', 'Rahul', 'Sneha', 'Arjun'];
    const bills = [['Mess bill', 4800, 0], ['Groceries', 1640, 1], ['Room WiFi', 920, 3], ['Movie night', 1240, 1]].map(([name, amount, payer]) => ({ name, amount, payer }));
    const left = el('div'), big = el('p', { className: 'big' }), list = el('ul', { className: 'pays' });
    big.setAttribute('aria-live', 'polite');
    const render = () => {
      const net = who.map(() => 0);
      for (const b of bills) who.forEach((_, i) => { net[i] += (i === b.payer ? b.amount : 0) - b.amount / 4; });
      const side = (sign) => net.map((v, i) => ({ i, v: v * sign })).filter((x) => x.v > 0).sort((a, b) => b.v - a.v || a.i - b.i);
      const owe = side(-1), due = side(1), pay = [];
      // The app's greedy settle-up: the largest debt pays the largest credit first.
      while (owe.length && due.length) {
        const amount = Math.min(owe[0].v, due[0].v);
        pay.push([owe[0].i, due[0].i, amount]);
        owe[0].v -= amount; due[0].v -= amount;
        if (!owe[0].v) owe.shift();
        if (!due[0].v) due.shift();
      }
      big.textContent = pay.length ? `12 small debts become ${pay.length} payment${pay.length > 1 ? 's' : ''}` : 'All square. Nobody pays.';
      list.replaceChildren(...pay.map(([a, b, n]) => el('li', {}, el('span', { textContent: `${who[a]} pays ${who[b]}` }), el('span', { textContent: rupees(n) }))));
    };
    bills.forEach((b) => {
      const chips = el('div', { className: 'chips' });
      const row = el('div', { className: 'bill' }, el('p', {}, el('b', { textContent: b.name }), ` ${rupees(b.amount)}`), chips);
      chips.setAttribute('role', 'group');
      chips.setAttribute('aria-label', `Who paid the ${b.name}?`);
      who.forEach((n, i) => {
        const chip = el('button', { type: 'button', className: 'chip', textContent: n });
        chip.setAttribute('aria-pressed', i === b.payer);
        chip.onclick = () => { b.payer = i; [...chips.children].forEach((c, k) => c.setAttribute('aria-pressed', k === i)); render(); used(box); };
        chips.append(chip);
      });
      left.append(row);
    });
    box.replaceChildren(el('div', { className: 'split' }, left, el('div', {}, big, list, note("Split four ways, settled with the same method as the app's server."))));
    render();
  };

  const bank = (box) => {
    const NOISE = new Set(['UPI', 'NEFT', 'IMPS', 'RTGS', 'ACH', 'NACH', 'ECS', 'POS', 'P2M', 'P2A', 'MMT', 'VISA', 'RUPAY', 'MASTERCARD', 'WWW', 'COM', 'UTR', 'RRN']);
    const clean = (t) => t.toUpperCase().replace(/@[A-Z][\w.]*/g, ' ').replace(/\bAUTO ?(?:DEBIT|PAY|DR)\b/g, ' ').replace(/[^A-Z0-9&]+/g, ' ')
      .split(' ').filter((w) => w && !/^\d+$/.test(w) && w.replace(/\D/g, '').length < 3 && !NOISE.has(w)).join(' ');
    const input = el('input', { className: 'field', type: 'text', value: 'UPI/SWIGGY/883120457/PAYTM', maxLength: 80, autocomplete: 'off', spellcheck: false });
    input.setAttribute('aria-label', 'A line from a bank statement');
    input.setAttribute('autocapitalize', 'characters');
    const big = el('p', { className: 'big' }), why = el('p');
    const out = el('div', { className: 'verdict' }, big, why);
    out.setAttribute('aria-live', 'polite');
    const render = () => {
      const text = ` ${clean(input.value)} `;
      let hit;
      for (const [category, words] of RULES) { const w = words.find((k) => text.includes(` ${k} `)); if (w) { hit = [category, w]; break; } }
      big.textContent = hit ? hit[0] : text.trim() ? 'Not sure' : 'Waiting';
      why.textContent = hit ? `Because the line says ${hit[1]}.` : text.trim() ? 'No keyword rule fits. The real app asks its trained model next, then you.' : 'Type a payment, or tap one below.';
    };
    input.addEventListener('input', () => { render(); used(box); });
    const tries = el('div', { className: 'chips' });
    for (const line of ['NACH/AIRTEL BROADBAND/0091', 'POS IRCTC NEW DELHI', 'IMPS/HOSTEL MESS FEE', 'UPI/SWIGGY INSTAMART/77', 'NEFT CR STIPEND JUN']) {
      const b = el('button', { type: 'button', className: 'chip', textContent: line });
      b.onclick = () => { input.value = line; render(); used(box); };
      tries.append(b);
    }
    box.replaceChildren(input, out, tries, note('Uses the same keyword list as the app. What you type stays in this page.'));
    render();
  };

  const weather = (box) => {
    const live = {};
    let city = 'Chennai';
    const tabs = el('div', { className: 'chips' }), big = el('p', { className: 'big' }), chart = el('div'), small = note('');
    big.setAttribute('aria-live', 'polite');
    const W = 900, H = 370, now = new Date();
    const day = Math.min(364, Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(now.getFullYear(), 0, 1)) / 864e5));
    const x = (d) => 44 + (d / 364) * (W - 60);
    const render = () => {
      const rows = NORMALS[city].n, at = Math.floor(day / 5), f = (day % 5) / 5;
      const [lo, mean, hi] = [0, 1, 2].map((k) => rows[at][k] + (rows[(at + 1) % 73][k] - rows[at][k]) * f);
      const t = live[city];
      const all = rows.flat().concat(typeof t === 'number' ? t : mean), a = Math.floor(Math.min(...all) / 5) * 5, z = Math.ceil(Math.max(...all) / 5) * 5;
      const y = (v) => 14 + (1 - (v - a) / (z - a)) * (H - 50);
      const pts = (k) => rows.map((r, i) => `${x(i * 5).toFixed(1)},${y(r[k]).toFixed(1)}`);
      const diff = Math.round((t - mean) * 10) / 10;
      if (typeof t === 'number') big.textContent = Math.abs(diff) < 0.1 ? `${city} is exactly normal today` : `${city} is ${Math.abs(diff)}\u00B0C ${diff > 0 ? 'warmer' : 'cooler'} than normal today`;
      else big.textContent = t === null ? `${city} is normally ${mean.toFixed(1)}\u00B0C on this date` : `Checking ${city}`;
      small.textContent = typeof t === 'number'
        ? `Today averages ${t}\u00B0C against a normal of ${mean.toFixed(1)}\u00B0C. ${t > hi ? 'That is above the usual range.' : t < lo ? 'That is below the usual range.' : 'That is inside the usual range, the shaded band.'}`
        : t === null ? "The live reading didn't load, so this shows the 1991 to 2020 normal only." : 'Getting the live reading.';
      const dot = typeof t === 'number' ? t : mean;
      chart.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${city}: usual daily temperature through the year, with today marked"><polygon points="${pts(2).join(' ')} ${pts(0).reverse().join(' ')}" class="band"/><polyline points="${pts(1).join(' ')}" fill="none" stroke="currentColor" stroke-width="4"/><line x1="${x(day)}" x2="${x(day)}" y1="${y(mean)}" y2="${y(dot)}" class="now" stroke-width="6"/><circle cx="${x(day)}" cy="${y(dot)}" r="13" class="dot"/><text x="0" y="${y(z) + 6}">${z}\u00B0</text><text x="0" y="${y(a)}">${a}\u00B0</text>${[['Jan', 0], ['Apr', 90], ['Jul', 181], ['Oct', 273]].map(([m, d]) => `<text x="${x(d)}" y="${H - 4}">${m}</text>`).join('')}</svg>`;
    };
    const load = async (name) => {
      if (name in live) return;
      const { lat, lon } = NORMALS[name];
      try {
        const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_mean&timezone=auto&forecast_days=1`, { signal: AbortSignal.timeout(8000) });
        const v = (await r.json()).daily?.temperature_2m_mean?.[0];
        live[name] = typeof v === 'number' ? v : null;
      } catch { live[name] = null; } // the chart falls back to the normal and says so
      if (name === city) render();
    };
    Object.keys(NORMALS).forEach((name) => {
      const b = el('button', { type: 'button', className: 'chip', textContent: name });
      b.setAttribute('aria-pressed', name === city);
      b.onclick = () => { city = name; [...tabs.children].forEach((c) => c.setAttribute('aria-pressed', c === b)); render(); load(name); used(box); };
      tabs.append(b);
    });
    box.classList.add('wx');
    box.replaceChildren(tabs, big, chart, small);
    render();
    new IntersectionObserver((seen, io) => { if (seen.some((s) => s.isIntersecting)) { io.disconnect(); load(city); } }, { rootMargin: '600px' }).observe(box);
  };

  const forage = (box) => {
    // name, shelf life in days (from the app's demo data), days since it was bought
    const foods = [['Chicken', 3, 1], ['Spinach', 5, 2], ['Banana', 6, 2], ['Milk', 7, 2], ['Tomato', 7, 1], ['Curd', 7, 0], ['Carrot', 14, 3], ['Eggs', 21, 6]];
    const range = el('input', { type: 'range', className: 'range', min: 0, max: 7, step: 1, value: 0 });
    range.setAttribute('aria-label', 'Days from now');
    const big = el('p', { className: 'big' }), shelf = el('div', { className: 'shelf' });
    foods.forEach(([n]) => shelf.append(el('div', { className: 'food' }, el('b', { textContent: n }), el('span'))));
    const render = () => {
      const d = +range.value, when = d === 0 ? 'Today' : d === 1 ? 'Tomorrow' : `In ${d} days`;
      const left = foods.map(([n, life, age]) => ({ n, left: life - age - d }));
      left.forEach((f, i) => {
        const tile = shelf.children[i];
        tile.dataset.s = f.left < 0 ? 'gone' : f.left <= 3 ? 'soon' : 'ok';
        tile.lastChild.textContent = f.left < 0 ? 'too late' : f.left === 0 ? 'last day' : `${f.left} day${f.left > 1 ? 's' : ''} left`;
      });
      const first = left.filter((f) => f.left >= 0 && f.left <= 3).sort((a, b) => a.left - b.left)[0], lost = left.filter((f) => f.left < 0).length;
      big.textContent = `${when}: ${first ? `use the ${first.n.toLowerCase()} first` : 'nothing urgent'}${lost ? `, ${lost} wasted` : ''}`;
      range.setAttribute('aria-valuetext', big.textContent);
    };
    range.addEventListener('input', () => { render(); used(box); });
    box.replaceChildren(big, range, shelf, note("Highlighted means it expires within 3 days, the app's own rule. The kitchen here is made up."));
    render();
  };

  const demos = { career, split, bank, weather, forage };
  document.querySelectorAll('[data-demo]').forEach((box) => demos[box.dataset.demo](box));
})();
