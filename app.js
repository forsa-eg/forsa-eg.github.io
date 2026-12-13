/* ============================================================
   فرص — site app (design from the approved prototype)
   Routes: #/ · #/c/<cat> · #/sections · #/subscribe
   Opportunity pages are real files: o/<code>.html
   ============================================================ */
(function () {
  "use strict";

  var SITE = "https://forsa-eg.github.io/";
  var GROUP = "https://chat.whatsapp.com/FCfBA0wVaMe3xJeH8yDue4?s=cl&p=a&iam=2";
  var SUGGEST = "https://wa.me/201002483000?text=" + encodeURIComponent("اقتراح على موقع فرص: ");
  var FORM_VIEW = "https://docs.google.com/forms/d/e/1FAIpQLScZ4mPz9vMLgl2iey4OhMEm8StkwLa1VCKhj68ZE4FVUxIcZg/viewform";
  var SUBMIT_URL = "https://docs.google.com/forms/d/e/1FAIpQLScZ4mPz9vMLgl2iey4OhMEm8StkwLa1VCKhj68ZE4FVUxIcZg/formResponse";
  var EMAIL_ENTRY = "entry.1772147946";
  var FIELD_ENTRY = "entry.1969260852";
  var GOV_ENTRY = "entry.543720329";

  var CATS = [
    { key: "all", label: "الكل", kinds: null },
    { key: "competitions", label: "مسابقات", kinds: ["comp"], icon: "trophy", desc: "هاكاثونات ومسابقات بجوائز وفرص تدريب." },
    { key: "courses", label: "كورسات", kinds: ["course", "online"], icon: "book", desc: "كورسات مجانية بشهادات من جهات معتمدة." },
    { key: "volunteering", label: "تطوع", kinds: ["volunteer"], icon: "users", desc: "فرق تطوعية وتنظيم فعاليات ومبادرات." },
    { key: "events", label: "فعاليات", kinds: ["event", "conf"], icon: "cal", desc: "مؤتمرات ولقاءات ومحاضرات مفتوحة." }
  ];
  var FIELDS = ["طبي", "هندسي", "ذكاء اصطناعي", "ريادة أعمال", "قانون", "زراعة", "فنون", "تعليم", "أخرى"];
  var KIND_LABEL = { comp: "مسابقة", course: "كورس", volunteer: "تطوع", event: "فعالية", conf: "مؤتمر", online: "أونلاين" };

  var state = { q: "", sort: "new", fields: {}, mode: "all", subbed: false };
  var SKEY = "forsa.state.v1";
  var sortTouched = false;

  /* Arabic-aware normalisation: drops tashkeel and tatweel, folds alef/yeh/teh-marbuta
     variants, strips punctuation, collapses spaces. So "احمد" finds "أحمد",
     "هندسه" finds "هندسة", and "AI" finds "ai". */
  function nrm(s) {
    return String(s == null ? "" : s)
      .replace(/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED]/g, "")
      .replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627")
      .replace(/\u0649/g, "\u064A").replace(/\u0626/g, "\u064A")
      .replace(/\u0624/g, "\u0648").replace(/\u0629/g, "\u0647")
      .replace(/[^\w\u0621-\u064A0-9]+/g, " ")
      .replace(/\s+/g, " ").trim().toLowerCase();
  }
  function persist() {
    try {
      localStorage.setItem(SKEY, JSON.stringify({
        q: state.q, sort: state.sort, fields: state.fields,
        mode: state.mode, sortTouched: sortTouched
      }));
    } catch (e) {}
  }
  function restore() {
    try {
      var s = JSON.parse(localStorage.getItem(SKEY) || "null");
      if (!s) return;
      if (typeof s.q === "string") state.q = s.q;
      if (s.sort === "new" || s.sort === "soon") state.sort = s.sort;
      if (s.fields && typeof s.fields === "object") state.fields = s.fields;
      if (s.mode === "all" || s.mode === "online" || s.mode === "offline") state.mode = s.mode;
      sortTouched = !!s.sortTouched;
    } catch (e) {}
  }
  var DATA = [];
  var READY = false;

  /* ---------- icons ---------- */
  var P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    pin: '<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.4"/>',
    screen: '<rect x="3" y="4" width="18" height="13" rx="2.5"/><path d="M8 21h8M12 17v4"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10.5h18"/>',
    share: '<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.4 13.3l7.2 4.1M15.6 6.6 8.4 10.7"/>',
    ext: '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M19 14.5V19a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 19V7a1.5 1.5 0 0 1 1.5-1.5H10"/>',
    back: '<path d="M9.5 5.5 16.5 12l-7 6.5"/>',
    sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    home: '<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 5.5L20 7"/>',
    check: '<path d="M20 6.5 9.5 17 4 11.5"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3"/><path d="M12 13v4M9 20h6"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 5.2a3 3 0 0 1 0 5.6M17.5 20c0-2.2-.6-3.8-1.7-5"/>',
    fwd: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    empty: '<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21M8.5 11h5"/>'
  };
  function ic(name, size) {
    return '<svg viewBox="0 0 24 24" width="' + (size || 16) + '" height="' + (size || 16) +
      '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (P[name] || "") + "</svg>";
  }
  var MARK = '<svg viewBox="0 0 64 64" width="18" height="18" aria-hidden="true">' +
    '<path d="M24 40 L40 24" stroke="#fff" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M27 24 h13 v13" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function today() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function daysLeft(o) {
    if (!o.deadline) return null;
    var d = new Date(o.deadline + "T00:00:00");
    if (isNaN(d)) return null;
    return Math.round((d - today()) / 86400000);
  }
  function fmtDate(iso) {
    if (!iso) return "";
    var d = new Date(iso + "T00:00:00");
    if (isNaN(d)) return iso;
    try {
      return new Intl.DateTimeFormat("ar-EG-u-nu-latn", { day: "numeric", month: "long", year: "numeric" }).format(d);
    } catch (e) { return iso; }
  }
  function due(d) {
    if (d === null) return { text: "بدون موعد", cls: "none" };
    if (d < 0) return { text: "انتهى", cls: "none" };
    if (d === 0) return { text: "آخر يوم", cls: "u" };
    if (d === 1) return { text: "باقي يوم", cls: "u" };
    if (d === 2) return { text: "باقي يومين", cls: "u" };
    if (d <= 3) return { text: "باقي " + d + " أيام", cls: "u" };
    if (d <= 7) return { text: "باقي " + d + " أيام", cls: "s" };
    return { text: "باقي " + d + " يوم", cls: "ok" };
  }
  function tagCls(k) {
    return k === "comp" ? "tag--comp" : (k === "course" || k === "online") ? "tag--course"
      : k === "volunteer" ? "tag--vol" : "tag--event";
  }
  function shortPlace(p) {
    if (!p) return "غير محدد";
    var first = String(p).split(/[،,]/)[0].trim();
    return first.length > 22 ? first.slice(0, 22) + "…" : first;
  }
  function openOpps() { return DATA.filter(function (o) { var d = daysLeft(o); return d === null || d >= 0; }); }
  function sortList(arr, mode) {
    var a = arr.slice();
    if ((mode || state.sort) === "new") a.sort(function (x, y) { return x._n - y._n; });
    else a.sort(function (x, y) {
      var dx = daysLeft(x), dy = daysLeft(y);
      if (dx === null && dy === null) return x._n - y._n;
      if (dx === null) return 1;
      if (dy === null) return -1;
      return dx - dy || x._n - y._n;
    });
    return a;
  }
  function filterCount() { return Object.keys(state.fields).length + (state.mode !== "all" ? 1 : 0); }
  function filtered(catKey) {
    var arr = openOpps();
    var c = CATS.filter(function (x) { return x.key === catKey; })[0];
    if (c && c.kinds) arr = arr.filter(function (o) { return c.kinds.indexOf(o.kind) >= 0; });
    if (filterCount()) {
      var fs = Object.keys(state.fields);
      if (fs.length) arr = arr.filter(function (o) { return fs.indexOf(o.field) >= 0; });
      if (state.mode !== "all") arr = arr.filter(function (o) { return o.modeKey === state.mode; });
    }
    var q = nrm(state.q);
    if (q) {
      var toks = q.split(" ").filter(Boolean);
      arr = arr.filter(function (o) {
        var hay = o._s || "";
        for (var i = 0; i < toks.length; i++) if (hay.indexOf(toks[i]) < 0) return false;
        return true;
      });
      /* searching: nearest deadline first unless the reader picked a sort */
      return sortList(arr, sortTouched ? state.sort : "soon");
    }
    return sortList(arr);
  }

  /* ---------- data ---------- */
  var KEYS = {
    "العنوان": "title", "الاسم": "title", "العنوان بالعربي": "title", "العنوان بالانجليزي": "title_en",
    "العنوان بالإنجليزي": "title_en", "الجهة": "org", "الجهة المنظمة": "org", "المنظمة": "org",
    "الجهة بالانجليزي": "org_en", "الجهة بالإنجليزي": "org_en", "النوع": "kind", "نوع": "kind",
    "المجال": "field", "مجال": "field", "الشكل": "mode", "الحضور": "mode", "المكان": "place", "مكان": "place",
    "المكان بالانجليزي": "place_en", "المكان بالإنجليزي": "place_en", "الموعد": "when", "متى": "when",
    "التاريخ": "when", "الموعد بالانجليزي": "when_en", "الموعد بالإنجليزي": "when_en",
    "آخر ميعاد": "deadline", "اخر ميعاد": "deadline", "آخر موعد": "deadline", "اخر موعد": "deadline",
    "الموعد النهائي": "deadline", "الديدلاين": "deadline", "لينك التقديم": "apply", "رابط التقديم": "apply",
    "التقديم": "apply", "الموقع الرسمي": "official", "الموقع": "official", "اللينك الرسمي": "official",
    "الرابط الرسمي": "official", "الشروط": "conditions", "شروط": "conditions",
    "الشروط بالانجليزي": "conditions_en", "الشروط بالإنجليزي": "conditions_en", "ملاحظة": "note",
    "ملاحظات": "note", "الملاحظة": "note", "ملاحظة بالانجليزي": "note_en", "ملاحظة بالإنجليزي": "note_en",
    "الكود": "code", "الايدي": "code", "id": "code",
    "تخصص": "subfield", "التخصص": "subfield", "التخصص الدقيق": "subfield", "subfield": "subfield",
    "الرسوم": "fee", "رسوم": "fee", "fee": "fee", "حالة الرسوم": "fee"
  };
  function normKey(k) {
    k = String(k || "").replace(/[\u064B-\u0652\u0640]/g, "");
    k = k.replace(/أ/g, "ا").replace(/إ/g, "ا").replace(/آ/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
    return k.replace(/\s+/g, " ").trim().toLowerCase();
  }
  var KEYMAP = {};
  Object.keys(KEYS).forEach(function (k) { KEYMAP[normKey(k)] = KEYS[k]; });

  var KIND_AR = { "مؤتمر": "conf", "مؤتمرات": "conf", "كورس": "course", "كورسات": "course", "دورة": "course",
    "دوره": "course", "فعالية": "event", "فعاليه": "event", "حدث": "event", "مسابقة": "comp", "مسابقه": "comp",
    "هاكاثون": "comp", "تطوع": "volunteer", "اونلاين": "online", "أونلاين": "online" };
  var FIELD_AR = { "طبي": "طبي", "طب": "طبي", "هندسي": "هندسي", "هندسة": "هندسي", "هندسه": "هندسي",
    "ذكاء اصطناعي": "ذكاء اصطناعي", "ذكاء": "ذكاء اصطناعي", "ريادة أعمال": "ريادة أعمال",
    "ريادة اعمال": "ريادة أعمال", "بيزنس": "ريادة أعمال",
    "قانون": "قانون", "حقوق": "قانون", "زراعة": "زراعة", "زراعه": "زراعة", "علوم زراعية": "زراعة",
    "فنون": "فنون", "فن": "فنون", "تعليم": "تعليم", "تربية": "تعليم", "تربيه": "تعليم",
    "أخرى": "أخرى", "اخرى": "أخرى", "اخري": "أخرى" };
  var MODE_AR = { "أوفلاين": "offline", "اوفلاين": "offline", "أونلاين": "online", "اونلاين": "online",
    "الاتنين": "hybrid", "الاثنين": "hybrid", "هجين": "hybrid" };

  function oppDate(v) {
    if (!v) return null;
    var m = String(v).match(/(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);
    if (!m) {
      m = String(v).match(/(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})/);
      if (!m) return null;
      return m[3] + "-" + ("0" + m[2]).slice(-2) + "-" + ("0" + m[1]).slice(-2);
    }
    return m[1] + "-" + ("0" + m[2]).slice(-2) + "-" + ("0" + m[3]).slice(-2);
  }
  function slug(v) { return String(v || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60); }
  function hashId(v) { var h = 0, s = String(v || ""); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) & 0xFFFFFFFF; return "opp-" + h.toString(16); }

  function parseOppText(txt) {
    var out = [];
    txt.replace(/\r/g, "").split(/\n[ \t]*-{3,}[ \t]*\n/).forEach(function (block) {
      var f = {};
      block.split("\n").forEach(function (line) {
        line = line.trim();
        if (!line || line.charAt(0) === "#") return;
        var sep = line.indexOf(":") >= 0 ? ":" : (line.indexOf("：") >= 0 ? "：" : "");
        if (!sep) return;
        var i = line.indexOf(sep), k = line.slice(0, i), v = line.slice(i + 1).trim();
        if (!v) return;
        var name = KEYMAP[normKey(k)];
        if (name) f[name] = v;
      });
      if (!f.title || !f.apply) return;
      var modeKey = MODE_AR[(f.mode || "").trim()];
      if (!modeKey) {
        var pl = normKey(f.place || "");
        modeKey = (pl.indexOf("الاتنين") >= 0 || pl.indexOf("هجين") >= 0) ? "hybrid" : (pl.indexOf("اونلاين") >= 0 ? "online" : "offline");
      }
      var kind = KIND_AR[(f.kind || "").trim()] || (modeKey === "online" ? "online" : "event");
      out.push({
        code: (slug(f.code) || hashId(f.title)),
        kind: kind, kindLabel: KIND_LABEL[kind] || "فرصة",
        field: FIELD_AR[(f.field || "").trim()] || "أخرى",
        modeKey: modeKey,
        mode: modeKey === "online" ? "أونلاين" : modeKey === "hybrid" ? "أونلاين وأوفلاين" : "أوفلاين",
        title: f.title, org: f.org || "", place: f.place || "", date_text: f.when || "",
        deadline: oppDate(f.deadline), apply: f.apply, site: f.official || f.apply,
        conditions: f.conditions || "", note: f.note || "",
        subfield: f.subfield || "", fee: f.fee || ""
      });
    });
    return out;
  }

  function load(cb) {
    if (window.fetch) {
      fetch("opportunities.txt", { cache: "no-store" }).then(function (r) { return r.ok ? r.text() : ""; })
        .then(function (t) {
          var items = t ? parseOppText(t) : [];
          if (!items.length) items = window.FORSA_DATA || [];
          cb(items);
        }).catch(function () { cb(window.FORSA_DATA || []); });
    } else cb(window.FORSA_DATA || []);
  }

  /* ---------- form post (hidden iframe so we can tell success from failure) ---------- */
  function postForm(pairs) {
    return new Promise(function (resolve) {
      var name = "forsa-post-" + Date.now();
      var ifr = document.createElement("iframe");
      ifr.name = name; ifr.style.display = "none"; ifr.setAttribute("aria-hidden", "true");
      var form = document.createElement("form");
      form.method = "POST"; form.action = SUBMIT_URL; form.target = name; form.style.display = "none";
      pairs.forEach(function (p) {
        var i = document.createElement("input");
        i.type = "hidden"; i.name = p[0]; i.value = p[1];
        form.appendChild(i);
      });
      document.body.appendChild(ifr);
      document.body.appendChild(form);
      var done = false;
      function finish(ok) {
        if (done) return; done = true;
        setTimeout(function () { form.remove(); ifr.remove(); }, 800);
        resolve(ok);
      }
      ifr.addEventListener("load", function () { finish(true); });
      setTimeout(function () { finish(false); }, 15000);
      try { form.submit(); } catch (e) { finish(false); }
    });
  }

  /* ---------- card ---------- */
  function feeShort(o) {
    var f = String(o.fee || "").trim();
    if (!f) return "";
    if (f.indexOf("منحة") >= 0) return "منحة كاملة";
    if (f.indexOf("شهادة") >= 0 && f.indexOf("مدفوع") >= 0) return "شهادة اختيارية";
    if (f.indexOf("مجاني") >= 0) return "";
    return "";
  }
  function feeTag(o) {
    var s = feeShort(o);
    return s ? '<span class="feetag">' + esc(s) + '</span>' : "";
  }

  function card(o) {
    var u = due(daysLeft(o));
    return '<div class="cardwrap">' +
      '<a class="card" href="o/' + encodeURIComponent(o.code) + '.html">' +
      '<div class="card-top">' +
        '<span class="tag ' + tagCls(o.kind) + '">' + esc(o.kindLabel) + '</span>' +
        feeTag(o) +
        '<span class="due due--' + u.cls + '"><i></i>' + u.text + '</span>' +
      '</div>' +
      '<h3>' + esc(o.title) + '</h3>' +
      (o.org ? '<p class="org">' + esc(o.org) + '</p>' : '') +
      '<div class="meta">' +
        '<span class="m">' + ic("pin", 13) + '<span>' + esc(shortPlace(o.place)) + '</span></span>' +
        (o.mode ? '<span class="dot"></span><span class="m">' + ic("screen", 13) + '<span>' + esc(o.mode) + '</span></span>' : '') +
      '</div>' +
      '</a>' +
      '<button class="cardshare" type="button" data-share="' + esc(o.code) + '" aria-label="شير الفرصة">' + ic("share", 15) + '</button>' +
    '</div>';
  }
  function emptyBox() {
    return '<div class="empty"><div class="ic">' + ic("empty", 22) + '</div>' +
      '<h3>مفيش فرص مطابقة</h3><p>جرّب كلمة تانية، أو شيل الفلتر وشوف كل الفرص.</p>' +
      '<button type="button" data-reset>شوف كل الفرص</button></div>';
  }
  function sortRow() {
    return '<div class="sortrow">' +
      '<button class="sortbtn" type="button" data-sort="new" aria-pressed="' + (state.sort === "new") + '">الأحدث</button>' +
      '<button class="sortbtn" type="button" data-sort="soon" aria-pressed="' + (state.sort === "soon") + '">الأقرب ميعاد</button>' +
      '</div>';
  }

  /* ---------- subscribe banner + first-visit prompt ---------- */
  var PROMPT_KEY = "forsa_sub_prompt_1";
  function promptSeen() { try { return localStorage.getItem(PROMPT_KEY) === "1"; } catch (e) { return false; } }
  function markPrompt() { try { localStorage.setItem(PROMPT_KEY, "1"); } catch (e) {} }
  function openPrompt() {
    var sc = $("#promptScrim"), p = $("#prompt");
    if (!sc || !p || promptSeen()) return;
    sc.hidden = false; p.hidden = false;
    requestAnimationFrame(function () { sc.classList.add("open"); p.classList.add("open"); });
  }
  function closePrompt() {
    var sc = $("#promptScrim"), p = $("#prompt");
    markPrompt();
    if (sc) sc.classList.remove("open");
    if (p) p.classList.remove("open");
    setTimeout(function () { if (sc) sc.hidden = true; if (p) p.hidden = true; }, 220);
  }

  /* ---------- chrome ---------- */
  function topbarHTML(kind, title) {
    if (kind === "brand") {
      return '<a class="brand" href="#/">' +
        '<span class="mark">' + MARK + '</span>' +
        '<span class="brand-name"><b>فرص</b><i>فرص مجانية لطلاب مصر</i></span></a>' +
        '<a class="icon-btn" href="#/subscribe" aria-label="الاشتراك في التنبيهات">' + ic("mail", 19) + '</a>';
    }
    return '<button class="back" type="button" data-back>' + ic("back", 21) + '</button>' +
      '<span class="topbar-title">' + esc(title || "") + '</span>' +
      (kind === "cat"
        ? '<button class="icon-btn" type="button" data-share-cat aria-label="مشاركة القسم">' + ic("share", 18) + '</button>'
        : '<span style="width:38px"></span>');
  }
  function tabbarHTML(active) {
    return CATS.map(function (c) {
      var href = c.key === "all" ? "#/" : "#/c/" + c.key;
      return '<a href="' + href + '"' + (active === c.key ? ' aria-current="page"' : "") + '>' +
        ic(c.key === "all" ? "home" : (c.icon || "grid"), 21) + '<span>' + c.label + '</span></a>';
    }).join("");
  }
  function catsHTML(active) {
    return CATS.map(function (c) {
      var on = c.key === (active || "all");
      var href = c.key === "all" ? "#/" : "#/c/" + c.key;
      return '<a class="chip" href="' + href + '"' + (on ? ' aria-pressed="true"' : ' aria-pressed="false"') + '>' + c.label + '</a>';
    }).join("");
  }

  /* ---------- screens ---------- */
  function screenHome() {
    var open = openOpps();
    var soon = sortList(open.filter(function (o) { var d = daysLeft(o); return d !== null && d >= 0 && d <= 7; })).slice(0, 6);
    var list = filtered("all");
    var nSoon = open.filter(function (o) { var d = daysLeft(o); return d !== null && d >= 0 && d <= 7; }).length;
    return '<section class="hero">' +
        '<span class="eyebrow"><span class="pulse"></span>محدّث يوميًا</span>' +
        '<h1>فرص مجانية<br>لطلاب مصر</h1>' +
        '<p class="lede">مسابقات وكورسات وتطوع وفعاليات، مختارة ومحدّثة كل يوم.</p>' +
        '<div class="stats">' +
          '<div class="stat"><b>' + open.length + '</b><span>فرصة مفتوحة</span></div>' +
          '<div class="stat"><b>' + nSoon + '</b><span>تنتهي هذا الأسبوع</span></div>' +
          '<div class="stat"><b>4</b><span>أقسام</span></div>' +
        '</div>' +
      '</section>' +
      '<div class="searchwrap"><div class="search' + (state.q ? " has-value" : "") + '" id="search">' +
        ic("search", 19) +
        '<input id="q" type="search" inputmode="search" autocomplete="off" placeholder="ابحث عن فرصة أو جهة أو مجال" value="' + esc(state.q) + '" aria-label="بحث في الفرص">' +
        '<button class="clear" type="button" data-clear aria-label="مسح البحث">' + ic("x", 14) + '</button>' +
      '</div></div>' +
      '<nav class="cats" id="cats" aria-label="الأقسام">' + catsHTML("all") + '</nav>' +
      (soon.length
        ? '<div id="soonWrap"><div class="sec"><div><h2>تنتهي قريبًا</h2><div class="secsub">الفرص اللي آخر ميعادها قرب</div></div>' +
          '<a class="act" href="#/c/all">شوف الكل</a></div>' +
          '<div class="rail"><div class="rail-in">' + soon.map(card).join("") + '</div></div></div>'
        : "") +
      '<div class="sec"><div><h2 id="listTitle">كل الفرص</h2><div class="secsub" id="listCount">' + list.length + ' فرصة مفتوحة</div></div>' +
        '<button class="filterbtn" type="button" data-filter data-active="' + (filterCount() > 0) + '">' +
          ic("sliders", 15) + 'فلتر' + (filterCount() ? '<span class="badge">' + filterCount() + '</span>' : '') +
        '</button></div>' +
      sortRow() +
      '<div class="list" id="list">' + (list.length ? list.map(card).join("") : emptyBox()) + '</div>' +
      '<section class="grpband"><p>الفرص الجديدة بتنزل في جروب الواتساب الأول، انضم ووصلتك أول بأول.</p>' +
        '<a class="btn-primary" href="' + GROUP + '" target="_blank" rel="noopener noreferrer">انضم لجروب واتساب</a></section>' +
      '<div class="foot"><p>فرص · مشروع مجاني لطلاب مصر<br>آخر تحديث: ' + fmtDate(new Date().toISOString().slice(0, 10)) + '</p>' +
        '<span class="mini"><span class="mark">' + MARK + '</span>forsa-eg.github.io</span></div>' +
      '<div class="footlinks"><a href="all.html">كل الفرص</a> · <a href="#/sections">كل الأقسام</a> · <a href="' + SUGGEST + '" target="_blank" rel="noopener noreferrer">ابعت اقتراح</a> · <a href="' + GROUP + '" target="_blank" rel="noopener noreferrer">انضم لجروب واتساب</a> · <a href="about.html">عن الموقع</a><br><span class="sadaqa">صدقة جارية</span></div>';
  }

  function screenSections() {
    var open = openOpps();
    return '<div class="page-head"><div class="kicker">تصفّح</div><h1>الأقسام</h1>' +
        '<p>اختار القسم اللي يهمك، وهتلاقي الفرص المفتوحة فيه مرتبة بالأحدث.</p></div>' +
      '<div class="section-list">' +
        CATS.filter(function (c) { return c.key !== "all"; }).map(function (c) {
          var n = open.filter(function (o) { return c.kinds.indexOf(o.kind) >= 0; }).length;
          return '<a class="section-row" href="#/c/' + c.key + '">' +
            '<span class="sq">' + ic(c.icon, 21) + '</span>' +
            '<span class="tx"><b>' + c.label + '</b><span>' + c.desc + '</span></span>' +
            '<span class="cnt">' + n + '</span>' + ic("fwd", 16) + '</a>';
        }).join("") +
      '</div>' +
      '<div class="footlinks"><a href="all.html">كل الفرص</a> · <a href="' + GROUP + '" target="_blank" rel="noopener noreferrer">جروب واتساب</a> · <a href="' + SUGGEST + '" target="_blank" rel="noopener noreferrer">ابعت اقتراح</a> · <a href="about.html">عن الموقع</a></div>';
  }

  function screenCat(key) {
    var c = CATS.filter(function (x) { return x.key === key; })[0];
    if (!c || key === "all") return screenHome();
    var list = filtered(c.key);
    return '<div class="page-head">' +
        '<div class="kicker">قسم</div><h1>' + c.label + '</h1>' +
        '<p>' + c.desc + '</p>' +
        '<div class="countline" id="listCount">' + list.length + ' فرصة مفتوحة</div>' +
      '</div>' +
      '<nav class="cats" id="cats" aria-label="الأقسام">' + catsHTML(c.key) + '</nav>' +
      '<div class="sec"><div><h2 id="listTitle">الفرص</h2><div class="secsub">مرتبة بالأحدث</div></div>' +
        '<button class="filterbtn" type="button" data-filter data-active="' + (filterCount() > 0) + '">' +
          ic("sliders", 15) + 'فلتر' + (filterCount() ? '<span class="badge">' + filterCount() + '</span>' : '') +
        '</button></div>' +
      sortRow() +
      '<div class="list" id="list">' + (list.length ? list.map(card).join("") : emptyBox()) + '</div>';
  }

  var GOVS = ["القاهرة","الجيزة","الإسكندرية","الدقهلية","الشرقية","المنوفية","القليوبية","البحيرة","الغربية","بورسعيد","دمياط","الإسماعيلية","السويس","كفر الشيخ","الفيوم","بني سويف","المنيا","أسيوط","سوهاج","قنا","الأقصر","أسوان","البحر الأحمر","الوادي الجديد","مطروح","شمال سيناء","جنوب سيناء"];

  function screenSubscribe() {
    if (state.subbed) {
      return '<div class="subpage"><div class="success"><div class="ic">' + ic("check", 24) + '</div>' +
        '<h2>تم الاشتراك</h2>' +
        '<p>هنبعتلك أول إيميل مع أقرب دفعة فرص، وإيميل واحد كل أسبوع بعدها. تقدر تلغي في أي وقت.</p>' +
        '<a class="cta" href="#/">شوف الفرص المفتوحة</a>' +
        '<button class="again" type="button" data-reset-sub>استخدم إيميل تاني</button></div></div>';
    }
    return '<div class="subpage">' +
      '<div class="badge-ic">' + ic("mail", 25) + '</div>' +
      '<h1>خلّينا نبلّغك بالفرص الجديدة</h1>' +
      '<p class="lede">إيميل واحد كل أسبوع فيه أحدث الفرص المفتوحة اللي تناسب اهتمامك.</p>' +
      '<form class="form" id="subForm" novalidate>' +
        '<div class="field"><label for="email">إيميلك</label>' +
          '<input id="email" type="email" inputmode="email" autocomplete="email" placeholder="name@example.com" required></div>' +
        '<div class="field"><label>المجالات اللي تهمك <span class="opt">(اختياري)</span></label><div class="picks" id="picks">' +
          ["طبي", "هندسي", "ذكاء اصطناعي", "ريادة أعمال", "أخرى"].map(function (f) {
            return '<button class="pick" type="button" aria-pressed="false" data-field="' + f + '">' + f + '</button>';
          }).join("") +
        '</div><p class="hint">سيبها فاضية لو عايز كل الفرص.</p></div>' +
        '<div class="field"><label for="gov">محافظتك <span class="opt">(اختياري)</span></label>' +
          '<select id="gov" autocomplete="address-level1"><option value="">اختار محافظتك</option>' +
            GOVS.map(function (g) { return '<option value="' + g + '">' + g + '</option>'; }).join("") +
          '</select></div>' +
        '<button class="btn-primary" type="submit">اشترك</button>' +
        '<p class="fine">مفيش رسائل زيادة، وتقدر تلغي الاشتراك في أي وقت.</p>' +
        '<p class="submsg" id="subMsg" role="status" aria-live="polite" hidden></p>' +
      '</form>' +
      '<section class="grpband grpband--sub"><p>مستعجل ومش عايز تستنى الإيميل؟ الفرص بتنزل في جروب الواتساب أول بأول.</p>' +
        '<a class="btn-primary" href="' + GROUP + '" target="_blank" rel="noopener noreferrer">انضم لجروب واتساب</a></section>' +
      '<ul class="perks">' +
        '<li><span class="tick">' + ic("check", 12) + '</span>تنبيه قبل آخر ميعاد بيومين، عشان متفوّتش فرصة قربت تقفل.</li>' +
        '<li><span class="tick">' + ic("check", 12) + '</span>الفرص مفلترة على اهتمامك.</li>' +
        '<li><span class="tick">' + ic("check", 12) + '</span>كل الفرص مجانية، ومفيش أي رسوم أو وسطاء.</li>' +
      '</ul>' +
      '<p class="hint" style="margin:14px 0 0;text-align:center">لو الاستمارة مش بتشتغل عندك، <a href="' + FORM_VIEW + '" target="_blank" rel="noopener noreferrer" style="color:#1D4ED8;font-weight:700">افتحها في تاب جديد</a>.</p>' +
      '</div>';
  }

  /* ---------- routing ---------- */
  function parseHash() {
    var h = (location.hash || "#/").replace(/^#/, "");
    var parts = h.split("/").filter(Boolean);
    if (!parts.length) return { name: "home" };
    if (parts[0] === "c") return { name: "cat", key: decodeURIComponent(parts[1] || "all") };
    if (parts[0] === "sections") return { name: "sections" };
    if (parts[0] === "subscribe") return { name: "subscribe" };
    if (parts[0] === "o" && parts[1]) return { name: "redirect", code: decodeURIComponent(parts[1]) };
    return { name: "home" };
  }

  function render() {
    var r = parseHash();
    if (r.name === "redirect") { location.replace("o/" + encodeURIComponent(r.code) + ".html"); return; }
    var top = $("#topbar"), app = $("#app"), tab = $("#tabbar");
    var sb = $("#subbar");
    if (sb) sb.hidden = r.name !== "home";
    if (!READY) {
      top.innerHTML = topbarHTML("brand");
      app.innerHTML = '<div class="page-head"><h1>بنجهّز الفرص…</h1></div>';
      return;
    }
    var active = "";
    if (r.name === "home") { top.innerHTML = topbarHTML("brand"); app.innerHTML = screenHome(); active = "all"; }
    else if (r.name === "sections") { top.innerHTML = topbarHTML("brand"); app.innerHTML = screenSections(); active = "all"; }
    else if (r.name === "cat") { top.innerHTML = topbarHTML("cat", ""); app.innerHTML = screenCat(r.key); active = r.key; }
    else { top.innerHTML = topbarHTML("brand"); app.innerHTML = screenSubscribe(); active = ""; }
    tab.innerHTML = tabbarHTML(active);
    document.body.classList.add("has-tabbar");
    window.scrollTo(0, 0);
    wire(r);
    persist();
  }

  /* ---------- interactions ---------- */
  function refreshList(catKey) {
    var list = filtered(catKey || "all");
    var el = $("#list");
    if (el) el.innerHTML = list.length ? list.map(card).join("") : emptyBox();
    var c = $("#listCount");
    if (c) c.textContent = list.length ? list.length + " فرصة مفتوحة" : "مفيش نتائج";
    var sw = $("#soonWrap");
    if (sw) sw.style.display = (state.q.trim() || filterCount()) ? "none" : "";
    var lt = $("#listTitle");
    if (lt) lt.textContent = state.q.trim() ? "نتائج البحث" : (parseHash().name === "cat" ? "الفرص" : "كل الفرص");
    var btn = $("[data-filter]");
    if (btn) {
      var n = filterCount();
      btn.setAttribute("data-active", n > 0);
      btn.innerHTML = ic("sliders", 15) + "فلتر" + (n ? '<span class="badge">' + n + "</span>" : "");
    }
    wireList();
  }

  function wireList() {
    var reset = $("[data-reset]");
    if (reset) reset.addEventListener("click", function () {
      state.q = ""; state.fields = {}; state.mode = "all"; render();
    });
    all("[data-share]").forEach(function (b) {
      if (b.dataset.wired) return;
      b.dataset.wired = "1";
      b.addEventListener("click", function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        openShare(this.getAttribute("data-share"));
      });
    });
    all("[data-sort]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.sort = this.getAttribute("data-sort");
        sortTouched = true;
        var r = parseHash();
        render();
        if (r.name === "cat") refreshList(r.key);
      });
    });
  }

  function wire(r) {
    var q = $("#q");
    if (q) {
      q.addEventListener("input", function () {
        state.q = this.value;
        var wrap = $("#search");
        if (wrap) wrap.classList.toggle("has-value", !!this.value);
        refreshList(r.key);
      });
    }
    var clr = $("[data-clear]");
    if (clr) clr.addEventListener("click", function () {
      state.q = ""; var i = $("#q"); if (i) { i.value = ""; i.focus(); }
      var wrap = $("#search"); if (wrap) wrap.classList.remove("has-value");
      refreshList(r.key);
    });
    all("[data-back]").forEach(function (b) {
      b.addEventListener("click", function () { if (history.length > 1) history.back(); else location.hash = "#/"; });
    });
    var shareCat = $("[data-share-cat]");
    if (shareCat) shareCat.addEventListener("click", function () {
      var url = location.href;
      if (navigator.share) navigator.share({ title: "فرص", url: url }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast("تم نسخ اللينك"); });
      else toast(url);
    });
    var filterBtn = $("[data-filter]");
    if (filterBtn) filterBtn.addEventListener("click", function () { openSheet(r.key); });

    var form = $("#subForm");
    if (form) {
      all("#picks .pick").forEach(function (p) {
        p.addEventListener("click", function () {
          this.setAttribute("aria-pressed", this.getAttribute("aria-pressed") === "true" ? "false" : "true");
        });
      });
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var v = ($("#email").value || "").trim();
        var msg = $("#subMsg");
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
          toast("اكتب إيميل صحيح"); $("#email").focus(); return;
        }
        var fields = [];
        fields.push([EMAIL_ENTRY, v]);
        all("#picks .pick").filter(function (p) { return p.getAttribute("aria-pressed") === "true"; })
          .forEach(function (p) { fields.push([FIELD_ENTRY, p.getAttribute("data-field")]); });
        var gov = ($("#gov").value || "").trim();
        if (gov) fields.push([GOV_ENTRY, gov]);
        var btn = $("button[type=submit]", form);
        if (btn) { btn.disabled = true; btn.textContent = "بنسجّل اشتراكك..."; }
        if (msg) { msg.hidden = true; }
        postForm(fields).then(function (ok) {
          if (ok) { state.subbed = true; markPrompt(); render(); toast("تم الاشتراك"); return; }
          if (btn) { btn.disabled = false; btn.textContent = "اشترك"; }
          if (msg) {
            msg.hidden = false;
            msg.innerHTML = 'مش قادرين نسجّل الاشتراك دلوقتي. جرّب تاني، أو <a href="' + FORM_VIEW + '" target="_blank" rel="noopener noreferrer">افتح الاستمارة</a>.';
          }
        });
      });
    }
    var resetSub = $("[data-reset-sub]");
    if (resetSub) resetSub.addEventListener("click", function () { state.subbed = false; render(); });

    all("[data-share]").forEach(function (b) {
      b.addEventListener("click", function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        openShare(this.getAttribute("data-share"));
      });
    });
    wireList();
    stuckWatch();
  }

  function stuckWatch() {
    var cats = $("#cats");
    if (!cats) return;
    var onScroll = function () {
      var top = cats.getBoundingClientRect().top;
      cats.classList.toggle("stuck", top <= 59);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- filter sheet ---------- */
  function openSheet(catKey) {
    var scrim = $("#scrim"), sheet = $("#sheet");
    sheet.innerHTML = '<div class="grab"></div><h2>فلترة الفرص</h2>' +
      '<div class="grp"><h3>المجال</h3><div class="picks">' +
        FIELDS.map(function (f) {
          return '<button class="pick" type="button" aria-pressed="' + !!state.fields[f] + '" data-sfield="' + f + '">' + f + '</button>';
        }).join("") +
      '</div></div>' +
      '<div class="grp"><h3>الشكل</h3><div class="picks">' +
        [["all", "الكل"], ["offline", "أوفلاين"], ["online", "أونلاين"]].map(function (m) {
          return '<button class="pick" type="button" aria-pressed="' + (state.mode === m[0]) + '" data-smode="' + m[0] + '">' + m[1] + '</button>';
        }).join("") +
      '</div></div>' +
      '<div class="actions"><button class="btn-primary" type="button" data-sapply>اعرض ' + filtered(catKey).length + ' فرصة</button>' +
        '<button class="ghost" type="button" data-sclear>مسح</button></div>';
    sheet.hidden = false; scrim.hidden = false;
    requestAnimationFrame(function () { sheet.classList.add("open"); scrim.classList.add("open"); });
    var applyCount = function () {
      var b = $("[data-sapply]", sheet);
      if (b) b.textContent = "اعرض " + filtered(catKey).length + " فرصة";
    };
    all("[data-sfield]", sheet).forEach(function (b) {
      b.addEventListener("click", function () {
        var f = this.getAttribute("data-sfield");
        var on = this.getAttribute("aria-pressed") === "true";
        if (on) delete state.fields[f]; else state.fields[f] = true;
        this.setAttribute("aria-pressed", !on);
        applyCount();
      });
    });
    all("[data-smode]", sheet).forEach(function (b) {
      b.addEventListener("click", function () {
        state.mode = this.getAttribute("data-smode");
        all("[data-smode]", sheet).forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        applyCount();
      });
    });
    $("[data-sclear]", sheet).addEventListener("click", function () {
      state.fields = {}; state.mode = "all";
      all("[data-sfield]", sheet).forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      all("[data-smode]", sheet).forEach(function (x) { x.setAttribute("aria-pressed", x.getAttribute("data-smode") === "all"); });
      applyCount();
    });
    $("[data-sapply]", sheet).addEventListener("click", function () { closeSheet(); refreshList(catKey); });
    scrim.addEventListener("click", closeSheet, { once: true });
  }
  function closeSheet() {
    var scrim = $("#scrim"), sheet = $("#sheet");
    sheet.classList.remove("open"); scrim.classList.remove("open");
    setTimeout(function () { sheet.hidden = true; scrim.hidden = true; }, 260);
  }

  /* ---------- share sheet ---------- */
  function oppLink(code) { return SITE + 'o/' + encodeURIComponent(code) + '.html'; }
  function openShare(code) {
    var o = DATA.filter(function (x) { return x.code === code; })[0] || {};
    var url = oppLink(code);
    var txt = (o.title || "فرصة") + (o.deadline ? "\nآخر ميعاد: " + fmtDate(o.deadline) : "") + "\n" + url;
    var canNative = !!(navigator.share);
    var scrim = $("#scrim"), sheet = $("#sheet");
    sheet.innerHTML = '<div class="grab"></div><h2>شير الفرصة</h2>' +
      (o.title ? '<p class="hint" style="margin:-4px 0 14px">' + esc(o.title) + '</p>' : '') +
      '<div class="stackbtns">' +
        '<a class="btn-primary" href="https://wa.me/?text=' + encodeURIComponent(txt) + '" target="_blank" rel="noopener noreferrer">شير على واتساب</a>' +
        '<button class="btn-ghost" type="button" data-copy="' + esc(url) + '">انسخ اللينك</button>' +
        (canNative ? '<button class="btn-ghost" type="button" data-nshare>المزيد</button>' : '') +
      '</div>';
    sheet.hidden = false; scrim.hidden = false;
    requestAnimationFrame(function () { sheet.classList.add("open"); scrim.classList.add("open"); });
    var ns = $("[data-nshare]", sheet);
    if (ns) ns.addEventListener("click", function () {
      navigator.share({ title: "فرص · " + (o.title || ""), text: txt, url: url }).then(function () { closeSheet(); }).catch(function () {});
    });
    var cp = $("[data-copy]", sheet);
    if (cp) cp.addEventListener("click", function () {
      var link = this.getAttribute("data-copy");
      if (navigator.clipboard) navigator.clipboard.writeText(link).then(function () { toast("تم نسخ اللينك"); }).catch(function () { toast(link); });
      else toast(link);
    });
    scrim.addEventListener("click", closeSheet, { once: true });
  }

  /* ---------- toast ---------- */
  var toastT;
  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }

  /* ---------- boot ---------- */
  document.addEventListener("click", function (e) {
    if (!e.target.closest) return;
    if (e.target.closest("[data-prompt-close],[data-prompt-dismiss]")) { closePrompt(); return; }
    if (e.target.closest("#promptScrim")) { closePrompt(); return; }
    if (e.target.closest("[data-prompt-go]")) { closePrompt(); location.hash = "#/subscribe"; }
  });
  window.addEventListener("hashchange", render);
  restore();
  render();
  load(function (items) {
    items.forEach(function (o, i) { o._n = i; });
    DATA = items.reverse();          /* newest added first */
    DATA.forEach(function (o, i) {
      o._n = i;
      o._s = nrm([o.title, o.org, o.field, o.subfield, o.place, o.kindLabel,
                  o.note, o.conditions, o.date_text, o.mode, o.code].join(" "));
    });
    READY = true;
    render();
    var vkey = "forsa.visits", visits = 0, lastPrompt = 0;
    try {
      visits = parseInt(localStorage.getItem(vkey) || "0", 10) + 1;
      localStorage.setItem(vkey, String(visits));
      lastPrompt = parseInt(localStorage.getItem("forsa.promptAt") || "0", 10);
    } catch (e) {}
    /* the email prompt never blocks a first landing, and comes back at most
       once a week, so a returning reader gets straight to the list */
    var week = 7 * 24 * 60 * 60 * 1000;
    var duePrompt = visits >= 2 && !promptSeen() && !state.subbed && (!lastPrompt || (Date.now() - lastPrompt) > week);
    if (duePrompt && parseHash().name !== "subscribe") {
      try { localStorage.setItem("forsa.promptAt", String(Date.now())); } catch (e) {}
      setTimeout(openPrompt, 1200);
    }
  });
})();
