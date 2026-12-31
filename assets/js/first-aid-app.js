document.addEventListener('DOMContentLoaded', () => {
  const stages = {
    prepare: {
      index: '01',
      label: 'PREPARE',
      title: '把需求评估转成清晰、可用的安排',
      summary: '评估现场和人员实际情况，再决定设备、设施与人员安排，并让员工知道如何获得帮助。',
      steps: [
        {
          title: '评估实际情形',
          text: '核对工作性质、危险与风险、人员分布、工作模式、缺勤、既往事件，以及移动、远程或独自工作的情况。',
          source: 'HSE：急救需求评估',
          href: 'https://www.hse.gov.uk/firstaid/what-employers-need-to-do.htm#needs-assessment'
        },
        {
          title: '决定所需配置',
          text: '依据评估确定适当的急救人员、设备和设施。不要把通用人数表、固定比例或单一急救箱清单当作现场结论。',
          source: '法规：第 3 条',
          href: 'https://www.legislation.gov.uk/uksi/1981/917/regulation/3'
        },
        {
          title: '确保信息与可用性',
          text: '让员工知道人员、设备和设施的位置，并检查安排是否覆盖实际工作的地点与时段。',
          source: '法规：第 4 条',
          href: 'https://www.legislation.gov.uk/uksi/1981/917/regulation/4'
        }
      ]
    },
    respond: {
      index: '02',
      label: 'RESPOND',
      title: '事件发生时，先辨清谁负责哪一段',
      summary: '让员工知道如何报告情况和联络负责人；指定负责人与受训急救员的职责并不相同。',
      steps: [
        {
          title: '明确联络与求助路径',
          text: '确认员工能够找到指定负责人、急救员及急救设备；指定负责人的职责包括在需要时联系急救服务。',
          source: 'HSE：雇主急救安排',
          href: 'https://www.hse.gov.uk/firstaid/what-employers-need-to-do.htm'
        },
        {
          title: '守住角色边界',
          text: '指定负责急救安排的人不因此成为急救员，也不应尝试实施未受训的急救。按需求评估确定是否需要受训急救员。',
          source: 'HSE：常见问题',
          href: 'https://www.hse.gov.uk/firstaid/faqs.htm#appointed-persons'
        },
        {
          title: '按培训能力行动',
          text: '急救员培训水平应与已识别的工作场所需要相符。医疗操作细节应依据有效培训和急救服务指导，而非本互动页面。',
          source: 'HSE：急救员指导',
          href: 'https://www.hse.gov.uk/firstaid/first-aider.htm'
        }
      ]
    },
    learn: {
      index: '03',
      label: 'LEARN',
      title: '事件之后，保护记录并检查安排是否需要调整',
      summary: '记录与复盘可以帮助识别事件趋势；法定报告义务与内部急救记录不是同一个判断。',
      steps: [
        {
          title: '记录事件与处置情况',
          text: 'HSE 建议记录急救员或指定人员处理的事件，以便识别事故趋势并为后续风险评估提供信息。',
          source: 'HSE：记录与事故复盘',
          href: 'https://www.hse.gov.uk/firstaid/what-employers-need-to-do.htm'
        },
        {
          title: '妥善保管个人信息',
          text: '事件记录可能包含个人资料，应由责任方妥善保护；本专题不收集或保存任何个人或伤病信息。',
          source: 'HSE：雇主记录说明',
          href: 'https://www.hse.gov.uk/firstaid/what-employers-need-to-do.htm'
        },
        {
          title: '另行判断报告义务',
          text: '部分事件适用 RIDDOR 报告与记录要求。本页面不分类个案；应对照官方要求判断是否需报告。',
          source: 'HSE：RIDDOR 记录要求',
          href: 'https://www.hse.gov.uk/riddor/what-must-i-keep.htm'
        }
      ]
    }
  };

  const stageButtons = Array.from(document.querySelectorAll('.chain-tab'));
  const kicker = document.getElementById('chain-kicker');
  const title = document.getElementById('chain-title');
  const summary = document.getElementById('chain-summary');
  const steps = document.getElementById('chain-steps');

  function showStage(key) {
    const stage = stages[key];
    if (!stage || !kicker || !title || !summary || !steps) return;

    kicker.textContent = `PHASE ${stage.index} · ${stage.label}`;
    title.textContent = stage.title;
    summary.textContent = stage.summary;
    steps.replaceChildren(...stage.steps.map((step, index) => {
      const article = document.createElement('article');
      article.className = 'chain-step';

      const number = document.createElement('span');
      number.className = 'chain-step__number';
      number.textContent = `CHECK ${String(index + 1).padStart(2, '0')}`;

      const heading = document.createElement('h4');
      heading.textContent = step.title;

      const description = document.createElement('p');
      description.textContent = step.text;

      const source = document.createElement('a');
      source.href = step.href;
      source.target = '_blank';
      source.rel = 'noopener noreferrer';
      source.textContent = `${step.source} ↗`;

      article.append(number, heading, description, source);
      return article;
    }));

    stageButtons.forEach((button) => {
      const selected = button.dataset.stage === key;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  }

  stageButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (stages[button.dataset.stage]) showStage(button.dataset.stage);
    });
  });
  showStage('prepare');

  const reviewItems = Array.from(document.querySelectorAll('[data-review]'));
  const progress = document.getElementById('review-progress');
  const resetButton = document.getElementById('review-reset');
  const storageKey = 'ehs_first_aid_review_v1';

  function readReviewState() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      return Array.isArray(saved)
        ? saved.filter((key) => reviewItems.some((item) => item.dataset.review === key))
        : [];
    } catch (error) {
      console.error('无法读取急救安排核查清单的本地进度。', error);
      return [];
    }
  }

  function updateReviewProgress() {
    if (!progress) return;
    const checked = reviewItems.filter((item) => item.checked).length;
    progress.textContent = `已标记 ${checked} / ${reviewItems.length} 项`;
  }

  const savedReviewState = readReviewState();
  reviewItems.forEach((item) => {
    item.checked = savedReviewState.includes(item.dataset.review);
    item.addEventListener('change', () => {
      const checked = reviewItems
        .filter((checkbox) => checkbox.checked)
        .map((checkbox) => checkbox.dataset.review);
      try {
        localStorage.setItem(storageKey, JSON.stringify(checked));
      } catch (error) {
        console.error('无法保存急救安排核查清单的本地进度。', error);
      }
      updateReviewProgress();
    });
  });

  resetButton?.addEventListener('click', () => {
    reviewItems.forEach((item) => {
      item.checked = false;
    });
    try {
      localStorage.removeItem(storageKey);
    } catch (error) {
      console.error('无法清除急救安排核查清单的本地进度。', error);
    }
    updateReviewProgress();
  });
  updateReviewProgress();
});
