const translations = {
  zh: {
    lang: 'zh-CN', title: '牛马状态测试｜今天的你，还好吗？', brand: '牛马状态测试',
    navLabel: '主导航', navTests: '测试项目', navEveryday: '日常功能', navFaq: '常见问题',
    try: '扫码体验', browse: '浏览测试', platform: '微信小程序', heroLead: '今天的你，', heroAccent: '还好吗？',
    heroDescription: '工作值不值，情绪还剩多少电？\n用五项轻量自测，看看此刻的自己。',
    heroArtLabel: '牛马小程序的真实界面预览', sampleLabel: '小程序实拍 · 示例结果', sampleShort: '报告示例',
    altWork: '工作性价比结果示例', altMbti: 'MBTI 人格倾向结果示例', altHome: '牛马状态测试首页与倒计时',
    noteTests: '五项自测', noteCountdown: '下班与假期倒计时', noteLocal: '作答在本地完成',
    testsTitle: '今天，先测哪一个？', testsDescription: '选一项看看测什么，以及完成后会收到怎样的报告。',
    everydayTitle: '想看看离休息还有多久？', everydayDescription: '打开首页看倒计时。测完之后，也可以把报告做成一张图。',
    countdownTitle: '给休息留个盼头。', countdownDescription: '下班、周末和下一次法定假日，首页一次看清。',
    altCountdown: '小程序首页的三张倒计时卡片', reportTitle: '把结果存成一张图。',
    reportDescription: '在结果页点「分享结果」，生成报告图片，再用微信分享。', altShare: '小程序情绪报告的分享结果按钮',
    faqTitle: '体验前，你可能想知道', closingTitle: '给自己几分钟。', closingDescription: '打开微信扫一扫，从你最在意的一项开始。',
    footerNote: '测试结果仅供娱乐与自我观察。', backToTop: '返回顶部', qrTitle: '微信扫一扫',
    qrHelp: '手机上可长按识别小程序码', qrAlt: '牛马状态测试微信小程序体验码', qrClose: '关闭二维码',
    faq: [
      ['怎么打开小程序？', '点击「扫码体验」打开气泡，用微信扫一扫。手机上也可以长按小程序码识别。'],
      ['作答信息存在哪里？', '答案和表单信息在设备本地处理。主动分享时，小程序会生成报告图片，再由你通过微信分享。'],
      ['可以用英文做测试吗？', '介绍网站支持中文和英文。小程序的测试、报告和本页截图使用中文。'],
      ['测试结果可以怎么用？', '结果适合用来自我观察和娱乐。MBTI 项目是原创人格倾向测试，测试结果仅供参考。']
    ]
  },
  en: {
    lang: 'en', title: 'Niuma Check-In | How are you holding up?', brand: 'Niuma Check-In',
    navLabel: 'Main navigation', navTests: 'Assessments', navEveryday: 'Everyday tools', navFaq: 'FAQ',
    try: 'Scan to try', browse: 'Explore assessments', platform: 'WeChat mini program', heroLead: 'How are you ', heroAccent: 'holding up?',
    heroDescription: 'Is work worth your time? How much energy do you have left?\nTake five quick self-assessments to see where you stand.',
    heroArtLabel: 'Screenshots from the Niuma mini program', sampleLabel: 'Mini program screenshots · Sample results', sampleShort: 'Sample report',
    altWork: 'Sample work value report', altMbti: 'Sample MBTI-style personality report', altHome: 'Niuma home screen and countdowns',
    noteTests: 'Five assessments', noteCountdown: 'End-of-day and holiday countdowns', noteLocal: 'Answers processed on-device',
    testsTitle: 'Where do you want to start?', testsDescription: 'Pick an assessment to see what it covers and what you’ll get in your report.',
    everydayTitle: 'How long until your next break?', everydayDescription: 'Check the countdowns on the home screen, or turn a finished report into a shareable image.',
    countdownTitle: 'Something to look forward to.', countdownDescription: 'See the time until the end of work, the weekend, and the next public holiday.',
    altCountdown: 'Three countdown cards on the mini program home screen', reportTitle: 'Make your results shareable.',
    reportDescription: 'Tap Share results to create a report image you can share through WeChat.', altShare: 'Share results button on a sample emotional check-in report',
    faqTitle: 'Before you try it', closingTitle: 'Take a few minutes for yourself.', closingDescription: 'Open WeChat and scan the code. Start with whichever assessment matters most to you.',
    footerNote: 'Results are for entertainment and self-reflection.', backToTop: 'Back to top', qrTitle: 'Scan with WeChat',
    qrHelp: 'On your phone, press and hold the mini program code.', qrAlt: 'WeChat mini program code for Niuma Check-In', qrClose: 'Close the WeChat code',
    faq: [
      ['How do I open the mini program?', 'Select Scan to try and scan the code with WeChat. On your phone, you can also press and hold the code to open the mini program.'],
      ['Where are my answers stored?', 'Answers and form entries are processed on your device. If you choose to share, the mini program creates a report image for you to send through WeChat.'],
      ['Can I take the assessments in English?', 'This website is available in Chinese and English. The assessments, reports, and screenshots are in Chinese.'],
      ['How should I use my results?', 'Use them for self-reflection and entertainment. The MBTI-style assessment is an original questionnaire about personality preferences.']
    ]
  }
};

const assessments = [
  {
    id: 'work', color: '#c9dcae',
    zh: { name: '工作性价比', title: '这份班，到底值不值？', description: '把收入、福利、工作开支和通勤时间放在一起，算一笔自己的工作账。', points: ['估算真实时薪、平均日薪和年工作天数', '结合工作环境、休假和职业阶段给出建议'], alt: '工作性价比报告示例' },
    en: { name: 'Work value', title: 'What does your job really pay?', description: 'Put your pay, benefits, work expenses, and commute side by side to see what your time earns.', points: ['Estimate your effective hourly pay, daily pay, and workdays per year', 'Get suggestions based on your work environment, leave, and career stage'], alt: 'Sample work value report' }
  },
  {
    id: 'emotion', color: '#d8cfe7',
    zh: { name: '情绪监测', title: '最近，你的情绪还剩多少电？', description: '用 12 道题回顾近期感受，看看哪些日常消耗需要被留意。', points: ['观察能量、边界、连接和修复四个维度', '得到贴合当前状态的自我照顾建议'], alt: '情绪监测报告示例' },
    en: { name: 'Emotional check-in', title: 'How much energy do you have left?', description: 'Reflect on how you’ve been feeling with 12 questions about everyday emotional demands.', points: ['Explore energy, boundaries, connection, and recovery', 'Find self-care ideas suited to how you’re feeling now'], alt: 'Sample emotional check-in report' }
  },
  {
    id: 'personality', color: '#e8d1b3',
    zh: { name: '职场性格', title: '你习惯怎样把事情做成？', description: '从工作里的具体场景出发，看看你如何沟通、接收信息、做决定和安排节奏。', points: ['生成一份职场性格画像', '了解自己的自然倾向与日常行动建议'], alt: '职场性格报告示例' },
    en: { name: 'Work personality', title: 'How do you get things done?', description: 'Think through real workplace situations to see how you communicate, take in information, make decisions, and organize your work.', points: ['Get a profile of your workplace personality', 'See your natural tendencies and ideas you can put into practice'], alt: 'Sample workplace personality report' }
  },
  {
    id: 'mbti', color: '#c6d9e7',
    zh: { name: 'MBTI 人格倾向', title: '你从哪里获得能量？', description: '用原创问卷探索四个性格偏好，以及这些偏好在日常中如何表现。', points: ['查看四个维度的倾向和各侧得分', '看看你的典型模式、优势和成长提醒'], alt: 'MBTI 人格倾向报告示例' },
    en: { name: 'MBTI-style preferences', title: 'Where do you get your energy?', description: 'Explore four personality preferences with an original questionnaire and see how they show up in your daily life.', points: ['See your scores on both sides of each preference', 'Read about your common patterns, strengths, and areas to explore'], alt: 'Sample MBTI-style preference report' }
  },
  {
    id: 'relation', color: '#e2c9d5',
    zh: { name: '两性关系', title: '你们相处得怎么样？', description: '回顾沟通、信任、陪伴与亲密，看看关系中哪些地方让你安心，哪些值得聊一聊。', points: ['查看四个维度的得分和关系画像', '得到适合当前相处状态的小建议'], alt: '两性关系自查报告示例' },
    en: { name: 'Relationship check-in', title: 'How are you doing together?', description: 'Reflect on communication, trust, time together, and intimacy. See what feels steady and where a conversation might help.', points: ['See your scores across four areas and a summary of your relationship', 'Get suggestions based on your answers'], alt: 'Sample relationship check-in report' }
  }
];

const $ = id => document.getElementById(id);
const language = $('language');
const tabs = $('test-tabs');
const panel = $('test-panel');
const testImage = $('test-image');
const faq = $('faq-list');
const popover = $('wechat-popover');
const closeButton = $('close-qr');
let locale = 'zh';
let selected = 0;
let trigger = null;

try {
  if (localStorage.getItem('niuma-language') === 'en') locale = 'en';
} catch {
  // Keep the default on browsers that disable local storage.
}

const tabButtons = assessments.map((item, index) => {
  const button = document.createElement('button');
  button.className = 'tab';
  button.type = 'button';
  button.id = `tab-${item.id}`;
  button.setAttribute('role', 'tab');
  button.setAttribute('aria-controls', panel.id);
  button.addEventListener('click', () => {
    selected = index;
    renderAssessment();
  });
  tabs.append(button);
  return button;
});

const faqRows = translations.zh.faq.map(() => {
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  const answer = document.createElement('p');
  details.append(summary, answer);
  faq.append(details);
  return { summary, answer };
});

function renderAssessment() {
  const item = assessments[selected];
  const text = item[locale];
  for (const [index, tab] of tabButtons.entries()) {
    const active = index === selected;
    tab.textContent = assessments[index][locale].name;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  }
  panel.setAttribute('aria-labelledby', tabButtons[selected].id);
  $('test-caption').textContent = text.name;
  $('test-title').textContent = text.title;
  $('test-description').textContent = text.description;
  $('test-points').replaceChildren(...text.points.map(point => {
    const entry = document.createElement('li');
    entry.textContent = point;
    return entry;
  }));
  testImage.alt = text.alt;
  testImage.src = `assets/${item.id}.webp`;
  $('test-art').style.setProperty('--art', item.color);
}

function renderLanguage() {
  const text = translations[locale];
  document.documentElement.lang = text.lang;
  document.title = text.title;
  for (const element of document.querySelectorAll('[data-copy]')) element.textContent = text[element.dataset.copy];
  for (const element of document.querySelectorAll('[data-label]')) element.setAttribute('aria-label', text[element.dataset.label]);
  for (const element of document.querySelectorAll('[data-alt]')) element.alt = text[element.dataset.alt];
  const inChinese = locale === 'zh';
  language.textContent = inChinese ? 'EN' : '中文';
  language.lang = inChinese ? 'en' : 'zh-CN';
  language.setAttribute('aria-label', inChinese ? 'Switch to English' : '切换至中文');
  faqRows.forEach(({ summary, answer }, index) => {
    [summary.textContent, answer.textContent] = text.faq[index];
  });
  renderAssessment();
  positionPopover();
}

language.addEventListener('click', () => {
  locale = locale === 'zh' ? 'en' : 'zh';
  try {
    localStorage.setItem('niuma-language', locale);
  } catch {
    // The current page still switches language without storage.
  }
  renderLanguage();
});

tabs.addEventListener('keydown', event => {
  const last = tabButtons.length - 1;
  const destinations = { ArrowLeft: (selected + last) % tabButtons.length, ArrowRight: (selected + 1) % tabButtons.length, Home: 0, End: last };
  if (!Object.hasOwn(destinations, event.key)) return;
  event.preventDefault();
  selected = destinations[event.key];
  renderAssessment();
  tabButtons[selected].focus();
});

function positionPopover() {
  if (!trigger) return;
  const viewport = document.documentElement;
  const anchor = trigger.getBoundingClientRect();
  const { width, height } = popover.getBoundingClientRect();
  const gap = 12;
  const center = anchor.left + anchor.width / 2;
  const left = Math.max(gap, Math.min(center - width / 2, viewport.clientWidth - width - gap));
  const below = anchor.bottom + height + 2 * gap <= viewport.clientHeight;
  const above = anchor.top - height >= 2 * gap;
  const top = below ? anchor.bottom + gap : above ? anchor.top - height - gap : Math.max(gap, (viewport.clientHeight - height) / 2);
  popover.dataset.side = below ? 'below' : above ? 'above' : 'center';
  popover.style.left = `${left}px`;
  popover.style.top = `${top}px`;
  popover.style.setProperty('--pointer', `${Math.max(17, Math.min(width - 17, center - left))}px`);
}

function closePopover(restoreFocus = true) {
  if (!trigger) return;
  const active = trigger;
  trigger = null;
  popover.hidePopover();
  active.setAttribute('aria-expanded', 'false');
  if (restoreFocus) active.focus({ preventScroll: true });
}

for (const button of document.querySelectorAll('[data-qr]')) {
  button.addEventListener('click', () => {
    if (trigger === button) {
      closePopover();
      return;
    }
    closePopover(false);
    trigger = button;
    trigger.setAttribute('aria-expanded', 'true');
    popover.showPopover();
    positionPopover();
    closeButton.focus({ preventScroll: true });
  });
}

closeButton.addEventListener('click', () => closePopover());
document.addEventListener('click', event => {
  if (trigger && !popover.contains(event.target) && !event.target.closest('[data-qr]')) closePopover(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && trigger) closePopover();
});
window.addEventListener('resize', positionPopover);
window.addEventListener('scroll', () => {
  if (!trigger) return;
  const anchor = trigger.getBoundingClientRect();
  if (anchor.bottom < 0 || anchor.top > window.innerHeight) closePopover(false);
  else positionPopover();
}, { passive: true });

renderLanguage();
