document.addEventListener('DOMContentLoaded', () => {
  const scenarios = {
    installation: {
      index: '01',
      title: '在电气设备、机械或装置上作业',
      summary: '只有具备与任务复杂程度相称能力的人员，才能按计划实施电气作业。',
      map: {
        source: '电气、机械及其他相关能源',
        route: '作业期间接触或意外重新送电',
        boundary: '胜任人员规划隔离、验证无电并防止再送电',
        outcome: '触电 / 电弧 / 二次伤害',
      },
      controls: [
        '作业前识别并隔离电气、机械、液压、气动等所有相关能量源。',
        '由胜任人员确认电源已断开并验证无电；采取措施防止意外重新送电。',
        '若无法证明人员胜任，不得独立作业；需要时由胜任人员监督。'
      ]
    },
    overhead: {
      index: '02',
      title: '架空电力线附近作业',
      summary: '线路即使没有被直接触碰，接近也可能发生闪络；按带电线路规划，先咨询线路所有者或 DNO（配电网络运营商）。',
      map: {
        source: '架空电力线',
        route: '接近线路时可能发生闪络',
        boundary: '咨询线路所有者 / DNO 并按其净距落实控制',
        outcome: '电击 / 烧伤 / 设备事故',
      },
      controls: [
        '先确认工作区、边界及通行路线是否有架空线，并咨询线路所有者。',
        '优先避免、迁改或停电；无法消除危险时，按 DNO 提供的安全净距设置隔离、通道和警示，并监督作业。',
        '设备碰线时留在驾驶室并联系 DNO、警告旁人远离；尝试驶离。若因火灾必须离开，应跳离设备，不要踩踏下车。'
      ]
    },
    excavation: {
      index: '03',
      title: '挖掘或切割地面、墙面',
      summary: '地下电缆可能看起来像管道，不能仅凭外观判断是否带电；作业前规划并定位服务设施。',
      map: {
        source: '地下电缆或服务设施',
        route: '挖掘、钻孔或切割造成损伤',
        boundary: '查阅服务图、定位并标记，谨慎开挖',
        outcome: '电弧 / 烧伤 / 触电',
      },
      controls: [
        '取得并审阅地下服务图；紧急情况下无法取得资料时，按现场存在带电地下设施来作业。',
        '由受训人员按设备说明使用定位器，结合图纸定位、识别并标记电缆，施工中重复定位。',
        '采用认可的谨慎开挖方式；靠近电缆时沿侧边开挖，必要时使用绝缘手工具。'
      ]
    },
    portable: {
      index: '04',
      title: '使用便携式或移动式电动设备',
      summary: '设备应适合用途、环境和供电条件；使用者每次使用前检查，发现损坏立即停用。',
      map: {
        source: '移动式电动设备或电缆故障',
        route: '接触故障部件或设备过热',
        boundary: '发现损坏立即停用并交由胜任人员检查',
        outcome: '电击 / 火灾',
      },
      controls: [
        '查看插头、电缆、外壳及过热痕迹；不得使用胶带修补的损坏电缆。',
        '潮湿或严苛环境应重新评估设备适用性；由胜任人员维修并确定检查方案。',
        'RCD 只能作为降低风险的附加措施，不能替代安全作业；跳闸表示需要检查故障。'
      ]
    },
    explosive: {
      index: '05',
      title: '可能存在爆炸性环境',
      summary: '电气设备可能产生火花或热表面并点燃爆炸性环境；新作业前先进行风险评估并采取控制措施。',
      map: {
        source: '火花 / 热表面与可燃物',
        route: '可燃气体、蒸气、雾滴或粉尘',
        boundary: '评估点火风险并确认设备适用于环境',
        outcome: '火灾 / 爆炸',
      },
      controls: [
        '识别可燃气体、蒸气、雾滴或粉尘等可能形成爆炸性环境的场所。',
        '确保所选设备适用于具体环境，并由胜任人员检查维护。',
        'RCD 不是防止爆炸性环境点燃的措施；不要用它替代适用设备及风险控制。'
      ]
    }
  };

  const scenarioButtons = Array.from(document.querySelectorAll('.scenario-option'));
  const kicker = document.getElementById('scenario-kicker');
  const title = document.getElementById('scenario-title');
  const summary = document.getElementById('scenario-summary');
  const source = document.getElementById('energy-source');
  const route = document.getElementById('energy-route');
  const boundary = document.getElementById('energy-boundary');
  const outcome = document.getElementById('energy-outcome');
  const controlList = document.getElementById('scenario-controls-list');

  function showScenario(key) {
    const scenario = scenarios[key];
    if (!scenario || !kicker || !title || !summary || !source || !route || !boundary || !outcome || !controlList) return;

    kicker.textContent = `ENERGY PATH · ${scenario.index}`;
    title.textContent = scenario.title;
    summary.textContent = scenario.summary;
    source.textContent = scenario.map.source;
    route.textContent = scenario.map.route;
    boundary.textContent = scenario.map.boundary;
    outcome.textContent = scenario.map.outcome;
    controlList.replaceChildren(...scenario.controls.map((control) => {
      const item = document.createElement('li');
      item.textContent = control;
      return item;
    }));
    scenarioButtons.forEach((button) => {
      const selected = button.dataset.scenario === key;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  }

  scenarioButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (scenarios[button.dataset.scenario]) showScenario(button.dataset.scenario);
    });
  });
  showScenario('installation');

  const contextSelect = document.getElementById('maintenance-context');
  const conditionSelect = document.getElementById('maintenance-condition');
  const maintenanceResult = document.getElementById('maintenance-result');

  function updateMaintenanceAdvice() {
    if (!contextSelect || !conditionSelect || !maintenanceResult) return;

    const faulty = conditionSelect.value === 'faulty';
    const harsh = contextSelect.value === 'harsh';
    maintenanceResult.classList.toggle('is-alert', faulty);

    if (faulty) {
      maintenanceResult.innerHTML = '<h3>立即停止使用</h3><p>拔除或隔离设备（仅在安全可行时），并交由胜任人员检查和维修。不得仅依靠测试标签或 RCD 继续使用故障设备。</p>';
      return;
    }

    if (harsh) {
      maintenanceResult.innerHTML = '<h3>检查方案应更贴合作业风险</h3><p>经常移动、频繁使用或处于潮湿、粉尘等严苛环境的设备更容易受损。结合风险评估和既往故障，安排足够频繁的检查；是否需要正式检查或测试由胜任人员判断。</p>';
      return;
    }

    maintenanceResult.innerHTML = '<h3>不以固定年度 PAT 代替风险判断</h3><p>洁净、干燥且不易损坏的环境可采用适当的用户检查和目视检查。检查与测试的种类和频率取决于设备、使用环境及过往结果；法律没有规定所有设备必须每年 PAT。</p>';
  }

  contextSelect?.addEventListener('change', updateMaintenanceAdvice);
  conditionSelect?.addEventListener('change', updateMaintenanceAdvice);
  updateMaintenanceAdvice();

  const checklistItems = [
    '已评估设备、任务、使用方式与环境中的电气危险。',
    '电气设备适用于预定用途、工作环境和供电条件。',
    '作业前检查插头、电缆、外壳及过热迹象；缺陷设备已停用。',
    '电气作业由具备相应能力的人员计划、实施或监督。',
    '开始设备作业前已隔离相关能量，并防止意外重新送电。',
    '挖掘或切割表面前已查阅服务图、定位并标记地下电缆。',
    '架空线附近作业已联系线路所有者 / DNO 并落实现场控制。',
    '若可能形成爆炸性环境，已评估点火风险并确认设备适用。'
  ];
  const storageKey = 'ehs_electrical_safety_checklist_v1';
  const checklistContainer = document.getElementById('checklist-items');
  const progressText = document.getElementById('checklist-progress-text');
  const progressFill = document.getElementById('checklist-progress-fill');
  const progressBar = document.getElementById('checklist-progress-bar');

  function readChecklist() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      return Array.isArray(saved)
        ? saved.filter((index) => Number.isInteger(index) && index >= 0 && index < checklistItems.length)
        : [];
    } catch (error) {
      console.error('无法读取电气安全清单的本地进度。', error);
      return [];
    }
  }

  let checkedItems = readChecklist();

  function updateChecklistProgress() {
    if (!progressText || !progressFill) return;
    const done = checkedItems.length;
    const percentage = Math.round((done / checklistItems.length) * 100);
    progressText.textContent = `已完成 ${done} / ${checklistItems.length} 项（${percentage}%）`;
    progressFill.style.width = `${percentage}%`;
    progressBar?.setAttribute('aria-valuenow', String(percentage));
  }

  function renderChecklist() {
    if (!checklistContainer) return;
    checklistContainer.innerHTML = checklistItems.map((item, index) => `
      <label class="checklist-item">
        <input type="checkbox" data-index="${index}" ${checkedItems.includes(index) ? 'checked' : ''}>
        <span>${item}</span>
      </label>
    `).join('');
    updateChecklistProgress();
  }

  checklistContainer?.addEventListener('change', (event) => {
    const input = event.target.closest('input[type="checkbox"][data-index]');
    if (!input) return;
    const index = Number(input.dataset.index);
    checkedItems = input.checked
      ? [...new Set([...checkedItems, index])]
      : checkedItems.filter((item) => item !== index);
    try {
      localStorage.setItem(storageKey, JSON.stringify(checkedItems));
    } catch (error) {
      console.error('无法保存电气安全清单的本地进度。', error);
    }
    updateChecklistProgress();
  });

  document.getElementById('checklist-reset')?.addEventListener('click', () => {
    checkedItems = [];
    try {
      localStorage.removeItem(storageKey);
    } catch (error) {
      console.error('无法重置电气安全清单的本地进度。', error);
    }
    renderChecklist();
  });

  document.getElementById('checklist-print')?.addEventListener('click', () => window.print());
  renderChecklist();

  const questions = [
    {
      question: '某设备每年都会贴一次 PAT 标签。HSE 页面是否规定所有设备都必须每年测试？',
      answers: ['是，年度测试是法定要求。', '否，法律没有规定统一的年度测试周期；维护方案按风险确定。', '是，但只适用于办公设备。'],
      correct: 1,
      explanation: 'HSE 的 PAT FAQ 说明，《Electricity at Work Regulations 1989》要求设备维护以防危险，但没有规定检查 / 测试的具体方式或频率。'
    },
    {
      question: '发现电动工具电缆破损并用胶带修补，现场应如何处理？',
      answers: ['继续使用并安排下次年度检查。', '只要接入 RCD 就可以继续使用。', '立即停用，交由胜任人员检查或维修。'],
      correct: 2,
      explanation: 'HSE 建议损坏、胶带修补或导线暴露的设备应立即停止使用，并由胜任人员检查 / 维修。'
    },
    {
      question: '开挖应急任务中，暂时无法取得地下管线图，应该如何假设？',
      answers: ['按现场可能存在带电地下服务设施来作业。', '没有图纸就可以认为没有电缆。', '只要现场没有警示标志即可开挖。'],
      correct: 0,
      explanation: 'HSE 地下服务指引明确：紧急工作无法获得图纸和其他资料时，应按该区域存在带电地下服务设施来作业。'
    },
    {
      question: '架空电力线附近的安全净距应如何确定？',
      answers: ['使用一个适用于所有电压和设备的固定距离。', '联系线路所有者 / DNO 确认净距，并规划隔离、通道与作业控制。', '只要设备没有碰到导线就无需控制。'],
      correct: 1,
      explanation: 'HSE 指引要求从 DNO 获得安全净距；接近线路本身也可能发生闪络，不以直接触碰作为唯一风险条件。'
    },
    {
      question: 'RCD 能否作为唯一保护措施，或用来防止爆炸性环境被点燃？',
      answers: ['可以，RCD 会防止所有电击和点火。', '不可以；它只是附加的风险降低措施，且不用于防止爆炸性环境点燃。', '可以，但仅在设备接地时。'],
      correct: 1,
      explanation: 'HSE 说明 RCD 不能防护所有电击，不能替代隔离；也不应用来防止爆炸性环境点燃。'
    }
  ];

  const quizContainer = document.getElementById('quiz-container');
  const quizScore = document.getElementById('quiz-score');
  let answersGiven = 0;
  let correctAnswers = 0;

  function renderQuiz() {
    if (!quizContainer) return;
    quizContainer.innerHTML = questions.map((item, questionIndex) => `
      <article class="quiz-card" data-question="${questionIndex}">
        <p class="quiz-question">${questionIndex + 1}. ${item.question}</p>
        <div class="quiz-options">
          ${item.answers.map((answer, answerIndex) => `<button type="button" class="quiz-option" data-answer="${answerIndex}">${answer}</button>`).join('')}
        </div>
        <p class="quiz-explanation" aria-live="polite"></p>
      </article>
    `).join('');
    answersGiven = 0;
    correctAnswers = 0;
    updateQuizScore();
  }

  function updateQuizScore() {
    if (quizScore) quizScore.textContent = `已作答 ${answersGiven} / ${questions.length} 题 · 正确 ${correctAnswers} 题`;
  }

  quizContainer?.addEventListener('click', (event) => {
    const button = event.target.closest('.quiz-option');
    if (!button || button.disabled) return;
    const card = button.closest('.quiz-card');
    const questionIndex = Number(card.dataset.question);
    const item = questions[questionIndex];
    const selected = Number(button.dataset.answer);
    answersGiven += 1;
    if (selected === item.correct) correctAnswers += 1;
    card.querySelectorAll('.quiz-option').forEach((option, index) => {
      option.disabled = true;
      if (index === item.correct) option.classList.add('is-correct');
      if (index === selected && selected !== item.correct) option.classList.add('is-wrong');
    });
    const explanation = card.querySelector('.quiz-explanation');
    explanation.textContent = item.explanation;
    explanation.classList.add('is-visible');
    updateQuizScore();
  });

  document.getElementById('quiz-reset')?.addEventListener('click', renderQuiz);
  renderQuiz();

  const resources = [
    {
      title: 'Electrical safety — HSE 专题首页',
      category: 'guide',
      read: true,
      description: '原始索引页；列出电气安全核心子主题与资源入口。',
      url: 'https://www.hse.gov.uk/electricity/index.htm'
    },
    {
      title: 'Introduction to electrical safety',
      category: 'guide',
      read: true,
      description: '电气危险识别、风险评估、维护、架空线和地下电缆要点。',
      url: 'https://www.hse.gov.uk/electricity/introduction.htm'
    },
    {
      title: 'Work near electricity',
      category: 'guide',
      read: true,
      description: '服务设施识别、隔离、无电确认及防止重新送电。',
      url: 'https://www.hse.gov.uk/electricity/nearelectric.htm'
    },
    {
      title: 'Work using electrically powered equipment',
      category: 'guide',
      read: true,
      description: '设备适用性、目视检查、RCD 边界及风险导向维护。',
      url: 'https://www.hse.gov.uk/electricity/electricequip.htm'
    },
    {
      title: 'Work on electrical equipment, machinery or installations',
      category: 'guide',
      read: true,
      description: '作业计划、能量隔离和人员胜任能力。',
      url: 'https://www.hse.gov.uk/electricity/withequip.htm'
    },
    {
      title: 'Portable appliance testing FAQs',
      category: 'guide',
      read: true,
      description: 'PAT 的检查方式、法律要求及风险导向的检查 / 测试频率。',
      url: 'https://www.hse.gov.uk/electricity/faq-portable-appliance-testing.htm'
    },
    {
      title: 'Overhead power lines',
      category: 'guide',
      read: true,
      description: '规划、避免、隔离、DNO 净距、现场控制及设备碰线应对。',
      url: 'https://www.hse.gov.uk/electricity/information/overhead.htm'
    },
    {
      title: 'Excavation and underground services',
      category: 'guide',
      read: true,
      description: '服务图、定位设备、标记、谨慎开挖和应急作业假设。',
      url: 'https://www.hse.gov.uk/electricity/information/excavations.htm'
    },
    {
      title: 'Electrical injuries',
      category: 'guide',
      read: true,
      description: '电击、烧伤、肌肉失控和间接伤害的说明。',
      url: 'https://www.hse.gov.uk/electricity/injuries.htm'
    },
    {
      title: 'Electricity in potentially explosive atmospheres',
      category: 'guide',
      read: true,
      description: '爆炸性环境风险评估、适用设备和 RCD 的限制。',
      url: 'https://www.hse.gov.uk/electricity/explosive.htm'
    },
    {
      title: 'Frequently asked questions',
      category: 'guide',
      read: true,
      description: '电击风险、约 50 V AC 的 HSE 说明、RCD 与胜任能力。',
      url: 'https://www.hse.gov.uk/electricity/faq.htm'
    },
    {
      title: 'Electricity in potentially explosive locations FAQs (ATEX)',
      category: 'guide',
      read: true,
      description: '本次读取了索引及其常见问题子页；此处不引用其具体分类或标准细节，适用性应核对现行法规。',
      url: 'https://www.hse.gov.uk/electricity/atex/index.htm'
    },
    {
      title: 'HSE guidance: DSEAR and ATEX',
      category: 'guide',
      read: true,
      description: '解释英国 DSEAR 对工作场所危险物质相关火灾、爆炸风险管理的要求。',
      url: 'https://www.hse.gov.uk/electricity/atex/general.htm'
    },
    {
      title: 'Electricity at work: Safe working practices (HSG85)',
      category: 'publication',
      read: false,
      description: 'HSE 指向的电气作业指导；本次仅收录链接 / 未读取正文。',
      url: 'https://www.hse.gov.uk/pubns/books/hsg85.htm'
    },
    {
      title: 'Memorandum of guidance on the Electricity at Work Regulations 1989 (HSR25)',
      category: 'publication',
      read: false,
      description: 'HSE 指向的法规解释指导；本次仅收录链接 / 未读取正文。',
      url: 'https://www.hse.gov.uk/pubns/books/hsr25.htm'
    },
    {
      title: 'Maintaining portable and transportable electrical equipment (HSG107)',
      category: 'publication',
      read: false,
      description: 'HSE 指向的设备维护指导；本次仅收录链接 / 未读取正文。',
      url: 'https://www.hse.gov.uk/pubns/books/hsg107.htm'
    },
    {
      title: 'Avoiding danger from underground services (HSG47)',
      category: 'publication',
      read: false,
      description: 'HSE 指向的地下服务设施出版物；本次仅收录链接 / 未读取正文。',
      url: 'https://www.hse.gov.uk/pubns/books/hsg47.htm'
    },
    {
      title: 'Avoiding danger from overhead power lines (GS6)',
      category: 'publication',
      read: false,
      description: 'HSE 指向的架空电力线指导；本次仅收录链接 / 未读取正文。',
      url: 'https://www.hse.gov.uk/pubns/gs6.htm'
    },
    {
      title: 'Working safely near overhead power lines (AIS8)',
      category: 'publication',
      read: false,
      description: 'HSE 指向的架空线信息表 PDF；本次仅收录链接 / 未读取正文。',
      url: 'https://www.hse.gov.uk/pubns/ais8.pdf'
    },
    {
      title: 'Electrical Safety First — Safe isolation procedures',
      category: 'publication',
      read: false,
      description: 'HSE 引用的外部安全隔离程序 PDF；本次仅收录链接 / 未读取正文。',
      url: 'https://www.electricalsafetyfirst.org.uk/media/1201/best-practice-guide-2-issue-3.pdf'
    },
    {
      title: 'Electric shock first aid poster',
      category: 'publication',
      read: false,
      description: 'HSE 指向的电击急救海报；本次仅收录链接 / 未读取正文。',
      url: 'https://www.hse.gov.uk/pubns/books/electric-shock-poster.htm'
    },
    {
      title: 'Emergency action, including for burns (INDG347)',
      category: 'publication',
      read: false,
      description: 'HSE 指向的紧急行动指导；本次仅收录链接 / 未读取正文。',
      url: 'https://www.hse.gov.uk/pubns/indg347.htm'
    },
    {
      title: 'Controlling the risks in the workplace (INDG163)',
      category: 'publication',
      read: false,
      description: 'HSE 风险评估指导 PDF；本次仅收录链接 / 未读取正文。',
      url: 'https://www.hse.gov.uk/pubns/indg163.pdf'
    },
    {
      title: 'Electrical safety and you (INDG231)',
      category: 'publication',
      read: false,
      description: 'HSE 简要指南；本次仅收录链接 / 未读取正文。',
      url: 'https://www.hse.gov.uk/pubns/indg231.htm'
    },
    {
      title: 'Electrical standards and approved codes of practice',
      category: 'law',
      read: true,
      description: 'HSE 标准与 ACOP 索引；具体标准适用性及现行版本需由规范制定者核实。',
      url: 'https://www.hse.gov.uk/electricity/standards.htm'
    },
    {
      title: 'Electricity and the law',
      category: 'law',
      read: true,
      description: 'HSE 列示的电气安全相关法规入口（该清单声明并非穷尽）。',
      url: 'https://www.hse.gov.uk/electricity/information/law.htm'
    }
  ];

  const resourceGrid = document.getElementById('resource-grid');
  const resourceFilters = document.getElementById('resource-filters');

  function renderResources(category = 'all') {
    if (!resourceGrid) return;
    const visible = resources.filter((resource) => {
      if (category === 'unread') return !resource.read;
      return category === 'all' || resource.category === category;
    });
    resourceGrid.innerHTML = visible.map((resource) => `
      <article class="resource-card">
        <span class="resource-status ${resource.read ? '' : 'resource-status--unread'}">${resource.read ? '正文已读取' : '仅收录链接 / 未读取正文'}</span>
        <h3>${resource.title}</h3>
        <p>${resource.description}</p>
        <a class="resource-url" href="${resource.url}" target="_blank" rel="noopener noreferrer">打开 HSE 原始页面 ↗</a>
      </article>
    `).join('');
    resourceFilters?.querySelectorAll('.filter-button').forEach((button) => {
      const selected = button.dataset.category === category;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  }

  resourceFilters?.addEventListener('click', (event) => {
    const button = event.target.closest('.filter-button');
    if (button) renderResources(button.dataset.category);
  });
  renderResources();

  const chapterLinks = document.querySelectorAll('.chapter-pill');
  const chapters = [...chapterLinks]
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        chapterLinks.forEach((link) => {
          const active = link.hash === `#${entry.target.id}`;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-140px 0px -65% 0px' });
    chapters.forEach((chapter) => observer.observe(chapter));
  }
});
