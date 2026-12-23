/* =====================================================================
   Common Utilities: Header/Footer, Theme, Global Search, Progress, Quiz
   ===================================================================== */

(function () {
  const STORAGE_KEYS = {
    theme: 'dtt_theme',
    mzDone: 'gdz_completed',
    gdDone: 'gd_completed',
    bookmarks: 'dtt_bookmarks',
    scores: 'dtt_quiz_scores',
    learner: 'dtt_learner_name'
  };

  const PAGES = [
    { id: 'home', href: 'index.html', icon: '🏠', label: 'হোম' },
    { id: 'meet-zoom', href: 'meet-zoom.html', icon: '📹', label: 'Meet ও Zoom' },
    { id: 'drive', href: 'google-drive.html', icon: '☁️', label: 'Google Drive' },
    { id: 'compare', href: 'compare.html', icon: '📊', label: 'তুলনা ও সিদ্ধান্ত' },
    { id: 'quiz', href: 'quiz.html', icon: '🎯', label: 'কুইজ হাব' }
  ];

  const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  function toBn(num) {
    return String(num).replace(/\d/g, d => BN_DIGITS[Number(d)]);
  }

  function getJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function setJson(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  /* ---------------- Toast Notification ---------------- */
  let toastTimer = null;
  function showToast(msg) {
    let el = document.getElementById('dttToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'dttToast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  /* ---------------- Theme ---------------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const btn = document.getElementById('themeToggle');
    if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme) || 'light';
    applyTheme(saved);
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme') || 'light';
    const next = cur === 'dark' ? 'light' : 'dark';
    localStorage.setItem(STORAGE_KEYS.theme, next);
    applyTheme(next);
    showToast(next === 'dark' ? '🌙 ডার্ক মোড চালু হয়েছে' : '☀️ লাইট মোড চালু হয়েছে');
  }

  /* ---------------- Progress Stats ---------------- */
  function getOverallStats() {
    const data = window.TUTORIAL_DATA;
    const mzTotal = data.meetZoomSteps.length;
    const gdTotal = data.driveSteps.length;
    const mzDone = getJson(STORAGE_KEYS.mzDone, []).filter(id => data.meetZoomSteps.some(s => s.id === id));
    const gdDone = getJson(STORAGE_KEYS.gdDone, []).filter(id => data.driveSteps.some(s => s.id === id));
    const scores = getJson(STORAGE_KEYS.scores, {});
    const quizCount = ['meetZoom', 'drive', 'combined'].filter(k => scores[k] != null).length;

    const totalItems = mzTotal + gdTotal + 2; // +2 for 2 main quizzes
    const doneItems = mzDone.length + gdDone.length + (scores.meetZoom != null ? 1 : 0) + (scores.drive != null ? 1 : 0);
    const pct = Math.round((doneItems / totalItems) * 100);

    return {
      mzDone: mzDone.length, mzTotal,
      gdDone: gdDone.length, gdTotal,
      mzPct: Math.round((mzDone.length / mzTotal) * 100),
      gdPct: Math.round((gdDone.length / gdTotal) * 100),
      doneItems, totalItems, pct,
      scores, quizCount,
      bookmarks: getJson(STORAGE_KEYS.bookmarks, [])
    };
  }

  function updateGlobalProgressBar() {
    const stats = getOverallStats();
    const fill = document.getElementById('globalProgressFill');
    const txt = document.getElementById('globalProgressTxt');
    if (fill) fill.style.width = stats.pct + '%';
    if (txt) txt.textContent = `${toBn(stats.doneItems)}/${toBn(stats.totalItems)} সম্পন্ন • ${toBn(stats.pct)}%`;
  }

  /* ---------------- Bookmarks ---------------- */
  function toggleBookmark(key, title, href) {
    const list = getJson(STORAGE_KEYS.bookmarks, []);
    const idx = list.findIndex(b => b.key === key);
    if (idx >= 0) {
      list.splice(idx, 1);
      setJson(STORAGE_KEYS.bookmarks, list);
      showToast('বুকমার্ক সরানো হয়েছে');
      return false;
    }
    list.push({ key, title, href });
    setJson(STORAGE_KEYS.bookmarks, list);
    showToast('⭐ বুকমার্কে সংরক্ষিত হয়েছে!');
    return true;
  }

  function isBookmarked(key) {
    return getJson(STORAGE_KEYS.bookmarks, []).some(b => b.key === key);
  }

  /* ---------------- Copy Chips ---------------- */
  function bindCopyChips(root = document) {
    root.querySelectorAll('[data-copy]').forEach(btn => {
      if (btn.dataset.copyBound) return;
      btn.dataset.copyBound = '1';
      btn.addEventListener('click', () => {
        const text = btn.dataset.copy;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => showToast(`📋 কপি হয়েছে: ${text}`)).catch(() => fallbackCopy(text));
        } else {
          fallbackCopy(text);
        }
      });
    });
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast(`📋 কপি হয়েছে: ${text}`);
  }

  /* ---------------- Global Search Index ---------------- */
  function buildSearchIndex() {
    const data = window.TUTORIAL_DATA;
    const items = [];
    data.meetZoomSteps.forEach(s => {
      items.push({
        title: `${s.icon} ${s.title} — Meet ও Zoom`,
        sub: 'Meet ও Zoom টিউটোরিয়াল',
        href: `meet-zoom.html?step=${s.id}`,
        text: (s.title + ' ' + s.keywords + ' ' + s.html.replace(/<[^>]+>/g, ' ')).toLowerCase()
      });
    });
    data.driveSteps.forEach(s => {
      items.push({
        title: `${s.icon} ${s.title} — Google Drive`,
        sub: 'Google Drive টিউটোরিয়াল',
        href: `google-drive.html?step=${s.id}`,
        text: (s.title + ' ' + s.keywords + ' ' + s.html.replace(/<[^>]+>/g, ' ')).toLowerCase()
      });
    });
    items.push({
      title: '📊 Meet বনাম Zoom — তুলনামূলক টেবিল',
      sub: 'তুলনা ও সিদ্ধান্ত সহায়ক পেজ',
      href: 'compare.html?tab=table',
      text: 'তুলনা table compare রেকর্ড ব্রেকআউট রুম ক্যাপশন নিরাপত্তা ওয়েবিনার লাইভ স্ট্রিমিং'.toLowerCase()
    });
    items.push({
      title: '⚖️ সুবিধা ও অসুবিধা (Meet ও Zoom)',
      sub: 'তুলনা ও সিদ্ধান্ত সহায়ক পেজ',
      href: 'compare.html?tab=proscons',
      text: 'সুবিধা অসুবিধা pros cons zoombombing google workspace'.toLowerCase()
    });
    items.push({
      title: '🧭 সঠিক টুল বাছুন (Interactive Finder)',
      sub: 'আপনার কাজের জন্য কোন টুল সেরা তা জানুন',
      href: 'compare.html?tab=finder',
      text: 'সিদ্ধান্ত বাছাই finder কোনটি ভালো কোনটি বেছে নেবেন'.toLowerCase()
    });
    items.push({
      title: '🧪 Google Drive সিমুলেটর',
      sub: 'ফোল্ডার তৈরি, আপলোড, Trash Restore ও type:pdf অনুশীলন করুন',
      href: 'google-drive.html?tab=simulator',
      text: 'সিমুলেটর প্র্যাকটিস অনুশীলন trash restore offline type:pdf'.toLowerCase()
    });
    items.push({
      title: '🎯 কুইজ হাব ও সার্টিফিকেট',
      sub: 'Meet & Zoom, Google Drive এবং মিশ্র চ্যালেঞ্জ কুইজ',
      href: 'quiz.html',
      text: 'কুইজ quiz পরীক্ষা স্কোর সার্টিফিকেট certificate'.toLowerCase()
    });
    return items;
  }

  function renderSearchModal() {
    if (document.getElementById('searchOverlay')) return;
    const overlay = document.createElement('div');
    overlay.id = 'searchOverlay';
    overlay.className = 'search-overlay';
    overlay.innerHTML = `
      <div class="search-modal" role="dialog" aria-label="সাইট সার্চ">
        <div class="search-modal-head">
          <span>🔍</span>
          <input id="globalSearchInput" type="text" placeholder="যেকোনো টপিক খুঁজুন... (যেমন: রিস্টোর, অফলাইন, ৪০ মিনিট, রেকর্ডিং)">
          <button class="icon-btn" id="closeSearchBtn" title="বন্ধ করুন">✕</button>
        </div>
        <div class="search-results" id="globalSearchResults"></div>
      </div>`;
    document.body.appendChild(overlay);

    const input = document.getElementById('globalSearchInput');
    const results = document.getElementById('globalSearchResults');
    const index = buildSearchIndex();

    function paint(query) {
      const q = query.trim().toLowerCase();
      const hits = q ? index.filter(it => it.text.includes(q)) : index.slice(0, 7);
      if (!hits.length) {
        results.innerHTML = `<div style="padding:18px;text-align:center;color:var(--muted);">"<strong>${query}</strong>" এর জন্য কোনো ফলাফল পাওয়া যায়নি।</div>`;
        return;
      }
      results.innerHTML = hits.map(h => `
        <a class="search-hit" href="${h.href}">
          <strong>${h.title}</strong>
          <small>${h.sub}</small>
        </a>`).join('');
    }

    input.addEventListener('input', () => paint(input.value));
    overlay.addEventListener('click', e => { if (e.target === overlay) closeSearch(); });
    document.getElementById('closeSearchBtn').addEventListener('click', closeSearch);
    paint('');
  }

  function openSearch() {
    renderSearchModal();
    const overlay = document.getElementById('searchOverlay');
    overlay.classList.add('open');
    setTimeout(() => document.getElementById('globalSearchInput').focus(), 40);
  }

  function closeSearch() {
    const overlay = document.getElementById('searchOverlay');
    if (overlay) overlay.classList.remove('open');
  }

  /* ---------------- Render Header & Footer ---------------- */
  function renderLayout(activePageId) {
    initTheme();
    const headerHost = document.getElementById('siteHeader');
    if (headerHost) {
      headerHost.className = 'site-header';
      headerHost.innerHTML = `
        <div class="header-inner">
          <a href="index.html" class="brand">
            <span class="brand-mark">📚</span>
            <span>ডিজিটাল টুলস গাইড<small>Meet • Zoom • Google Drive</small></span>
          </a>
          <nav class="top-nav" id="topNav">
            ${PAGES.map(p => `<a href="${p.href}" class="${p.id === activePageId ? 'active' : ''}">${p.icon} ${p.label}</a>`).join('')}
          </nav>
          <div class="header-actions">
            <button class="icon-btn" id="openSearchBtn" title="খুঁজুন (Ctrl+K)">🔍</button>
            <button class="icon-btn" id="themeToggle" title="ডার্ক/লাইট মোড">${document.documentElement.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙'}</button>
            <button class="icon-btn mobile-menu-btn" id="mobileMenuBtn" title="মেনু">☰</button>
          </div>
        </div>
        <div class="header-progress">
          <div class="header-progress-inner">
            <span>📈 সামগ্রিক অগ্রগতি</span>
            <div class="progress-bar"><div class="progress-fill" id="globalProgressFill"></div></div>
            <span id="globalProgressTxt">০%</span>
          </div>
        </div>`;

      document.getElementById('themeToggle').addEventListener('click', toggleTheme);
      document.getElementById('openSearchBtn').addEventListener('click', openSearch);
      document.getElementById('mobileMenuBtn').addEventListener('click', () => {
        document.getElementById('topNav').classList.toggle('open');
      });
    }

    const footerHost = document.getElementById('siteFooter');
    if (footerHost) {
      footerHost.className = 'site-footer';
      footerHost.innerHTML = `
        <div class="footer-inner">
          <span>📚 ডিজিটাল টুলস ইন্টারঅ্যাক্টিভ টিউটোরিয়াল — Google Meet, Zoom ও Google Drive</span>
          <div class="footer-links">
            ${PAGES.map(p => `<a href="${p.href}">${p.label}</a>`).join('')}
          </div>
        </div>`;
    }

    // Keyboard shortcut for search (Ctrl+K or /)
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
      } else if (e.key === 'Escape') {
        closeSearch();
      }
    });

    updateGlobalProgressBar();
    bindCopyChips(document);
  }

  /* ---------------- Tabs Helper ---------------- */
  function initTabs(container, onSwitch) {
    const btns = container.querySelectorAll('.tab-btn');
    const panels = container.querySelectorAll('.tab-panel');

    function activate(tabId, updateUrl) {
      btns.forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
      panels.forEach(p => p.classList.toggle('active', p.id === 'panel-' + tabId));
      if (updateUrl && window.history && window.history.replaceState) {
        const url = new URL(window.location.href);
        url.searchParams.set('tab', tabId);
        window.history.replaceState({}, '', url);
      }
      if (onSwitch) onSwitch(tabId);
    }

    btns.forEach(b => b.addEventListener('click', () => activate(b.dataset.tab, true)));
    return activate;
  }

  /* ---------------- Reusable Quiz Engine ---------------- */
  function mountQuiz(container, questions, quizKey, title) {
    if (!container) return;
    let answered = 0;
    let score = 0;
    const savedScores = getJson(STORAGE_KEYS.scores, {});
    const prevBest = savedScores[quizKey];

    container.innerHTML = `
      <div class="quiz-meta">
        <div>
          <strong>${title}</strong>
          <div style="font-size:.86rem;color:var(--muted);">মোট প্রশ্ন: ${toBn(questions.length)}টি ${prevBest != null ? `• পূর্ববর্তী সেরা স্কোর: <strong>${toBn(prevBest)}%</strong>` : ''}</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <span class="badge badge-drive" id="${quizKey}-live">উত্তর: ০/${toBn(questions.length)}</span>
          <button class="btn btn-outline btn-sm" id="${quizKey}-retry">🔄 আবার শুরু</button>
        </div>
      </div>
      <div id="${quizKey}-questions"></div>
      <div id="${quizKey}-result"></div>`;

    const qHost = container.querySelector(`#${quizKey}-questions`);
    const resHost = container.querySelector(`#${quizKey}-result`);
    const liveBadge = container.querySelector(`#${quizKey}-live`);

    questions.forEach((item, qi) => {
      const qDiv = document.createElement('div');
      qDiv.className = 'quiz-q';
      qDiv.innerHTML = `<p>${toBn(qi + 1)}. ${item.q}</p>`;
      item.options.forEach((opt, oi) => {
        const btn = document.createElement('button');
        btn.className = 'opt';
        btn.textContent = opt;
        btn.addEventListener('click', () => {
          if (qDiv.dataset.answered) return;
          qDiv.dataset.answered = '1';
          answered++;
          qDiv.querySelectorAll('.opt').forEach((b, bi) => {
            b.disabled = true;
            if (bi === item.answer) b.classList.add('correct');
          });
          if (oi === item.answer) score++;
          else btn.classList.add('wrong');

          liveBadge.textContent = `উত্তর: ${toBn(answered)}/${toBn(questions.length)} • সঠিক: ${toBn(score)}`;

          if (answered === questions.length) {
            const pct = Math.round((score / questions.length) * 100);
            const allScores = getJson(STORAGE_KEYS.scores, {});
            if (allScores[quizKey] == null || pct > allScores[quizKey]) {
              allScores[quizKey] = pct;
              setJson(STORAGE_KEYS.scores, allScores);
            }
            updateGlobalProgressBar();

            let bg, color, msg;
            if (pct === 100) {
              bg = 'var(--secondary-soft)'; color = '#15803d';
              msg = `🎉 অসাধারণ! আপনি সব প্রশ্নের সঠিক উত্তর দিয়েছেন (${toBn(score)}/${toBn(questions.length)} • ১০০%)!`;
            } else if (pct >= 50) {
              bg = 'var(--warning-soft)'; color = 'var(--warning-text)';
              msg = `👍 ভালো করেছেন! স্কোর: ${toBn(score)}/${toBn(questions.length)} (${toBn(pct)}%)। আবার চেষ্টা করে ১০০% করুন।`;
            } else {
              bg = 'var(--danger-soft)'; color = 'var(--danger-text)';
              msg = `📚 স্কোর: ${toBn(score)}/${toBn(questions.length)} (${toBn(pct)}%)। টিউটোরিয়ালটি আরেকবার পড়ে আবার চেষ্টা করুন!`;
            }
            resHost.innerHTML = `<div class="quiz-result" style="background:${bg};color:${color};">${msg}
              <div style="margin-top:12px;"><a href="quiz.html?tab=results" class="btn btn-primary btn-sm">🏆 ফলাফল ও সার্টিফিকেট দেখুন</a></div>
            </div>`;
            resHost.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        });
        qDiv.appendChild(btn);
      });
      qHost.appendChild(qDiv);
    });

    container.querySelector(`#${quizKey}-retry`).addEventListener('click', () => {
      mountQuiz(container, questions, quizKey, title);
    });
  }

  /* ---------------- Reusable Compare Table Renderer ---------------- */
  function renderCompareSection(host) {
    const rows = window.TUTORIAL_DATA.compareRows;
    let currentCat = 'all';
    let highlight = true;
    let query = '';

    host.innerHTML = `
      <div class="filter-row">
        <button class="filter-pill active" data-cat="all">সব বৈশিষ্ট্য</button>
        <button class="filter-pill" data-cat="free">ফ্রি সুবিধা</button>
        <button class="filter-pill" data-cat="features">মিটিং ফিচার</button>
        <button class="filter-pill" data-cat="paid">পেইড ফিচার</button>
        <button class="filter-pill" data-cat="security">নিরাপত্তা ও সিঙ্ক</button>
        <input class="input" style="margin-left:auto;min-width:190px;padding:7px 12px;" id="cmpSearch" placeholder="বৈশিষ্ট্য ফিল্টার করুন...">
        <label style="display:inline-flex;align-items:center;gap:6px;font-size:.9rem;cursor:pointer;">
          <input type="checkbox" id="cmpHighlight" checked> সেরা ঘর হাইলাইট
        </label>
      </div>
      <div class="table-wrap">
        <table class="compare-table" id="cmpTable">
          <thead>
            <tr>
              <th>বৈশিষ্ট্য</th>
              <th class="col-meet">🟢 Google Meet</th>
              <th class="col-zoom">🔵 Zoom</th>
            </tr>
          </thead>
          <tbody id="cmpBody"></tbody>
        </table>
      </div>
      <div class="tip">💡 সহজ ভাষায়: <strong>শিক্ষা ও দৈনন্দিন ব্যবহারে Meet</strong>, আর <strong>ওয়েবিনার, রেকর্ডিং ও প্রফেশনাল মিটিংয়ে Zoom</strong> বেশি জনপ্রিয়।</div>`;

    const tbody = host.querySelector('#cmpBody');
    const table = host.querySelector('#cmpTable');

    function draw() {
      const q = query.trim().toLowerCase();
      const filtered = rows.filter(r => {
        const matchCat = currentCat === 'all' || r.cat === currentCat;
        const matchQ = !q || (r.feature + ' ' + r.meet + ' ' + r.zoom).toLowerCase().includes(q);
        return matchCat && matchQ;
      });
      table.classList.toggle('no-highlight', !highlight);
      if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="3" style="text-align:center;color:var(--muted);padding:20px;">কোনো মিল পাওয়া যায়নি।</td></tr>`;
        return;
      }
      tbody.innerHTML = filtered.map(r => `
        <tr>
          <td>${r.feature}</td>
          <td class="${r.meetWin ? 'win' : ''}">${r.meet}</td>
          <td class="${r.zoomWin ? 'win' : ''}">${r.zoom}</td>
        </tr>`).join('');
    }

    host.querySelectorAll('.filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        host.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCat = btn.dataset.cat;
        draw();
      });
    });

    host.querySelector('#cmpSearch').addEventListener('input', e => { query = e.target.value; draw(); });
    host.querySelector('#cmpHighlight').addEventListener('change', e => { highlight = e.target.checked; draw(); });
    draw();
  }

  /* ---------------- Reusable Pros/Cons Renderer ---------------- */
  function renderProsConsSection(host) {
    const { prosCons, decisions } = window.TUTORIAL_DATA;
    host.innerHTML = `
      <h2>🟢 Google Meet</h2>
      <div class="pc-grid">
        <div class="pc-card pros">
          <h4>✅ সুবিধা</h4>
          <ul>${prosCons.meet.pros.map(x => `<li>${x}</li>`).join('')}</ul>
        </div>
        <div class="pc-card cons">
          <h4>❌ অসুবিধা</h4>
          <ul>${prosCons.meet.cons.map(x => `<li>${x}</li>`).join('')}</ul>
        </div>
      </div>

      <h2>🔵 Zoom</h2>
      <div class="pc-grid">
        <div class="pc-card pros">
          <h4>✅ সুবিধা</h4>
          <ul>${prosCons.zoom.pros.map(x => `<li>${x}</li>`).join('')}</ul>
        </div>
        <div class="pc-card cons">
          <h4>❌ অসুবিধা</h4>
          <ul>${prosCons.zoom.cons.map(x => `<li>${x}</li>`).join('')}</ul>
        </div>
      </div>

      <div class="decision">
        <h4>🎯 কোনটি বেছে নেবেন?</h4>
        ${decisions.map(d => `
          <div class="decision-item" style="border-left-color:${d.tag === 'meet' ? '#00832d' : '#2D8CFF'};">
            <b>${d.role}</b> → <span class="badge ${d.tag === 'meet' ? 'badge-meet' : 'badge-zoom'}">${d.tool}</span> (${d.reason})
          </div>`).join('')}
      </div>`;
  }

  window.DTT = {
    STORAGE_KEYS,
    toBn,
    getJson,
    setJson,
    showToast,
    getOverallStats,
    updateGlobalProgressBar,
    toggleBookmark,
    isBookmarked,
    bindCopyChips,
    openSearch,
    renderLayout,
    initTabs,
    mountQuiz,
    renderCompareSection,
    renderProsConsSection
  };
})();
