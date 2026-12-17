// 当前语言和首页轮播位置
let lang = localStorage.getItem('clan-lang') || 'en',
  slide = 0,
  pubPage = 1;
// 根据当前语言选择中文或英文
const t = (zh, en) => (lang === 'zh' ? zh : en);
// 网站栏目与导航名称
const pages = [
  'home',
  'team',
  'news',
  'research',
  'publications',
  'join',
];
const labels = () => [
  t('首页', 'Home'),
  t('团队', 'Team'),
  t('新闻', 'News'),
  t('研究', 'Research'),
  t('论文', 'Publications'),
  t('加入我们', 'Join Us'),
];
// 各页面共用的提示、链接和标题
const notice = () =>
  `<div class="notice">${t('CLAN：认知，语言，神经科学实验室', 'CLAN:Cogition,Language,Neuroscience Lab ')}</div>`;
const link = (p, zh, en) => `<a class="text-link" href="#${p}">${t(zh, en)} ↗</a>`;
const head = (k, title, desc = '') =>
  `<div class="page-head"><div class="eyebrow">CLAN LAB / ${k}</div><h1>${title}</h1>${desc ? `<p>${desc}</p>` : ''}</div>`;
// 研究方向：在这里修改研究标题和介绍
const topics = () => [
  [
    t('语言与认知', 'Language & cognition'),
  ],
  [
    t('双语与睡眠', 'Bilingual & Sleep Disorders'),
  ],
];

const cards = () =>
  topics()
    .map(
      (x, i) =>
        `<article class="research-card"><span class="number">0${i + 1} / RESEARCH</span><h3><a href="#research">${x[0]}</a></h3><p>${x[1]}</p></article>`,
    )
    .join('');
// 实验室新闻列表
const news = () => [
  [
    t('欢迎 Jason Ellis 教授', 'Welcome Prof Jason Ellis'),
    '',
    '11.25',
    [
      ['assets/news-jason-ellis-group.jpg', t('Jason Ellis 教授与团队合影', 'Prof. Jason Ellis with the team')],
      ['assets/news-jason-ellis-lecture.jpg', t('Jason Ellis 教授讲授睡眠科学', 'Prof. Jason Ellis giving a lecture on sleep')],
    ],
  ],
  [
    t(
      '第二语言沉浸与健康年轻成人类淋巴相关 MRI 指标的关联：一项横断面多模态研究',
      'Active L2 Immersion Is Associated with Glymphatic-Related MRI Markers in Healthy Young Adults: A Cross-Sectional Multimodal Study',
    ),
    t(
      'Ruisi Wang 与合作者在《NeuroImage: Reports》发表了一项多模态研究，探讨第二语言沉浸经历与健康成年人类淋巴相关 MRI 指标之间的关系。',
      'Ruisi Wang and colleagues published a multimodal study in NeuroImage: Reports examining how second-language immersion relates to glymphatic-related MRI markers in healthy adults.',
    ),
    '11.16',
  ],
];
const rows = () =>
  news()
    .map(
      (x) => {
        const [month, day] = x[2].split('.');
        const monthLabel =
          lang === 'zh'
            ? `${Number(month)}月`
            : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][Number(month) - 1];
        return `<div class="news-row"><time class="news-date" datetime="2026-${month}-${day}"><span>${monthLabel}</span><strong>${day}</strong></time><div class="news-copy"><h3>${x[0]}</h3>${x[1] ? `<p>${x[1]}</p>` : ''}${x[3] ? `<div class="news-photos">${x[3].map(([src, alt]) => `<img src="${src}" alt="${alt}">`).join('')}</div>` : ''}</div></div>`;
      },
    )
    .join('');
// 首页轮播文案
const slides = () => [
  [
    t('欢迎来到 CLAN 实验室！', 'Welcome to CLAN Lab!'),
    t(
      'Cognitive, Language and Neuroscience',
      'Cognitive, Language and Neuroscience',
    ),
    'assets/clan-welcome.jpg',
    t('CLAN 实验室欢迎插画', 'CLAN Lab welcome illustration'),
  ],
  [
    t('CLAN 实验室聚会', 'A CLAN Lab Gathering'),
    t('在实验室之外分享交流与美好时光。', 'Sharing ideas and good moments beyond the lab.'),
    'assets/clan-lab-dinner.jpg',
    t('CLAN 团队聚餐合影', 'CLAN team gathering over dinner'),
  ],
  [
    t('认识 CLAN 团队', 'Meet the CLAN Team'),
    t('研究者与学生共同探索认知、语言与神经科学。', 'Researchers and students exploring cognition, language and neuroscience together.'),
    'assets/clan-lab-team.jpg',
    t('CLAN 团队合影', 'CLAN team group photo'),
  ],
];
// 首页
function home() {
    const s = slides()[slide];
    const image = s[2] || 'assets/clan-welcome.jpg';
    const imageAlt = s[3];
    const progress = ((slide + 1) / slides().length) * 100;
  
    // 1. 首页主视觉：轮播标题、介绍和切换按钮
    const heroSection = `
      <section class="hero hero-slide-${slide}">
        <img class="hero-image" src="${image}" alt="${imageAlt}">
        <div class="hero-shade" aria-hidden="true"></div>
        <div class="hero-copy">
          <div class="eyebrow">WELCOME TO CLAN LAB</div>
          <h1>${s[0]}</h1>
          <p>${s[1]}</p>
        </div>
        <div class="hero-bottom">
          <div class="arrows">
            <button id="prev" aria-label="${t('上一张', 'Previous slide')}">←</button>
            <div class="music-progress" role="progressbar" aria-label="${t('轮播进度', 'Carousel progress')}" aria-valuemin="1" aria-valuemax="${slides().length}" aria-valuenow="${slide + 1}">
              <span style="width:${progress}%"></span>
            </div>
            <button id="next" aria-label="${t('下一张', 'Next slide')}">→</button>
          </div>
          <span class="slide-count">0${slide + 1}<span> / 0${slides().length}</span></span>
        </div>
      </section>
    `;
  
    // 2. 实验室介绍：左侧标题，右侧正文
    const introSection = `
      <section class="intro">
        <div>
          <div class="eyebrow">
            ABOUT THE LAB
          </div>
  
          <h2>
            ${t(
              'CLAN 介绍。',
              'CLAN introduction'
            )}
          </h2>
        </div>
  
        <div>
          <p>
            ${t(
              'CLAN 是 Cognitive, Language and Neuroscience 的缩写，是澳门大学人工智能与脑科学研究院（IAIBS）下设的一间实验室，关注双语研究。CLAN 于 2026 年夏天在澳门由 Andriy Myachykov 教授与他的学生共同创立。',
              'CLAN stands for Cognitive, Language and Neuroscience. It is a laboratory within the Institute of Artificial Intelligence and Brain Sciences (IAIBS) at the University of Macau, with a focus on bilingualism. CLAN was founded in Macau in the summer of 2026 by Professor Andriy Myachykov and his students.'
            )}
          </p>
  
          <p>
            ${t(
              '实验室口号及当前研究项目待负责人补充。',
              'The lab’s slogan and current research projects will be added by the Principal Investigator.'
            )}
          </p>
  
          ${link('team', '认识我们的团队', 'Meet our team')}
        </div>
      </section>
    `;
  
    // 按顺序组成完整首页
    return `
      ${heroSection}
      ${introSection}
    `;
  }



// 团队页面
function team() {
  const person = (name, role, profile = '', bio = '') =>
    `<article class="person">${profile ? `<a class="portrait profile-link" href="${profile}" target="_blank" rel="noopener noreferrer" aria-label="${t('打开教授个人主页', 'Open professor profile')}"><img src="assets/andriy-myachykov.jpg" alt="${name}"></a>` : `<div class="portrait" aria-label="${t('成员照片待补充', 'Photo placeholder')}">C</div>`}<h3>${name}</h3><p>${role}</p>${bio ? `<p class="person-bio">${bio}</p>` : ''}</article>`;
  return (
    head(
      'PEOPLE',
      t('研究团队', 'Research Team'),
    ) +
    `<section class="page-content"><h2 class="group-title">${t('实验室负责人', 'Principal Investigator')}</h2><div class="grid pi-grid">${person(t('Andriy Myachykov 教授', 'Prof. Andriy Myachykov'), t('教授', 'Professor'), 'https://ccbs.iaibs.um.edu.mo/professor/prof-andriy-myachykov/', 'Professor Andriy Myachykov studies the cognitive neuroscience of language comprehension and production, number processing, and embodied knowledge representations. He is also interested in how bilingual language experience relates to cognitive health and cognitive reserve. He earned a PhD in Psychology from the University of Glasgow and an MSc in Psychology from the University of Oregon. His previous roles include academic and research leadership positions at Northumbria University.')}</div><h2 class="group-title">${t('博士生', 'PhD Students')}</h2><p class="member-note">${t('博士生信息待补充。', 'PhD student profiles will be added here.')}</p><h2 class="group-title">${t('硕士生', "Master's Students")}</h2><p class="member-note">${t('硕士生信息待补充。', 'Master’s student profiles will be added here.')}</p><h2 class="group-title">${t('往届成员', 'Alumni')}</h2><p>${t('往届成员资料待补充。', 'Alumni information to be added.')}</p></section>`
  );
}
// Andriy Myachykov 的代表论文；完整、实时更新的记录见 Google Scholar。
const pubs = [
  ['2026', 'Active L2 immersion is associated with glymphatic-related MRI markers in healthy young adults: A cross-sectional multimodal study', 'NeuroImage: Reports', 'https://doi.org/10.1016/j.ynirp.2026.100435'],
  ['2026', 'Neural-molecular signatures of insomnia: Insights from signed differential mapping and gene expression analysis', 'NeuroImage', 'https://doi.org/10.1016/j.neuroimage.2026.121926'],
  ['2026', 'Altered neurofluid dynamics markers in middle-aged and older women with insomnia: A multiparametric MR neuroimaging study', 'Journal of Magnetic Resonance Imaging', 'https://doi.org/10.1002/jmri.70417'],
  ['2026', 'The interplay between bilingualism and sleep quality in modulating executive performance', 'Bilingualism: Language and Cognition', 'https://doi.org/10.1017/S1366728925100345'],
  ['2026', 'Age and physical activity modulate the spatial mapping of time-related words', 'Journal of Cognition', 'https://doi.org/10.5334/joc.514'],
  ['2025', 'Aging-related changes in cognitive flexibility: fMRI meta-analysis', 'Behavioral Brain Functions', 'https://doi.org/10.1186/s12993-025-00301-1'],
  ['2025', 'Cognitive flexibility and cognitive demands: An eye tracking investigation', 'ETRA 2025', 'https://doi.org/10.1145/3715669.3726824'],
  ['2025', 'Bilingualism, sleep, and cognition: An integrative view and open research questions', 'Brain and Language', 'https://doi.org/10.1016/j.bandl.2024.105507'],
  ['2024', 'Keeping track of time: Horizontal spatial biases for hours, days and months', 'Memory & Cognition', 'https://doi.org/10.3758/s13421-023-01508-1'],
  ['2023', 'More is better: English language statistics are biased toward addition', 'Cognitive Science', 'https://doi.org/10.1111/cogs.13254'],
  ['2014', 'TEST: A tropic, embodied, and situated theory of cognition', 'Topics in Cognitive Science', 'https://doi.org/10.1111/tops.12024'],
];
// 论文页面与搜索筛选
function publications() {
  return (
    head(
      'PUBLICATIONS',
      t('学术成果', 'Publications'),
      t('精选论文', 'Select paper'),
    ) +
    `<section class="page-content"><div id="pub-list"></div><div id="pub-pagination" class="publication-pagination"></div></section>`
  );
}
function renderPubs() {
  const perPage = 5;
  const pageCount = Math.ceil(pubs.length / perPage);
  pubPage = Math.min(Math.max(pubPage, 1), pageCount);
  const start = (pubPage - 1) * perPage;
  document.querySelector('#pub-list').innerHTML = pubs.slice(start, start + perPage).map(
      (p) =>
        `<article class="publication"><span class="number">${p[0]}</span><div><h3>${p[1]}</h3><p>${p[2]}</p></div></article>`,
    ).join('');
  document.querySelector('#pub-pagination').innerHTML =
    `<button type="button" data-page="${pubPage - 1}" ${pubPage === 1 ? 'disabled' : ''}>${t('上一页', 'Previous')}</button>${Array.from({length: pageCount}, (_, i) => i + 1).map((page) => `<button type="button" class="${page === pubPage ? 'active' : ''}" data-page="${page}" ${page === pubPage ? 'aria-current="page"' : ''}>${page}</button>`).join('')}<button type="button" data-page="${pubPage + 1}" ${pubPage === pageCount ? 'disabled' : ''}>${t('下一页', 'Next')}</button>`;
  document.querySelectorAll('#pub-pagination [data-page]').forEach((button) => {
    button.onclick = () => {
      pubPage = Number(button.dataset.page);
      renderPubs();
    };
  });
}
// 研究页面
function research() {
  return (
    head(
      'RESEARCH',
      t('我们的研究', 'Our research'),
      t(
        '从问题出发，寻找新的理解。以下方向为版式示例。',
        'Starting with questions, working toward understanding. Topics below illustrate the layout.',
      ),
    ) +
    `<section class="page-content">${notice()}<div class="grid">${cards()}</div><div class="article"><h2>${t('研究方法', 'Our approach')}</h2><p>${t('这里将说明实验室采用的研究方法、实验技术与研究设施，并展示项目图片或研究框架。', 'This section will describe the lab’s methods, techniques and facilities, alongside project images or research frameworks.')}</p><h2>${t('资助与合作', 'Funding & collaboration')}</h2><p>${t('资助项目、合作机构及标识待提供。', 'Funding sources, partner institutions and logos to be supplied.')}</p></div></section>`
  );
}
// 加入我们页面
function join() {
  return (
    head(
      'JOIN CLAN',
      t('一起探索新的可能', 'Explore with us'),
      t('欢迎对研究充满好奇的你。', 'For those who are curious about research.'),
    ) +
    `<section class="page-content">${notice()}<div class="article"><h2>${t('研究生与研究助理', 'Graduate students & research assistants')}</h2><p>${t('此处将展示真实开放职位、申请要求、所需材料及截止日期。目前为招聘版式预览，尚无已确认的开放职位。', 'Confirmed opportunities, requirements, application materials and deadlines will be listed here. This is a layout preview; no openings have been confirmed.')}</p><h2>${t('学术合作', 'Academic collaboration')}</h2><p>${t('欢迎通过实验室官方邮箱联系。邮箱与所属机构地址待补充。', 'Please contact the lab through its official email. Email and institutional address are to be added.')}</p><div class="notice">${t('联系方式待提供，当前未启用申请提交。', 'Contact details pending. Application submission is not enabled.')}</div></div></section>`
  );
}
// 新闻列表与新闻详情
function newsPage(detail) {
  const n = news();
  if (detail !== undefined && n[detail])
    return (
      head(
        'NEWS',
        n[detail][0],
        t('示例动态 · 日期待更新', 'Example update · Date TBC'),
      ) +
      `<section class="page-content"><div class="article">${notice()}<p>${n[detail][1]}</p><p>${t('正式内容可以包含新闻正文、活动照片、图片轮播与相关链接。请提供真实资料后替换。', 'The final article can include text, event photographs, a gallery and related links. Replace this example with actual lab materials.')}</p>${link('news', '返回动态列表', 'Back to news')}</div></section>`
    );
  return (
    head(
      'NEWS',
      t('实验室动态', 'Lab news'),
    ) + `<section class="page-content">${rows()}</section>`
  );
}
// 根据地址和语言更新当前页面
function render() {
  let route = location.hash.slice(1) || 'home';
  if (!pages.includes(route) && !/^news-[0-2]$/.test(route)) route = 'home';
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.querySelector('#nav').innerHTML = pages
    .map(
      (p, i) =>
        `<a href="#${p}" class="${route.split('-')[0] === p ? 'active' : ''}" ${route.split('-')[0] === p ? 'aria-current="page"' : ''}>${labels()[i]}</a>`,
    )
    .join('');
  document.querySelector('#nav').classList.remove('open');
  document.querySelector('#menu').setAttribute('aria-expanded', 'false');
  document.querySelector('#language').textContent = lang === 'zh' ? 'EN' : '中文';
  document.querySelector('footer').innerHTML =
    `<div class="footer-grid"><div><strong class="footer-logo">CLAN Lab<span>${t('探索 · 交流 · 发现', 'RESEARCH · DISCOVERY · CONNECTION')}</span></strong><p>${t('从好奇出发，让发现发生。', 'Driven by curiosity. Connected by discovery.')}</p></div><div><h3>${t('探索实验室', 'Explore CLAN')}</h3><a href="#team">${labels()[1]}</a><a href="#research">${labels()[3]}</a><a href="#publications">${labels()[4]}</a></div><div><h3>${t('与我们联系', 'Connect with us')}</h3><p>${t('实验室邮箱与地址待填写', 'Lab email and address to be added')}</p><a href="#join">${labels()[5]} ↗</a></div></div><div class="copyright">© 2026 CLAN Lab <span>${t('网站设计初稿 · 示例资料待替换', 'Website draft · Illustrative content awaiting replacement')}</span></div>`;
  const renderers = {
    home,
    team,
    research,
    publications,
    join,
    news: newsPage,
  };
  document.querySelector('#main').innerHTML = route.startsWith('news-')
    ? newsPage(Number(route.split('-')[1]))
    : renderers[route]();
  document.title = `CLAN Lab · ${labels()[pages.indexOf(route)] || t('动态详情', 'News')}`;
  if (route === 'home') {
    document.querySelector('#prev').onclick = () => {
      slide = (slide + 2) % 3;
      render();
    };
    document.querySelector('#next').onclick = () => {
      slide = (slide + 1) % 3;
      render();
    };
  }
  if (route === 'publications') {
    renderPubs();
  }
}
// 菜单按钮、语言切换和页面导航事件
document.querySelector('#menu').onclick = () => {
  const open = document.querySelector('#nav').classList.toggle('open');
  document.querySelector('#menu').setAttribute('aria-expanded', String(open));
};
document.querySelector('#language').onclick = () => {
  lang = lang === 'zh' ? 'en' : 'zh';
  localStorage.setItem('clan-lang', lang);
  render();
};
window.addEventListener('hashchange', () => {
  render();
  window.scrollTo(0, 0);
});
render();
