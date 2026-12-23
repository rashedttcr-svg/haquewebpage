/* =====================================================================
   google-drive.html — Page Controller + Interactive Drive Simulator
   ===================================================================== */

(function () {
  DTT.renderLayout('drive');
  const allSteps = window.TUTORIAL_DATA.driveSteps;
  const basicsSteps = allSteps.filter(s => s.group === 'basics');
  const fileSteps = allSteps.filter(s => s.group === 'files');
  const recoverySteps = allSteps.filter(s => s.group === 'recovery');

  function getDone() {
    return DTT.getJson(DTT.STORAGE_KEYS.gdDone, []);
  }
  function markDone(id) {
    const done = getDone();
    if (!done.includes(id)) {
      done.push(id);
      DTT.setJson(DTT.STORAGE_KEYS.gdDone, done);
    }
    updateBadge();
    DTT.updateGlobalProgressBar();
  }
  function updateBadge() {
    const done = getDone().filter(id => allSteps.some(s => s.id === id));
    const el = document.getElementById('gdProgressBadge');
    if (el) el.textContent = `${DTT.toBn(done.length)}/${DTT.toBn(allSteps.length)} ধাপ সম্পন্ন`;
  }

  function createStepper(steps, navId, mainId, label, initialStepId) {
    const navEl = document.getElementById(navId);
    const mainEl = document.getElementById(mainId);
    let idx = 0;
    if (initialStepId) {
      const found = steps.findIndex(s => s.id === initialStepId);
      if (found >= 0) idx = found;
    }

    function renderNav() {
      const done = getDone();
      navEl.innerHTML = `<div class="side-nav-title">${label}</div>`;
      steps.forEach((s, i) => {
        const b = document.createElement('button');
        b.innerHTML = `<span class="step-num">${DTT.toBn(i + 1)}</span><span>${s.icon} ${s.title}</span>`;
        if (i === idx) b.classList.add('active');
        if (done.includes(s.id)) b.classList.add('done');
        b.addEventListener('click', () => {
          idx = i;
          render();
          window.scrollTo({ top: 120, behavior: 'smooth' });
        });
        navEl.appendChild(b);
      });
    }

    function render() {
      const s = steps[idx];
      const bmKey = 'gd_' + s.id;
      const saved = DTT.isBookmarked(bmKey);
      markDone(s.id);

      mainEl.innerHTML = `
        <div class="card">
          <div class="step-header-bar">
            <span class="badge badge-drive">ধাপ ${DTT.toBn(idx + 1)} / ${DTT.toBn(steps.length)}</span>
            <button class="bookmark-btn ${saved ? 'saved' : ''}" id="${mainId}-bm">${saved ? '★ বুকমার্ক করা হয়েছে' : '☆ বুকমার্ক করুন'}</button>
          </div>
          ${s.html}
          <div class="nav-btns">
            ${idx > 0 ? `<button class="btn btn-prev" id="${mainId}-prev">← পূর্ববর্তী</button>` : ''}
            ${idx < steps.length - 1 ? `<button class="btn btn-next" id="${mainId}-next">পরবর্তী →</button>` : `<button class="btn btn-success" style="margin-left:auto;" id="${mainId}-goSim">🧪 সিমুলেটরে অনুশীলন →</button>`}
          </div>
        </div>`;

      DTT.bindCopyChips(mainEl);
      mainEl.querySelector(`#${mainId}-bm`).addEventListener('click', e => {
        const nowSaved = DTT.toggleBookmark(bmKey, `${s.icon} ${s.title} (Google Drive)`, `google-drive.html?step=${s.id}`);
        e.currentTarget.classList.toggle('saved', nowSaved);
        e.currentTarget.textContent = nowSaved ? '★ বুকমার্ক করা হয়েছে' : '☆ বুকমার্ক করুন';
      });

      const prev = mainEl.querySelector(`#${mainId}-prev`);
      const next = mainEl.querySelector(`#${mainId}-next`);
      const goSim = mainEl.querySelector(`#${mainId}-goSim`);
      if (prev) prev.addEventListener('click', () => { idx--; render(); window.scrollTo({ top: 120, behavior: 'smooth' }); });
      if (next) next.addEventListener('click', () => { idx++; render(); window.scrollTo({ top: 120, behavior: 'smooth' }); });
      if (goSim) goSim.addEventListener('click', () => activateTab('simulator', true));

      renderNav();
    }

    return render;
  }

  /* ---------------- Interactive Google Drive Simulator ---------------- */
  function initSimulator(host) {
    let view = 'drive'; // 'drive' | 'shared' | 'offline' | 'trash'
    let searchQuery = '';
    let nextId = 7;

    let files = [
      { id: 1, name: 'ক্লাস নোটস', type: 'folder', sizeMB: 0, share: 'ব্যক্তিগত', offline: false, trashed: false },
      { id: 2, name: 'বাংলা_সিলেবাস.pdf', type: 'pdf', sizeMB: 2.4, share: 'Viewer', offline: true, trashed: false },
      { id: 3, name: 'টিম_বাজেট.sheets', type: 'sheets', sizeMB: 0.8, share: 'Editor', offline: true, trashed: false },
      { id: 4, name: 'প্রজেক্ট_রিপোর্ট.pdf', type: 'pdf', sizeMB: 4.1, share: 'Commenter', offline: false, trashed: false },
      { id: 5, name: 'মিটিং_প্রেজেন্টেশন.slides', type: 'slides', sizeMB: 3.5, share: 'ব্যক্তিগত', offline: false, trashed: false },
      { id: 6, name: 'পুরনো_খসড়া.pdf', type: 'pdf', sizeMB: 1.2, share: 'ব্যক্তিগত', offline: false, trashed: true }
    ];

    const ICONS = { folder: '📁', pdf: '📕', sheets: '📊', slides: '📽️', docs: '📄', image: '🖼️' };

    host.innerHTML = `
      <div class="sim-shell">
        <div class="sim-topbar">
          <button class="btn btn-primary btn-sm" id="simNewFolder">➕ নতুন ফোল্ডার</button>
          <button class="btn btn-success btn-sm" id="simUploadFile">⬆️ ফাইল আপলোড</button>
          <input class="sim-search" id="simSearch" type="text" placeholder="সার্চ করুন... (চেষ্টা করুন: type:pdf)">
          <button class="btn btn-outline btn-sm" id="simQuickPdf">type:pdf</button>
        </div>
        <div class="sim-body">
          <div class="sim-sidebar">
            <button class="sim-nav-btn active" data-view="drive">💾 My Drive</button>
            <button class="sim-nav-btn" data-view="shared">👥 Shared</button>
            <button class="sim-nav-btn" data-view="offline">📴 Offline</button>
            <button class="sim-nav-btn" data-view="trash">🗑️ Trash (<span id="trashCount">১</span>)</button>
            <div class="storage-mini">
              <div><strong>স্টোরেজ (১৫ GB ফ্রি)</strong></div>
              <div class="progress-bar" style="margin:6px 0;"><div class="progress-fill" id="simStorageFill" style="width:18%;"></div></div>
              <div id="simStorageTxt" style="color:var(--muted);"></div>
            </div>
          </div>
          <div class="sim-files">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <strong id="simViewTitle">💾 My Drive</strong>
              <span style="font-size:.82rem;color:var(--muted);" id="simViewHint">Trash-এ থাকা ফাইল ৩০ দিনের মধ্যে রিস্টোর করা যায়।</span>
            </div>
            <div class="sim-file-grid" id="simGrid"></div>
          </div>
        </div>
      </div>`;

    const grid = host.querySelector('#simGrid');
    const titleEl = host.querySelector('#simViewTitle');
    const hintEl = host.querySelector('#simViewHint');

    function renderSim() {
      const trashItems = files.filter(f => f.trashed);
      host.querySelector('#trashCount').textContent = DTT.toBn(trashItems.length);

      const usedMB = files.reduce((sum, f) => sum + f.sizeMB, 0);
      const pct = Math.min(100, Math.max(4, Math.round((usedMB / 15360) * 100) + 12));
      host.querySelector('#simStorageFill').style.width = pct + '%';
      host.querySelector('#simStorageTxt').textContent = `${usedMB.toFixed(1)} MB ব্যবহৃত (ফ্রি ১৫ GB)`;

      const titles = {
        drive: ['💾 My Drive', 'যেকোনো ফাইলে শেয়ার, অফলাইন বা Trash ব্যবহার করে দেখুন।'],
        shared: ['👥 Shared with me / শেয়ার করা ফাইল', 'Viewer, Commenter বা Editor অনুমতি পরিবর্তন করুন।'],
        offline: ['📴 Offline Access ফাইলসমূহ', 'ইন্টারনেট ছাড়াই এই ফাইলগুলো দেখা ও সম্পাদনা করা যাবে।'],
        trash: ['🗑️ Trash (আবর্জনার ঝুড়ি)', '⚠️ এখানে থাকা ফাইল ৩০ দিন পর স্বয়ংক্রিয়ভাবে স্থায়ীভাবে মুছে যায়!']
      };
      titleEl.textContent = titles[view][0];
      hintEl.textContent = titles[view][1];

      let list = files.filter(f => {
        if (view === 'trash') return f.trashed;
        if (f.trashed) return false;
        if (view === 'shared') return f.share !== 'ব্যক্তিগত';
        if (view === 'offline') return f.offline;
        return true;
      });

      const q = searchQuery.trim().toLowerCase();
      if (q) {
        if (q.startsWith('type:')) {
          const wanted = q.replace('type:', '').trim();
          list = list.filter(f => f.type.includes(wanted));
        } else {
          list = list.filter(f => f.name.toLowerCase().includes(q) || f.type.includes(q));
        }
      }

      if (!list.length) {
        grid.innerHTML = `<div style="grid-column:1/-1;padding:30px;text-align:center;color:var(--muted);">এই ভিউতে কোনো ফাইল পাওয়া যায়নি।</div>`;
        return;
      }

      grid.innerHTML = list.map(f => `
        <div class="sim-item">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:1.4rem;">${ICONS[f.type] || '📄'}</span>
            ${f.offline && !f.trashed ? '<span class="badge badge-done">Offline</span>' : ''}
          </div>
          <div class="sim-item-name">${f.name}</div>
          <div class="sim-item-meta">${f.type === 'folder' ? 'ফোল্ডার' : f.sizeMB + ' MB'} • শেয়ার: ${f.share}</div>
          <div class="sim-item-actions">
            ${f.trashed ? `
              <button data-act="restore" data-id="${f.id}">♻️ Restore</button>
              <button data-act="purge" data-id="${f.id}" style="color:var(--danger);">✕ স্থায়ী ডিলিট</button>
            ` : `
              <button data-act="share" data-id="${f.id}">🔗 শেয়ার</button>
              <button data-act="offline" data-id="${f.id}">${f.offline ? '📴 অফলাইন বন্ধ' : '📴 অফলাইন'}</button>
              <button data-act="trash" data-id="${f.id}">🗑️ Trash</button>
            `}
          </div>
        </div>`).join('');

      grid.querySelectorAll('button[data-act]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = Number(btn.dataset.id);
          const item = files.find(x => x.id === id);
          if (!item) return;
          const act = btn.dataset.act;
          if (act === 'trash') {
            item.trashed = true;
            DTT.showToast(`🗑️ "${item.name}" Trash-এ পাঠানো হয়েছে (৩০ দিন থাকবে)`);
          } else if (act === 'restore') {
            item.trashed = false;
            DTT.showToast(`♻️ "${item.name}" সফলভাবে রিস্টোর হয়েছে!`);
          } else if (act === 'purge') {
            files = files.filter(x => x.id !== id);
            DTT.showToast(`❌ "${item.name}" স্থায়ীভাবে মুছে ফেলা হয়েছে`);
          } else if (act === 'offline') {
            item.offline = !item.offline;
            DTT.showToast(item.offline ? `📴 "${item.name}" অফলাইনে উপলব্ধ করা হয়েছে` : `অফলাইন অ্যাক্সেস বন্ধ করা হয়েছে`);
          } else if (act === 'share') {
            const cycle = ['ব্যক্তিগত', 'Viewer', 'Commenter', 'Editor'];
            item.share = cycle[(cycle.indexOf(item.share) + 1) % cycle.length];
            DTT.showToast(`🔗 "${item.name}" এর অনুমতি এখন: ${item.share}`);
          }
          renderSim();
        });
      });
    }

    host.querySelectorAll('.sim-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        host.querySelectorAll('.sim-nav-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        view = btn.dataset.view;
        renderSim();
      });
    });

    host.querySelector('#simNewFolder').addEventListener('click', () => {
      const name = prompt('নতুন ফোল্ডারের নাম লিখুন:', 'নতুন ফোল্ডার ' + DTT.toBn(nextId));
      if (!name || !name.trim()) return;
      files.unshift({ id: nextId++, name: name.trim(), type: 'folder', sizeMB: 0, share: 'ব্যক্তিগত', offline: false, trashed: false });
      view = 'drive';
      DTT.showToast(`📁 ফোল্ডার "${name.trim()}" তৈরি হয়েছে!`);
      renderSim();
    });

    host.querySelector('#simUploadFile').addEventListener('click', () => {
      const samples = [
        { name: 'ক্লাস_হ্যান্ডআউট.pdf', type: 'pdf', sizeMB: 1.8 },
        { name: 'মিটিং_নোটস.docs', type: 'docs', sizeMB: 0.4 },
        { name: 'উপস্থিতির_তালিকা.sheets', type: 'sheets', sizeMB: 0.6 },
        { name: 'ইভেন্ট_ব্যানার.image', type: 'image', sizeMB: 2.9 }
      ];
      const pick = samples[Math.floor(Math.random() * samples.length)];
      files.unshift({ id: nextId++, name: pick.name, type: pick.type, sizeMB: pick.sizeMB, share: 'ব্যক্তিগত', offline: false, trashed: false });
      view = 'drive';
      DTT.showToast(`⬆️ "${pick.name}" আপলোড সম্পন্ন হয়েছে!`);
      renderSim();
    });

    host.querySelector('#simSearch').addEventListener('input', e => {
      searchQuery = e.target.value;
      renderSim();
    });

    host.querySelector('#simQuickPdf').addEventListener('click', () => {
      const inp = host.querySelector('#simSearch');
      inp.value = 'type:pdf';
      searchQuery = 'type:pdf';
      renderSim();
      DTT.showToast('🔍 শুধু PDF ফাইল ফিল্টার করা হয়েছে!');
    });

    renderSim();
  }

  /* ---------------- Boot ---------------- */
  const params = new URLSearchParams(location.search);
  const stepParam = params.get('step');
  const tabParam = params.get('tab');

  const renderAll = createStepper(allSteps, 'gdSideNavAll', 'gdMainAll', 'সব ধাপ', stepParam);
  const renderBasics = createStepper(basicsSteps, 'gdSideNavBasics', 'gdMainBasics', 'পরিচিতি ও শুরু', stepParam);
  const renderFiles = createStepper(fileSteps, 'gdSideNavFiles', 'gdMainFiles', 'ফাইল ম্যানেজমেন্ট', stepParam);
  const renderRecovery = createStepper(recoverySteps, 'gdSideNavRecovery', 'gdMainRecovery', 'রিকভারি ও অফলাইন', stepParam);

  let simMounted = false, quizMounted = false;
  const activateTab = DTT.initTabs(document.getElementById('gdTabs'), tabId => {
    if (tabId === 'all') renderAll();
    if (tabId === 'basics') renderBasics();
    if (tabId === 'files') renderFiles();
    if (tabId === 'recovery') renderRecovery();
    if (tabId === 'simulator' && !simMounted) {
      simMounted = true;
      initSimulator(document.getElementById('driveSimulatorHost'));
    }
    if (tabId === 'quiz' && !quizMounted) {
      quizMounted = true;
      DTT.mountQuiz(document.getElementById('gdQuizHost'), window.TUTORIAL_DATA.driveQuiz, 'drive', 'Google Drive কুইজ');
    }
  });

  document.getElementById('jumpSimBtn').addEventListener('click', () => activateTab('simulator', true));

  if (tabParam && document.getElementById('panel-' + tabParam)) {
    activateTab(tabParam, false);
  } else {
    renderAll();
  }
  updateBadge();
})();
