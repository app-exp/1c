/* ============================================================
   1C Developer Landing — logic
   i18n (RU/EN), theme & accent color switcher, animations
   ============================================================ */

/* ---------- НАСТРОЙКИ (замените на свои) ---------- */
const CONFIG = {
  bot: 'serv_1c_bot',               // username Telegram-бота (без @)
  email: 'app-exp@hotmail.com',      // ваш email
  phoneRu:  { label: '+7 (936) 970-23-73', href: '+79369702373' },  // для RU-версии
  phoneEn:  { label: '+995 595 949 169', href: '+995595949169' },   // для EN-версии
  whatsapp: 'https://wa.me/995595949169'                            // WhatsApp (только EN)
};

/* ---------- ПЕРЕВОДЫ ---------- */
const I18N = {
  ru: {
    'logo.text': 'Программист 1С',
    'nav.about': 'Обо мне',
    'nav.services': 'Услуги',
    'nav.skills': 'Навыки',
    'nav.process': 'Процесс',
    'nav.faq': 'FAQ',
    'nav.contact': 'Контакты',
    'nav.cta': 'Написать в Telegram',
    'hero.badge': 'Сертифицированный специалист 1С',
    'hero.t1': 'Разработка, сопровождение',
    'hero.t2': 'и поддержка',
    'hero.typedPrefix': 'Автоматизирую:',
    'hero.text': 'Разрабатываю, дорабатываю и сопровождаю конфигурации "1С:Предприятие 8.3" — от небольших правок до комплексной автоматизации учёта. Работаю на русском и английском.',
    'hero.ctaBot': 'Написать в Telegram',
    'hero.ctaServices': 'Услуги и цены',
    'stat.1': 'лет опыта с 1С',
    'stat.2': 'выполненных задач',
    'stat.3': 'часов сопровождения',
    'stat.4': 'реакция на заявки',
    'code.title': 'Функция',
    'code.tag': '1С:Предприятие 8.3',
    'code.body': '<span class="c-kw">Функция</span> УдалитьЭлементы(ТЗ, Статус)<br><br>    КолВо = ТЗ.<span class="c-fn">Количество</span>();<br>    <span class="c-kw">Для</span> ОбратныйИндекс = 1 <span class="c-kw">по</span> КолВо <span class="c-kw">Цикл</span><br>        ЭлементТЗ = ТЗ[КолВо - ОбратныйИндекс];<br>        <span class="c-kw">Если</span> ЭлементТЗ.Статус = Статус <span class="c-kw">Тогда</span><br>            ТЗ.<span class="c-fn">Удалить</span>(ЭлементТЗ);<br>        <span class="c-kw">КонецЕсли</span>;<br>    <span class="c-kw">КонецЦикла</span>;<br><br>    <span class="c-kw">Возврат</span> ТЗ;<br><span class="c-kw">КонецФункции</span>',
    'chip.1': '"1С:Специалист" × 4 сертификата',
    'chip.2': 'RU / EN · SLA 1 час',
    'about.kicker': 'Обо мне',
    'about.title': 'Сертифицированный программист с опытом на двух языках',
    'about.p1': 'Занимаюсь разработкой, сопровождением и поддержкой конфигураций "1С:Предприятие 8.3" — от типовых решений до сложных интеграций. Имею 4 сертификата "1С:Специалист" — Платформа, ЗиУП, Бухгалтерия и Управление торговлей — и подтверждённый опыт внедрения и доработки учётных систем.',
    'about.p2': 'Работаю с клиентами из России и из-за рубежа: свободно веду документацию, переписку и звонки на русском и английском языках. Люблю чистый код, регламентные операции и предсказуемый результат.',
    'about.point1': 'Высшее профильное образование: "Прикладная информатика (в экономике)", УрФУ им. Б.Н. Ельцина',
    'about.point2': 'Четыре сертификата "1С:Специалист"',
    'about.point3': 'Работа на русском и английском',
    'about.point4': 'Современный стек: БСП, расширения, Git',
    'about.point5': 'Сопровождение по SLA с отчётностью',
    'about.point6': 'Оформление по договору с самозанятым (по законам РФ)',
    'certs.c1': 'Платформа',
    'certs.c2': 'ЗиУП — зарплата и кадры',
    'certs.c3': 'Бухгалтерия',
    'certs.c4': 'Управление торговлей',
    'services.kicker': 'Услуги',
    'services.title': 'Три направления — полный цикл работы с 1С',
    'services.subtitle': 'Беру на себя всё: от постановки задачи до обновлений и быстрой поддержки.',
    'services.s1.title': 'Разработка',
    'services.s1.text': 'Новые конфигурации, доработка типовых, отчёты и интеграции любой сложности.',
    'services.s1.l1': 'Доработка типовых: БП, УТ, ЗиУП, ERP',
    'services.s1.l2': 'Отчёты и СКД любой сложности',
    'services.s1.l3': 'Интеграции: REST, SOAP, обмены',
    'services.s1.l4': 'Расширения конфигураций',
    'services.s2.title': 'Сопровождение',
    'services.s2.text': 'Регулярное обслуживание баз, чтобы всё работало стабильно и предсказуемо.',
    'services.s2.l1': 'Обновления конфигураций и платформы',
    'services.s2.l2': 'Резервное копирование и контроль',
    'services.s2.l3': 'Регламентные операции и закрытие месяца',
    'services.s2.l4': 'Аудит и оптимизация производительности',
    'services.s3.title': 'Поддержка',
    'services.s3.text': 'Оперативная помощь, когда что-то идёт не так: консультации, ошибки, аварии.',
    'services.s3.l1': 'Консультации пользователей',
    'services.s3.l2': 'Исправление ошибок и аварий',
    'services.s3.l3': 'Удалённое подключение к вашей базе',
    'services.s3.l4': 'Ответ в течение 1 часа (SLA)',
    'skills.kicker': 'Навыки',
    'skills.title': 'Стек и инструменты',
    'skills.s1': '1С:Предприятие 8.3 (БП, УТ, ЗиУП, ERP)',
    'skills.s2': 'СКД, отчёты, управляемые формы',
    'skills.s3': 'БСП, расширения, библиотеки',
    'skills.s4': 'HTTP-сервисы, REST/SOAP, обмены',
    'skills.s5': 'SQL, PostgreSQL, MS SQL',
    'skills.s6': 'Веб-клиент, HTML/JS внутри 1С',
    'process.kicker': 'Процесс',
    'process.title': 'Как проходит работа',
    'process.s1t': 'Заявка',
    'process.s1d': 'Вы описываете задачу боту @serv_1c_bot или по почте.',
    'process.s2t': 'Оценка',
    'process.s2d': 'Анализирую задачу и фиксирую срок и стоимость.',
    'process.s3t': 'Реализация',
    'process.s3d': 'Разрабатываю и тестирую на копии вашей базы.',
    'process.s4t': 'Сдача и поддержка',
    'process.s4d': 'Внедряю, обучаю пользователей и остаюсь на связи.',
    'faq.kicker': 'FAQ',
    'faq.title': 'Частые вопросы',
    'faq.q1': 'Сколько стоят услуги?',
    'faq.a1': 'Зависит от задачи: разработка — по фиксированной оценке, сопровождение — по месячному тарифу. Напишите боту — пришлю оценку в течение часа.',
    'faq.q2': 'Работаете ли удалённо?',
    'faq.a2': 'Да, подключаюсь удалённо по защищённому каналу. Это стандартный формат для 90% задач — быстро и безопасно.',
    'faq.q3': 'С какими конфигурациями работаете?',
    'faq.a3': 'Типовые — Бухгалтерия, Управление торговлей, ЗиУП, ERP, Документооборот, а также самописные конфигурации и доработки.',
    'faq.q4': 'Как быстро приступаете к задаче?',
    'faq.a4': 'Критичные ошибки — в тот же день, обычные задачи — в течение 1–3 рабочих дней после оценки.',
    'faq.q5': 'Что с гарантией?',
    'faq.a5': 'На доработки — гарантия 3 месяца. На сопровождение — SLA с фиксированным временем реакции.',
    'faq.q6': 'Как оформляется сотрудничество?',
    'faq.a6': 'Работаю официально как самозанятый по законам РФ: заключаем договор, выставляю чеки через приложение "Мой налог". Компании законно учитывают расходы, а вы получаете полный пакет закрывающих документов.',
    'contact.kicker': 'Контакты',
    'contact.title': 'Начнём работать?',
    'contact.text': 'Напишите боту — он соберёт детали задачи и передаст мне. Отвечаю в течение часа в рабочее время.',
    'contact.botBtn': 'Написать в Telegram',
    'contact.emailTitle': 'Email',
    'contact.emailText': 'Для подробных ТЗ и документов',
    'contact.phoneTitle': 'Телефон',
    'contact.phoneText': 'Для срочных вопросов',
    'contact.waTitle': 'WhatsApp',
    'contact.waText': 'Для зарубежных клиентов',
    'footer.text': 'Сертифицированный программист 1С · Разработка, сопровождение и поддержка',
    'footer.disclaimer1': '"1С" и "1С:Предприятие" — товарные знаки ',
    'footer.disclaimerLink': 'фирмы "1С"',
    'footer.disclaimer2': '. Сайт не является официальным ресурсом 1С.',
    'misc.palette': 'Цвет темы',
    'misc.paletteToggle': 'Показать выбор цвета',
    'misc.theme': 'Переключить тему',
    'misc.menu': 'Меню',
    'misc.top': 'Наверх',
    title: 'Программист 1С — разработка, сопровождение и поддержка',
    desc: 'Сертифицированный программист 1С. Разработка, доработка, сопровождение и поддержка конфигураций 1С:Предприятие 8.3. Работа на русском и английском. Напишите боту @serv_1c_bot.',
    typed: ['бизнес-процессы', 'отчёты и СКД', 'интеграции и обмены', 'типовые конфигурации', 'управленческий учёт']
  },

  en: {
    'logo.text': '1C Developer',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.skills': 'Skills',
    'nav.process': 'Process',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'nav.cta': 'Write to Telegram',
    'hero.badge': 'Certified 1C specialist',
    'hero.t1': 'Development, maintenance',
    'hero.t2': 'and support of',
    'hero.typedPrefix': 'I automate:',
    'hero.text': 'I develop, customize and maintain "1C:Enterprise 8.3" configurations — from small fixes to full business automation. Working in Russian and English.',
    'hero.ctaBot': 'Write to Telegram',
    'hero.ctaServices': 'Services & pricing',
    'stat.1': 'years with 1C',
    'stat.2': 'completed tasks',
    'stat.3': 'hours of maintenance',
    'stat.4': 'response to requests',
    'code.title': 'Function',
    'code.tag': '1C:Enterprise 8.3',
    'code.body': '<span class="c-kw">Function</span> DeleteElements(TS, Status)<br><br>    Count = TS.<span class="c-fn">Count</span>();<br>    <span class="c-kw">For</span> ReverseIndex = 1 <span class="c-kw">to</span> Count <span class="c-kw">Do</span><br>        ElementTS = TS[Count - ReverseIndex];<br>        <span class="c-kw">If</span> ElementTS.Status = Status <span class="c-kw">Then</span><br>            TS.<span class="c-fn">Delete</span>(ElementTS);<br>        <span class="c-kw">EndIf</span>;<br>    <span class="c-kw">EndDo</span>;<br><br>    <span class="c-kw">Return</span> TS;<br><span class="c-kw">EndFunction</span>',
    'chip.1': '"1C:Specialist" × 4 certificates',
    'chip.2': 'RU / EN · 1h SLA',
    'about.kicker': 'About',
    'about.title': 'Certified developer working in two languages',
    'about.p1': 'I develop, maintain and support "1C:Enterprise 8.3" configurations — from standard solutions to complex integrations. I hold four "1C:Specialist" certificates — Platform, Payroll & HR, Accounting and Trade Management — and have proven experience implementing and customizing accounting systems.',
    'about.p2': 'I work with clients from Russia and abroad: fluent documentation, correspondence and calls in both Russian and English. I love clean code, scheduled operations and predictable results.',
    'about.point1': 'Higher education: "Applied Informatics (Economics)", Ural Federal University',
    'about.point2': 'Four "1C:Specialist" certificates',
    'about.point3': 'Fluent in Russian & English',
    'about.point4': 'Modern stack: BSP, extensions, Git',
    'about.point5': 'SLA-based maintenance with reporting',
    'about.point6': 'Official contract under Russian law (self-employed)',
    'certs.c1': 'Platform',
    'certs.c2': 'Payroll & HR',
    'certs.c3': 'Accounting',
    'certs.c4': 'Trade Management',
    'services.kicker': 'Services',
    'services.title': 'Three areas — the full 1C lifecycle',
    'services.subtitle': 'I handle everything: from task definition to updates and fast support.',
    'services.s1.title': 'Development',
    'services.s1.text': 'New configurations, customization of standard ones, reports and integrations of any complexity.',
    'services.s1.l1': 'Standard configs: Accounting, Trade, Payroll, ERP',
    'services.s1.l2': 'Reports & data composition of any complexity',
    'services.s1.l3': 'Integrations: REST, SOAP, exchanges',
    'services.s1.l4': 'Configuration extensions',
    'services.s2.title': 'Maintenance',
    'services.s2.text': 'Regular database servicing so everything runs stable and predictably.',
    'services.s2.l1': 'Configuration & platform updates',
    'services.s2.l2': 'Backups & monitoring',
    'services.s2.l3': 'Scheduled operations & period closing',
    'services.s2.l4': 'Performance audit & tuning',
    'services.s3.title': 'Support',
    'services.s3.text': 'Fast help when something goes wrong: consulting, bugs, incidents.',
    'services.s3.l1': 'User consulting',
    'services.s3.l2': 'Bug fixing & incident response',
    'services.s3.l3': 'Remote access to your database',
    'services.s3.l4': '1-hour SLA response',
    'skills.kicker': 'Skills',
    'skills.title': 'Stack & tools',
    'skills.s1': '1C:Enterprise 8.3 (Accounting, Trade, Payroll, ERP)',
    'skills.s2': 'ACS, reports, managed forms',
    'skills.s3': 'BSP, extensions, libraries',
    'skills.s4': 'HTTP services, REST/SOAP, exchanges',
    'skills.s5': 'SQL, PostgreSQL, MS SQL',
    'skills.s6': 'Web client, HTML/JS inside 1C',
    'process.kicker': 'Process',
    'process.title': 'How it works',
    'process.s1t': 'Request',
    'process.s1d': 'You describe your task to @serv_1c_bot or by email.',
    'process.s2t': 'Assessment',
    'process.s2d': 'I analyze the task and fix the scope and price.',
    'process.s3t': 'Implementation',
    'process.s3d': 'I build and test on a copy of your database.',
    'process.s4t': 'Delivery & support',
    'process.s4d': 'Deploy, train users, and stay in touch.',
    'faq.kicker': 'FAQ',
    'faq.title': 'Frequently asked questions',
    'faq.q1': 'How much do your services cost?',
    'faq.a1': 'It depends on the task: development is priced as a fixed estimate, maintenance is a monthly plan. Write to the bot and get an estimate within an hour.',
    'faq.q2': 'Do you work remotely?',
    'faq.a2': 'Yes, I connect remotely over a secure channel. It is the standard format for 90% of tasks — fast and safe.',
    'faq.q3': 'Which configurations do you work with?',
    'faq.a3': 'Standard ones — Accounting, Trade Management, Payroll, ERP, Document Management — as well as custom configurations and modifications.',
    'faq.q4': 'How fast do you start a task?',
    'faq.a4': 'Critical errors — same day; regular tasks — within 1–3 business days after assessment.',
    'faq.q5': 'What about warranty?',
    'faq.a5': 'Customizations come with a 3-month warranty. Maintenance includes SLA with fixed response times.',
    'faq.q6': 'How is cooperation formalized?',
    'faq.a6': 'I work officially as a self-employed professional under Russian law: we sign a contract and I issue official receipts via the "My Tax" app. Companies can legally account for the expenses, and you get a full package of closing documents.',
    'contact.kicker': 'Contact',
    'contact.title': "Let's get started?",
    'contact.text': 'Write to the bot — it collects the task details and passes them to me. I reply within an hour during business hours.',
    'contact.botBtn': 'Write to Telegram',
    'contact.emailTitle': 'Email',
    'contact.emailText': 'For detailed specs & documents',
    'contact.phoneTitle': 'Phone',
    'contact.phoneText': 'For urgent matters',
    'contact.waTitle': 'WhatsApp',
    'contact.waText': 'For international clients',
    'footer.text': 'Certified 1C developer · Development, maintenance and support',
    'footer.disclaimer1': '"1C" and "1C:Enterprise" are trademarks of ',
    'footer.disclaimerLink': '"1C" Company',
    'footer.disclaimer2': '. This site is not an official 1C resource.',
    'misc.palette': 'Theme color',
    'misc.paletteToggle': 'Show color picker',
    'misc.theme': 'Toggle theme',
    'misc.menu': 'Menu',
    'misc.top': 'Back to top',
    title: '1C Developer — Development, Maintenance & Support',
    desc: 'Certified 1C developer. Development, customization, maintenance and support of 1C:Enterprise 8.3. Working in Russian and English. Write to the bot @serv_1c_bot.',
    typed: ['business processes', 'reports & ACS', 'integrations', 'standard configs', 'management accounting']
  }
};

const $ = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));

/* ---------- Язык ---------- */
function getInitialLang() {
  const stored = localStorage.getItem('lang');
  if (stored === 'ru' || stored === 'en') return stored;
  const nav = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
  return nav.startsWith('ru') ? 'ru' : 'en';
}

function setLang(lang) {
  const dict = I18N[lang];
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(el => { el.textContent = dict[el.dataset.i18n] ?? el.textContent; });
  $$('[data-i18n-html]').forEach(el => { el.innerHTML = dict[el.dataset.i18nHtml] ?? el.innerHTML; });
  $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', dict[el.dataset.i18nAria] ?? ''); });
  document.title = dict.title;
  const meta = $('meta[name="description"]');
  if (meta) meta.setAttribute('content', dict.desc);
  const og = $('meta[property="og:description"]');
  if (og) og.setAttribute('content', dict.desc);
  $$('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  localStorage.setItem('lang', lang);
  updateContacts(lang);
  startTyping(dict.typed);
}

/* ---------- Тема (светлая/тёмная) ---------- */
function getInitialTheme() {
  const stored = localStorage.getItem('theme');
  if (stored === 'dark' || stored === 'light') return stored;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('theme', theme);
}

/* ---------- Акцентный цвет ---------- */
const PALETTES = ['blue', 'yellow', 'red', 'green', 'violet'];
function getInitialColor() {
  const stored = localStorage.getItem('color');
  return PALETTES.includes(stored) ? stored : 'blue';
}
function setColor(color) {
  document.documentElement.dataset.color = color;
  localStorage.setItem('color', color);
  $$('.swatch').forEach(s => s.classList.toggle('active', s.dataset.swatch === color));
}

/* ---------- Контакты из CONFIG ---------- */
function applyConfig() {
  const botUrl = 'https://t.me/' + CONFIG.bot;
  $$('a[href*="t.me/serv_1c_bot"]').forEach(a => a.setAttribute('href', botUrl));
  const emailEl = $('#contact-email');
  if (emailEl) { emailEl.href = 'mailto:' + CONFIG.email; const v = $('#email-value'); if (v) v.textContent = CONFIG.email; }
  const wa = $('#contact-whatsapp');
  if (wa) wa.setAttribute('href', CONFIG.whatsapp);
}

function updateContacts(lang) {
  const phone = lang === 'ru' ? CONFIG.phoneRu : CONFIG.phoneEn;
  const phoneEl = $('#contact-phone');
  if (phoneEl) {
    phoneEl.href = 'tel:' + phone.href;
    const v = $('#phone-value');
    if (v) v.textContent = phone.label;
  }
  const wa = $('#contact-whatsapp');
  if (wa) wa.hidden = lang !== 'en';
}

/* ---------- Печатающийся текст ---------- */
let typeTimer = null;
function startTyping(phrases) {
  const el = $('#typed');
  if (!el) return;
  clearInterval(typeTimer);
  let i = 0, j = 0, deleting = false;
  function tick() {
    const word = phrases[i % phrases.length];
    if (!deleting) {
      j++;
      el.textContent = word.slice(0, j);
      if (j === word.length) { deleting = true; typeTimer = setTimeout(tick, 1900); return; }
      typeTimer = setTimeout(tick, 70);
    } else {
      j--;
      el.textContent = word.slice(0, j);
      if (j === 0) { deleting = false; i++; typeTimer = setTimeout(tick, 350); return; }
      typeTimer = setTimeout(tick, 38);
    }
  }
  tick();
}

/* ---------- Появление при скролле ---------- */
function initReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visible');
      $$('.bar-fill', e.target).forEach(b => {
        if (b.classList.contains('counted')) return;
        b.classList.add('counted');
        b.style.width = b.dataset.level + '%';
      });
      $$('[data-count]', e.target).forEach(c => {
        if (c.classList.contains('counted')) return;
        c.classList.add('counted');
        animateCount(c);
      });
      observer.unobserve(e.target);
    });
  }, { threshold: 0.18 });
  $$('.reveal').forEach(el => observer.observe(el));
}

function animateCount(el) {
  const target = parseInt(el.dataset.count, 10) || 0;
  const dur = 1400;
  const start = performance.now();
  function frame(now) {
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased).toLocaleString('ru-RU');
    if (p < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ---------- FAQ ---------- */
function initFaq() {
  $$('.faq-item').forEach(item => {
    const q = $('.faq-q', item), a = $('.faq-a', item);
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      $$('.faq-item.open').forEach(o => {
        o.classList.remove('open');
        $('.faq-a', o).style.maxHeight = null;
        $('.faq-q', o).setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ---------- UI ---------- */
function initUi() {
  const nav = $('#nav'), burger = $('#burger'), links = $('#navLinks');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
    $('#toTop').classList.toggle('show', window.scrollY > 600);
  }, { passive: true });

  burger.addEventListener('click', () => {
    links.classList.toggle('open');
    document.body.style.overflow = links.classList.contains('open') ? 'hidden' : '';
  });
  $$('.nav-links a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open');
    document.body.style.overflow = '';
  }));

  $('#themeBtn').addEventListener('click', () => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  });

  $$('.lang-btn').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  const pop = $('#palettePop');
  const trigger = $('#paletteTrigger');
  const triggerLabels = () => document.documentElement.lang === 'ru'
    ? { show: 'Показать выбор цвета', hide: 'Скрыть выбор цвета' }
    : { show: 'Show color picker', hide: 'Hide color picker' };
  const hidePalette = () => {
    cancelPaletteHide();
    pop.hidden = true;
    document.documentElement.dataset.color = getInitialColor();
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-label', triggerLabels().show);
  };
  const showPalette = () => {
    cancelPaletteHide();
    pop.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    trigger.setAttribute('aria-label', triggerLabels().hide);
  };
  let paletteTimer = null;
  const cancelPaletteHide = () => {
    if (paletteTimer) { clearTimeout(paletteTimer); paletteTimer = null; }
  };
  const schedulePaletteHide = () => {
    cancelPaletteHide();
    paletteTimer = setTimeout(() => { paletteTimer = null; hidePalette(); }, 3000);
  };
  const paletteBox = $('#palette');
  paletteBox.addEventListener('mouseenter', cancelPaletteHide);
  paletteBox.addEventListener('mouseleave', schedulePaletteHide);
  trigger.addEventListener('click', () => {
    pop.hidden ? showPalette() : hidePalette();
  });
  document.addEventListener('click', e => {
    if (!pop.hidden && !e.target.closest('#palette, #paletteTrigger')) hidePalette();
  });
  $$('.swatch').forEach(s => {
    s.addEventListener('mouseenter', () => {
      document.documentElement.dataset.color = s.dataset.swatch;
    });
    s.addEventListener('click', () => {
      setColor(s.dataset.swatch);
      hidePalette();
    });
  });

  $('#toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------- Инициализация ---------- */
document.addEventListener('DOMContentLoaded', () => {
  $('#year').textContent = new Date().getFullYear();
  setTheme(getInitialTheme());
  setColor(getInitialColor());
  setLang(getInitialLang());
  applyConfig();
  initUi();
  initFaq();
  initReveal();
  $$('.bar-fill').forEach(b => {
    if (b.closest('.reveal') && !b.closest('.reveal').classList.contains('visible')) return;
    b.style.width = b.dataset.level + '%';
  });
});
