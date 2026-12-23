/* =====================================================================
   meet-zoom.html — Page Controller
   Tabs: সব ধাপ | Google Meet | Zoom | তুলনা | সুবিধা-অসুবিধা | কুইজ
   ===================================================================== */

(function () {
  DTT.renderLayout('meet-zoom');
  const allSteps = window.TUTORIAL_DATA.meetZoomSteps;
  const meetSteps = allSteps.filter(s => s.group === 'meet');
  const zoomSteps = allSteps.filter(s => s.group === 'zoom');

  function getDone() {
    return DTT.getJson(DTT.STORAGE_KEYS.mzDone, []);
  }
  function markDone(id) {
    const done = getDone();
    if (!done.includes(id)) {
      done.push(id);
      DTT.setJson(DTT.STORAGE_KEYS.mzDone, done);
    }
    updateBadge();
    DTT.updateGlobalProgressBar();
  }
  function updateBadge() {
    const done = getDone().filter(id => allSteps.some(s => s.id === id));
    const el = document.getElementById('mzProgressBadge');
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
      const bmKey = 'mz_' + s.id;
      const saved = DTT.isBookmarked(bmKey);
      markDone(s.id);

      mainEl.innerHTML = `
        <div class="card">
          <div class="step-header-bar">
            <span class="badge ${s.group === 'zoom' ? 'badge-zoom' : 'badge-meet'}">ধাপ ${DTT.toBn(idx + 1)} / ${DTT.toBn(steps.length)}</span>
            <button class="bookmark-btn ${saved ? 'saved' : ''}" id="${mainId}-bm">${saved ? '★ বুকমার্ক করা হয়েছে' : '☆ বুকমার্ক করুন'}</button>
          </div>
          ${s.html}
          <div class="nav-btns">
            ${idx > 0 ? `<button class="btn btn-prev" id="${mainId}-prev">← পূর্ববর্তী</button>` : ''}
            ${idx < steps.length - 1 ? `<button class="btn btn-next" id="${mainId}-next">পরবর্তী →</button>` : `<a class="btn btn-success" style="margin-left:auto;" href="meet-zoom.html?tab=quiz">🎯 কুইজ দিন →</a>`}
          </div>
        </div>`;

      DTT.bindCopyChips(mainEl);
      mainEl.querySelector(`#${mainId}-bm`).addEventListener('click', e => {
        const nowSaved = DTT.toggleBookmark(bmKey, `${s.icon} ${s.title} (Meet ও Zoom)`, `meet-zoom.html?step=${s.id}`);
        e.currentTarget.classList.toggle('saved', nowSaved);
        e.currentTarget.textContent = nowSaved ? '★ বুকমার্ক করা হয়েছে' : '☆ বুকমার্ক করুন';
      });

      const prev = mainEl.querySelector(`#${mainId}-prev`);
      const next = mainEl.querySelector(`#${mainId}-next`);
      if (prev) prev.addEventListener('click', () => { idx--; render(); window.scrollTo({ top: 120, behavior: 'smooth' }); });
      if (next) next.addEventListener('click', () => { idx++; render(); window.scrollTo({ top: 120, behavior: 'smooth' }); });

      renderNav();
    }

    return render;
  }

  const params = new URLSearchParams(location.search);
  const stepParam = params.get('step');
  const tabParam = params.get('tab');

  const renderAll = createStepper(allSteps, 'mzSideNavAll', 'mzMainAll', 'সব ধাপ', stepParam);
  const renderMeet = createStepper(meetSteps, 'mzSideNavMeet', 'mzMainMeet', 'Google Meet', stepParam);
  const renderZoom = createStepper(zoomSteps, 'mzSideNavZoom', 'mzMainZoom', 'Zoom', stepParam);

  // Lazy mount other tabs
  let compareMounted = false, prosMounted = false, quizMounted = false;
  const activateTab = DTT.initTabs(document.getElementById('mzTabs'), tabId => {
    if (tabId === 'all') renderAll();
    if (tabId === 'meet') renderMeet();
    if (tabId === 'zoom') renderZoom();
    if (tabId === 'compare' && !compareMounted) {
      compareMounted = true;
      DTT.renderCompareSection(document.getElementById('mzCompareHost'));
    }
    if (tabId === 'proscons' && !prosMounted) {
      prosMounted = true;
      DTT.renderProsConsSection(document.getElementById('mzProsConsHost'));
    }
    if (tabId === 'quiz' && !quizMounted) {
      quizMounted = true;
      DTT.mountQuiz(document.getElementById('mzQuizHost'), window.TUTORIAL_DATA.meetZoomQuiz, 'meetZoom', 'Google Meet ও Zoom কুইজ');
    }
  });

  if (tabParam && document.getElementById('panel-' + tabParam)) {
    activateTab(tabParam, false);
  } else {
    renderAll();
  }
  updateBadge();
})();
