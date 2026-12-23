/* =====================================================================
   সব টিউটোরিয়াল কনটেন্ট, তুলনামূলক টেবিল ও কুইজ ডেটা
   (ব্যবহারকারীর প্রদত্ত দুটি HTML ফাইল থেকে সম্পূর্ণভাবে সংগৃহীত ও সুসংগঠিত)
   ===================================================================== */

window.TUTORIAL_DATA = {
  /* ---------------- Google Meet ও Zoom ধাপসমূহ ---------------- */
  meetZoomSteps: [
    {
      id: 'intro',
      group: 'meet',
      title: 'স্বাগতম',
      icon: '👋',
      keywords: 'স্বাগতম শুরু google meet zoom ভিডিও কনফারেন্সিং',
      html: `
        <div class="icon-big">👋</div>
        <h1>Meet ও Zoom শেখায় স্বাগতম!</h1>
        <p>এই ইন্টারঅ্যাক্টিভ টিউটোরিয়ালে আপনি <strong>Google Meet</strong> ও <strong>Zoom</strong> — দুটি জনপ্রিয় ভিডিও কনফারেন্সিং প্ল্যাটফর্ম ব্যবহার করা শিখবেন, এবং কোনটি কখন ব্যবহার করবেন তা তুলনা করে বুঝতে পারবেন।</p>
        <h2>আপনি যা যা পাবেন</h2>
        <ul>
          <li>🟢 Google Meet — সম্পূর্ণ টিউটোরিয়াল</li>
          <li>🔵 Zoom — সম্পূর্ণ টিউটোরিয়াল</li>
          <li>📊 পাশাপাশি <strong>তুলনামূলক টেবিল</strong></li>
          <li>✅❌ প্রতিটির <strong>সুবিধা ও অসুবিধা</strong></li>
          <li>🎯 শেষে জ্ঞান যাচাই কুইজ</li>
        </ul>
        <div class="tip">💡 বাম পাশের মেনু অথবা ওপরের ট্যাবগুলো থেকে সরাসরি যেকোনো ধাপে যেতে পারবেন।</div>`
    },
    {
      id: 'meet-intro',
      group: 'meet',
      title: 'Meet পরিচিতি',
      icon: '🟢',
      keywords: 'google meet পরিচিতি gmail ব্রাউজার ১০০ জন ৬০ মিনিট ২৪ ঘণ্টা',
      html: `
        <div class="icon-big">🟢</div>
        <h1>Google Meet কী? <span class="badge badge-meet">Google</span></h1>
        <p><strong>Google Meet</strong> হলো Google-এর ভিডিও কনফারেন্সিং সেবা, যা Gmail অ্যাকাউন্ট দিয়েই ব্যবহার করা যায়। শিক্ষা প্রতিষ্ঠান, অফিস এবং ব্যক্তিগত ব্যবহারে এটি খুব জনপ্রিয়।</p>
        <h2>মূল বৈশিষ্ট্য</h2>
        <ul>
          <li>🌐 সম্পূর্ণ <strong>ব্রাউজার-ভিত্তিক</strong> — কোনো ইনস্টলেশন লাগে না</li>
          <li>👥 ফ্রি ভার্সনে ১০০ জন পর্যন্ত অংশগ্রহণকারী</li>
          <li>⏱️ ফ্রি ভার্সনে গ্রুপ মিটিং ৬০ মিনিট, ১:১ মিটিং ২৪ ঘণ্টা</li>
          <li>📧 Gmail, Calendar, Drive-এর সাথে দুর্দান্ত ইন্টিগ্রেশন</li>
          <li>🔒 Google-এর শক্তিশালী নিরাপত্তা</li>
        </ul>
        <div class="tip">💡 শুধু <kbd>meet.google.com</kbd><button class="copy-chip" data-copy="https://meet.google.com">কপি</button> লিখেই সরাসরি মিটিং শুরু করা যায়।</div>`
    },
    {
      id: 'meet-start',
      group: 'meet',
      title: 'Meet শুরু',
      icon: '🚀',
      keywords: 'meet শুরু new meeting instant meeting schedule calendar join now copy link',
      html: `
        <div class="icon-big">🚀</div>
        <h1>Google Meet-এ মিটিং শুরু</h1>
        <h2>ধাপসমূহ</h2>
        <ol>
          <li>ব্রাউজারে <kbd>meet.google.com</kbd><button class="copy-chip" data-copy="https://meet.google.com">কপি</button> লিখে যান</li>
          <li>আপনার <strong>Google (Gmail) অ্যাকাউন্ট</strong> দিয়ে সাইন ইন করুন</li>
          <li><strong>"New meeting"</strong> বাটনে ক্লিক করুন</li>
          <li>নির্বাচন করুন:
            <ul>
              <li><em>Start an instant meeting</em> — এখনই শুরু</li>
              <li><em>Create a meeting for later</em> — লিংক তৈরি করে পরে শুরু</li>
              <li><em>Schedule in Google Calendar</em> — সময় নির্ধারণ করে</li>
            </ul>
          </li>
          <li>মাইক্রোফোন ও ক্যামেরার অনুমতি দিন</li>
          <li>প্রস্তুত হলে <strong>"Join now"</strong> ক্লিক করুন</li>
        </ol>
        <h2>মিটিং লিংক শেয়ার করা</h2>
        <p>মিটিং শুরু হলে <strong>"Copy link"</strong> বাটনে ক্লিক করে লিংক কপি করুন এবং ইমেইল, WhatsApp বা Messenger-এ পাঠিয়ে দিন।</p>
        <div class="note">⚠️ Google Meet ব্যবহারের জন্য ইন্টারনেট সংযোগ ও একটি Google অ্যাকাউন্ট থাকা আবশ্যক।</div>`
    },
    {
      id: 'meet-features',
      group: 'meet',
      title: 'Meet ফিচার',
      icon: '⚙️',
      keywords: 'present now chat raise hand reactions mute all pin live captions background blur workspace recording breakout',
      html: `
        <div class="icon-big">⚙️</div>
        <h1>Google Meet-এর প্রধান ফিচার</h1>
        <h2>মিটিং চলাকালীন ফিচার</h2>
        <ul>
          <li>🖥️ <strong>Present now</strong> — স্ক্রিন, উইন্ডো বা ট্যাব শেয়ার</li>
          <li>💬 <strong>Chat</strong> — টেক্সট মেসেজ পাঠানো</li>
          <li>✋ <strong>Raise hand</strong> — হাত তুলে কথা বলার অনুমতি চাওয়া</li>
          <li>😊 <strong>Reactions</strong> — ইমোজি প্রতিক্রিয়া</li>
          <li>🔇 <strong>Mute all</strong> — হোস্ট সবার মাইক বন্ধ করতে পারেন</li>
          <li>📌 <strong>Pin</strong> — নির্দিষ্ট অংশগ্রহণকারীকে পিন করা</li>
          <li>📝 <strong>Live captions</strong> — লাইভ সাবটাইটেল</li>
          <li>🎨 <strong>Background blur</strong> — ব্যাকগ্রাউন্ড ঝাপসা</li>
        </ul>
        <h2>পেইড (Google Workspace) ফিচার</h2>
        <ul>
          <li>⏺️ মিটিং <strong>রেকর্ডিং</strong></li>
          <li>👥 <strong>Breakout rooms</strong></li>
          <li>📊 পোল ও প্রশ্নোত্তর</li>
          <li>👥 ১০০-এর বেশি অংশগ্রহণকারী (২৫০/৫০০)</li>
        </ul>
        <div class="tip">💡 স্ক্রিন শেয়ার করতে নিচের <strong>"Present now"</strong> বাটনে ক্লিক করুন।</div>`
    },
    {
      id: 'zoom-intro',
      group: 'zoom',
      title: 'Zoom পরিচিতি',
      icon: '🔵',
      keywords: 'zoom পরিচিতি ৪০ মিনিট ১০০ জন লোকাল রেকর্ডিং ব্রেকআউট রুম হোয়াইটবোর্ড ওয়েবিনার',
      html: `
        <div class="icon-big">🔵</div>
        <h1>Zoom কী? <span class="badge badge-zoom">Zoom</span></h1>
        <p><strong>Zoom</strong> হলো একটি জনপ্রিয় ভিডিও কনফারেন্সিং প্ল্যাটফর্ম, যা বিশেষ করে মিটিং, ওয়েবিনার, অনলাইন ক্লাস এবং ব্যবসায়িক যোগাযোগে বহুল ব্যবহৃত।</p>
        <h2>মূল বৈশিষ্ট্য</h2>
        <ul>
          <li>👥 ফ্রি অ্যাকাউন্টে ১০০ জন পর্যন্ত অংশগ্রহণকারী</li>
          <li>⏱️ ফ্রি গ্রুপ মিটিং <strong>৪০ মিনিট</strong> সীমা (১:১ আনলিমিটেড)</li>
          <li>📱 অ্যাপ ও ব্রাউজার উভয় ভার্সন আছে</li>
          <li>🎥 ফ্রি-তেও <strong>লোকাল রেকর্ডিং</strong> সুবিধা</li>
          <li>🧩 ব্রেকআউট রুম, হোয়াইটবোর্ড, পোলিং ফ্রি</li>
          <li>🎓 শিক্ষা ও কর্পোরেট ওয়েবিনারের জন্য জনপ্রিয়</li>
        </ul>
        <div class="note">⚠️ ফ্রি অ্যাকাউন্টে ৩ জন বা তার বেশি অংশগ্রহণকারীর মিটিং ৪০ মিনিটে বন্ধ হয়ে যায়।</div>`
    },
    {
      id: 'zoom-start',
      group: 'zoom',
      title: 'Zoom শুরু',
      icon: '🚀',
      keywords: 'zoom শুরু zoom.us sign up host invite schedule meeting id qr code',
      html: `
        <div class="icon-big">🚀</div>
        <h1>Zoom-এ মিটিং শুরু</h1>
        <h2>প্রস্তুতি</h2>
        <ol>
          <li><kbd>zoom.us</kbd><button class="copy-chip" data-copy="https://zoom.us">কপি</button> ওয়েবসাইটে যান</li>
          <li><strong>Sign up</strong> করে নতুন অ্যাকাউন্ট তৈরি করুন (অথবা Google দিয়েও সাইন-ইন করা যায়)</li>
          <li>ডেস্কটপ/মোবাইল অ্যাপ ডাউনলোড করুন (ব্রাউজারেও চলে)</li>
        </ol>
        <h2>মিটিং শুরু করার ধাপ</h2>
        <ol>
          <li>Zoom অ্যাপ ওপেন করুন</li>
          <li><strong>"New Meeting"</strong> → <strong>"Start with video off/on"</strong></li>
          <li>অডিও টেস্ট করুন (মাইক ও স্পিকার)</li>
          <li><strong>"Host"</strong> হিসেবে মিটিং শুরু হবে</li>
          <li>মিটিং ID ও পাসওয়ার্ড অংশগ্রহণকারীদের পাঠান</li>
        </ol>
        <h2>মিটিং লিংক শেয়ার</h2>
        <p>নিচের টুলবারে <strong>"Invite"</strong> বাটনে ক্লিক করে ইমেইল, লিংক কপি বা QR কোড শেয়ার করা যায়।</p>
        <div class="tip">💡 মিটিং শিডিউল করতে <strong>"Schedule"</strong> বাটন ব্যবহার করুন — Google Calendar বা Outlook-এর সাথে সিঙ্ক হবে।</div>`
    },
    {
      id: 'zoom-features',
      group: 'zoom',
      title: 'Zoom ফিচার',
      icon: '⚙️',
      keywords: 'share screen whiteboard annotate polls virtual background local recording breakout rooms cloud recording webinar live stream',
      html: `
        <div class="icon-big">⚙️</div>
        <h1>Zoom-এর প্রধান ফিচার</h1>
        <h2>মিটিং চলাকালীন ফিচার</h2>
        <ul>
          <li>🖥️ <strong>Share Screen</strong> — সম্পূর্ণ স্ক্রিন বা নির্দিষ্ট উইন্ডো শেয়ার</li>
          <li>💬 <strong>Chat</strong> — সবাইকে বা নির্দিষ্ট কাউকে মেসেজ</li>
          <li>✋ <strong>Raise Hand</strong> — হাত তোলা</li>
          <li>👍 <strong>Reactions</strong> — ইমোজি প্রতিক্রিয়া</li>
          <li>📝 <strong>Whiteboard</strong> — যুক্তভাবে আঁকা/লেখা</li>
          <li>🖊️ <strong>Annotate</strong> — স্ক্রিনে মার্ক করা</li>
          <li>📊 <strong>Polls</strong> — ভোট/জরিপ</li>
          <li>🎨 <strong>Virtual Background</strong> — ফ্রি-তেও পাওয়া যায়</li>
          <li>⏺️ <strong>Local Recording</strong> — ফ্রি-তে লোকাল রেকর্ডিং</li>
          <li>🧩 <strong>Breakout Rooms</strong> — ছোট দলে ভাগ করে কাজ (ফ্রি)</li>
        </ul>
        <h2>পেইড ফিচার</h2>
        <ul>
          <li>☁️ ক্লাউড রেকর্ডিং</li>
          <li>🎥 ওয়েবিনার মোড</li>
          <li>📺 Facebook/YouTube-এ লাইভ স্ট্রিম</li>
          <li>👥 ১০০-এর বেশি অংশগ্রহণকারী</li>
        </ul>
        <div class="tip">💡 স্ক্রিন শেয়ারের সময় <strong>"Annotate"</strong> ব্যবহার করে গুরুত্বপূর্ণ জায়গা হাইলাইট করতে পারেন।</div>`
    }
  ],

  /* ---------------- তুলনামূলক টেবিল ---------------- */
  compareRows: [
    { feature: 'ফ্রি অংশগ্রহণকারী', meet: '১০০ জন', zoom: '১০০ জন', meetWin: true, zoomWin: true, cat: 'free' },
    { feature: 'ফ্রি গ্রুপ মিটিং লিমিট', meet: '৬০ মিনিট', zoom: '৪০ মিনিট', meetWin: true, zoomWin: false, cat: 'free' },
    { feature: 'ইনস্টলেশন', meet: 'লাগে না (ব্রাউজার)', zoom: 'অ্যাপ বা ব্রাউজার', meetWin: true, zoomWin: false, cat: 'free' },
    { feature: 'রেকর্ডিং (ফ্রি)', meet: '❌ নেই', zoom: '✔ লোকাল রেকর্ডিং', meetWin: false, zoomWin: true, cat: 'free' },
    { feature: 'ব্রেকআউট রুম', meet: '❌ পেইড', zoom: '✔ ফ্রি', meetWin: false, zoomWin: true, cat: 'free' },
    { feature: 'ভার্চুয়াল ব্যাকগ্রাউন্ড', meet: 'সীমিত', zoom: '✔ ফ্রি', meetWin: false, zoomWin: true, cat: 'features' },
    { feature: 'হোয়াইটবোর্ড', meet: 'সীমিত', zoom: '✔ আছে', meetWin: false, zoomWin: true, cat: 'features' },
    { feature: 'ওয়েবিনার', meet: '❌ নেই', zoom: '✔ পেইড', meetWin: false, zoomWin: true, cat: 'paid' },
    { feature: 'Google Calendar ইন্টিগ্রেশন', meet: '✔ দুর্দান্ত', zoom: 'সীমিত', meetWin: true, zoomWin: false, cat: 'security' },
    { feature: 'লাইভ স্ট্রিমিং', meet: 'YouTube (পেইড)', zoom: 'Facebook/YouTube', meetWin: false, zoomWin: true, cat: 'paid' },
    { feature: 'লাইভ ক্যাপশন', meet: '✔ আছে', zoom: 'শুধু পেইড', meetWin: true, zoomWin: false, cat: 'features' },
    { feature: 'নিরাপত্তা', meet: '✔ শক্তিশালী', zoom: 'মাঝারি (Zoombombing ইস্যু)', meetWin: true, zoomWin: false, cat: 'security' }
  ],

  /* ---------------- সুবিধা ও অসুবিধা ---------------- */
  prosCons: {
    meet: {
      pros: [
        'Google অ্যাকাউন্ট থাকলেই ব্যবহার',
        'ইনস্টল ছাড়াই ব্রাউজারে চলে',
        'Gmail, Calendar, Drive-এর সাথে দুর্দান্ত ইন্টিগ্রেশন',
        'নিরাপত্তা অত্যন্ত শক্তিশালী',
        'কোনো বিজ্ঞাপন নেই',
        'লাইভ ক্যাপশন ফ্রি-তেই পাওয়া যায়',
        'মোবাইল ও ডেস্কটপ — উভয়েই সহজ'
      ],
      cons: [
        'ফ্রি-তে ৬০ মিনিটের সীমা (গ্রুপ)',
        'ফ্রি-তে রেকর্ডিং নেই',
        'ব্রেকআউট রুম পেইড',
        'ভার্চুয়াল ব্যাকগ্রাউন্ড সীমিত',
        'ওয়েবিনার ফিচার নেই',
        'Google অ্যাকাউন্ট বাধ্যতামূলক'
      ]
    },
    zoom: {
      pros: [
        'ফ্রি-তেই লোকাল রেকর্ডিং',
        'ব্রেকআউট রুম ফ্রি',
        'ভার্চুয়াল ব্যাকগ্রাউন্ড ফ্রি',
        'হোয়াইটবোর্ড ও অ্যানোটেশন',
        'ওয়েবিনার ও লাইভ স্ট্রিমিং (পেইড)',
        'বড় স্কেলের ইভেন্টের জন্য জনপ্রিয়',
        'Google অ্যাকাউন্ট ছাড়াও ব্যবহার করা যায়'
      ],
      cons: [
        'ফ্রি গ্রুপ মিটিং মাত্র ৪০ মিনিট',
        'অ্যাপ ইনস্টল করতে হয় (সেরা অভিজ্ঞতার জন্য)',
        'অতীতে নিরাপত্তা ইস্যু (Zoombombing)',
        'ফ্রি প্ল্যানে সীমিত ক্লাউড স্টোরেজ',
        'Google Tools-এর সাথে ইন্টিগ্রেশন সীমিত',
        'ওয়েবসাইটে বিজ্ঞাপন (কিছু ক্ষেত্রে)'
      ]
    }
  },

  decisions: [
    { role: 'শিক্ষার্থী/শিক্ষক', tool: 'Google Meet', reason: 'Gmail ও Classroom-এর সাথে সিঙ্ক', tag: 'meet' },
    { role: 'কর্পোরেট মিটিং ও ওয়েবিনার', tool: 'Zoom', reason: 'ব্রেকআউট রুম, রেকর্ডিং, ওয়েবিনার', tag: 'zoom' },
    { role: 'প্রতিদিনের পারিবারিক কল', tool: 'Google Meet', reason: 'ইনস্টল ছাড়াই', tag: 'meet' },
    { role: '৪০ মিনিটের বেশি গ্রুপ মিটিং', tool: 'Google Meet', reason: 'ফ্রি ৬০ মিনিট', tag: 'meet' },
    { role: 'রেকর্ডিং দরকার', tool: 'Zoom', reason: 'ফ্রি লোকাল রেকর্ডিং', tag: 'zoom' }
  ],

  /* ---------------- Google Drive ধাপসমূহ ---------------- */
  driveSteps: [
    {
      id: 'intro',
      group: 'basics',
      title: 'স্বাগতম',
      icon: '👋',
      keywords: 'স্বাগতম google drive টিউটোরিয়াল ক্লাউড স্টোরেজ',
      html: `
        <div class="icon-big">👋</div>
        <h1>Google Drive শেখায় স্বাগতম!</h1>
        <p>এই ইন্টারঅ্যাক্টিভ টিউটোরিয়ালে আপনি ধাপে ধাপে <strong>Google Drive</strong> ব্যবহার করা শিখবেন — ফাইল আপলোড, শেয়ার, ফোল্ডার তৈরি, সার্চ, ফাইল রিস্টোর এবং অফলাইন অ্যাক্সেস পর্যন্ত।</p>
        <div class="tip">💡 বাম পাশের মেনু অথবা ওপরের ট্যাব থেকে সরাসরি যেকোনো ধাপে যেতে পারবেন।</div>
        <h2>আপনি যা শিখবেন</h2>
        <ul>
          <li>Google Drive-এ ফাইল আপলোড করা</li>
          <li>অন্য কারও সাথে ফাইল শেয়ার করা</li>
          <li>নতুন ফোল্ডার তৈরি করা</li>
          <li>ফাইল খুঁজে বের করা</li>
          <li><strong>মুছে ফেলা ফাইল পুনরুদ্ধার করা</strong></li>
          <li><strong>অফলাইনে ফাইল ব্যবহার করা</strong></li>
        </ul>
        <p>চলুন শুরু করি! "পরবর্তী" বাটনে ক্লিক করুন।</p>`
    },
    {
      id: 'what',
      group: 'basics',
      title: 'Google Drive কী?',
      icon: 'ℹ️',
      keywords: 'google drive কী ক্লাউড স্টোরেজ ১৫ gb ফ্রি ব্যাকআপ gmail photos',
      html: `
        <div class="icon-big">ℹ️</div>
        <h1>Google Drive কী?</h1>
        <p>Google Drive হলো Google-এর একটি <strong>ক্লাউড স্টোরেজ সেবা</strong>, যেখানে আপনি ফাইল, ছবি, ভিডিও ও ডকুমেন্ট সংরক্ষণ করতে পারেন।</p>
        <h2>প্রধান সুবিধা</h2>
        <ul>
          <li>🖥️ যেকোনো ডিভাইস থেকে ফাইল অ্যাক্সেস</li>
          <li>👥 বন্ধু ও সহকর্মীর সাথে সহজে শেয়ার</li>
          <li>🔒 নিরাপদ ও স্বয়ংক্রিয় ব্যাকআপ</li>
          <li>🎁 ১৫ GB পর্যন্ত ফ্রি স্টোরেজ</li>
        </ul>
        <div class="note">⚠️ ফ্রি অ্যাকাউন্টে ১৫ GB স্টোরেজ Google Drive, Gmail ও Google Photos মিলে ব্যবহৃত হয়।</div>`
    },
    {
      id: 'upload',
      group: 'files',
      title: 'ফাইল আপলোড',
      icon: '⬆️',
      keywords: 'ফাইল আপলোড + new file upload folder upload drive.google.com',
      html: `
        <div class="icon-big">⬆️</div>
        <h1>ফাইল আপলোড করা</h1>
        <p>Google Drive-এ ফাইল আপলোড করা খুবই সহজ। নিচের ধাপগুলো অনুসরণ করুন:</p>
        <h2>ধাপসমূহ</h2>
        <ol>
          <li><kbd>drive.google.com</kbd><button class="copy-chip" data-copy="https://drive.google.com">কপি</button>-এ যান এবং সাইন ইন করুন</li>
          <li>উপরের বাম কোণে <strong>+ New</strong> বাটনে ক্লিক করুন</li>
          <li>"File upload" বা "Folder upload" নির্বাচন করুন</li>
          <li>আপনার ডিভাইস থেকে ফাইল বেছে নিন</li>
          <li>আপলোড সম্পন্ন হলে ফাইলটি Drive-এ দেখা যাবে</li>
        </ol>
        <div class="tip">💡 বড় ফাইল আপলোড হতে কিছুটা সময় নিতে পারে — ইন্টারনেট সংযোগ স্থিতিশীল রাখুন।</div>`
    },
    {
      id: 'share',
      group: 'files',
      title: 'ফাইল শেয়ার',
      icon: '🔗',
      keywords: 'ফাইল শেয়ার share viewer commenter editor anyone with the link অনুমতি',
      html: `
        <div class="icon-big">🔗</div>
        <h1>ফাইল শেয়ার করা</h1>
        <p>আপনার ফাইল অন্য কারও সাথে শেয়ার করে তাদের দেখার বা সম্পাদনার সুযোগ দিন।</p>
        <h2>ধাপসমূহ</h2>
        <ol>
          <li>যে ফাইলটি শেয়ার করবেন সেটিতে রাইট-ক্লিক করুন</li>
          <li><strong>Share</strong> (অথবা উপরের শেয়ার আইকন) ক্লিক করুন</li>
          <li>প্রাপকের ইমেইল লিখুন</li>
          <li>অনুমতি নির্ধারণ করুন: <em>Viewer</em> (দেখা), <em>Commenter</em> (মন্তব্য), <em>Editor</em> (সম্পাদনা)</li>
          <li><strong>Send</strong> বাটনে ক্লিক করুন</li>
        </ol>
        <div class="note">🔒 "Anyone with the link" নির্বাচন করলে লিংক আছে যে কেউ ফাইলটি দেখতে পাবে — সতর্ক থাকুন।</div>`
    },
    {
      id: 'folder',
      group: 'files',
      title: 'ফোল্ডার তৈরি',
      icon: '📁',
      keywords: 'নতুন ফোল্ডার তৈরি create folder সাব-ফোল্ডার গুছিয়ে রাখা',
      html: `
        <div class="icon-big">📁</div>
        <h1>নতুন ফোল্ডার তৈরি</h1>
        <p>ফাইল গুছিয়ে রাখতে ফোল্ডার তৈরি করুন — এটি আপনার Drive পরিষ্কার রাখবে।</p>
        <h2>ধাপসমূহ</h2>
        <ol>
          <li><strong>+ New</strong> বাটনে ক্লিক করুন</li>
          <li><strong>Folder</strong> নির্বাচন করুন</li>
          <li>ফোল্ডারের একটি নাম দিন</li>
          <li><strong>Create</strong> বাটনে ক্লিক করুন</li>
        </ol>
        <div class="tip">💡 ফোল্ডারের ভেতরে আরও সাব-ফোল্ডার তৈরি করে আরও গোছানো থাকতে পারেন।</div>`
    },
    {
      id: 'search',
      group: 'files',
      title: 'ফাইল সার্চ',
      icon: '🔍',
      keywords: 'ফাইল সার্চ খুঁজে বের করা type:pdf ফিল্টার মালিক তারিখ',
      html: `
        <div class="icon-big">🔍</div>
        <h1>ফাইল খুঁজে বের করা</h1>
        <p>অনেক ফাইল থাকলে সার্চ ব্যবহার করে দ্রুত খুঁজে বের করুন।</p>
        <h2>ধাপসমূহ</h2>
        <ol>
          <li>উপরের সার্চ বারে ফাইলের নাম লিখুন</li>
          <li>উন্নত ফলাফলের জন্য সার্চ ফিল্টার ব্যবহার করুন</li>
          <li>ফাইলের ধরন, মালিক বা তারিখ অনুযায়ী ফিল্টার করুন</li>
        </ol>
        <div class="tip">💡 সার্চ বারে <kbd>type:pdf</kbd><button class="copy-chip" data-copy="type:pdf">কপি</button> লিখে শুধু PDF ফাইল খুঁজতে পারেন।</div>`
    },
    {
      id: 'restore',
      group: 'recovery',
      title: 'File Restore',
      icon: '♻️',
      keywords: 'file restore trash ডিলিট মুছে ফেলা ৩০ দিন পুনরুদ্ধার activity প্যানেল',
      html: `
        <div class="icon-big">♻️</div>
        <h1>মুছে ফেলা ফাইল পুনরুদ্ধার (File Restore)</h1>
        <p>ভুলে কোনো ফাইল ডিলিট করে ফেলেছেন? চিন্তা নেই — Google Drive-এ ডিলিট করা ফাইল সাথে সাথে স্থায়ীভাবে মুছে যায় না, বরং <strong>Trash</strong> (আবর্জনার ঝুড়ি)-এ জমা থাকে।</p>
        <h2>Trash থেকে ফাইল রিস্টোর করার ধাপ</h2>
        <ol>
          <li>Drive-এ বাম সাইডবার থেকে <strong>Trash</strong> নির্বাচন করুন</li>
          <li>যে ফাইলটি ফিরিয়ে আনতে চান সেটিতে রাইট-ক্লিক করুন</li>
          <li><strong>Restore</strong> অপশনে ক্লিক করুন</li>
          <li>ফাইলটি তার আগের অবস্থানে ফিরে যাবে (অথবা My Drive-এর রুটে)</li>
        </ol>
        <h2>একসাথে একাধিক ফাইল রিস্টোর</h2>
        <ul>
          <li>ফাইলগুলোর পাশে থাকা বক্সে টিক দিন</li>
          <li>উপরে আসা <strong>Restore</strong> আইকনে ক্লিক করুন</li>
        </ul>
        <div class="danger-box">⚠️ <strong>গুরুত্বপূর্ণ:</strong> Trash-এ থাকা ফাইল <strong>৩০ দিন</strong> পর স্বয়ংক্রিয়ভাবে স্থায়ীভাবে মুছে যায়। এরপর আর রিস্টোর করা যায় না।</div>
        <div class="tip">💡 যদি ফাইলটি Drive-এ না থাকে, তাহলে <strong>Activity</strong> প্যানেলে গিয়ে দেখুন কে বা কখন ডিলিট করেছে।</div>`
    },
    {
      id: 'offline',
      group: 'recovery',
      title: 'Offline Access',
      icon: '📴',
      keywords: 'offline access অফলাইন settings sync google docs sheets slides make available offline মোবাইল',
      html: `
        <div class="icon-big">📴</div>
        <h1>অফলাইন অ্যাক্সেস (Offline Access)</h1>
        <p>ইন্টারনেট সংযোগ না থাকলেও Google Drive-এর ফাইল দেখতে ও সম্পাদনা করতে পারবেন — শুধু <strong>Offline mode</strong> চালু করতে হবে।</p>
        <h2>ডেস্কটপ (ব্রাউজার)-এ চালু করার ধাপ</h2>
        <ol>
          <li>Chrome ব্রাউজারে <span class="key">drive.google.com</span><button class="copy-chip" data-copy="https://drive.google.com">কপি</button> খুলুন</li>
          <li>উপরের ডান কোণে <strong>⚙️ Settings</strong> আইকনে ক্লিক করুন</li>
          <li><strong>Settings</strong> → <strong>Offline</strong> ট্যাবে যান</li>
          <li><strong>"Sync Google Docs, Sheets, Slides &amp; Drawings files to this computer..."</strong> অপশনটি টিক দিন</li>
          <li><strong>Done</strong> ক্লিক করুন</li>
        </ol>
        <div class="note">⚠️ শুধু Google Docs, Sheets, Slides ফাইল অফলাইনে সম্পাদনা করা যায়। PDF বা ছবি অফলাইনে দেখতে Chrome-এর নিজস্ব ক্যাশ ব্যবহার হয়।</div>
        <h2>মোবাইল অ্যাপে চালু করার ধাপ</h2>
        <ol>
          <li>Google Drive অ্যাপ খুলুন</li>
          <li>উপরের বাম <strong>☰ মেনু</strong> → <strong>Settings</strong>-এ যান</li>
          <li><strong>"Make available offline"</strong> অপশন চালু করুন</li>
          <li>যে ফাইল অফলাইনে রাখতে চান, সেটির <strong>⋮</strong> মেনু থেকে <strong>"Make available offline"</strong> নির্বাচন করুন</li>
        </ol>
        <div class="tip">💡 অফলাইনে সম্পাদনা করা ফাইল ইন্টারনেট ফিরে এলে স্বয়ংক্রিয়ভাবে সিঙ্ক হয়।</div>`
    }
  ],

  /* ---------------- কুইজ প্রশ্নসমূহ ---------------- */
  meetZoomQuiz: [
    { q: 'Google Meet ব্যবহার করতে কী প্রয়োজন?', options: ['Google অ্যাকাউন্ট', 'শুধু ইনস্টলেশন', 'ফোন নম্বর', 'কোনোটিই না'], answer: 0 },
    { q: 'Zoom-এর ফ্রি ভার্সনে গ্রুপ মিটিং কত মিনিট চলে?', options: ['২০ মিনিট', '৪০ মিনিট', '৬০ মিনিট', 'আনলিমিটেড'], answer: 1 },
    { q: 'Google Meet-এর ফ্রি ভার্সনে গ্রুপ মিটিং কত মিনিট?', options: ['৩০ মিনিট', '৪০ মিনিট', '৬০ মিনিট', '৯০ মিনিট'], answer: 2 },
    { q: 'কোন প্ল্যাটফর্মে ফ্রি-তেই লোকাল রেকর্ডিং করা যায়?', options: ['Google Meet', 'Zoom', 'দুটোতেই', 'কোনোটিতেই না'], answer: 1 },
    { q: 'কোন প্ল্যাটফর্মে Gmail ও Calendar-এর সাথে দুর্দান্ত ইন্টিগ্রেশন আছে?', options: ['Zoom', 'Google Meet', 'Skype', 'Teams'], answer: 1 },
    { q: 'ব্রেকআউট রুম কোনটিতে ফ্রি-তেই পাওয়া যায়?', options: ['Google Meet', 'Zoom', 'দুটোতেই', 'কোনোটিতেই না'], answer: 1 },
    { q: 'ওয়েবিনারের জন্য কোনটি বেশি জনপ্রিয়?', options: ['Google Meet', 'Zoom', 'WhatsApp', 'Telegram'], answer: 1 },
    { q: 'কোন প্ল্যাটফর্ম ইনস্টল ছাড়াই ব্রাউজারে সরাসরি চলে?', options: ['Zoom', 'Google Meet', 'দুটোতেই ইনস্টল লাগে', 'কোনোটিতেই না'], answer: 1 }
  ],

  driveQuiz: [
    { q: 'Google Drive-এ ফাইল আপলোড করতে কোন বাটনে ক্লিক করতে হয়?', options: ['+ New', 'Share', 'Settings', 'Search'], answer: 0 },
    { q: 'ফ্রি Google অ্যাকাউন্টে কত GB স্টোরেজ পাওয়া যায়?', options: ['৫ GB', '১০ GB', '১৫ GB', '৫০ GB'], answer: 2 },
    { q: 'কোন অনুমতিতে অন্য ব্যক্তি ফাইল সম্পাদনা করতে পারে?', options: ['Viewer', 'Commenter', 'Editor', 'None'], answer: 2 },
    { q: 'নতুন ফোল্ডার তৈরি করতে কোন অপশন ব্যবহার করা হয়?', options: ['+ New → Folder', '+ New → File', 'Share → Folder', 'Search → Folder'], answer: 0 },
    { q: 'মুছে ফেলা ফাইল প্রথমে কোথায় জমা থাকে?', options: ['My Drive', 'Shared with me', 'Trash', 'Starred'], answer: 2 },
    { q: 'Trash-এ থাকা ফাইল কত দিন পর স্থায়ীভাবে মুছে যায়?', options: ['৭ দিন', '১৫ দিন', '৩০ দিন', '৯০ দিন'], answer: 2 },
    { q: 'Google Drive অফলাইনে ব্যবহার করতে হলে কী করতে হবে?', options: ['Offline mode চালু করতে হবে', 'নতুন অ্যাকাউন্ট খুলতে হবে', 'ড্রাইভ রি-ইনস্টল করতে হবে', 'ফোনে VPN চালু করতে হবে'], answer: 0 }
  ]
};
