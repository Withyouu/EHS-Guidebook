/* Topic 02: Musculoskeletal disorders interactive guide */
document.addEventListener('DOMContentLoaded', () => {
  initChapterScrollSpy();
  initTaskStudio();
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

function initTaskStudio() {
  const taskButtons = Array.from(document.querySelectorAll('.task-type'));
  const stageButtons = Array.from(document.querySelectorAll('.task-stage'));
  const kicker = document.getElementById('task-stage-kicker');
  const title = document.getElementById('task-stage-title');
  const description = document.getElementById('task-stage-description');
  const points = document.getElementById('task-stage-points');
  const source = document.getElementById('task-stage-source');
  const currentTitle = document.getElementById('task-current-title');
  const currentDescription = document.getElementById('task-current-description');
  const currentStep = document.getElementById('task-current-step');
  if (!taskButtons.length || !stageButtons.length || !kicker || !title || !description || !points || !source
    || !currentTitle || !currentDescription || !currentStep) return;

  const taskTypes = {
    handling: {
      label: '搬运、推拉',
      summary: '物料移动、取放与用力',
      stages: {
        observe: {
          title: '观察搬运任务的全过程',
          description: '留意负荷、搬运路线、取放高度、推拉动作及任务在实际班次中的变化。',
          points: ['是否存在不便搬运、弯腰扭转或伸手够取？', '任务频次、持续时间和工作环境如何？', '现有设备与工作方法是否适合这项任务？'],
          source: ['HSE：Manual handling at work ↗', 'https://www.hse.gov.uk/msd/manual-handling/index.htm'],
        },
        listen: {
          title: '了解执行者遇到的实际困难',
          description: '与员工一起核实负荷如何移动、哪些环节最费力，以及任务是否因产量、空间或时限而改变。',
          points: ['哪些环节难以控制或需要额外用力？', '工作忙碌时，搬运方式或路线会变化吗？', '员工是否提出设备、布局或流程方面的改进？'],
          source: ['HSE：Manual handling at work ↗', 'https://www.hse.gov.uk/msd/manual-handling/index.htm'],
        },
        redesign: {
          title: '优先讨论任务和工作方法的改变',
          description: '先考虑能否避免危险的手工搬运；无法避免时，评估并降低风险，不用单一重量值判定安全。',
          points: ['能否改变流程、布局或交付方式，减少搬运？', '机械辅助或重新布置能否减少负荷和不便姿势？', '按任务特点选择进一步评估方法并复核效果。'],
          source: ['HSE：MSD assessment tools ↗', 'https://www.hse.gov.uk/msd/toolkit.htm'],
        },
      },
    },
    repetitive: {
      label: '重复性上肢任务',
      summary: '重复动作、用力与姿势',
      stages: {
        observe: {
          title: '观察重复动作如何与用力、姿势叠加',
          description: '检查重复动作、持续或较大用力、不舒适姿势、持续时间、休息机会、工具和环境。',
          points: ['相似动作以什么频率和持续时间出现？', '是否需要持续用力或维持不舒适姿势？', '工具、工件位置或环境是否增加任务负担？'],
          source: ['HSE：Upper limb disorders ↗', 'https://www.hse.gov.uk/msd/uld/index.htm'],
        },
        listen: {
          title: '把员工报告与具体任务对应起来',
          description: '尽早了解不适出现时正在做什么，并与执行者核实任务节奏、变化机会及现有工作方法。',
          points: ['不适是否与某些任务或工作时段相关？', '员工能否改变动作、姿势或工作节奏？', '现有工具和培训是否解决了任务本身的问题？'],
          source: ['HSE：Health monitoring and support ↗', 'https://www.hse.gov.uk/msd/health-monitoring.htm'],
        },
        redesign: {
          title: '从设备、任务设计和工作组织入手',
          description: '考虑减少重复或用力、调整工具与工作站、改变任务安排，并按任务特点选择辅助评估工具。',
          points: ['能否改变工序、工具、工件位置或工作站？', '任务变化和休息安排是否适合实际工作？', 'ART 用于评估重复性上肢任务中的部分常见风险因素；复杂任务可能需要结合其他工具。'],
          source: ['HSE：ART assessment tool ↗', 'https://www.hse.gov.uk/msd/uld/art/index.htm'],
        },
      },
    },
    dse: {
      label: 'DSE 工作站',
      summary: '屏幕设备、工位与使用方式',
      stages: {
        observe: {
          title: '评估整个工作站和实际工作方式',
          description: '观察显示屏设备、工作站布置、任务内容、姿势和使用时长，不把问题简化为单一设备或坐姿。',
          points: ['显示器、键盘、输入设备和座椅如何布置？', '工作任务是否导致长时间保持同一姿势？', '工作日中是否有自然的任务或活动变化？'],
          source: ['HSE：DSE workstation assessment ↗', 'https://www.hse.gov.uk/msd/dse/assessment.htm'],
        },
        listen: {
          title: '结合用户反馈核实工作站是否适用',
          description: '让 DSE 用户参与工作站评估，了解不适、使用习惯和工作中难以调整的环节。',
          points: ['用户是否能舒适地完成实际任务？', '设备或布置是否适合个人需要？', '现有工作安排是否允许姿势或活动变化？'],
          source: ['HSE：DSE workstations ↗', 'https://www.hse.gov.uk/msd/dse/index.htm'],
        },
        redesign: {
          title: '调整工作站，并安排适当的活动变化',
          description: '依据工作站评估处理已识别的问题；若工作中没有自然变化，安排与工作性质相适应的休息或活动变化。',
          points: ['按评估结果调整设备和工作站布置。', '考虑任务变化、起身活动或改变姿势的机会。', '有需要时寻求进一步建议，并复核调整是否有效。'],
          source: ['HSE：DSE work routine ↗', 'https://www.hse.gov.uk/msd/dse/work-routine.htm'],
        },
      },
    },
    organisation: {
      label: '工作节奏与组织',
      summary: '工作量、时限与任务变化',
      stages: {
        observe: {
          title: '观察工作量、节奏与任务安排',
          description: '把身体负荷放在实际工作组织中理解，留意时限、工作节奏、自主性和员工参与改进的机会。',
          points: ['工作量或紧迫时限是否影响任务执行方式？', '任务节奏是否留有合理的变化机会？', '员工是否能参与影响其工作的改进讨论？'],
          source: ['HSE：MSDs at work ↗', 'https://www.hse.gov.uk/msd/msds.htm'],
        },
        listen: {
          title: '听取员工对任务安排的具体反馈',
          description: '与执行者讨论哪些工作安排造成困难，以及哪些调整在现场可行；及时处理症状报告。',
          points: ['哪些安排会增加用力、重复或固定姿势？', '员工是否能提出并试行可行的改进？', '出现不适时，员工知道如何报告并获得支持吗？'],
          source: ['HSE：Health monitoring and support ↗', 'https://www.hse.gov.uk/msd/health-monitoring.htm'],
        },
        redesign: {
          title: '让组织层面的控制措施落到任务中',
          description: '讨论工作量、任务分配、节奏、变化和员工参与等改进，并安排复核，确认措施在实际工作中有效。',
          points: ['能否调整任务设计、安排或工作量？', '工作安排是否支持适当的任务变化和员工参与？', '是否计划在任务或症状变化时重新评估？'],
          source: ['HSE：MSDs at work ↗', 'https://www.hse.gov.uk/msd/msds.htm'],
        },
      },
    },
  };

  const stageLabels = {
    observe: '观察任务 · OBSERVE',
    listen: '听取经验 · LISTEN',
    redesign: '讨论改进 · REDESIGN',
  };
  let selectedTask = 'handling';
  let selectedStage = 'observe';

  function render() {
    const task = taskTypes[selectedTask];
    const stage = task.stages[selectedStage];
    taskButtons.forEach((button) => {
      const selected = button.dataset.taskType === selectedTask;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    stageButtons.forEach((button) => {
      const selected = button.dataset.taskStage === selectedStage;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', String(selected));
      if (selected) {
        button.setAttribute('aria-current', 'step');
      } else {
        button.removeAttribute('aria-current');
      }
    });
    currentTitle.textContent = task.label;
    currentDescription.textContent = task.summary;
    currentStep.textContent = `阶段 ${Object.keys(stageLabels).indexOf(selectedStage) + 1} / ${Object.keys(stageLabels).length}`;
    kicker.textContent = stageLabels[selectedStage];
    title.textContent = stage.title;
    description.textContent = stage.description;
    points.replaceChildren(...stage.points.map((text) => {
      const item = document.createElement('li');
      item.textContent = text;
      return item;
    }));
    source.href = stage.source[1];
    source.textContent = stage.source[0];
  }

  taskButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (!taskTypes[button.dataset.taskType]) return;
      selectedTask = button.dataset.taskType;
      render();
    });
  });
  stageButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (!stageLabels[button.dataset.taskStage]) return;
      selectedStage = button.dataset.taskStage;
      render();
    });
  });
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
