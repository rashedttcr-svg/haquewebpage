/* =====================================================================
   compare.html — Page Controller + Interactive Tool Finder Wizard
   ===================================================================== */

(function () {
  DTT.renderLayout('compare');

  DTT.renderCompareSection(document.getElementById('cmpTableHost'));
  DTT.renderProsConsSection(document.getElementById('cmpProsConsHost'));

  function initFinder(host) {
    const state = { goal: null, duration: null, need: null };

    const questions = [
      {
        key: 'goal',
        title: '১. আপনার মূল কাজ কী?',
        options: [
          { val: 'class', label: '🎓 অনলাইন ক্লাস / শিক্ষা' },
          { val: 'webinar', label: '🏢 কর্পোরেট মিটিং / ওয়েবিনার' },
          { val: 'family', label: '👨‍👩‍👧 প্রতিদিনের পারিবারিক কল' },
          { val: 'files', label: '📁 ফাইল সংরক্ষণ ও শেয়ার' }
        ]
      },
      {
        key: 'duration',
        title: '২. ফ্রি গ্রুপ মিটিং কত সময় চলবে?',
        options: [
          { val: 'short', label: '⏱️ ৪০ মিনিটের কম' },
          { val: 'medium', label: '⏱️ ৪১–৬০ মিনিট' },
          { val: 'none', label: '📄 মিটিং নয়, শুধু ফাইল কাজ' }
        ]
      },
      {
        key: 'need',
        title: '৩. কোন সুবিধাটি সবচেয়ে জরুরি?',
        options: [
          { val: 'browser', label: '🌐 ইনস্টল ছাড়াই ব্রাউজারে চালু' },
          { val: 'record', label: '⏺️ ফ্রি লোকাল রেকর্ডিং ও ব্রেকআউট রুম' },
          { val: 'offline', label: '📴 অফলাইনে ফাইল ও Trash Restore' }
        ]
      }
    ];

    function render() {
      host.innerHTML = questions.map(q => `
        <div style="margin-bottom:18px;">
          <h3 style="font-size:1.05rem;margin-bottom:8px;">${q.title}</h3>
          <div class="finder-grid">
            ${q.options.map(o => `
              <button class="finder-opt ${state[q.key] === o.val ? 'selected' : ''}" data-key="${q.key}" data-val="${o.val}">
                ${o.label}
              </button>`).join('')}
          </div>
        </div>`).join('') + `<div id="finderOutput"></div>`;

      host.querySelectorAll('.finder-opt').forEach(btn => {
        btn.addEventListener('click', () => {
          state[btn.dataset.key] = btn.dataset.val;
          render();
        });
      });

      const out = host.querySelector('#finderOutput');
      if (state.goal && state.duration && state.need) {
        let meetScore = 0, zoomScore = 0, driveScore = 0;
        if (state.goal === 'class' || state.goal === 'family') meetScore += 2;
        if (state.goal === 'webinar') zoomScore += 2;
        if (state.goal === 'files') driveScore += 3;

        if (state.duration === 'medium') meetScore += 2;
        if (state.duration === 'short') zoomScore += 1;
        if (state.duration === 'none') driveScore += 2;

        if (state.need === 'browser') meetScore += 2;
        if (state.need === 'record') zoomScore += 3;
        if (state.need === 'offline') driveScore += 3;

        let rec, desc, href, btnTxt, border;
        if (driveScore >= meetScore && driveScore >= zoomScore) {
          rec = '☁️ Google Drive';
          desc = 'ফাইল আপলোড, শেয়ার, অফলাইন অ্যাক্সেস এবং Trash থেকে ৩০ দিনের মধ্যে রিস্টোর করার জন্য Google Drive আপনার সেরা পছন্দ।';
          href = 'google-drive.html'; btnTxt = 'Google Drive টিউটোরিয়ালে যান →'; border = '#1a73e8';
        } else if (zoomScore > meetScore) {
          rec = '🔵 Zoom';
          desc = 'ফ্রি লোকাল রেকর্ডিং, ব্রেকআউট রুম, হোয়াইটবোর্ড, অ্যানোটেশন এবং ওয়েবিনারের জন্য Zoom সবচেয়ে উপযোগী।';
          href = 'meet-zoom.html?tab=zoom'; btnTxt = 'Zoom টিউটোরিয়ালে যান →'; border = '#2D8CFF';
        } else {
          rec = '🟢 Google Meet';
          desc = 'কোনো ইনস্টলেশন ছাড়াই ব্রাউজারে ব্যবহার, ফ্রি ৬০ মিনিটের গ্রুপ মিটিং, শক্তিশালী নিরাপত্তা এবং Gmail/Calendar ইন্টিগ্রেশনের জন্য Google Meet সেরা।';
          href = 'meet-zoom.html?tab=meet'; btnTxt = 'Google Meet টিউটোরিয়ালে যান →'; border = '#00832d';
        }

        out.innerHTML = `
          <div class="finder-result" style="border-color:${border};">
            <div style="font-size:.9rem;color:var(--muted);">আপনার নির্বাচিত উত্তর অনুযায়ী সেরা পরামর্শ:</div>
            <h2 style="font-size:1.6rem;margin:6px 0;">${rec}</h2>
            <p style="margin-bottom:14px;">${desc}</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <a href="${href}" class="btn btn-primary btn-sm">${btnTxt}</a>
              <button class="btn btn-outline btn-sm" id="finderReset">↺ আবার যাচাই করুন</button>
            </div>
          </div>`;

        out.querySelector('#finderReset').addEventListener('click', () => {
          state.goal = state.duration = state.need = null;
          render();
        });
      }
    }

    render();
  }

  initFinder(document.getElementById('toolFinderHost'));

  const activateTab = DTT.initTabs(document.getElementById('compareTabs'));
  const tabParam = new URLSearchParams(location.search).get('tab');
  if (tabParam && document.getElementById('panel-' + tabParam)) activateTab(tabParam, false);
})();
