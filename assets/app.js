/* مسار — app.js */
(function () {
  'use strict';
  var K = 'masar.v1';
  var view = document.getElementById('view');
  var barTitle = document.getElementById('barTitle');
  var barSub = document.getElementById('barSub');
  var backBtn = document.getElementById('backBtn');

  function DEF() {
    return {
      v: 1,
      profile: { name: '', email: '', phone: '', city: '', country: 'مصر', dob: '', citizenship: 'مصري' },
      education: { school: '', diploma: 'American Diploma', grad: '2026', gpa: '', scale: '4.0', uni: '', uniStart: '', term2: '' },
      tests: { est: '', sat: '', act: '', engType: '', engScore: '', engDate: '' },
      activities: [
        { t: 'تطبيق راسخ', role: 'مطوّر', org: 'مشروع شخصي', desc: '', hours: '', weeks: '' },
        { t: 'تطبيق سكينة', role: 'مطوّر', org: 'مشروع شخصي', desc: '', hours: '', weeks: '' },
        { t: 'تطبيق نغم', role: 'مطوّر', org: 'مشروع شخصي', desc: '', hours: '', weeks: '' },
        { t: 'NASA Space Apps Cairo', role: 'مشارك', org: 'NASA / Cairo', desc: '', hours: '', weeks: '' }
      ],
      awards: [], service: [], work: [],
      essays: { common: { prompt: 1, text: '', status: 'todo' }, supp: {} },
      plan: {}, recs: [], docs: {}, notes: ''
    };
  }

  var S = load();
  function load() {
    try { var raw = localStorage.getItem(K); if (!raw) return DEF(); var o = JSON.parse(raw); return merge(DEF(), o); }
    catch (e) { return DEF(); }
  }
  function merge(a, b) {
    if (!b || typeof b !== 'object') return a;
    Object.keys(b).forEach(function (k) {
      if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object' && !Array.isArray(a[k])) a[k] = merge(a[k], b[k]);
      else a[k] = b[k];
    });
    return a;
  }
  var saveT;
  function save() {
    clearTimeout(saveT);
    saveT = setTimeout(function () {
      try { localStorage.setItem(K, JSON.stringify(S)); } catch (e) { toast('مش قادر أحفظ'); }
    }, 250);
  }
  function saveNow() { try { localStorage.setItem(K, JSON.stringify(S)); } catch (e) {} }


  var SVG = {
    pin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>',
    alert: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9.5 17H2.5z"/><path d="M12 9v5M12 17.2v.2"/></svg>',
    stop: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 12h8"/></svg>',
    pen: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4l10-10-4-4L4 16z"/><path d="M13.5 6.5 17.5 10.5"/></svg>',
    chart: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>'
  };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function today() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function parseD(s) { var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function days(s) { return Math.round((parseD(s) - today()) / 86400000); }
  var MN = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var WD = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  function arDate(s, withDay) { var d = parseD(s); return (withDay ? WD[d.getDay()] + ' ' : '') + d.getDate() + ' ' + MN[d.getMonth()]; }
  function dlText(s) { var n = days(s); if (n < 0) return { t: 'فات', c: 'done' }; if (n === 0) return { t: 'النهاردة', c: 'urgent' }; if (n === 1) return { t: 'بكرة', c: 'urgent' }; if (n <= 7) return { t: n + ' أيام', c: 'urgent' }; if (n <= 21) return { t: n + ' يوم', c: 'soon' }; return { t: n + ' يوم', c: '' }; }

  var toastT;
  function toast(m) { var t = document.getElementById('toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 1900); }

  /* ---------- progress ---------- */
  function planDone() { return PLAN.filter(function (p) { return S.plan[p.id]; }).length; }
  function essaysDone() {
    var n = 0, total = 2;
    if (S.essays.common.text.trim().length > 400) n++;
    if (actFilled() >= 3) n++;
    return Math.round(n / total * 100);
  }
  function actFilled() { return S.activities.filter(function (a) { return a.desc && a.desc.trim().length > 10; }).length; }
  function docsDone() { return DOCS.filter(function (d) { return S.docs[d.id]; }).length; }
  function overall() {
    var p = Math.round(planDone() / PLAN.length * 55);
    var e = Math.round((S.essays.common.text.trim().length > 400 ? 1 : 0) * 15);
    var a = Math.round(Math.min(actFilled() / 3, 1) * 12);
    var d = Math.round(docsDone() / DOCS.length * 18);
    return Math.min(100, p + e + a + d);
  }

  /* ---------- router ---------- */
  var TITLES = { home: ['مسار', 'التقديم للجامعات الأمريكية — خريف 2027'], plan: ['الخطة', 'من النهاردة لحد آخر موعد'], schools: ['الجامعات', 'كل رقم من الصفحة الرسمية'], chances: ['تقديري', 'مقارنة بأرقام منشورة — مش نسبة شخصية'], profile: ['ملفي', 'البيانات والأنشطة والجوائز'], write: ['الكتابة', 'المقال والمسودات'], docs: ['المستندات', 'التوصيات والورق والفلوس'], advice: ['نصيحة صادقة', 'مبني على ملفك أنت'], essay: ['المقال', ''], school: ['', ''] };

  function route() {
    var h = (location.hash || '#/home').replace(/^#\/?/, '');
    var parts = h.split('/');
    var page = parts[0] || 'home';
    var id = parts[1] || '';
    setTabs(page);
    backBtn.hidden = !(page === 'school' || page === 'essay' || page === 'advice');
    var t = TITLES[page] || TITLES.home;
    barTitle.textContent = t[0]; barSub.textContent = t[1];
    window.scrollTo(0, 0);
    if (page === 'home') home();
    else if (page === 'plan') plan();
    else if (page === 'schools') schools();
    else if (page === 'chances') chances();
    else if (page === 'school') schoolDetail(id);
    else if (page === 'profile') profile();
    else if (page === 'write') write();
    else if (page === 'essay') essay(id);
    else if (page === 'docs') docs();
    else if (page === 'advice') advice();
  }
  function setTabs(page) {
    var map = { home:'home', plan:'plan', schools:'schools', school:'schools', chances:'chances', profile:'profile', write:'write', essay:'write', docs:'docs', advice:'home' };
    var want = map[page] || 'home';
    var links = document.querySelectorAll('.tabbar a');
    for (var i = 0; i < links.length; i++) {
      var on = links[i].getAttribute('data-tab') === want;
      links[i].classList.toggle('on', on);
      links[i].setAttribute('aria-current', on ? 'page' : 'false');
    }
  }
  window.addEventListener('pageshow', function () { setTabs((location.hash || '#/home').replace(/^#\/?/, '').split('/')[0] || 'home'); });
  window.addEventListener('hashchange', route);
  backBtn.addEventListener('click', function () { history.length > 1 ? history.back() : (location.hash = '#/home'); });

  /* ---------- home ---------- */
  function nextDeadlines() {
    return SCHOOLS.filter(function (s) { return s.status !== 'blocked' && days(s.dl) >= 0; }).sort(function (a, b) { return parseD(a.dl) - parseD(b.dl); });
  }
  function nextSteps(n) {
    var out = [];
    PLAN.forEach(function (p) { if (!S.plan[p.id] && days(p.date) >= -3) out.push(p); });
    return out.slice(0, n);
  }
  function home() {
    var nd = nextDeadlines();
    var first = nd[0];
    var p = overall();
    var h = '';
    if (first) {
      var d = dlText(first.dl);
      h += '<section class="hero"><h2>أقرب موعد تقديم</h2>' +
        '<div class="row between" style="align-items:flex-end">' +
        '<div><div class="num">' + (days(first.dl) <= 0 ? 'اليوم' : days(first.dl) + '<small>يوم</small>') + '</div>' +
        '<div class="what">' + esc(first.ar) + ' — ' + arDate(first.dl, true) + '</div></div>' +
        '<div style="text-align:center"><div class="ring" style="--p:' + p + '"><i>' + p + '%</i></div><div class="ringcap">إنجاز ملفك</div></div></div>' +
        '<div class="foot">' + SVG.pin + ' ' + esc(first.dlNote) + '</div></section>';
    }
    h += '<div class="stats">' +
      '<div class="stat"><b>' + nd.length + '</b><span>جامعة لسه ينفع تقدم لها</span></div>' +
      '<div class="stat"><b>' + planDone() + '/' + PLAN.length + '</b><span>خطوة خلصت</span></div>' +
      '<div class="stat"><b>' + actFilled() + '</b><span>نشاط مكتوب</span></div>' +
      '<div class="stat"><b>' + docsDone() + '/' + DOCS.length + '</b><span>مستند جاهز</span></div>' +
    '</div>';

    h += '<div class="sec"><div class="sec-h"><h2>الخطوة الجاية</h2><a class="hint" href="#/plan">الخطة كلها ←</a></div>';
    var st = nextSteps(3);
    if (!st.length) h += '<div class="empty">خلصت كل خطوات الخطة 👏</div>';
    st.forEach(function (s) {
      h += '<div class="step" data-act="toggle" data-id="' + s.id + '"><div class="cb">' + tick() + '</div><div class="grow"><div class="st">' + esc(s.t) + '</div><div class="sd">' + esc(s.d) + '</div><div class="row" style="gap:6px;margin-top:7px"><span class="tag info">' + arDate(s.date) + '</span><span class="tag gray">' + esc(s.tag) + '</span></div></div></div>';
    });
    h += '</div>';

    h += '<div class="sec"><div class="notice ' + (CSSK() ? 'warn' : 'info') + '"><span class="ico">' + (CSSK() ? '⚠️' : 'ℹ️') + '</span><div><b>' + (CSSK() ? 'CSS Profile واقف لحد 15 يناير' : 'تذكير') + '</b><br>' + (CSSK() ? 'منصة College Board مقفولة بسبب مشكلة أمنية، وهتفتح 15 يناير على منصة جديدة والرسوم waived. College Board بتشجع الجامعات تدّي مرونة — ده طلب مش ضمان. اطلب تمديد مكتوب من مكتب المساعدة في أمهرست وجرينيل (موعدهم 15 يناير).' : 'مفيش حاجة بتضمن القبول. اللي بتعمله هنا: أقصى تحسين واقعي وتنظيم وتقديم في الوقت.') + '</div></div></div>';

    h += '<div class="sec"><div class="sec-h"><h2>نصيحة صادقة</h2><a class="hint" href="#/advice">اقرأ الكل ←</a></div>';
    ADVICE.slice(0, 2).forEach(function (a) { h += adviceCard(a); });
    h += '</div>';

    h += '<div class="sec"><a class="card" href="#/schools" style="display:block"><div class="row between"><div><b style="font-size:18px">الجامعات الـ12</b><div class="small muted" style="margin-top:3px">مواعيد ومتطلبات ولينك المصدر لكل واحدة</div></div><span style="font-size:22px;color:var(--faint)">‹</span></div></a></div>';
    view.innerHTML = h;
  }
  function CSSK() { return days('2027-01-15') > 0; }
  function tick() { return '<svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5"/></svg>'; }
  function adviceCard(a) {
    var cls = a.k === 'bad' ? 'bad' : a.k === 'warn' ? 'warn' : a.k === 'ok' ? 'info' : 'info';
    return '<div class="card" style="margin-bottom:10px"><div class="row" style="align-items:flex-start;gap:9px"><span class="tag ' + cls + '" style="flex:none">' + (a.k === 'bad' ? 'خطر' : a.k === 'warn' ? 'انتبه' : a.k === 'ok' ? 'قوة' : 'معلومة') + '</span><b class="grow" style="font-size:16px;line-height:1.5">' + esc(a.t) + '</b></div><p class="small muted" style="margin-top:8px;line-height:1.75">' + esc(a.d) + '</p></div>';
  }

  /* ---------- schools ---------- */
  var filter = 'all';
  function schools() {
    var list = SCHOOLS.slice().sort(function (a, b) { return parseD(a.dl) - parseD(b.dl); });
    var counts = { all: list.length, open: 0, check: 0, blocked: 0 };
    list.forEach(function (s) { counts[s.status]++; });
    var h = '<div class="chips">' +
      chip('all', 'الكل (' + counts.all + ')') + chip('open', 'متاح (' + counts.open + ')') + chip('check', 'بشرط (' + counts.check + ')') + chip('blocked', 'مقفول (' + counts.blocked + ')') + '</div>';
    h += '<div class="aibar" style="margin-bottom:14px"><div class="t">محتار تختار أنهي جامعات؟ برومبت جاهز فيه ملفك وقايمة الجامعات.</div><button data-act="ai" data-kind="chances">اسأل AI</button></div>';
    h += '<div class="notice info" style="margin:4px 0 14px"><span class="ico">✓</span><div>كل موعد ومعلومة هنا اتقرأ من الصفحة الرسمية للجامعة في <b>' + CHECKED + '</b>. اللي مش متأكد منه مكتوب عليه «محتاج تأكيد» — مش مخترع.</div></div>';
    var shown = list.filter(function (s) { return filter === 'all' || s.status === filter; });
    shown.forEach(function (s) { h += schoolCard(s); });
    h += '<div class="sec"><div class="sec-h"><h2>جامعات تانية تشوفها بنفسك</h2></div><div class="card"><p class="small muted" style="margin-bottom:10px">دول جامعات بتغطي الاحتياج الكامل، بس محتاج تتأكد من صفحتها بنفسك قبل ما تعتمد عليها:</p>' + QUICK_SCHOOLS.map(function (q) { return '<div class="item"><div class="grow small">' + esc(q.n) + '</div><a class="btn sm ghost" href="' + q.u + '" target="_blank" rel="noopener">الصفحة</a></div>'; }).join('') + '</div></div>';
    view.innerHTML = h;
  }
  function chip(k, t) { return '<button class="chip' + (filter === k ? ' on' : '') + '" data-act="filter" data-k="' + k + '">' + t + '</button>'; }
  function statusTag(s) {
    if (s.status === 'open') return '<span class="tag ok">متاح</span>';
    if (s.status === 'check') return '<span class="tag warn">بشرط / محتاج تأكيد</span>';
    return '<span class="tag bad">مقفول دلوقتي</span>';
  }
  function schoolCard(s) {
    var d = dlText(s.dl);
    var mc = s.status === 'open' ? '' : s.status === 'check' ? ' g' : ' r';
    return '<a class="school" href="#/school/' + s.id + '"><div class="top"><div class="mono' + mc + '">' + esc(s.en.charAt(0)) + '</div><div class="grow"><h3>' + esc(s.ar) + '</h3><div class="en">' + esc(s.en) + '</div></div>' +
      '<div class="dl ' + d.c + '"><b>' + (days(s.dl) < 0 ? '—' : days(s.dl) === 0 ? 'اليوم' : days(s.dl)) + '</b><span>' + (days(s.dl) < 0 ? 'فات' : 'يوم') + '</span></div></div>' +
      '<div class="meta">' + statusTag(s) + '<span class="tag gray">' + arDate(s.dl) + '</span><span class="tag gray">' + esc(s.tests.split('—')[0].trim()) + '</span></div>' +
      '<div class="line"><svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg><span>' + esc(s.place) + '</span></div>' +
      '</a>';
  }
  function schoolDetail(id) {
    var s = SCHOOLS.filter(function (x) { return x.id === id; })[0];
    if (!s) { location.hash = '#/schools'; return; }
    barTitle.textContent = s.ar; barSub.textContent = s.en;
    var d = dlText(s.dl);
    var mc2 = s.status === 'open' ? '' : s.status === 'check' ? ' g' : ' r';
    var h = '<div class="card"><div class="row between" style="align-items:flex-start"><div class="row" style="gap:12px"><div class="mono' + mc2 + '" style="width:52px;height:52px;font-size:22px">' + esc(s.en.charAt(0)) + '</div><div><h2 style="font-size:24px">' + esc(s.ar) + '</h2><div class="xs muted" style="direction:ltr;text-align:right">' + esc(s.en) + '</div></div>' + statusTag(s) + '</div>' +
      '<div class="divider"></div>' +
      '<div class="row between"><div><div class="xs muted">آخر موعد للتقديم</div><div style="font-family:var(--ff-d);font-weight:900;font-size:22px;margin-top:2px">' + arDate(s.dl, true) + '</div></div><div class="dl ' + d.c + '" style="min-width:70px"><b>' + (days(s.dl) < 0 ? '—' : days(s.dl)) + '</b><span>' + (days(s.dl) < 0 ? 'فات' : 'يوم فاضل') + '</span></div></div>' +
      '<p class="xs muted" style="margin-top:8px">' + esc(s.dlNote.replace('آخر موعد للتقديم','الموعد النهائي')) + '</p></div>';

    h += '<div class="card"><div class="notice ' + (s.status === 'open' ? 'info' : s.status === 'check' ? 'warn' : 'bad') + '"><span class="ico">' + (s.status === 'open' ? '✓' : s.status === 'check' ? '⚠️' : '✕') + '</span><div><b>ليه كده؟</b><br>' + esc(s.why) + '</div></div></div>';

    h += '<div class="card"><h3 style="font-size:18px;margin-bottom:12px">المتطلبات</h3>' + kv('الاختبارات', s.tests) + kv('اختبار الإنجليزي', s.eng) + kv('رسوم التقديم', s.fee) + kv('التوصيات', s.recs) + kv('المساعدة المالية', (s.aid ? arDate(s.aid, true) + ' — ' : '') + s.aidNote) + '</div>';

    h += '<div class="card"><h3 style="font-size:18px;margin-bottom:10px">حاجات مهمة</h3><ul class="small" style="line-height:1.9;color:var(--ink2)">' + s.extra.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul></div>';

    h += '<div class="card"><h3 style="font-size:18px;margin-bottom:10px">المصدر الرسمي</h3>' + s.src.map(function (x) { return '<div class="item"><div class="grow small">' + esc(x.t) + '</div><a class="btn sm ghost" href="' + x.u + '" target="_blank" rel="noopener">افتح</a></div>'; }).join('') + '<p class="xs muted" style="margin-top:10px">آخر تحقق: ' + CHECKED + '</p></div>';

    h += '<div class="aibar" style="margin-top:12px"><div class="t">عايز رأي في فرصك في ' + esc(s.ar) + ' وإيه اللي تصلحه؟</div><button data-act="ai" data-kind="school" data-id="' + s.id + '">اسأل AI</button></div>';
    h += '<div class="card" style="margin-top:12px"><h3 style="font-size:18px;margin-bottom:10px">حالة طلبك</h3>' + appStatus(s.id) + schoolChecks(s.id) + '</div>';
    view.innerHTML = h;
  }
  var SCHECK = [['app','الطلب اتبعت'],['fee','الرسوم/الإعفاء'],['recs','التوصيات'],['eng','اختبار الإنجليزي'],['aid','ملف المساعدة']];
  function schoolChecks(id) {
    var st = (S.schools && S.schools[id]) || {};
    var ck = st.ck || {};
    return '<div class="divider"></div><div class="xs muted" style="margin-bottom:8px">تشيك ليست الجامعة دي</div>' +
      SCHECK.map(function (x) {
        var on = !!ck[x[0]];
        return '<div class="instep" data-act="scheck" data-id="' + id + '" data-k="' + x[0] + '"><span class="pillnum">' + (on ? '✓' : '○') + '</span><span class="grow small" style="' + (on ? 'color:var(--muted);text-decoration:line-through' : '') + '">' + x[1] + '</span></div>';
      }).join('');
  }
  function kv(k, v) { return '<div style="padding:11px 0;border-bottom:1px solid var(--line)"><div class="xs muted">' + esc(k) + '</div><div class="small" style="margin-top:3px;line-height:1.7">' + esc(v) + '</div></div>'; }
  function appStatus(id) {
    var st = (S.schools && S.schools[id]) || {};
    var opts = [['none', 'مش مقرر'], ['plan', 'هقدم'], ['sent', 'اتقدم'], ['skip', 'مش هقدم']];
    return '<div class="chips" style="padding-bottom:0">' + opts.map(function (o) { return '<button class="chip' + ((st.state || 'none') === o[0] ? ' on' : '') + '" data-act="appstate" data-id="' + id + '" data-k="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>';
  }


  /* ---------- chances ---------- */
  function r1(x) { return Math.round(x * 10) / 10; }
  function profileReady() {
    var gpa = parseFloat((S.education || {}).gpa);
    var uni = (S.education || {}).uni;
    var acts = (S.activities || []).filter(function (a) { return a.desc && a.desc.trim().length > 10; }).length;
    return { ok: (!isNaN(gpa) && gpa > 0 && !!uni && acts >= 1), gpa: gpa, uni: !!uni, acts: acts };
  }
  function missingList() {
    var m = [], p = profileReady();
    if (!p.gpa) m.push('GPA');
    if (!p.uni) m.push('الجامعة الحالية');
    if (p.acts < 1) m.push('نشاط واحد بوصف');
    return m;
  }
  function rangeOf(s) {
    var st = (window.STATS || {})[s.id] || {};
    var hasTest = (S.tests && (S.tests.sat || S.tests.act));
    var testReq = (s.id === 'harvard' || s.id === 'yale' || s.id === 'brown' || s.id === 'dartmouth');
    if (testReq && !hasTest) {
      return { lo: 0, hi: 0, txt: '0%', cls: 'bad',
        f: 'الجامعة بتطلب SAT أو ACT إلزامي، ومفيش نتيجة في ملفك → 0%. أي معامل تاني مش هيفرق.' };
    }
    var intl = (st.intlApps && st.intlAdm) ? st.intlAdm / st.intlApps * 100 : null;
    var base, steps = [], v;
    if (intl != null) { base = intl; steps.push(r1(intl) + '% نسبة قبول الدوليين'); }
    else if (st.acc != null) { base = st.acc * 0.5; steps.push(r1(st.acc) + '% نسبة القبول الكلية × 0.5 (الدولي عادة أصعب)'); }
    else return { lo: null, hi: null, txt: 'مش متحقق', cls: 'gray', f: 'مفيش نسبة قبول منشورة نقدر نبني عليها.' };

    v = base;

    /* GPA factor — CDS C11 bands: 3.75+ is the top band */
    var gpa = parseFloat((S.education || {}).gpa);
    if (!isNaN(gpa) && gpa > 0) {
      if (gpa >= 3.75) { v *= 1.2; steps.push('GPA ' + gpa.toFixed(2) + ' في أعلى شريحة الـCDS (3.75+) × 1.2'); }
      else if (gpa >= 3.0) { v *= 1.0; steps.push('GPA ' + gpa.toFixed(2) + ' في الشريحة الوسطى × 1.0'); }
      else { v *= 0.8; steps.push('GPA ' + gpa.toFixed(2) + ' تحت 3.00 × 0.8'); }
    } else { steps.push('GPA مش متسجل في ملفك → مفيش معامل (×1.0)'); }

    /* test factor */
    if (hasTest) steps.push('عندك نتيجة اختبار → ×1.0');
    else steps.push('test-optional ومن غير نتيجة → ×1.0 (مش عقوبة)');

    /* aid factor */
    if (st.needBlind) steps.push('need-blind للدوليين × 1.0');
    else { v *= 0.6; steps.push('need-aware + منحة كاملة × 0.6'); }

    /* activities factor */
    var acts = (S.activities || []).filter(function (a) { return a.desc && a.desc.trim().length > 10; }).length;
    var awards = (S.awards || []).filter(function (a) { return a.t; }).length;
    if (!acts && !awards) { v *= 0.8; steps.push('مفيش أنشطة أو جوائز مسجّلة × 0.8'); }
    else steps.push('أنشطة مسجّلة (' + acts + ') × 1.0');

    var lo = v, hi = v * 1.5;
    var i = hi < 5 ? 0 : hi < 12 ? 1 : 2;
    var names = ['منخفض جداً', 'منخفض', 'ممكن'], clss = ['bad', 'warn', 'info'];
    return {
      lo: r1(lo), hi: r1(hi), txt: r1(lo) + '% – ' + r1(hi) + '%',
      i: i, t: names[i], cls: clss[i],
      f: steps.join(' × ') + ' = ' + r1(lo) + '% → المدى ' + r1(lo) + '%–' + r1(hi) + '% (الناتج × 1.5)'
    };
  }
  function bandOf(s) {
    var st = (window.STATS || {})[s.id] || {};
    if (s.status === 'blocked') return { i: -1, t: 'مقفول دلوقتي', cls: 'bad', why: s.why };
    if (!profileReady().ok) return { i: 0, t: 'لسه محسوبة', cls: 'gray', why: 'كمّل ملفك عشان نحسب نسبتك الشخصية.' };
    var r = rangeOf(s);
    var notes = [];
    if (r.lo == null) notes.push('مفيش رقم منشور نقدر نبني عليه.');
    if (st.needBlind) notes.push('need-blind للدوليين: طلب المساعدة مش بيقلل فرصك — بس الأماكن قليلة.');
    else notes.push('need-aware: طلب مساعدة كاملة بيقلل فرصك مقارنة بطلبة مش طالبين.');
    var hasTest = (S.tests && (S.tests.sat || S.tests.act));
    if (!hasTest && !(s.id === 'harvard' || s.id === 'yale' || s.id === 'brown' || s.id === 'dartmouth')) notes.push('بتقبل من غير SAT/ACT — فمفيش اختبار بيشتغل لصالحك.');
    var gpa = parseFloat((S.education || {}).gpa);
    if (gpa >= 3.8) notes.push('GPA ' + gpa.toFixed(2) + ' أقوى حاجة في ملفك.');
    if (s.id === 'williams' || s.id === 'pomona' || s.id === 'princeton') notes.push('لسه لازم تأكد إنك first-year مش transfer.');
    if (s.id === 'reed' || s.id === 'carleton' || s.id === 'swarthmore') notes.push('المساعدة للtransfer الدولي محدودة أو مقفولة — دي العقبة الأكبر.');
    if (s.id === 'amherst') notes.push('أمهرست أقرب حاجة لملفك: need-blind + تغطية كاملة + بتقبل طالب جديد.');
    return { i: r.i == null ? 0 : r.i, t: r.t || 'منخفض جداً', cls: r.cls || 'bad', why: notes.join(' ') };
  }
  function chances() {
    var list = SCHOOLS.slice().sort(function (a, b) {
      var A = bandOf(a), B = bandOf(b);
      if ((A.i < 0) !== (B.i < 0)) return A.i < 0 ? 1 : -1;
      if (A.i !== B.i) return B.i - A.i;
      return parseD(a.dl) - parseD(b.dl);
    });
    var pr = S.profile || {}, ed = S.education || {}, ts = S.tests || {};
    var h = '<div class="card"><div class="row between"><div class="grow"><div class="xs muted">ملفك اللي التقدير مبني عليه</div>' +
      '<div class="row wrap" style="gap:6px;margin-top:8px">' +
      '<span class="tag gray">GPA ' + esc(ed.gpa || '—') + '</span>' +
      '<span class="tag ' + (ts.sat || ts.act ? 'info' : 'warn') + '">' + (ts.sat ? 'SAT ' + esc(ts.sat) : ts.act ? 'ACT ' + esc(ts.act) : 'مفيش SAT/ACT') + '</span>' +
      '<span class="tag info">' + (ed.uni ? 'طالب في جامعة' : 'من غير تسجيل جامعي') + '</span>' +
      '<span class="tag info">طالب مساعدة كاملة</span></div></div>' +
      '<a class="btn sm ghost" href="#/profile">عدّل</a></div>' +
      '<p class="xs muted" style="margin-top:10px">أي تعديل في بياناتك بيغيّر التصنيف على طول.</p></div>';

    h += '<div class="aibar"><div class="t">عايز رأي تاني في خطتك؟ ابني برومبت جاهز فيه بياناتك وأرقام الجامعات، والصقه في أي AI.</div><button data-act="ai" data-kind="chances">اسأل AI</button></div>';
    h += '<div class="notice warn" style="margin:14px 0"><span class="ico">' + SVG.alert + '</span><div><b>اقرأ ده قبل أي رقم</b><br>دي مقارنة بأرقام منشورة رسميًا — مش نسبة قبول شخصية. محدش يقدر يحسب نسبة قبول لفرد. الأرقام بتوصف حجم المنافسة، مش فرصتك أنت.</div></div>';

    h += '<p class="small" style="margin:2px 2px 14px;line-height:1.75;color:var(--ink-2)"><b>الخلاصة:</b> مع مساعدة كاملة وبدون اختبار، المنافسة في الجامعات دي على عدد أماكن صغير جدًا. الفرق بين «منخفض» و«منخفض جدًا» مش كبير — القرار الحقيقي هو: أنهي 5 هتقدّم لهم بأقوى مقال وتوصيات، مش 12 طلب ناقص.</p>';
    list.forEach(function (s) {
      var b = bandOf(s), st = (window.STATS || {})[s.id] || {};
      var mc = s.status === 'open' ? '' : s.status === 'check' ? ' g' : ' r';
      h += '<div class="card" style="margin-bottom:12px">' +
        '<div class="row between" style="align-items:flex-start"><div class="row" style="gap:11px"><div class="mono' + mc + '" style="width:42px;height:42px;font-size:18px">' + esc(s.en.charAt(0)) + '</div>' +
        '<div><div style="font-family:var(--ff-d);font-weight:800;font-size:18px">' + esc(s.ar) + '</div><div class="xs muted">' + arDate(s.dl) + ' — ' + (days(s.dl) < 0 ? 'فات' : days(s.dl) + ' يوم') + '</div></div></div>' +
        '<span class="tag ' + b.cls + '">' + esc(b.t) + '</span></div>' +
        (function(){
          var ready = profileReady();
          var pub = '<div class="pubbox"><div class="rlabel">النسبة العامة (منشورة)</div><div class="pubrow">' +
            '<div><b>' + (st.acc == null ? 'مش متحقق' : st.acc + '%') + '</b><span>القبول الكلي</span></div>' +
            '<div><b>' + ((st.intlApps && st.intlAdm) ? (Math.round(st.intlAdm / st.intlApps * 1000) / 10) + '%' : 'مش منشورة') + '</b><span>قبول الدوليين</span></div>' +
            '</div></div>';
          if (!ready.ok) {
            return pub + '<div class="lockbox"><div class="lockico">🔒</div><div class="grow"><div class="lt">نسبتك الشخصية: لسه محسوبة</div>' +
              '<div class="ls">كمّل ملفك الأول: ' + esc(missingList().join(' + ')) + ' — وبعدها الرقم بيتحسب من بياناتك وسياسة كل جامعة.</div>' +
              '<a class="btn sm soft" style="margin-top:9px" href="#/profile">كمّل ملفك</a></div></div>';
          }
          var r = rangeOf(s);
          return pub + '<div class="rangebox"><div class="row between" style="align-items:baseline"><div><div class="rlabel">نسبتك الشخصية (تقديري)</div><div class="rnum">' + esc(r.txt) + '</div></div><div class="rx">من ملفك</div></div><div class="rformula">' + esc(r.f) + '</div><div class="rnote">المعاملات دي تقديرية ومش علم دقيق — لكنها بتتحسب من ملفك فعلًا وبتتغير لما تعدّله.</div></div>';
        })() +
        '<div class="numgrid">' +
          numCell('متقدمين', st.apps ? fmt(st.apps) : 'مش منشور') +
          numCell('مقبولين', st.adm ? fmt(st.adm) : 'مش منشور') +
          numCell('need-blind للدوليين', st.needBlind === true ? 'نعم' : st.needBlind === false ? 'لأ' : 'مش متحقق') +
          numCell('تغطية الاحتياج', st.fullNeed ? '100%' : 'مش مؤكد') +
          numCell('مدى SAT', st.sat && st.sat[0] ? st.sat[0] + '–' + st.sat[1] : 'مش منشور') +
          numCell('مدى ACT', st.act && st.act[0] ? st.act[0] + '–' + st.act[1] : 'مش منشور') +
          numCell('متوسط منحة الاحتياج', st.avgAid ? '$' + fmt(st.avgAid) : 'مش منشور') +
          numCell('طلبة سنة أولى بمساعد', st.aidPct ? st.aidPct + '%' : 'مش منشور') +
          numCell('ملتحقين', st.enr ? fmt(st.enr) : 'مش منشور') +
        '</div>' +
        '<p class="small" style="margin-top:12px;line-height:1.75;color:var(--ink-2)">' + esc(b.why) + '</p>' +
        '<p class="xs muted" style="margin-top:8px">مدى تقديري من أرقام منشورة — مش وعد ولا نسبة شخصية.</p>' +
        '<div class="row" style="gap:8px;margin-top:10px"><a class="btn sm ghost" href="#/school/' + s.id + '">تفاصيل الجامعة</a>' + (st.cds ? '<a class="btn sm ghost" href="' + st.cds + '" target="_blank" rel="noopener">الـCDS</a>' : '') + '</div>' +
      '</div>';
    });

    h += '<div class="card"><h3 style="font-size:16px;margin-bottom:8px">مصدر الأرقام</h3><p class="xs muted" style="line-height:1.8">' + esc((window.STATS_META || {}).cycle || '') + ' — آخر تحقق ' + esc((window.STATS_META || {}).checked || '') + '.<br>' + esc((window.STATS_META || {}).note || '') + '<br>' + esc((window.STATS_META || {}).aidNote || '') + '</p></div>';
    view.innerHTML = h;
  }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function numCell(k, v) {
    return '<div class="numcell"><b>' + esc(v) + '</b><span>' + esc(k) + '</span></div>';
  }

  /* ---------- plan ---------- */
  function plan() {
    var h = '<div class="card"><div class="row between"><div><b style="font-size:17px">التقدم</b><div class="xs muted" style="margin-top:2px">' + planDone() + ' من ' + PLAN.length + ' خطوة</div></div><div style="font-family:var(--ff-d);font-weight:900;font-size:26px;color:var(--accent)">' + Math.round(planDone() / PLAN.length * 100) + '%</div></div><div class="bar" style="margin-top:12px"><i style="width:' + Math.round(planDone() / PLAN.length * 100) + '%"></i></div></div>';
    var groups = {};
    PLAN.forEach(function (p) { (groups[p.date] = groups[p.date] || []).push(p); });
    var dates = Object.keys(groups).sort();
    var t = today();
    h += '<div class="tl" style="margin-top:18px">';
    dates.forEach(function (d) {
      var dd = parseD(d);
      var allDone = groups[d].every(function (x) { return !!S.plan[x.id]; });
      var cls = dd.getTime() === t.getTime() ? 'now' : (dd < t ? (allDone ? 'past' : '') : '');
      h += '<div class="tl-day ' + cls + '"><div class="tl-date">' + arDate(d, true) + (cls === 'now' ? ' — النهاردة' : '') + '</div>';
      groups[d].forEach(function (p) {
        var done = !!S.plan[p.id];
        h += '<div class="step' + (done ? ' done' : '') + '" data-act="toggle" data-id="' + p.id + '"><div class="cb">' + tick() + '</div><div class="grow"><div class="st">' + esc(p.t) + '</div><div class="sd">' + esc(p.d) + '</div><span class="tag gray">' + esc(p.tag) + '</span></div></div>';
      });
      h += '</div>';
    });
    h += '</div>';
    view.innerHTML = h;
  }

  /* ---------- docs ---------- */
  function docs() {
    var h = '<div class="card"><div class="row between"><div><b style="font-size:17px">الورق الجاهز</b><div class="xs muted" style="margin-top:2px">' + docsDone() + ' من ' + DOCS.length + '</div></div><div style="font-family:var(--ff-d);font-weight:900;font-size:26px;color:var(--accent)">' + Math.round(docsDone() / DOCS.length * 100) + '%</div></div><div class="bar" style="margin-top:12px"><i style="width:' + Math.round(docsDone() / DOCS.length * 100) + '%"></i></div></div>';

    h += '<div class="sec"><div class="sec-h"><h2>التوصيات</h2></div><div class="card">';
    if (!S.recs.length) h += '<p class="small muted" style="margin-bottom:12px">مفيش توصيات مضافة. لازم 3: الـcounselor + مدرسين اتنين.</p>';
    S.recs.forEach(function (r, i) {
      h += '<div class="item"><div class="ico2">' + SVG.pen + '</div><div class="grow"><b class="small">' + esc(r.name || 'بدون اسم') + '</b><div class="xs muted">' + esc(r.role || '') + (r.subject ? ' — ' + esc(r.subject) : '') + '</div>' +
        '<div class="row" style="gap:6px;margin-top:6px"><button class="chip' + (r.state === 'asked' ? ' on' : '') + '" data-act="recstate" data-i="' + i + '" data-k="asked">اتطلب</button><button class="chip' + (r.state === 'done' ? ' on' : '') + '" data-act="recstate" data-i="' + i + '" data-k="done">اتسلّم</button></div></div>' +
        '<button class="icon-btn" data-act="recdel" data-i="' + i + '" aria-label="حذف">✕</button></div>';
    });
    h += '<button class="btn soft block" style="margin-top:12px" data-act="recadd">+ ضيف توصية</button></div></div>';

    var gs = {};
    DOCS.forEach(function (d) { (gs[d.g] = gs[d.g] || []).push(d); });
    Object.keys(gs).forEach(function (g) {
      h += '<div class="sec"><div class="sec-h"><h2>' + esc(g) + '</h2></div>';
      gs[g].forEach(function (d) {
        var on = !!S.docs[d.id];
        h += '<div class="step' + (on ? ' done' : '') + '" data-act="doctoggle" data-id="' + d.id + '"><div class="cb">' + tick() + '</div><div class="grow"><div class="st">' + esc(d.t) + '</div><div class="sd">' + esc(d.d) + '</div></div></div>';
      });
      h += '</div>';
    });

    h += '<div class="sec"><div class="card"><h3 style="font-size:17px;margin-bottom:8px">تثبيت التطبيق على الموبايل</h3><p class="small muted" style="line-height:1.8">افتح الرابط في كروم ← علامة ⋮ فوق يمين ← «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية». بعدها بيفتح زي أي تطبيق ومن غير نت.</p></div></div>';
    h += '<div class="sec"><div class="card"><h3 style="font-size:17px;margin-bottom:8px">نسخة احتياطية</h3><p class="small muted" style="margin-bottom:12px">بياناتك محفوظة على الموبايل بس. صدّرها لو هتغيّر الجهاز.</p><div class="row" style="gap:8px"><button class="btn sm ghost" data-act="export">تصدير ملف</button><button class="btn sm ghost" data-act="import">استيراد</button></div></div></div>';
    view.innerHTML = h;
  }

  /* ---------- advice ---------- */
  function advice() {
    var h = '<div class="notice bad" style="margin-bottom:14px"><span class="ico">' + SVG.alert + '</span><div><b>اقرأ ده الأول</b><br>مفيش تطبيق ولا مستشار ولا «حيلة» بتضمن القبول في الجامعات دي. اللي هنا بيحسّن فرصك وينظّم شغلك ويوفر عليك وقت وفلوس. أي حد يوعدك بغير كده بيضحك عليك.</div></div>';
    ADVICE.forEach(function (a) { h += adviceCard(a); });
    h += '<div class="card" style="margin-top:6px"><h3 style="font-size:17px;margin-bottom:8px">لو محتاج تتكلم</h3><p class="small muted">أي قرار كبير — تسيب النهضة، تدفع فلوس، تسافر — متاخدهوش لوحدك. اتكلم مع أهلك الأول.</p></div>';
    view.innerHTML = h;
  }

  /* ---------- profile ---------- */
  function setPath(path, val) {
    var p = path.split('.'); var o = S;
    for (var i = 0; i < p.length - 1; i++) { if (typeof o[p[i]] !== 'object' || o[p[i]] === null) o[p[i]] = {}; o = o[p[i]]; }
    o[p[p.length - 1]] = val; save();
  }
  function inp(label, path, val, ph, type) {
    return '<div class="field"><label>' + esc(label) + '</label><input class="input" type="' + (type || 'text') + '" data-path="' + path + '" value="' + esc(val || '') + '" placeholder="' + esc(ph || '') + '"></div>';
  }
  function profile() {
    var e = S.education, t = S.tests;
    var nm = S.profile.name || 'ملفك';
    var sub = e.school ? (e.school + (e.diploma ? ' — ' + e.diploma : '')) : 'اكتب بيانات مدرستك تحت';
    var h = '<div class="card"><div class="row between"><div><div style="font-family:var(--ff-d);font-weight:900;font-size:22px">' + esc(nm) + '</div><div class="xs muted" style="margin-top:3px">' + esc(sub) + '</div></div><div style="text-align:center"><div style="font-family:var(--ff-d);font-weight:900;font-size:24px;color:var(--accent)">' + esc(e.gpa || '—') + '</div><div class="xs muted">GPA</div></div></div>' +
      '<div class="divider"></div><div class="row wrap" style="gap:6px">' + (e.uni ? '<span class="tag info">' + esc(e.uni) + '</span>' : '') + '<span class="tag gray">' + esc(t.est ? 'EST ' + t.est : 'من غير EST') + '</span>' + (t.sat ? '<span class="tag gray">SAT ' + esc(t.sat) + '</span>' : '<span class="tag warn">مفيش SAT</span>') + '</div></div>';

    h += '<div class="sec"><div class="sec-h"><h2>البيانات الشخصية</h2></div><div class="card">' +
      inp('الاسم الكامل (زي الباسبور)', 'profile.name', S.profile.name, 'الاسم زي الباسبور') +
      inp('الإيميل', 'profile.email', S.profile.email, '', 'email') +
      inp('الموبايل', 'profile.phone', S.profile.phone, '+20...', 'tel') +
      '<div class="grid2">' + inp('المدينة', 'profile.city', S.profile.city, 'مدينتك') + inp('الدولة', 'profile.country', S.profile.country) + '</div>' +
      '<div class="grid2">' + inp('تاريخ الميلاد', 'profile.dob', S.profile.dob, '', 'date') + inp('الجنسية', 'profile.citizenship', S.profile.citizenship) + '</div></div></div>';

    h += '<div class="sec"><div class="sec-h"><h2>التعليم</h2></div><div class="card">' +
      inp('المدرسة الثانوية', 'education.school', e.school, 'اسم مدرستك') +
      inp('نوع الشهادة', 'education.diploma', e.diploma) +
      '<div class="grid2">' + inp('سنة التخرج', 'education.grad', e.grad) + inp('GPA', 'education.gpa', e.gpa, '3.96') + '</div>' +
      inp('الجامعة الحالية', 'education.uni', e.uni, 'اسم الجامعة والكلية') +
      '<div class="grid2">' + inp('بدأت الجامعة', 'education.uniStart', e.uniStart, '', 'date') + inp('بداية الترم التاني', 'education.term2', e.term2, '', 'date') + '</div>' +
      '<p class="hintline">تاريخ بداية الترم التاني هو اللي بيحدد إذا هتكون first-year ولا transfer في ويليامز وبومونا وبرينستون.</p></div></div>';

    h += '<div class="sec"><div class="sec-h"><h2>الاختبارات</h2></div><div class="card">' +
      '<div class="grid2">' + inp('EST', 'tests.est', t.est) + inp('SAT', 'tests.sat', t.sat) + '</div>' +
      '<div class="grid2">' + inp('ACT', 'tests.act', t.act) + inp('نوع اختبار الإنجليزي', 'tests.engType', t.engType, 'Duolingo / TOEFL') + '</div>' +
      '<div class="grid2">' + inp('درجة الإنجليزي', 'tests.engScore', t.engScore) + inp('تاريخ الاختبار', 'tests.engDate', t.engDate, '', 'date') + '</div>' +
      '<p class="hintline">EST مش بتُستخدم في الجامعات الأمريكية. سيبها هنا للمرجع بس.</p></div></div>';

    h += '<div class="sec"><div class="sec-h"><h2>الأنشطة</h2><span class="hint">150 حرف لكل واحد</span></div>';
    S.activities.forEach(function (a, i) {
      var n = (a.desc || '').length;
      h += '<div class="card" style="margin-bottom:10px"><div class="row between" style="margin-bottom:10px"><b class="small">نشاط ' + (i + 1) + '</b><button class="icon-btn" data-act="actdel" data-i="' + i + '" aria-label="حذف">✕</button></div>' +
        '<div class="grid2">' + inp('الاسم', 'activities.' + i + '.t', a.t) + inp('الدور', 'activities.' + i + '.role', a.role) + '</div>' +
        inp('الجهة', 'activities.' + i + '.org', a.org) +
        '<div class="field"><label>الوصف (150 حرف)</label><textarea class="input" style="min-height:90px" maxlength="150" data-path="activities.' + i + '.desc" placeholder="فعل + دور + أثر بالأرقام">' + esc(a.desc) + '</textarea><div class="counter' + (n > 150 ? ' over' : '') + '"><span>فعل + دور + أثر</span><b>' + n + '/150</b></div></div>' +
        '<div class="grid2">' + inp('ساعات/أسبوع', 'activities.' + i + '.hours', a.hours, '5', 'number') + inp('أسابيع/سنة', 'activities.' + i + '.weeks', a.weeks, '20', 'number') + '</div></div>';
    });
    h += '<button class="btn soft block" data-act="actadd">+ ضيف نشاط</button>' +
      '<details class="acc" style="margin-top:12px"><summary>إزاي تكتب الـ150 حرف؟<span class="ar">›</span></summary><div class="body">' +
      '<p>الصيغة: <b>فعل + إيه اللي عملته + أثر أو رقم</b>. من غير صفات زي «متميز» أو «شغوف».</p>' +
      '<div class="ex"><b>ضعيف:</b> «عملت تطبيق مذاكرة كويس جداً وساعدني أنظم وقتي.»</div>' +
      '<div class="ex"><b>أحسن:</b> «بنيت تطبيق مذاكرة بواجهة عربية وجدولة تكرار متباعد؛ استخدمته 3 مواد وقلّل وقت المراجعة للنص.»</div>' +
      '<div class="ex"><b>أحسن:</b> «مطوّر تطبيق أذكار وقرآن كامل (604 صفحة مصحف)؛ نُشر على الويب وثبّته على الموبايل.»</div>' +
      '<p style="margin-top:10px">متحطش حاجة مش عملتها. اللجنة بتسأل عن التفاصيل في المقابلة لو فيه.</p>' +
      '</div></details></div>';

    h += '<div class="sec"><div class="sec-h"><h2>الجوائز</h2></div><div class="card">' + listBlock('awards', S.awards, 'جائزة', 'الاسم والجهة', 'السنة') + '</div></div>';
    h += '<div class="sec"><div class="sec-h"><h2>خدمة المجتمع</h2></div><div class="card">' + listBlock('service', S.service, 'خدمة', 'الوصف', 'الساعات') + '</div></div>';
    h += '<div class="sec"><div class="sec-h"><h2>الشغل</h2></div><div class="card">' + listBlock('work', S.work, 'شغل', 'الوظيفة والمكان', 'المدة') + '</div></div>';
    view.innerHTML = h;
  }
  function listBlock(key, arr, ph1, ph2, ph3) {
    var h = '';
    arr.forEach(function (x, i) {
      h += '<div class="item"><div class="grow"><input class="input" style="padding:9px 11px;font-size:15px" data-path="' + key + '.' + i + '.t" value="' + esc(x.t || '') + '" placeholder="' + esc(ph1) + '"><div class="grid2" style="margin-top:7px"><input class="input" style="padding:9px 11px;font-size:15px" data-path="' + key + '.' + i + '.d" value="' + esc(x.d || '') + '" placeholder="' + esc(ph2) + '"><input class="input" style="padding:9px 11px;font-size:15px" data-path="' + key + '.' + i + '.x" value="' + esc(x.x || '') + '" placeholder="' + esc(ph3) + '"></div></div><button class="icon-btn" data-act="listdel" data-key="' + key + '" data-i="' + i + '">✕</button></div>';
    });
    h += '<button class="btn sm soft block" style="margin-top:10px" data-act="listadd" data-key="' + key + '">+ ضيف</button>';
    return h;
  }

  /* ---------- writing ---------- */
  function words(s) { var t = (s || '').trim(); return t ? t.split(/\s+/).length : 0; }
  function write() {
    var c = S.essays.common;
    var w = words(c.text);
    var h = '<div class="card"><div class="row between"><div><b style="font-size:17px">المقال الشخصي</b><div class="xs muted" style="margin-top:3px">Common App — 650 كلمة</div></div><div style="font-family:var(--ff-d);font-weight:900;font-size:24px;color:' + (w > 650 ? 'var(--bad)' : 'var(--accent)') + '">' + w + '</div></div>' +
      '<div class="bar" style="margin-top:12px"><i style="width:' + Math.min(100, Math.round(w / 650 * 100)) + '%"></i></div>' +
      '<button class="btn block" style="margin-top:14px" data-act="openessay" data-id="common">' + (c.text ? 'افتح المسودة وكمّل' : 'ابدأ الكتابة') + '</button></div>';

    h += '<div class="sec"><div class="sec-h"><h2>البرومبتات السبعة</h2><span class="hint">اختر واحد</span></div>';
    PROMPTS.forEach(function (p) {
      var on = c.prompt === p.id;
      h += '<div class="acc"' + (on ? ' open' : '') + '><summary data-act="pickprompt" data-id="' + p.id + '"><span class="tag ' + (on ? 'info' : 'gray') + '" style="flex:none">' + p.id + '</span><span class="grow" style="font-size:14px;line-height:1.5">' + esc(p.ar.slice(0, 70)) + (p.ar.length > 70 ? '…' : '') + '</span><span class="ar">›</span></summary><div class="body"><p style="direction:ltr;text-align:left;font-size:13.5px;color:var(--muted);line-height:1.65">' + esc(p.en) + '</p><p style="margin-top:10px"><b>البرومبت بالعربي:</b> ' + esc(p.ar) + '</p><p style="margin-top:12px"><b>أسئلة تساعدك تبدأ:</b></p><ul>' + p.q.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ul><button class="btn sm soft" style="margin-top:12px" data-act="pickprompt" data-id="' + p.id + '">' + (on ? 'مختار ✓' : 'اختار البرومبت ده') + '</button></div></div>';
    });
    h += '</div>';

    h += '<div class="sec"><div class="sec-h"><h2>إضافات الجامعات</h2></div><div class="card">' + SUPPLEMENTS.map(function (s) {
      return '<div class="item"><div class="grow"><b class="small">' + esc(s.school) + '</b><div class="xs muted" style="margin-top:2px;line-height:1.6">' + esc(s.note) + '</div></div></div>';
    }).join('') + '</div></div>';

    h += '<div class="sec"><div class="card"><h3 style="font-size:17px;margin-bottom:8px">قواعد بتفرق فعلاً</h3><ul class="small" style="line-height:1.9;color:var(--ink2)">' +
      '<li>اكتب بمشهد محدد: مكان، وقت، تفصيلة صغيرة. مش «أنا شخص مجتهد».</li>' +
      '<li>أول جملة هي كل حاجة — لازم تخلي اللي بيقرأ يكمل.</li>' +
      '<li>مفيش كلام عن «حلمي أغير العالم». الجامعات بتقرأ آلاف من ده.</li>' +
      '<li>الإنجليزي مش لازم يكون مثالي — لازم يكون واضح وصادق.</li>' +
      '<li>متعملش copy من ChatGPT وتسلّمه زي ما هو. اكتب أنت، وخلّي حد يراجع.</li></ul></div></div>';
    view.innerHTML = h;
  }
  function essay(id) {
    var c = S.essays.common;
    var p = PROMPTS.filter(function (x) { return x.id === c.prompt; })[0] || PROMPTS[0];
    var w = words(c.text);
    barTitle.textContent = 'المقال الشخصي'; barSub.textContent = 'برومبت ' + p.id;
    var h = '<div class="card"><div class="xs muted">البرومبت المختار</div><p class="small" style="margin-top:6px;line-height:1.7">' + esc(p.ar) + '</p></div>';
    h += '<div class="aibar" style="margin-bottom:12px"><div class="t">مسودتك محتاجة رأي؟ برومبت فيه البرومبت ومسودتك وملفك.</div><button data-act="ai" data-kind="essay">اسأل AI</button></div>';
    h += '<div class="card"><textarea class="input essay" id="essayBox" data-path="essays.common.text" placeholder="اكتب هنا... أول مسودة مش لازم تكون حلوة.">' + esc(c.text) + '</textarea>' +
      '<div class="counter' + (w > 650 ? ' over' : '') + '"><span>كلمات</span><b id="wc">' + w + '/650</b></div></div>';
    h += '<div class="card"><h3 style="font-size:17px;margin-bottom:8px">أسئلة تراجع بيها</h3><ul class="small" style="line-height:1.9;color:var(--ink2)">' + p.q.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ul></div>';
    view.innerHTML = h;
  }

  /* ---------- events ---------- */
  view.addEventListener('click', function (ev) {
    var t = ev.target.closest('[data-act]');
    if (!t) return;
    var act = t.dataset.act;
    if (act === 'toggle') { S.plan[t.dataset.id] = !S.plan[t.dataset.id]; save(); route(); }
    else if (act === 'filter') { filter = t.dataset.k; schools(); }
    else if (act === 'appstate') { S.schools = S.schools || {}; S.schools[t.dataset.id] = S.schools[t.dataset.id] || {}; S.schools[t.dataset.id].state = t.dataset.k; save(); schoolDetail(t.dataset.id); }
    else if (act === 'scheck') {
      S.schools = S.schools || {};
      var sid = t.dataset.id;
      S.schools[sid] = S.schools[sid] || {};
      S.schools[sid].ck = S.schools[sid].ck || {};
      S.schools[sid].ck[t.dataset.k] = !S.schools[sid].ck[t.dataset.k];
      save(); schoolDetail(sid);
    }
    else if (act === 'doctoggle') { S.docs[t.dataset.id] = !S.docs[t.dataset.id]; save(); docs(); }
    else if (act === 'recadd') { var n = prompt('اسم الموصّي:'); if (n) { S.recs.push({ name: n, role: '', subject: '', state: 'asked' }); save(); docs(); } }
    else if (act === 'recdel') { S.recs.splice(+t.dataset.i, 1); save(); docs(); }
    else if (act === 'recstate') { S.recs[+t.dataset.i].state = t.dataset.k; save(); docs(); }
    else if (act === 'actadd') { if (S.activities.length < 10) { S.activities.push({ t: '', role: '', org: '', desc: '', hours: '', weeks: '' }); save(); profile(); } else toast('الحد 10 أنشطة'); }
    else if (act === 'actdel') { S.activities.splice(+t.dataset.i, 1); save(); profile(); }
    else if (act === 'listadd') { var k = t.dataset.key; S[k].push({ t: '', d: '', x: '' }); save(); profile(); }
    else if (act === 'listdel') { S[t.dataset.key].splice(+t.dataset.i, 1); save(); profile(); }
    else if (act === 'pickprompt') { S.essays.common.prompt = +t.dataset.id; save(); write(); }
    else if (act === 'openessay') { location.hash = '#/essay/common'; }
    else if (act === 'ai') { openAI(t.dataset.kind, t.dataset.id); }
    else if (act === 'export') { exportFile(); }
    else if (act === 'import') { importFile(); }
  });
  view.addEventListener('input', function (ev) {
    var el = ev.target;
    if (el.dataset.path) {
      var v = el.value;
      if (el.dataset.path === 'essays.common.text') {
        setPath(el.dataset.path, v);
        var w = words(v); var wc = document.getElementById('wc');
        if (wc) { wc.textContent = w + '/650'; wc.parentNode.classList.toggle('over', w > 650); }
        return;
      }
      setPath(el.dataset.path, v);
      var cb = el.parentNode.querySelector('.counter b');
      if (cb && el.getAttribute('maxlength') === '150') { cb.textContent = v.length + '/150'; cb.parentNode.classList.toggle('over', v.length > 150); }
    }
  });
  document.getElementById('saveBtn').addEventListener('click', function () { saveNow(); toast('اتحفظ ✓'); });

  /* ---------- backup ---------- */
  function exportFile() {
    var blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'masar-backup.json'; a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 3000);
  }
  function importFile() {
    var inp2 = document.createElement('input'); inp2.type = 'file'; inp2.accept = 'application/json';
    inp2.onchange = function () {
      var f = inp2.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () { try { S = merge(DEF(), JSON.parse(r.result)); saveNow(); toast('اتستورد ✓'); route(); } catch (e) { toast('الملف مش صالح'); } };
      r.readAsText(f);
    };
    inp2.click();
  }

  window.addEventListener('pagehide', saveNow);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') saveNow(); });


  /* ---------- ask AI (copy prompt only — no API, no keys) ---------- */
  function profileLine() {
    var p = S.profile || {}, e = S.education || {}, t = S.tests || {};
    return 'Name: ' + (p.name || '[not set]') +
      ' | Country: ' + (p.country || 'Egypt') +
      ' | High school: ' + (e.school || '[not set]') + ' (' + (e.diploma || '') + ', graduated ' + (e.grad || '') + ')' +
      ' | GPA: ' + (e.gpa || '[not set]') + '/' + (e.scale || '4.0') +
      ' | Current university: ' + (e.uni || 'none') +
      ' | SAT: ' + (t.sat || 'none') + ' | ACT: ' + (t.act || 'none') +
      ' | English test: ' + (t.engType ? (t.engType + ' ' + (t.engScore || '')) : 'none') +
      ' | Financial need: full ride required (family cannot pay)' +
      ' | Target: Fall 2027 first-year, Regular Decision January 2027';
  }
  function aiText(kind, id) {
    var head = 'You are helping a 19-year-old Egyptian student with his US university applications (Fall 2027, Regular Decision).\n' +
      'STUDENT PROFILE: ' + profileLine() + '\n\n' +
      'IMPORTANT RULES FOR YOUR ANSWER:\n' +
      '- Reply in Egyptian colloquial Arabic (عامية مصرية). Simple, direct, no filler.\n' +
      '- Never promise or guarantee admission, and never state a personal admission probability. If you mention odds, say they cannot be calculated for an individual.\n' +
      '- Use only the data below. If something is missing, say "مش معروف" instead of inventing it.\n' +
      '- Be concrete: give steps, wording, and priorities, not general advice.\n\n';
    if (kind === 'chances') {
      var rows = SCHOOLS.filter(function (s) { return s.status !== 'blocked'; }).map(function (s) {
        var st = (window.STATS || {})[s.id] || {}, r = rangeOf(s);
        return '- ' + s.en + ' (deadline ' + s.dl + '): published acceptance ' + (st.acc == null ? 'not published' : st.acc + '%') +
          (st.intlApps && st.intlAdm ? ', international ' + (Math.round(st.intlAdm / st.intlApps * 1000) / 10) + '%' : ', international rate not published') +
          ', need-blind for internationals: ' + (st.needBlind === true ? 'yes' : st.needBlind === false ? 'no' : 'unknown') +
          ', meets full need: ' + (st.fullNeed ? 'yes' : 'unknown') +
          ', my estimated range from published data: ' + r.txt;
      }).join('\n');
      return head + 'TASK: I have 5 weeks of work and limited time. Given the schools below and my profile, tell me:\n' +
        '1) Which 5 schools should I actually apply to, in priority order, and why.\n' +
        '2) For each, the 3 things that would move my file most in the next 10 days.\n' +
        '3) What I should NOT waste time on.\n' +
        '4) A realistic Plan B if no full-aid offer arrives.\n\nSCHOOLS:\n' + rows;
    }
    if (kind === 'school') {
      var s2 = SCHOOLS.filter(function (x) { return x.id === id; })[0] || SCHOOLS[0];
      var st2 = (window.STATS || {})[s2.id] || {}, r2 = rangeOf(s2);
      return head + 'TASK: Review my fit for ' + s2.en + ' and tell me exactly what to fix before the deadline.\n\n' +
        'SCHOOL DATA (from official pages, verified 27-28 Dec 2026):\n' +
        '- Deadline: ' + s2.dl + ' (' + s2.dlNote + ')\n' +
        '- Tests: ' + s2.tests + '\n- English test: ' + s2.eng + '\n- Fee: ' + s2.fee + '\n- Recommendations: ' + s2.recs + '\n' +
        '- Financial aid: ' + s2.aidNote + '\n- Notes: ' + s2.extra.join('; ') + '\n' +
        '- Published acceptance rate: ' + (st2.acc == null ? 'not published' : st2.acc + '%') + ' | estimated range: ' + r2.txt + ' (' + r2.f + ')\n\n' +
        'Give me: (1) the 5 strongest points in my file for this school, (2) the 3 weakest, (3) what to change in my essays/activities for THIS school, (4) one honest sentence about how realistic this is.';
    }
    var c = S.essays.common, pr = PROMPTS.filter(function (x) { return x.id === c.prompt; })[0] || PROMPTS[0];
    var draft = (c.text || '').trim();
    return head + 'TASK: Help me with my Common App personal essay.\n\n' +
      'CHOSEN PROMPT (' + pr.id + '): ' + pr.en + '\n\n' +
      'MY DRAFT (' + (draft ? draft.split(/\s+/).length + ' words' : 'empty') + '):\n' + (draft || '[no draft yet]') + '\n\n' +
      'Give me: (1) if the draft exists, the 3 biggest problems and how to fix each with a concrete example from my own material; if empty, 3 possible angles from my real life (I built three working web apps alone: Sakina, Nagham, Rasikh; I study CS at a private Egyptian university; American diploma; I want theoretical physics and math).\n' +
      '(2) A first sentence that would make an admissions officer keep reading.\n' +
      '(3) What NOT to write. Keep it under 650 words when I rewrite.';
  }
  function openAI(kind, id) {
    var txt = aiText(kind, id);
    var m = document.createElement('div');
    m.className = 'modal';
    var empty = !(S.profile.name || S.education.gpa || S.tests.sat);
    m.innerHTML = '<div class="inner"><h3>برومبت جاهز للـAI</h3><p class="p">انسخ النص ده والصقه في أي AI عندك (ChatGPT أو Claude أو Copilot). التطبيق مش بيكلم أي خدمة ومفيش أي مفتاح في الكود — انت اللي بتنقل النص.</p>' +
      (empty ? '<div class="notice warn" style="margin-bottom:10px"><span class="ico">' + SVG.alert + '</span><div>ملفك لسه فاضي، فالبرومبت هيكون عام. املأ اسمك وGPA ومدرستك الأول من تاب «ملفي» عشان الـAI يرد عليك أنت مش على أي حد.</div></div>' : '') +
      '<textarea readonly id="aiBox"></textarea><div class="acts"><button class="btn grow" id="aiCopy">انسخ البرومبت</button><button class="btn ghost" id="aiClose">قفل</button></div></div>';
    document.body.appendChild(m);
    document.getElementById('aiBox').value = txt;
    requestAnimationFrame(function () { m.classList.add('show'); });
    function close() { m.classList.remove('show'); setTimeout(function () { m.remove(); }, 220); }
    document.getElementById('aiClose').onclick = close;
    m.addEventListener('click', function (e) { if (e.target === m) close(); });
    document.getElementById('aiCopy').onclick = function () {
      var box = document.getElementById('aiBox');
      box.select(); box.setSelectionRange(0, 999999);
      var done = function () { toast('اتنسخ ✓'); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, function () { try { document.execCommand('copy'); done(); } catch (e) { toast('اختار النص وانسخه يدوي'); } });
      else { try { document.execCommand('copy'); done(); } catch (e) { toast('اختار النص وانسخه يدوي'); } }
    };
  }

  /* ---------- swipe between tabs ---------- */
  (function () {
    var ORDER = ['home', 'plan', 'schools', 'chances', 'profile', 'write', 'docs'];
    var startX = 0, startY = 0, dx = 0, active = false, locked = null;
    function curPage() {
      var p = (location.hash || '#/home').replace(/^#\/?/, '').split('/')[0] || 'home';
      if (p === 'school') return 'schools';
      if (p === 'essay') return 'write';
      if (p === 'chances') return 'chances';
      if (p === 'advice') return 'home';
      return p;
    }
    view.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      var t = e.target;
      if (t.closest('textarea, input, select, .chips, .tl, details')) { active = false; return; }
      active = true; locked = null; dx = 0;
      startX = e.touches[0].clientX; startY = e.touches[0].clientY;
      view.style.transition = 'none';
    }, { passive: true });
    view.addEventListener('touchmove', function (e) {
      if (!active) return;
      dx = e.touches[0].clientX - startX;
      var dy = e.touches[0].clientY - startY;
      if (locked === null) {
        if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.4) locked = 'x';
        else if (Math.abs(dy) > 12) { locked = 'y'; active = false; view.style.transform = ''; return; }
        else return;
      }
      if (locked !== 'x') return;
      view.style.transform = 'translateX(' + (dx * 0.42) + 'px)';
      view.style.opacity = String(Math.max(.55, 1 - Math.abs(dx) / 520));
    }, { passive: true });
    function end() {
      if (!active) return;
      active = false;
      var w = Math.min(360, window.innerWidth);
      var go = Math.abs(dx) > Math.min(72, w * 0.2);
      var i = ORDER.indexOf(curPage());
      var next = null;
      if (go && i > -1) {
        // RTL: swipe right (dx>0) goes to previous tab (visually left), swipe left goes next
        next = dx > 0 ? ORDER[i - 1] : ORDER[i + 1];
      }
      if (next) {
        view.style.transition = 'transform .22s cubic-bezier(.2,.8,.2,1), opacity .22s';
        view.style.transform = 'translateX(' + (dx > 0 ? w * 0.25 : -w * 0.25) + 'px)';
        view.style.opacity = '0';
        setTimeout(function () {
          location.hash = '#/' + next;
          view.style.transition = 'none';
          view.style.transform = 'translateX(' + (dx > 0 ? -40 : 40) + 'px)';
          requestAnimationFrame(function () {
            view.style.transition = 'transform .26s cubic-bezier(.2,.8,.2,1), opacity .26s';
            view.style.transform = 'translateX(0)';
            view.style.opacity = '1';
          });
        }, 190);
      } else {
        view.style.transition = 'transform .24s cubic-bezier(.2,.8,.2,1), opacity .24s';
        view.style.transform = 'translateX(0)';
        view.style.opacity = '1';
      }
      dx = 0;
    }
    view.addEventListener('touchend', end, { passive: true });
    view.addEventListener('touchcancel', end, { passive: true });
  })();

  if ('serviceWorker' in navigator) { window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); }); }
  route();
})();
