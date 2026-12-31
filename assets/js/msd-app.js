/* Topic 02: Musculoskeletal disorders interactive guide */
document.addEventListener('DOMContentLoaded', () => {
  initChapterScrollSpy();
  initBodyMap();
  initTaskScreen();
  initChecklist();
  initQuiz();
  initResourceFilters();
});

function initChapterScrollSpy() {
  const pills = Array.from(document.querySelectorAll('.chapter-pill'));
  const sections = pills
    .map((pill) => document.querySelector(pill.getAttribute('href')))
    .filter(Boolean);

  if (!sections.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const activeId = `#${entry.target.id}`;
      pills.forEach((pill) => {
        pill.classList.toggle('is-active', pill.getAttribute('href') === activeId);
      });
    });
  }, { rootMargin: '-25% 0px -65% 0px', threshold: 0 });

  sections.forEach((section) => observer.observe(section));
}

function initBodyMap() {
  const buttons = Array.from(document.querySelectorAll('.body-region'));
  const detail = document.getElementById('body-region-detail');
  if (!buttons.length || !detail) return;

  const regions = {
    back: {
      label: '背部 · Back',
      title: '留意搬运、姿势与任务组织的共同影响',
      text: 'HSE 列出的相关因素包括搬抬或不便搬运、推拉、弯腰扭转、伸手够取、长时间保持同一姿势，以及高工作量或紧迫时限。既往背痛也可能增加再次出现问题的可能性。',
      url: 'https://www.hse.gov.uk/msd/backpain/index.htm',
      link: '查看 HSE 背痛专题 ↗',
    },
    upper: {
      label: '上肢 · Upper limbs',
      title: '重复、用力和不舒适姿势可能叠加',
      text: '肩、臂、腕、手及颈部问题可能与反复动作、持续或过度用力、长时间无适当休息、手持动力工具、工作环境及工作组织有关。尽早报告不适，检查任务并考虑调整。',
      url: 'https://www.hse.gov.uk/msd/uld/index.htm',
      link: '查看 HSE 上肢疾病专题 ↗',
    },
    lower: {
      label: '下肢 · Lower limbs',
      title: '评估反复跪蹲、攀爬、搬运和久站',
      text: 'HSE 将髋、腿、膝、踝和足部纳入下肢疾病范围。相关任务因素包括反复跪蹲、爬楼梯或梯子、重体力搬运及长时间站立；可考虑改变方法、机械辅助、任务轮换、休息或提供座位。',
      url: 'https://www.hse.gov.uk/msd/lld/index.htm',
      link: '查看 HSE 下肢疾病专题 ↗',
    },
    neck: {
      label: '颈部 · Neck',
      title: '检查工作站、重复动作及工作负荷',
      text: '颈部可受工作相关 MSD 影响。上肢风险因素包括不舒适姿势、重复工作、持续用力和工作组织压力；DSE 工作还应评估整个工作站、任务和个人需要。',
      url: 'https://www.hse.gov.uk/msd/dse/assessment.htm',
      link: '查看 HSE DSE 工作站评估 ↗',
    },
  };

  function selectRegion(key) {
    const region = regions[key];
    if (!region) return;
    buttons.forEach((button) => {
      const selected = button.dataset.region === key;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    document.querySelectorAll('[data-svg-region]').forEach((point) => {
      point.classList.toggle('is-highlighted', point.dataset.svgRegion === key);
    });

    detail.replaceChildren();
    const kicker = document.createElement('span');
    kicker.className = 'detail-kicker';
    kicker.textContent = region.label;
    const heading = document.createElement('h3');
    heading.textContent = region.title;
    const paragraph = document.createElement('p');
    paragraph.textContent = region.text;
    const link = document.createElement('a');
    link.href = region.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = region.link;
    detail.append(kicker, heading, paragraph, link);
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => selectRegion(button.dataset.region));
  });
  selectRegion('back');
}

function initTaskScreen() {
  const checkboxes = Array.from(document.querySelectorAll('.factor-option input'));
  const output = document.getElementById('screen-result');
  if (!checkboxes.length || !output) return;

  const factors = {
    manual: {
      label: '手工搬运或推拉',
      advice: '考虑能否避免危险的手工搬运；不能避免时评估并降低风险。按任务类型查阅 MAC 或 RAPP。',
      sources: [{ label: '手工搬运与评估工具', url: 'https://www.hse.gov.uk/msd/manual-handling/index.htm' }],
    },
    repeat: {
      label: '重复动作',
      advice: '观察频次、持续时间、用力和姿势；上肢重复性任务可参考 ART，并考虑改变任务设计。',
      sources: [{ label: 'ART 上肢重复性任务工具', url: 'https://www.hse.gov.uk/msd/uld/art/index.htm' }],
    },
    posture: {
      label: '不舒适姿势',
      advice: '观察实际工作姿势及其产生原因；考虑工作站、工件位置、工具和工作方法的调整。',
      sources: [{ label: '上肢疾病风险因素', url: 'https://www.hse.gov.uk/msd/uld/index.htm' }],
    },
    force: {
      label: '持续或较大用力',
      advice: '结合任务观察用力、设备和负荷情况；手工搬运任务可选择相应工具辅助评估。',
      sources: [{ label: 'HSE MSD 工具目录', url: 'https://www.hse.gov.uk/msd/toolkit.htm' }],
    },
    duration: {
      label: '持续时间或休息不足',
      advice: '检查重复任务持续时间及工作变化机会；DSE 用户需安排休息或活动变化，安排应适合具体工作。',
      sources: [{ label: 'DSE 工作安排与休息', url: 'https://www.hse.gov.uk/msd/dse/work-routine.htm' }],
    },
    environment: {
      label: '工作环境或布置',
      advice: '检查空间、温度、照明、地面、座椅及工作台布置是否增加负担；按观察结果确定整改措施。',
      sources: [{ label: 'HSE MSD 风险管理', url: 'https://www.hse.gov.uk/msd/msds.htm' }],
    },
    organisation: {
      label: '工作量、时限或自主性',
      advice: '与员工讨论工作量、时限、节奏、休息与参与度；身体和心理社会因素都应纳入风险管理。',
      sources: [{ label: 'HSE 心理社会风险因素', url: 'https://www.hse.gov.uk/msd/mac/psychosocial.htm' }],
    },
    individual: {
      label: '个体需要或已有不适',
      advice: '与员工沟通其需要并考虑个别调整；必要时寻求职业健康建议，不应仅凭筛查结果作医学判断。',
      sources: [{ label: 'HSE 员工支持与健康监测', url: 'https://www.hse.gov.uk/msd/health-monitoring.htm' }],
    },
    dse: {
      label: '显示屏设备工作',
      advice: '若员工日常工作连续使用 DSE 达到 HSE 所述适用情形，应进行工作站评估；还要考虑任务和员工个人需要。',
      sources: [{ label: 'DSE 工作站评估', url: 'https://www.hse.gov.uk/msd/dse/assessment.htm' }],
    },
  };

  function render() {
    const selected = checkboxes
      .filter((checkbox) => checkbox.checked)
      .map((checkbox) => factors[checkbox.value])
      .filter(Boolean);

    output.replaceChildren();
    const label = document.createElement('span');
    label.className = 'result-label';
    label.textContent = '初筛提示';
    const heading = document.createElement('h3');
    heading.textContent = selected.length ? '已标记需进一步核查的因素' : '先观察任务，再与员工核实';
    const intro = document.createElement('p');
    intro.textContent = selected.length
      ? '以下选项只表示已观察到的情形，不是风险分数或风险等级。结合任务全过程、员工反馈和现有措施完成评估。'
      : '选择上方适用的情形。未勾选不代表没有风险；结果不形成风险等级或“安全/不安全”结论。';
    output.append(label, heading, intro);

    if (selected.length) {
      const list = document.createElement('ul');
      selected.forEach((factor) => {
        const item = document.createElement('li');
        item.textContent = `${factor.label}：${factor.advice}`;
        list.append(item);
      });
      output.append(list);
    }

    const links = document.createElement('div');
    links.className = 'result-links';
    const toolkitLink = document.createElement('a');
    toolkitLink.href = 'https://www.hse.gov.uk/msd/toolkit.htm';
    toolkitLink.target = '_blank';
    toolkitLink.rel = 'noopener noreferrer';
    toolkitLink.textContent = 'HSE MSD 评估工具总览 ↗';
    links.append(toolkitLink);
    const seen = new Set([toolkitLink.href]);
    selected.forEach((factor) => {
      factor.sources.forEach((source) => {
        if (seen.has(source.url)) return;
        const link = document.createElement('a');
        link.href = source.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = `${source.label} ↗`;
        links.append(link);
        seen.add(source.url);
      });
    });
    output.append(links);
  }

  checkboxes.forEach((checkbox) => checkbox.addEventListener('change', render));
  render();
}

function initChecklist() {
  const inputs = Array.from(document.querySelectorAll('[data-check]'));
  const progress = document.getElementById('checklist-progress');
  const status = document.getElementById('checklist-status');
  const reset = document.getElementById('checklist-reset');
  const print = document.getElementById('checklist-print');
  if (!inputs.length || !progress || !status || !reset || !print) return;

  const storageKey = 'ehs_msd_checklist_v1';
  let storageAvailable = true;
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      const state = JSON.parse(saved);
      inputs.forEach((input) => {
        input.checked = state[input.dataset.check] === true;
      });
    }
  } catch (error) {
    storageAvailable = false;
    status.textContent = '无法读取本地保存状态；本次勾选仍可使用，但不会保存。';
    console.error('MSD checklist could not read local storage:', error);
  }

  function update(save) {
    const done = inputs.filter((input) => input.checked).length;
    progress.textContent = `已完成 ${done} / ${inputs.length} 项`;
    if (!save || !storageAvailable) return;
    const state = {};
    inputs.forEach((input) => {
      state[input.dataset.check] = input.checked;
    });
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
      status.textContent = '';
    } catch (error) {
      storageAvailable = false;
      status.textContent = '浏览器无法保存清单状态；本次勾选仍可使用。';
      console.error('MSD checklist could not save to local storage:', error);
    }
  }

  inputs.forEach((input) => {
    input.addEventListener('change', () => update(true));
  });
  reset.addEventListener('click', () => {
    inputs.forEach((input) => {
      input.checked = false;
    });
    if (storageAvailable) {
      try {
        localStorage.removeItem(storageKey);
        status.textContent = '';
      } catch (error) {
        status.textContent = '浏览器无法清除已保存的清单状态。';
        console.error('MSD checklist could not clear local storage:', error);
      }
    }
    update(false);
  });
  print.addEventListener('click', () => window.print());
  update(false);
}

function initQuiz() {
  const answers = ['b', 'a', 'a', 'b', 'b'];
  const explanations = [
    'HSE 说明法规没有设定具体手工搬运重量限值；需要避免、评估并降低危险搬运风险。',
    'HSE 建议尽早报告症状并检查工作是否造成或加重问题，以便采取措施。',
    'MAC、ART、RAPP 等工具服务于不同任务类型；HSE 特别指出，ART 可能不足以构成完整风险评估，且未覆盖部分个体因素。',
    'HSE 指引要求为 DSE 用户安排休息或活动变化；安排取决于工作性质。',
    'HSE 说明 MSD 健康监测不是法定要求，但有助于发现健康问题趋势并检查控制措施。',
  ];
  const sources = [
    'https://www.hse.gov.uk/msd/manual-handling/index.htm',
    'https://www.hse.gov.uk/msd/workers-msds.htm',
    'https://www.hse.gov.uk/msd/toolkit.htm',
    'https://www.hse.gov.uk/msd/dse/work-routine.htm',
    'https://www.hse.gov.uk/msd/health-monitoring.htm',
  ];
  const cards = Array.from(document.querySelectorAll('.quiz-card'));

  cards.forEach((card, index) => {
    const buttons = Array.from(card.querySelectorAll('[data-answer]'));
    const feedback = card.querySelector('.quiz-feedback');
    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const correct = button.dataset.answer === answers[index];
        buttons.forEach((option) => {
          option.setAttribute('aria-pressed', String(option === button));
          option.classList.remove('is-correct', 'is-incorrect');
        });
        button.classList.add(correct ? 'is-correct' : 'is-incorrect');
        feedback.replaceChildren();
        const message = document.createElement('span');
        message.textContent = `${correct ? '正确。' : '请再核对依据。'}${explanations[index]} `;
        const link = document.createElement('a');
        link.href = sources[index];
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = '查看 HSE 来源 ↗';
        feedback.append(message, link);
        feedback.classList.add('is-visible');
      });
    });
  });
}

function initResourceFilters() {
  const filters = Array.from(document.querySelectorAll('.resource-filter'));
  const resources = Array.from(document.querySelectorAll('.resource-item'));
  if (!filters.length || !resources.length) return;

  filters.forEach((filter) => {
    filter.addEventListener('click', () => {
      const selected = filter.dataset.filter;
      filters.forEach((button) => {
        const active = button === filter;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      resources.forEach((resource) => {
        resource.hidden = selected !== 'all' && resource.dataset.category !== selected;
      });
    });
  });
}
