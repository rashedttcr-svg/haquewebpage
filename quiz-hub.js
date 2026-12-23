/* =====================================================================
   quiz.html — Quiz Hub & Landscape A4 Certificate Controller
   ===================================================================== */

(function () {
  DTT.renderLayout('quiz');
  const { meetZoomQuiz, driveQuiz } = window.TUTORIAL_DATA;
  const combinedQuiz = [...meetZoomQuiz, ...driveQuiz];

  DTT.mountQuiz(document.getElementById('hubMzQuiz'), meetZoomQuiz, 'meetZoom', '📹 Google Meet ও Zoom কুইজ');
  DTT.mountQuiz(document.getElementById('hubGdQuiz'), driveQuiz, 'drive', '☁️ Google Drive কুইজ');
  DTT.mountQuiz(document.getElementById('hubCombinedQuiz'), combinedQuiz, 'combined', '🔥 মিশ্র চ্যালেঞ্জ (Meet, Zoom ও Google Drive)');

  function getCertId() {
    const key = 'dtt_cert_id';
    let id = localStorage.getItem(key);
    if (!id) {
      id = 'DTT-' + new Date().getFullYear() + '-' + String(Math.floor(1000 + Math.random() * 9000));
      try { localStorage.setItem(key, id); } catch (e) {}
    }
    return id;
  }

  function downloadCertificatePng(opts) {
    const W = 1684, H = 1190; // A4 Landscape @ ~144 DPI
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Background gradient
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(1, '#f8fafc');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle corner glows
    const g1 = ctx.createRadialGradient(0, 0, 10, 0, 0, 560);
    g1.addColorStop(0, 'rgba(26,115,232,0.12)');
    g1.addColorStop(1, 'rgba(26,115,232,0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    const g2 = ctx.createRadialGradient(W, H, 10, W, H, 560);
    g2.addColorStop(0, 'rgba(0,131,45,0.12)');
    g2.addColorStop(1, 'rgba(0,131,45,0)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    // Outer double blue border
    ctx.strokeStyle = '#1557b0';
    ctx.lineWidth = 18;
    ctx.strokeRect(32, 32, W - 64, H - 64);
    ctx.lineWidth = 4;
    ctx.strokeRect(52, 52, W - 104, H - 104);

    // Gold inner frame
    ctx.strokeStyle = '#d4a017';
    ctx.lineWidth = 5;
    ctx.strokeRect(70, 70, W - 140, H - 140);

    // Corner accents
    const cLen = 78;
    ctx.strokeStyle = '#d4a017';
    ctx.lineWidth = 10;
    const corners = [
      [[90, 90 + cLen], [90, 90], [90 + cLen, 90]],
      [[W - 90 - cLen, 90], [W - 90, 90], [W - 90, 90 + cLen]],
      [[90, H - 90 - cLen], [90, H - 90], [90 + cLen, H - 90]],
      [[W - 90 - cLen, H - 90], [W - 90, H - 90], [W - 90, H - 90 - cLen]]
    ];
    corners.forEach(pts => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      ctx.lineTo(pts[1][0], pts[1][1]);
      ctx.lineTo(pts[2][0], pts[2][1]);
      ctx.stroke();
    });

    const fontStack = "'Nikosh', 'Hind Siliguri', 'Noto Sans Bengali', 'Segoe UI', sans-serif";
    ctx.textAlign = 'center';

    // Top emblem & heading
    ctx.font = `700 68px ${fontStack}`;
    ctx.fillText('🏅', W / 2, 190);

    ctx.fillStyle = '#00832d';
    ctx.font = `700 28px ${fontStack}`;
    ctx.fillText(opts.orgName, W / 2, 250);

    ctx.fillStyle = '#1557b0';
    ctx.font = `700 76px ${fontStack}`;
    ctx.fillText('সম্পন্নতার সনদপত্র', W / 2, 345);

    ctx.fillStyle = '#475569';
    ctx.font = `600 28px ${fontStack}`;
    ctx.fillText('Certificate of Completion • ডিজিটাল টুলস টিউটোরিয়াল', W / 2, 398);

    // Recipient
    ctx.fillStyle = '#334155';
    ctx.font = `400 32px ${fontStack}`;
    ctx.fillText('এই মর্মে প্রত্যয়ন করা যাচ্ছে যে', W / 2, 495);

    ctx.fillStyle = '#00832d';
    ctx.font = `700 84px ${fontStack}`;
    ctx.fillText(opts.learnerName, W / 2, 598);

    const nameW = Math.max(460, Math.min(980, ctx.measureText(opts.learnerName).width + 120));
    ctx.strokeStyle = '#d4a017';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(W / 2 - nameW / 2, 622);
    ctx.lineTo(W / 2 + nameW / 2, 622);
    ctx.stroke();

    // Description
    ctx.fillStyle = '#334155';
    ctx.font = `400 31px ${fontStack}`;
    ctx.fillText('Google Meet, Zoom এবং Google Drive-এর ইন্টারঅ্যাক্টিভ টিউটোরিয়াল,', W / 2, 695);
    ctx.fillText('তুলনামূলক মূল্যায়ন ও অনলাইন কুইজ সফলভাবে সম্পন্ন করেছেন।', W / 2, 742);

    // Stats strip
    const pills = [
      `অগ্রগতি: ${DTT.toBn(opts.pct)}%`,
      `গড় কুইজ স্কোর: ${DTT.toBn(opts.avg)}%`,
      `তারিখ: ${opts.today}`
    ];
    ctx.font = `600 26px ${fontStack}`;
    const pillWidths = pills.map(t => ctx.measureText(t).width + 58);
    const totalW = pillWidths.reduce((a, b) => a + b, 0) + 40;
    let px = W / 2 - totalW / 2;
    pills.forEach((txt, i) => {
      const pw = pillWidths[i];
      ctx.fillStyle = '#eef4ff';
      ctx.strokeStyle = '#c9dcff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(px, 792, pw, 54, 27);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1557b0';
      ctx.fillText(txt, px + pw / 2, 828);
      px += pw + 20;
    });

    // Gold seal center
    const sx = W / 2, sy = 995, sr = 76;
    const sealGrad = ctx.createRadialGradient(sx - 18, sy - 18, 10, sx, sy, sr);
    sealGrad.addColorStop(0, '#fde68a');
    sealGrad.addColorStop(0.65, '#f59e0b');
    sealGrad.addColorStop(1, '#b45309');
    ctx.fillStyle = sealGrad;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(sx, sy, sr - 11, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#451a03';
    ctx.font = `700 34px ${fontStack}`;
    ctx.fillText('✔', sx, sy - 4);
    ctx.font = `700 22px ${fontStack}`;
    ctx.fillText('যাচাইকৃত', sx, sy + 28);

    // Signatures
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(210, 1015); ctx.lineTo(590, 1015);
    ctx.moveTo(W - 590, 1015); ctx.lineTo(W - 210, 1015);
    ctx.stroke();

    ctx.fillStyle = '#1e293b';
    ctx.font = `700 26px ${fontStack}`;
    ctx.fillText(opts.instructorName, 400, 998);
    ctx.fillText(opts.certId, W - 400, 998);

    ctx.fillStyle = '#475569';
    ctx.font = `600 24px ${fontStack}`;
    ctx.fillText('প্রশিক্ষক ও অনুমোদিত স্বাক্ষর', 400, 1054);
    ctx.fillText('সার্টিফিকেট আইডি', W - 400, 1054);

    // Trigger download
    try {
      const a = document.createElement('a');
      const safeName = opts.learnerName.replace(/[^\w\u0980-\u09FF-]+/g, '_').slice(0, 32) || 'certificate';
      a.download = `certificate-${safeName}-landscape.png`;
      a.href = canvas.toDataURL('image/png');
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      DTT.showToast('📥 ল্যান্ডস্কেপ সার্টিফিকেট (PNG) ডাউনলোড হয়েছে!');
    } catch (e) {
      DTT.showToast('⚠️ ডাউনলোড করা যায়নি — প্রিন্ট / PDF বাটন ব্যবহার করুন।');
    }
  }

  function renderResultsAndCertificate() {
    const stats = DTT.getOverallStats();
    const host = document.getElementById('resultsCard');
    const savedName = localStorage.getItem(DTT.STORAGE_KEYS.learner) || 'শিক্ষার্থী';
    const savedOrg = localStorage.getItem('dtt_cert_org') || 'ডিজিটাল দক্ষতা উন্নয়ন কর্মসূচি';
    const savedInstructor = localStorage.getItem('dtt_cert_instructor') || 'প্রশিক্ষক';
    const certId = getCertId();
    const mzScore = stats.scores.meetZoom;
    const gdScore = stats.scores.drive;
    const cbScore = stats.scores.combined;
    const scoredVals = [mzScore, gdScore, cbScore].filter(v => v != null);
    const avg = scoredVals.length ? Math.round(scoredVals.reduce((a, b) => a + b, 0) / scoredVals.length) : 0;

    const today = new Date().toLocaleDateString('bn-BD', { year: 'numeric', month: 'long', day: 'numeric' });

    host.innerHTML = `
      <div class="no-print">
        <h1>🏆 আপনার ফলাফল ও ল্যান্ডস্কেপ সার্টিফিকেট (A4)</h1>
        <div class="cards-grid" style="margin-top:14px;">
          <div class="module-card" style="--accent:#00832d;">
            <h3>📹 Meet ও Zoom</h3>
            <div style="font-size:1.6rem;font-weight:700;">${mzScore != null ? DTT.toBn(mzScore) + '%' : 'এখনো দেননি'}</div>
            <p>টিউটোরিয়াল ধাপ: ${DTT.toBn(stats.mzDone)}/${DTT.toBn(stats.mzTotal)}</p>
          </div>
          <div class="module-card" style="--accent:#1a73e8;">
            <h3>☁️ Google Drive</h3>
            <div style="font-size:1.6rem;font-weight:700;">${gdScore != null ? DTT.toBn(gdScore) + '%' : 'এখনো দেননি'}</div>
            <p>টিউটোরিয়াল ধাপ: ${DTT.toBn(stats.gdDone)}/${DTT.toBn(stats.gdTotal)}</p>
          </div>
          <div class="module-card" style="--accent:#fbbc04;">
            <h3>🔥 মিশ্র চ্যালেঞ্জ</h3>
            <div style="font-size:1.6rem;font-weight:700;">${cbScore != null ? DTT.toBn(cbScore) + '%' : 'এখনো দেননি'}</div>
            <p>গড় স্কোর: ${DTT.toBn(avg)}%</p>
          </div>
        </div>

        <div class="finder-grid" style="margin:14px 0 10px;">
          <label style="display:flex;flex-direction:column;gap:5px;font-size:.9rem;">
            <strong>শিক্ষার্থীর নাম</strong>
            <input id="certNameInput" class="input" value="${savedName}" placeholder="আপনার নাম লিখুন">
          </label>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:.9rem;">
            <strong>প্রতিষ্ঠান / কর্মসূচির নাম</strong>
            <input id="certOrgInput" class="input" value="${savedOrg}" placeholder="প্রতিষ্ঠানের নাম">
          </label>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:.9rem;">
            <strong>প্রশিক্ষক / স্বাক্ষরকারীর নাম</strong>
            <input id="certInstInput" class="input" value="${savedInstructor}" placeholder="প্রশিক্ষকের নাম">
          </label>
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:12px 0 16px;">
          <button type="button" class="btn btn-success btn-sm" id="downloadPngBtn">📥 ল্যান্ডস্কেপ PNG ডাউনলোড</button>
          <button type="button" class="btn btn-primary btn-sm" id="printCertBtn">🖨️ ল্যান্ডস্কেপ প্রিন্ট / PDF</button>
          <button type="button" class="btn btn-danger btn-sm" id="resetAllBtn" style="margin-left:auto;">🗑️ অগ্রগতি রিসেট</button>
        </div>
        <div class="tip">💡 <strong>প্রিন্ট টিপস:</strong> প্রিন্ট ডায়ালগে Layout স্বয়ংক্রিয়ভাবে <strong>Landscape (A4)</strong> সেট হবে — ব্যাকগ্রাউন্ড কালার ও সোনালি বর্ডারসহ সংরক্ষণের জন্য "Background graphics" চালু রাখুন।</div>
      </div>

      <div class="cert-wrap">
        <div class="cert-box" id="certificateBox">
          <div class="cert-corner tl"></div>
          <div class="cert-corner tr"></div>
          <div class="cert-corner bl"></div>
          <div class="cert-corner br"></div>

          <div class="cert-top">
            <div style="font-size:2.6rem;line-height:1;">🏅</div>
            <div class="cert-org" id="certOrgDisplay">${savedOrg}</div>
            <h2>সম্পন্নতার সনদপত্র</h2>
            <div class="cert-sub">Certificate of Completion • ডিজিটাল টুলস টিউটোরিয়াল</div>
          </div>

          <div class="cert-body">
            <div style="font-size:1.05rem;color:#334155;">এই মর্মে প্রত্যয়ন করা যাচ্ছে যে</div>
            <div class="cert-name" id="certNameDisplay">${savedName}</div>
            <p class="cert-desc">
              <strong>Google Meet</strong>, <strong>Zoom</strong> এবং <strong>Google Drive</strong>-এর ইন্টারঅ্যাক্টিভ টিউটোরিয়াল, তুলনামূলক মূল্যায়ন ও অনলাইন কুইজ সফলভাবে সম্পন্ন করেছেন।
            </p>
            <div class="cert-stats">
              <span class="cert-stat-pill">📊 অগ্রগতি: ${DTT.toBn(stats.pct)}%</span>
              <span class="cert-stat-pill">🎯 গড় কুইজ স্কোর: ${DTT.toBn(avg)}%</span>
              <span class="cert-stat-pill">📅 তারিখ: ${today}</span>
            </div>
          </div>

          <div class="cert-footer">
            <div class="cert-sign">
              <div style="font-weight:700;color:#1e293b;margin-bottom:4px;" id="certInstDisplay">${savedInstructor}</div>
              <div class="cert-sign-line"></div>
              <span>প্রশিক্ষক ও অনুমোদিত স্বাক্ষর</span>
            </div>
            <div class="cert-seal"><span>✔<br>যাচাইকৃত<br>সার্টিফিকেট</span></div>
            <div class="cert-sign">
              <div style="font-weight:700;color:#1e293b;margin-bottom:4px;">${certId}</div>
              <div class="cert-sign-line"></div>
              <span>সার্টিফিকেট আইডি</span>
            </div>
          </div>
        </div>
      </div>`;

    const nameInput = host.querySelector('#certNameInput');
    const orgInput = host.querySelector('#certOrgInput');
    const instInput = host.querySelector('#certInstInput');
    const nameDisplay = host.querySelector('#certNameDisplay');
    const orgDisplay = host.querySelector('#certOrgDisplay');
    const instDisplay = host.querySelector('#certInstDisplay');

    nameInput.addEventListener('input', () => {
      const val = nameInput.value.trim() || 'শিক্ষার্থী';
      nameDisplay.textContent = val;
      try { localStorage.setItem(DTT.STORAGE_KEYS.learner, val); } catch (e) {}
    });
    orgInput.addEventListener('input', () => {
      const val = orgInput.value.trim() || 'ডিজিটাল দক্ষতা উন্নয়ন কর্মসূচি';
      orgDisplay.textContent = val;
      try { localStorage.setItem('dtt_cert_org', val); } catch (e) {}
    });
    instInput.addEventListener('input', () => {
      const val = instInput.value.trim() || 'প্রশিক্ষক';
      instDisplay.textContent = val;
      try { localStorage.setItem('dtt_cert_instructor', val); } catch (e) {}
    });

    host.querySelector('#downloadPngBtn').addEventListener('click', () => {
      downloadCertificatePng({
        learnerName: nameDisplay.textContent,
        orgName: orgDisplay.textContent,
        instructorName: instDisplay.textContent,
        pct: stats.pct,
        avg,
        today,
        certId
      });
    });

    host.querySelector('#printCertBtn').addEventListener('click', () => window.print());
    host.querySelector('#resetAllBtn').addEventListener('click', () => {
      if (!confirm('আপনি কি নিশ্চিত যে সব অগ্রগতি, কুইজের স্কোর ও বুকমার্ক মুছে ফেলবেন?')) return;
      Object.values(DTT.STORAGE_KEYS).forEach(k => {
        if (k !== DTT.STORAGE_KEYS.theme) localStorage.removeItem(k);
      });
      DTT.updateGlobalProgressBar();
      DTT.showToast('সব অগ্রগতি রিসেট করা হয়েছে।');
      renderResultsAndCertificate();
    });
  }

  const activateTab = DTT.initTabs(document.getElementById('quizHubTabs'), tabId => {
    if (tabId === 'results') renderResultsAndCertificate();
  });

  const tabParam = new URLSearchParams(location.search).get('tab');
  if (tabParam && document.getElementById('panel-' + tabParam)) {
    activateTab(tabParam, false);
  }
})();
