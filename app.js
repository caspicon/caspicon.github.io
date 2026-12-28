(() => {
const $ = (id) => document.getElementById(id), still = matchMedia('(prefers-reduced-motion: reduce)');
$('yr').textContent = new Date().getFullYear();

/* Menyu */
const top = $('top'), menu = $('menu');
const setMenu = (o) => { top.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; };
menu.addEventListener('click', () => setMenu(!top.classList.contains('open')));
$('nav').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && top.classList.contains('open')) { setMenu(false); menu.focus(); } });
matchMedia('(min-width:1001px)').addEventListener('change', () => setMenu(false));

/* Giriş: dalğa kursora cavab verir, sonra düz xəttə çevrilir */
const cv = $('sea'), cx = cv.getContext('2d'), mp = document.createElementNS('http://www.w3.org/2000/svg', 'path');
mp.setAttribute('d', 'M12 64C20 50 33 49 42 60C51 71 59.8 78 70 70L150 7.5');
const N = 150, len = mp.getTotalLength(), pts = Array.from({ length: N + 1 }, (_, i) => { const p = mp.getPointAtLength(len * i / N); return [p.x, p.y]; });
let W = 0, H = 0, ord = still.matches ? 1 : 0, clock = 0, last = 0, raf = 0, vis = true, px = -1, py = 0, stir = 0;
const wob = (x, k, t) => Math.sin(x * 9 + k * 1.7 + t) * .5 + Math.sin(x * 21 + k * 2.9 - t * 1.4) * .3 + Math.sin(x * 43 + k * .7 + t * 2.1) * .2;
function draw() {
  const o = ord * ord * (3 - 2 * ord), c = 1 - o, wide = W > 820;
  const s = wide ? W * .0056 : W / 130, ox = wide ? W * .49 - s * 6 : W - s * 122, oy = H * (wide ? .9 : .86) - s * 79;
  const near = (x) => px < 0 ? 0 : stir * Math.exp(-(((x - px) / (W * .13)) ** 2));
  cx.clearRect(0, 0, W, H); cx.lineCap = cx.lineJoin = 'round'; cx.strokeStyle = '#147C86'; cx.lineWidth = 1.5;
  for (let k = 0; k < 16; k++) {
    cx.globalAlpha = (.35 + .65 * c) * (k % 3 ? .6 : 1); cx.beginPath();
    for (let i = 0; i <= 100; i++) { const u = i / 100, x = u * W, y = H * (.6 + k * .027) + wob(u, k, clock) * H * (.012 + .15 * c + .085 * near(x)); i ? cx.lineTo(x, y) : cx.moveTo(x, y); }
    cx.stroke();
  }
  cx.globalAlpha = wide ? 1 : .95; cx.strokeStyle = '#fff'; cx.lineWidth = s * (3 + 5.5 * o); cx.beginPath();
  pts.forEach((p, i) => { const u = i / N, x = (ox + p[0] * s) * o + W * (wide ? .45 + u * .62 : .02 + u * 1.05) * c, y = (oy + p[1] * s) * o + (H * .76 + wob(u * 1.15, 3, clock) * H * .24) * c + wob(u * 1.4, 5, clock * 1.6) * H * .035 * near(x); i ? cx.lineTo(x, y) : cx.moveTo(x, y); });
  cx.stroke();
}
function tick(t) {
  raf = 0; const dt = Math.min(.05, (t - last) / 1000 || 0); last = t;
  clock += dt * (.25 + 1.1 * (1 - ord) + stir); ord = Math.min(1, ord + dt * .42); stir *= Math.exp(-dt * 1.1); draw();
  if (vis && !still.matches) raf = requestAnimationFrame(tick);
}
const go = () => { if (still.matches) { ord = 1; draw(); } else if (vis && !raf) raf = requestAnimationFrame(tick); };
new ResizeObserver(() => { const r = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * r; cv.height = H * r; cx.setTransform(r, 0, 0, r, 0, 0); draw(); }).observe(cv);
new IntersectionObserver((e) => { vis = e[0].isIntersecting; go(); }).observe(cv);
still.addEventListener('change', go);
$('bas').addEventListener('pointermove', (e) => { const b = cv.getBoundingClientRect(), y = e.clientY - b.top, x = e.clientX - b.left; stir = Math.min(1, stir + Math.hypot(x - px, y - py) / 700); px = x; py = y; });

/* Nümunə hesabat. Pul dəyişməsi = mənfəət − müştəri borcunun artımı + bizim borcun artımı */
const M = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'İyun'], sale = [48, 52, 61, 55, 67, 72], cost = [43, 47, 50, 53, 56, 58], recv = [18, 26, 21, 33, 30, 25], pay = [14, 16, 12, 19, 15, 13], cash = [22];
for (let i = 1; i < 6; i++) cash[i] = cash[i - 1] + (sale[i] - cost[i]) - (recv[i] - recv[i - 1]) + (pay[i] - pay[i - 1]);
const V = [['Pul', cash, 'hesabda və kassada'], ['Borc', recv, 'müştərilər sizə'], ['Mənfəət', sale.map((s, i) => s - cost[i]), 'satış − xərc']];
const X = [
  ['Ay 5 min manat mənfəətlə bağlanıb.', 'Satış 48 min, xərc 43 min manat olub.', 'Müştərilərin borcu 18 min manatdır. Ödəniş tarixlərini indidən cədvələ salın.'],
  ['Satış artıb, pul isə azalıb.', 'Satış 4 min manat artsa da, müştərilərin borcu 8 min manat böyüyüb.', 'Satış hələ pul deyil. Gecikən müştərilərlə üzləşdirmə aparın.'],
  ['Mənfəət 5 mindən 11 min manata qalxıb.', 'Satış 9 min, xərc cəmi 3 min manat artıb. Müştərilər borcunun bir hissəsini ödəyib.', 'Hesabda 33 min manat var. Təchizatçı borclarını vaxtında bağlayın.'],
  ['Mənfəət 2 min manata düşüb.', 'Satış 6 min manat azalıb, xərc isə 3 min manat artıb.', 'Müştərilərin borcu 33 min manata çatıb. Yeni kreditli satışdan əvvəl köhnə borclara baxın.'],
  ['Mənfəət yenidən 11 min manat olub.', 'Satış 12 min manat artıb, müştərilərin borcu 3 min manat azalıb.', 'Xərc də hər ay artır. Hansı maddənin böyüdüyünü yoxlayın.'],
  ['Altı ayın ən yaxşı ayıdır: 14 min manat mənfəət.', 'Satış 72 min manata çatıb, müştərilər 5 min manat borc bağlayıb.', 'Hesabda 57 min manat var. Növbəti rübün ödənişlərini planlayıb sonra investisiya qərarı verin.'],
];
let view = 0, mo = 3; const NS = 'http://www.w3.org/2000/svg', ch = $('chart');
$('tabs').innerHTML = V.map((v, i) => `<button role="tab" id="t${i}" aria-selected="false"><span>${v[0]}</span><b></b><small>${v[2]}</small></button>`).join('');
const tabs = [...$('tabs').children];
const bars = M.map((m, i) => { const g = document.createElementNS(NS, 'g'); g.innerHTML = `<rect class="hit" fill="transparent"/><rect class="b"/><text class="v" text-anchor="middle"/><text class="m" text-anchor="middle">${m.slice(0, 3)}</text>`; g.addEventListener('click', () => { mo = i; report(); }); ch.append(g); return g; });
function report() {
  const w = ch.clientWidth, h = ch.clientHeight, d = V[view][1], mx = Math.max(...d), step = w / 6, bw = step * .62;
  bars.forEach((g, i) => {
    const bh = Math.max(3, (h - 70) * d[i] / mx), x = i * step, y = h - 34 - bh, [hit, b, v, m] = g.children;
    const set = (e, o) => { for (const k in o) e.setAttribute(k, o[k]); };
    set(hit, { x, y: 0, width: step, height: h }); set(b, { x, y, width: bw, height: bh, fill: i === mo ? '#0B3A5B' : '#B9D3DC' }); set(v, { x: x + bw / 2, y: y - 10 }); set(m, { x: x + bw / 2, y: h - 8 }); v.textContent = d[i];
  });
  tabs.forEach((t, i) => { t.setAttribute('aria-selected', i === view); t.tabIndex = i === view ? 0 : -1; t.children[1].textContent = V[i][1][mo] + ' min'; });
  ch.setAttribute('aria-label', `${V[view][0]}, min manat: ` + M.map((m, i) => `${m} ${d[i]}`).join(', '));
  $('mn').textContent = M[mo]; ['e1', 'e2', 'e3'].forEach((e, i) => { $(e).textContent = X[mo][i]; }); $('pv').disabled = mo === 0; $('nx').disabled = mo === 5;
}
tabs.forEach((t, i) => { t.addEventListener('click', () => { view = i; report(); }); t.addEventListener('keydown', (e) => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) { view = (view + k + 3) % 3; report(); tabs[view].focus(); } }); });
$('pv').addEventListener('click', () => { mo--; report(); }); $('nx').addEventListener('click', () => { mo++; report(); });
new ResizeObserver(report).observe(ch);

/* Xidmətlər */
const S = [
  ['Mühasibat uçotu və 1C', 'Bazanızda nizam yaradırıq ki, hər rəqəm sənədə söykənsin.', ['Alış və satış sənədlərinin 1C-yə işlənməsi', 'Bank çıxarışları və valyuta əməliyyatları', 'Əsas vəsaitlər və amortizasiya', 'Anbar: mədaxil, məxaric, silinmə, qalıqlar', 'Səhv yazılışların və qalıqların düzəldilməsi']],
  ['Vergi və ƏDV uçotu', 'Əlavə dəyər vergisi (ƏDV) və bəyannamə məlumatları uçotunuzla eyni rəqəmi göstərməlidir.', ['Elektron qaimə-fakturaların hazırlanması və yoxlanması', 'ƏDV dövriyyəsi, əvəzləşmələr, depozit hesabı', 'Bəyannamə məlumatlarının uçotla tutuşdurulması', 'Uyğunsuzluq məktubları üzrə araşdırma']],
  ['Ödənişlər və banklarla iş', 'Pul hesabdan çıxmazdan əvvəl sənədi yoxlayırıq.', ['Ödəniş sənədlərinin hazırlanması və yoxlanması', 'Xarici təchizatçılara valyuta ödənişləri üzrə sənədləşmə', 'Gecikən köçürmələr üzrə banka sorğular', 'Ödəniş cədvəlinin tərtibi']],
  ['Maliyyə hesabatlılığı', 'Hesabatla birlikdə qısa izah alırsınız: nə dəyişib, niyə, nəyə diqqət etməli.', ['Mənfəət və zərər, balans, pul vəsaitlərinin hərəkəti', 'Müştəri və təchizatçı borcları, gecikmə müddəti', 'Xərclərin maddə, şöbə və obyekt üzrə təhlili', 'Plan və fakt müqayisəsi']],
  ['Sənədləşmə və arxiv', 'Yoxlama və ya sual gələndə sənəd əlinizin altında olur.', ['Müqavilə, hesab-faktura, təhvil-təslim aktı', 'Kontragentlərlə üzləşdirmə aktları', 'Skanların qaimələrə uyğunlaşdırılması', 'Banklara və dövlət qurumlarına rəsmi məktublar']],
  ['Excel cədvəlləri və avtomatlaşdırma', 'Əl ilə görülən təkrar işi azaldırıq.', ['Borc, bank qalığı və ödəniş cədvəlləri', 'Bank çıxarışlarının cədvələ sürətli yüklənməsi', 'Şirkətinizə uyğun hesabat formaları']],
];
$('srv').innerHTML = S.map((s, i) => `<details id="s${i}"${i ? '' : ' open'}><summary>${s[0]}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg></summary><div><p>${s[1]}</p><ul>${s[2].map((x) => `<li>${x}</li>`).join('')}</ul></div></details>`).join('');

/* Vəziyyət seçimi */
const Q = [['Uçotumuz qarışıqdır', [0], 1], ['Vergidən uyğunsuzluq məktubu gəlib', [1], 1], ['Nə qədər qazandığımı bilmirəm', [3], 0], ['Müştərilər gec ödəyir', [3, 5], 0], ['Yeni şirkət açıram', [0, 1], 0], ['Sənədlər dağınıqdır', [4], 1], ['Ödənişlərdə səhv çıxır', [2], 0], ['Excel çox vaxt aparır', [5], 1], ['Mühasibimə dəstək lazımdır', [], 2]], K = ['Aylıq xidmət', 'Birdəfəlik iş', 'Məsləhət'];
$('chips').insertAdjacentHTML('beforeend', Q.map((q, i) => `<label><input type="checkbox" id="q${i}" value="${i}"><span>${q[0]}</span></label>`).join(''));
let auto = '';
function pick() {
  const on = Q.filter((_, i) => $('q' + i).checked), sv = [...new Set(on.flatMap((q) => q[1]))].sort(), fm = on.some((q) => q[2] === 0) ? 0 : on.some((q) => q[2] === 1) ? 1 : 2;
  $('res').innerHTML = on.length ? `<div><p>Buradan başlamağı təklif edirik:</p><ul>${(sv.length ? sv.map((i) => S[i][0]) : ['Ayrı-ayrı məsələlər üzrə məsləhət']).map((x) => `<li>${x}</li>`).join('')}</ul><p>Uyğun forma: ${K[fm].toLowerCase()}. Dəqiq təklifi vəziyyətə baxandan sonra yazılı veririk.</p></div><a class="btn b1" href="#elaqe" id="use">Müraciətə əlavə edin</a>` : '<p>Seçiminizə uyğun xidmət burada görünəcək.</p>';
  $('use')?.addEventListener('click', () => { const m = $('mesaj'), t = 'Vəziyyət: ' + on.map((q) => q[0]).join('; ') + '.\n'; m.value = auto && m.value.startsWith(auto) ? t + m.value.slice(auto.length) : t + m.value; auto = t; check(m); });
}
$('chips').addEventListener('change', pick); pick();

/* Yol xətti sürüşdürmə ilə çəkilir */
const ln = $('ln'), way = $('way'), steps = [...way.querySelectorAll('li')];
ln.setAttribute('pathLength', 1); ln.style.strokeDasharray = '1 2';
let sc = 0;
function scroll() {
  sc = 0; top.classList.toggle('on', scrollY > 40);
  const b = way.getBoundingClientRect(), p = still.matches ? 1 : Math.max(0, Math.min(1, (innerHeight * .86 - b.top) / (Math.min(b.height, innerHeight * .8) || 1)));
  ln.style.strokeDashoffset = 1 - p; ln.style.opacity = p ? 1 : 0; way.style.setProperty('--p', p); steps.forEach((s, i) => { s.style.opacity = p >= i * .2 - .02 ? 1 : .55; });
  const f = $('elaqe').getBoundingClientRect(); $('bar').classList.toggle('on', scrollY > innerHeight * .7 && f.top > innerHeight * .6);
}
addEventListener('scroll', () => { if (!sc) sc = requestAnimationFrame(scroll); }, { passive: true }); addEventListener('resize', scroll); scroll();

/* Müraciət forması */
const form = $('form'), rules = { ad: (v) => v.length > 1 ? '' : 'Adınızı yazın.', tel: (v) => { const d = v.replace(/\D/g, ''); return !v ? 'Telefon nömrənizi yazın.' : /^[+\d\s()-]+$/.test(v) && d.length >= 9 && d.length <= 15 ? '' : 'Nömrəni tam yazın, məsələn 050 123 45 67.'; }, mail: (v) => !v || /^\S+@\S+\.\S{2,}$/.test(v) ? '' : 'E-poçt ünvanını yoxlayın.', mesaj: (v) => v.length > 4 ? '' : 'Vəziyyətinizi bir-iki cümlə ilə yazın.' };
function check(e) { const m = rules[e.id](e.value.trim()); $(e.id + '-e').textContent = m; m ? e.setAttribute('aria-invalid', 'true') : e.removeAttribute('aria-invalid'); return !m; }
Object.keys(rules).forEach((k) => { const e = $(k); e.addEventListener('blur', () => { if (e.value) check(e); }); e.addEventListener('input', () => { if (e.hasAttribute('aria-invalid')) check(e); }); });
form.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const bad = Object.keys(rules).filter((k) => !check($(k))); if (bad.length) { $(bad[0]).focus(); return; }
  const btn = $('send'), st = $('st'), d = Object.fromEntries(new FormData(form)); if (!d.email) delete d.email;
  btn.disabled = true; btn.textContent = 'Göndərilir…'; st.textContent = '';
  try {
    const r = await fetch('https://formsubmit.co/ajax/caspiconbusiness@gmail.com', { signal: AbortSignal.timeout(20000), method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) }), j = await r.json();
    if (!r.ok || String(j.success) !== 'true') throw new Error(j.message || r.status);
    form.innerHTML = '<div id="done" tabindex="-1" style="display:grid;gap:16px"><h2 style="color:#0B3A5B">Müraciətiniz çatdı.</h2><p>Yazdığınız nömrə ilə sizinlə əlaqə saxlayacağıq. Təcilidirsə, zəng edin: <a href="tel:+994993138801">+994 99 313 88 01</a></p></div>'; $('done').focus();
  } catch (e) {
    const t = `Salam. Adım ${d.Ad}, telefon ${d.Telefon}. Sahə: ${d['Sahə']}. ${d.Mesaj}`;
    btn.disabled = false; btn.textContent = 'Yenidən göndərin';
    st.innerHTML = (e.name === 'TimeoutError' ? 'Cavab gecikir, müraciətiniz bizə çatmış ola bilər. Əmin olmaq üçün ' : 'Müraciət göndərilmədi, yazdıqlarınız itməyib. ') + '<a target="_blank" rel="noopener">WhatsApp ilə göndərin</a> və ya <a>e-poçtla yazın</a>.';
    const a = st.querySelectorAll('a'); a[0].href = 'https://wa.me/994993138801?text=' + encodeURIComponent(t); a[1].href = 'mailto:caspiconbusiness@gmail.com?subject=' + encodeURIComponent('Saytdan müraciət') + '&body=' + encodeURIComponent(t);
  }
});
})();
