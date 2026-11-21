/* ---------- Появление блоков текста при прокрутке ---------- */
const revealObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); revealObserver.unobserve(e.target); }
    }), { threshold: 0.15, rootMargin: '0px 0px -6% 0px' })
  : null;
function splitReveal() {
  document.querySelectorAll('.reveal:not(.in)').forEach(el => {
    if (revealObserver) revealObserver.observe(el); else el.classList.add('in');
  });
}

/* ---------- Переводы (русский текст берётся из HTML) ---------- */
const EN = {
  menu:'MENU', close:'CLOSE', aria_open:'Open menu', more:'Read more',
  m_services:'Services', m_contacts:'Contacts', m_about:'About', m_active:'Active leisure', m_spa:'Spa & pool',
  m_roof:'Rooftop', m_kids:'For kids', m_rooms:'Rooms',
  logo:'PLATINUM<br>GUEST HOUSE', logo2:'PLATINUM GUEST HOUSE',
  address:'12/62 Cherepovetskaya St., Yakornaya Shchel, Sochi · +7 (862) 000-00-00',
  h1:'GUEST HOUSE<br>PLATINUM', city:'Sochi',
  about_h:'A guest house by the sea',
  about_p:'Platinum is a guest house in Sochi, in the Yakornaya Shchel district. Sports, spa, a pool and play areas for the whole family are all on one site, and the sea is a walk away.',
  k_sea:'To the sea', k_sea_v:'1,400–1,500 m', k_area:'District', k_area_v:'Yakornaya Shchel',
  svc_h:'Services & leisure',
  sub1_h:'Active leisure', sub1_p:'Sport and games for every taste, from machines to team matches.',
  sub2_h:'Spa & pool', sub2_p:'A place to unwind after the beach and workouts.',
  sub3_h:'Rooftop', sub3_p:'A view of the surroundings from above.',
  sub4_h:'For kids', sub4_p:'A safe place to play outdoors.',
  rooms_h:'Rooms', rooms_p:'Cosy rooms for a holiday with family or friends. After the sea, the pool and sport, you can sleep well and recharge here.',
  ct_h:'How to find us', ct_addr:'Address', ct_mail:'Email', ct_map:'Show on the map',
  addr_full:'12/62 Cherepovetskaya St., Yakornaya Shchel district, Sochi',
  back:'← All services', facts_h:'At a glance', other_h:'Other services'
};
const SV = {
  gym:{img:'img-4',
    ru:{t:'Тренажёрный зал',d:'Кардио- и силовые тренажёры для тренировки в любое время года.',p:'В зале есть всё для полноценной тренировки: кардиотренажёры, силовые станции и свободные веса. Занимайтесь в своём темпе, а после тренировки отправляйтесь в спа-зону или к бассейну.',f:['Кардио- и силовое оборудование','Свободные веса','Режим работы уточняйте у администратора']},
    en:{t:'Gym',d:'Cardio and strength machines for training all year round.',p:'The gym has what you need for a full workout: cardio machines, strength stations and free weights. Train at your own pace, then head to the spa or the pool.',f:['Cardio and strength equipment','Free weights','Ask the administrator for opening hours']}},
  billiards:{img:'img-1',
    ru:{t:'Русский бильярд',d:'Стол для русского бильярда размером 12 футов.',p:'Полноразмерный стол 12 футов — для настоящей русской пирамиды. Подойдёт и для дружеской партии, и для небольшого турнира с компанией.',f:['Русский бильярд, стол 12 футов','Кии и шары','Время бронируется у администратора']},
    en:{t:'Russian billiards',d:'A 12-foot Russian billiards table.',p:'A full-size 12-foot table for true Russian pyramid. Good for a friendly game or a small tournament with friends.',f:['Russian billiards, 12 ft table','Cues and balls','Book a time slot with the administrator']}},
  sport:{img:'img-3',
    ru:{t:'Спортивная площадка',d:'Теннис, баскетбол и футбол на одной площадке.',p:'Открытая площадка для командных и парных игр: можно сыграть в теннис, баскетбол или футбол. Приходите всей семьёй или компанией — активный отдых на свежем воздухе.',f:['Теннис','Баскетбол','Футбол']},
    en:{t:'Sports ground',d:'Tennis, basketball and football in one place.',p:'An open-air ground for team and pair games: tennis, basketball or football. Come with family or friends for active leisure in the fresh air.',f:['Tennis','Basketball','Football']}},
  spa:{img:'img-2',
    ru:{t:'Спа-зона',d:'Спокойное место для отдыха и восстановления.',p:'Спа-зона создана, чтобы расслабиться после пляжа, прогулок и тренировок. Здесь тихо, спокойно и можно полностью отдохнуть.',f:['Зона для релаксации','Подходит для отдыха после спорта','Расписание и запись у администратора']},
    en:{t:'Spa area',d:'A calm place to rest and recover.',p:'The spa area is made for unwinding after the beach, walks and workouts. It is quiet and calm, a place to fully relax.',f:['Relaxation area','Good for resting after sport','Schedule and booking with the administrator']}},
  pool:{img:'img-4',
    ru:{t:'Зона бассейна',d:'Бассейн и зона отдыха рядом с ним.',p:'Освежитесь в бассейне в жаркий сочинский день или просто отдохните рядом с водой. Дом расположен в 1400–1500 м от моря, а бассейн всегда рядом.',f:['Бассейн','Зона отдыха у воды','Правила посещения у администратора']},
    en:{t:'Pool area',d:'A pool with a relaxation area beside it.',p:'Cool off in the pool on a hot Sochi day or simply relax by the water. The house is 1,400–1,500 m from the sea, and the pool is always close by.',f:['Swimming pool','Relaxation area by the water','Visiting rules from the administrator']}},
  roof:{img:'img-1',
    ru:{t:'Смотровая на крыше',d:'Вид на окрестности с высоты крыши.',p:'С крыши открывается широкий вид на окрестности Якорной щели. Отличное место для утреннего кофе, заката и фотографий.',f:['Открытая площадка на крыше','Лучшее время — утро и закат','Вход через администратора']},
    en:{t:'Rooftop viewpoint',d:'A view of the surroundings from the roof.',p:'From the roof you get a wide view over the Yakornaya Shchel area. A great spot for morning coffee, sunsets and photos.',f:['Open-air roof terrace','Best at morning and sunset','Access via the administrator']}},
  kids:{img:'img-3',
    ru:{t:'Детская площадка',d:'Безопасное место для игр на свежем воздухе.',p:'Дети могут играть на свежем воздухе, пока взрослые отдыхают рядом. Площадка рассчитана на безопасные игры и общение.',f:['Игровая зона на открытом воздухе','Рядом с зонами отдыха','Дети играют под присмотром взрослых']},
    en:{t:"Children's playground",d:'A safe place to play outdoors.',p:'Children can play in the fresh air while adults relax nearby. The playground is designed for safe games and making friends.',f:['Outdoor play area','Close to the relaxation areas','Children play under adult supervision']}}
};
const TITLE = { ru:'Platinum — гостевой дом, Сочи', en:'Platinum Guest House — Sochi' };

let lang = 'ru';
const langLabel = document.getElementById('langLabel');
const langBox = document.querySelector('.lang');

function renderDynamic() {
  document.querySelectorAll('.cards[data-ids]').forEach(box => {
    box.textContent = '';
    box.dataset.ids.split(',').forEach(id => {
      const s = SV[id], d = s[lang];
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `<div class="card__img ${s.img}"></div><h3 class="reveal"></h3><p class="reveal"></p><a class="link" href="service.html?s=${id}"></a>`;
      card.querySelector('h3').textContent = d.t;
      card.querySelector('p').textContent = d.d;
      card.querySelector('a').textContent = lang === 'en' ? EN.more : 'Подробнее';
      box.appendChild(card);
    });
  });
  const title = document.getElementById('svTitle');
  if (title) {
    const id = new URLSearchParams(location.search).get('s');
    const key = SV[id] ? id : 'gym', s = SV[key], d = s[lang];
    title.textContent = d.t;
    document.title = d.t + ' — Platinum';
    document.getElementById('svImg').className = 'page-hero__img ' + s.img;
    document.getElementById('svText').textContent = d.p;
    document.getElementById('svFacts').innerHTML = d.f.map(x => `<li>${x}</li>`).join('');
    document.getElementById('svOther').innerHTML = Object.keys(SV).filter(k => k !== key)
      .map(k => `<a class="link" href="service.html?s=${k}">${SV[k][lang].t}</a>`).join('');
  }
}

function applyLang(next) {
  lang = next;
  document.documentElement.lang = next;
  document.title = TITLE[next];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (el.dataset.ru === undefined) el.dataset.ru = el.innerHTML;
    el.innerHTML = next === 'en' ? EN[el.dataset.i18n] : el.dataset.ru;
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    if (el.dataset.ruAria === undefined) el.dataset.ruAria = el.getAttribute('aria-label');
    el.setAttribute('aria-label', next === 'en' ? EN[el.dataset.i18nAria] : el.dataset.ruAria);
  });
  document.querySelectorAll('input[type=date]').forEach(i => i.lang = next);
  renderDynamic();
  splitReveal();
  langLabel.textContent = next.toUpperCase();
  try { localStorage.setItem('platinum-lang', next); } catch (e) {}
}
document.getElementById('langBtn').addEventListener('click', e => {
  e.stopPropagation();
  const open = langBox.classList.toggle('is-open');
  e.currentTarget.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
  applyLang(b.dataset.lang); langBox.classList.remove('is-open');
}));
document.addEventListener('click', () => langBox.classList.remove('is-open'));
let saved = null;
try { saved = localStorage.getItem('platinum-lang'); } catch (e) {}
document.documentElement.classList.add('js');
if (saved === 'en') applyLang('en'); else { renderDynamic(); splitReveal(); }

/* ---------- Шапка ---------- */
const topbar = document.getElementById('topbar');
const heroEl = document.querySelector('.hero, .page-hero');
const hero = document.getElementById('top');
const heroTop = document.getElementById('heroTop');
const onScroll = () => {
  const solid = window.scrollY > heroEl.offsetHeight * 0.6;
  topbar.classList.toggle('is-solid', solid);
  if (solid) setWhite(false);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Белая панель при наведении на верхнюю зону (шапка + название)
function setWhite(on) {
  topbar.classList.toggle('is-white', on);
  if (hero) hero.classList.toggle('is-white', on);
}
document.addEventListener('mousemove', e => {
  if (!heroTop) return;
  if (menu.classList.contains('is-open') || topbar.classList.contains('is-solid')) return setWhite(false);
  setWhite(e.clientY <= heroTop.getBoundingClientRect().bottom);
});
document.documentElement.addEventListener('mouseleave', () => setWhite(false));

// «Platinum» возвращает наверх страницы
if (hero) document.querySelectorAll('.topbar__brand, .topbar__logo').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}));

/* ---------- Меню ---------- */
const menu = document.getElementById('menu');
const setMenu = open => {
  menu.classList.toggle('is-open', open);
  menu.setAttribute('aria-hidden', String(!open));
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) setWhite(false);
};
document.getElementById('openMenu').addEventListener('click', () => setMenu(true));
document.getElementById('closeMenu').addEventListener('click', () => setMenu(false));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

/* ---------- Видео: всегда воспроизводится ---------- */
const video = document.getElementById('heroVideo');
const keepPlaying = () => { if (video && video.paused) { const p = video.play(); if (p) p.catch(() => {}); } };
if (video) {
  video.addEventListener('pause', keepPlaying);
  video.addEventListener('ended', () => { video.currentTime = 0; keepPlaying(); });
}
document.addEventListener('visibilitychange', keepPlaying);
['click', 'touchstart', 'scroll', 'keydown'].forEach(ev => window.addEventListener(ev, keepPlaying, { passive: true }));
setInterval(keepPlaying, 1000);
keepPlaying();

/* ---------- Защита от копирования ---------- */
const isField = el => el && el.closest && el.closest('input, select, textarea');
['contextmenu', 'copy', 'cut', 'dragstart'].forEach(ev =>
  document.addEventListener(ev, e => { if (!isField(e.target)) e.preventDefault(); }));
document.addEventListener('selectstart', e => { if (!isField(e.target)) e.preventDefault(); });
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && 'cxasup'.includes(e.key.toLowerCase()) && !isField(e.target)) e.preventDefault();
});