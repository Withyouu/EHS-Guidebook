/* ==========================================================================
   EHS Guidebook — Topic 01: Welding Interactive Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initChapterScrollSpy();
  initControlWizard();
  initHealthHazardMap();
  initLevSimulator();
  initSpecializedTabs();
  initComplianceChecklist();
  initQuiz();
  initResourcesLibrary();
});

/* --------------------------------------------------------------------------
   0. Chapter Sub-nav Scroll Spy
   -------------------------------------------------------------------------- */
function initChapterScrollSpy() {
  const pills = Array.from(document.querySelectorAll('.chapter-pill'));
  const sections = pills
    .map((p) => document.querySelector(p.getAttribute('href')))
    .filter(Boolean);

  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          pills.forEach((p) => {
            p.classList.toggle('is-active', p.getAttribute('href') === id);
          });
        }
      });
    },
    { rootMargin: '-25% 0px -65% 0px', threshold: 0 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* --------------------------------------------------------------------------
   1. Interactive Control Selector (Decision Wizard)
   -------------------------------------------------------------------------- */
function initControlWizard() {
  const state = {
    freq: 'regular',
    env: 'indoor',
    process: 'mig',
    material: 'mild',
    duration: 'long',
  };

  const output = document.getElementById('wizard-output');
  if (!output) return;

  document.querySelectorAll('.wizard-controls .option-row').forEach((row) => {
    const group = row.dataset.group;
    row.addEventListener('click', (e) => {
      const btn = e.target.closest('.opt-btn');
      if (!btn) return;
      row.querySelectorAll('.opt-btn').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      state[group] = btn.dataset.val;
      renderWizard();
    });
  });

  function renderWizard() {
    let badgeClass = 'output-badge--teal';
    let cardClass = '';
    let badgeText = 'STANDARD CONTROL';
    let title = '室内常规焊接合规方案';
    let sub = '须优先消除/替代，随后按以下组合落实工程与个体防护。';
    let levText = '';
    let rpeText = '';
    let healthText = '所有焊接烟尘均属 IARC 1 类致癌物（肺癌/肾癌风险）。建议建立员工个人健康档案并保存至少 40 年。';
    let extraText = '使用符合 BS EN ISO 25980 标准的焊接防护屏/帘（HSE 目前未知有透明款符合该标准）保护周边人员免受电弧光灼伤。';
    const docs = [];

    // Process + Location Logic
    if (state.process === 'pickling') {
      cardClass = 'is-critical';
      badgeClass = 'output-badge--crimson';
      badgeText = 'HIGH HAZARD · HF ACID';
      title = '酸洗膏焊后清理合规方案（COSHH 高危）';
      sub = '含氢氟酸（HF）与硝酸，严禁在无葡萄糖酸钙凝胶备品时作业。';
      levText = '一般通风须达到 <strong>5–10 次/小时换气</strong>并形成穿堂风；大面积涂刷/喷洒须配备 <strong>LEV</strong>。避免在有限空间使用酸洗膏。';
      rpeText = 'RPE 仅作为 LEV 的补充措施而非替代。须配齐 <strong>护喉全面屏</strong>（禁止仅戴安全眼镜）、耐酸防护服（弹性袖口）、氯丁橡胶手套（Neoprene）及胶靴。';
      healthText = 'HF 接触后痛感可能延迟 24 小时出现。必须配备有效期内（2 年）的<strong>葡萄糖酸钙凝胶</strong>，并提前确认具备紧急眼科评估能力的最近急诊医院。';
      extraText = 'HF WEL：1.8 ppm (8h) / 3 ppm (15min)；HNO₃ WEL：2 ppm (8h) / 4 ppm (15min)。喷洗/高压冲洗时加强防溅保护。';
      docs.push(
        { label: 'WL21', url: 'https://www.hse.gov.uk/pubns/guidance/wlseries.htm' },
        { label: 'Post weld cleaning', url: 'https://www.hse.gov.uk/welding/post-weld-cleaning.htm' },
        { label: 'INDG307', url: 'https://www.hse.gov.uk/welding/post-weld-cleaning.htm' }
      );
    } else if (state.env === 'confined') {
      cardClass = 'is-critical';
      badgeClass = 'output-badge--crimson';
      badgeText = 'CRITICAL · CONFINED SPACE';
      title = '有限/受限空间焊接（高致命窒息风险）';
      sub = '须优先通过外部施工、远程封堵挡板与摄像头避免人员入舱。';
      levText = '强制机械通风防止惰性保护气或吹扫气积聚。入舱前从外部检测整个空间氧气浓度（正常 <strong>20.8%</strong>），严禁用氧气“增氧”。';
      rpeText = '若必须使用窒息性保护气入舱作业，常规滤毒/颗粒口罩<strong>无效</strong>，必须佩戴<strong>独立供气 RPE</strong>（新鲜空气管 / 压缩空气线 / SCBA）。';
      healthText = '惰性气体无色无味，缺氧可致数秒内昏迷死亡。同时关注 CO 中毒与触电风险（潮湿/金属壳体内须垫绝缘垫并使用 MMA 空载电压限制装置）。';
      extraText = '必须执行安全作业许可（PTW）与应急救援预案。';
      docs.push(
        { label: 'EIS45', url: 'https://www.hse.gov.uk/welding/asphyxiation-hazards.htm' },
        { label: 'WL2', url: 'https://www.hse.gov.uk/pubns/guidance/wlseries.htm' },
        { label: 'Safety risks', url: 'https://www.hse.gov.uk/welding/other-welding-risks.htm' }
      );
    } else {
      // Indoor / Outdoor standard welding
      if (state.env === 'outdoor') {
        cardClass = 'is-warning';
        badgeClass = 'output-badge--amber';
        badgeText = 'OUTDOOR · RPE MANDATORY';
        title = '室外焊接合规方案';
        sub = '室外环境风力波动大，LEV 无法可靠捕捉烟尘。';
        levText = '<strong>LEV 在室外不可靠</strong>。须依赖合适等级的 RPE 保护焊工，并划设隔离区避免烟雾飘向下风向周边人员。';
      } else if (state.process === 'spot') {
        title = '低强度电阻点焊（Resistance Spot）';
        sub = '相比电弧焊产烟量低，但仍须评估涂层与周边防护。';
        levText = '在清洁无涂层金属上低强度作业时，<strong>良好的全面通风</strong>通常即可清除烟尘；若焊件带胶粘剂或密封胶须加强评估。';
      } else if (state.freq === 'sporadic' && state.duration === 'short') {
        cardClass = 'is-warning';
        badgeClass = 'output-badge--amber';
        badgeText = 'SPORADIC · <1/WK & <1H';
        title = '偶发短时焊接合规方案';
        sub = '每周少于 1 次且每次少于 1 小时，一般不强制要求工程级 LEV。';
        levText = '须确保车间具备<strong>良好的全面通风</strong>（通常需机械排风，仅靠开窗开门往往不足）以快速稀释并排除烟尘，保护附近其他人员。';
      } else {
        // Regular indoor
        if (state.process === 'mig') {
          levText = '室内必须配置 LEV 源头排风：优先评估<strong>焊枪内置抽烟（On-torch extraction）</strong>，或按工件尺寸选用抽风工作台 / 抽风房 / 移动式抽风罩。';
        } else if (state.process === 'tig') {
          levText = '室内必须配置 LEV（抽风工作台、抽风房或移动式抽风罩）。<strong>特别关注：</strong>TIG 焊不锈钢和铝易产生臭氧（Ozone），若闻到臭氧味说明捕获不足！';
        } else {
          levText = 'MMA 手工电弧焊烟尘量显著高于 MIG，建议优先改用低烟工艺；如保留 MMA，必须配备高效 <strong>LEV 源头排风</strong>（抽风工作台/房/移动罩）。';
        }
        levText += ' LEV 须每 <strong>14 个月</strong>由胜任工程师全面检验并留存记录至少 <strong>5 年</strong>。';
      }

      // RPE calculation
      if (state.env === 'indoor' && state.process === 'spot' && state.freq === 'regular') {
        rpeText = '清洁无涂层金属通常无须 RPE；须佩戴防飞溅护目镜。';
      } else if (state.duration === 'short') {
        rpeText = '若 LEV 无法完全捕捉或室外/偶发作业，单次 ≤1 小时可选用 <strong>FFP3 一次性口罩或配 P3 滤芯的半面罩</strong>。佩戴者须<strong>刮净胡须并完成面部密合度测试（Face-fit testing）</strong>。注：颗粒滤芯不防焊接气体（如臭氧）。';
      } else {
        rpeText = '作业超过 1 小时且需 RPE（如 LEV 有残留烟尘、闻到臭氧或室外焊接），须选用<strong>最低防护因数 APF 20 的动力送风或供气式呼吸面罩</strong>（与焊接面屏一体最佳，避免紧配合不适被摘除）。';
      }

      // Material health notes
      if (state.material === 'stainless') {
        cardClass = cardClass || 'is-warning';
        healthText = '<strong>高危提醒（不锈钢）：</strong>烟尘含六价铬、镍等致喘物（Asthmagen），必须评估开展<strong>呼吸健康监护</strong>：基线问卷+肺功能 → 6/12 周随访问卷 → 年度问卷+肺功能。同时防范致癌物（建议健康档案保留 40 年）。';
      } else if (state.material === 'galvanised') {
        healthText = '<strong>镀锌钢提醒：</strong>易引发<strong>金属烟热（Metal fume fever）</strong>，出现类似流感的发热症状（常在每周初加重）。所有焊接烟尘仍属 IARC 1 类致癌物，建议保留健康档案 40 年。';
      }

      docs.push(
        { label: 'WL3', url: 'https://www.hse.gov.uk/pubns/guidance/wlseries.htm' },
        { label: 'Protect your workers', url: 'https://www.hse.gov.uk/welding/protect-your-workers/index.htm' },
        { label: 'Controlling the risks', url: 'https://www.hse.gov.uk/welding/welding-controls.htm' }
      );
      if (state.process === 'mma') {
        docs.push({ label: 'VRD / Electrical', url: 'https://www.hse.gov.uk/welding/other-welding-risks.htm' });
      }
      if (state.material === 'stainless') {
        docs.push({ label: 'RR770', url: 'https://www.hse.gov.uk/welding/resources.htm' });
      }
    }

    output.className = `wizard-output ${cardClass}`;
    output.innerHTML = `
      <div class="output-header">
        <div>
          <h3 class="output-title">${title}</h3>
          <p class="output-sub">${sub}</p>
        </div>
        <span class="output-badge ${badgeClass}">${badgeText}</span>
      </div>
      <div class="output-rows">
        <div class="output-row">
          <div class="output-row__key">LEV / 通风</div>
          <div class="output-row__val">${levText}</div>
        </div>
        <div class="output-row">
          <div class="output-row__key">RPE / PPE</div>
          <div class="output-row__val">${rpeText}</div>
        </div>
        <div class="output-row">
          <div class="output-row__key">健康与监护</div>
          <div class="output-row__val">${healthText}</div>
        </div>
        <div class="output-row">
          <div class="output-row__key">现场补充</div>
          <div class="output-row__val">${extraText}</div>
        </div>
        <div class="output-row">
          <div class="output-row__key">推荐参考</div>
          <div class="output-row__val">
            <div class="doc-tags">
              ${docs.map((d) => `<a class="doc-tag" href="${d.url}" target="_blank" rel="noopener noreferrer">${d.label} ↗</a>`).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  renderWizard();
}

/* --------------------------------------------------------------------------
   2. Interactive Body Hazard Map
   -------------------------------------------------------------------------- */
function initHealthHazardMap() {
  const data = {
    lungs: {
      title: '肺部疾病（最核心健康风险）',
      tags: [
        { text: 'IARC Group 1 致癌物', cls: 'tag--fatal' },
        { text: '慢性/急性兼有', cls: 'tag--chronic' },
      ],
      desc: 'HSE 强调，职业性肺病是焊接最常见的健康危害，每年约有 40–50 名焊工因吸入金属烟尘住院。',
      items: [
        {
          name: '肺癌（及潜在肾癌）',
          type: '慢性 · 致癌',
          text: 'IARC 认定所有焊接烟尘（含普通碳钢）均可致肺癌、可能致肾癌，2019 年 HSE 发布专门安全警示。建议保留暴露健康档案 40 年。',
        },
        {
          name: '职业性哮喘（Occupational Asthma）',
          type: '慢性 · 致敏',
          text: '常见于焊接不锈钢（含六价铬、镍、钴等），MMA 产烟更高。通常有数月至数年的潜伏期，需实施呼吸健康监护。',
        },
        {
          name: '急性肺炎（Pneumococcal Pneumonia）',
          type: '急性 · 致命',
          text: '焊工更易感染严重肺炎（每年约致死 2 名焊工），不分年龄。建议评估接种肺炎疫苗，但疫苗<strong>不能替代</strong>烟尘控制。',
        },
        {
          name: '金属烟热（Metal Fume Fever）',
          type: '急性 · 可逆',
          text: '类似流感症状，常在每周初加重。多见于焊接镀锌金属或高浓度碳钢烟尘，通常在接触数小时后发作。',
        },
        {
          name: 'COPD 与焊工尘肺（Welder\'s Lung）',
          type: '慢性',
          text: '现有证据提示焊接烟尘可能加速 COPD 肺功能下降；金属粉尘沉积形成的焊工尘肺虽属良性，但会加重已有 COPD 症状。',
        },
      ],
    },
    eyes: {
      title: '眼部与视力损伤',
      tags: [
        { text: '紫外线 / 红外线 / 飞溅', cls: 'tag--acute' },
        { text: 'BS EN ISO 25980 屏帘', cls: '' },
      ],
      desc: '不仅焊工本人，附近路人或相邻工位人员也会因直视或反射弧光而受伤。',
      items: [
        {
          name: '电光性眼炎（Arc-eye）',
          type: '急性损伤',
          text: '焊接辐射灼伤角膜，通常在作业数小时后出现剧痛与红肿。需使用合规自动变光/固定滤镜面罩及防护帘阻隔。',
        },
        {
          name: '眼部黑色素瘤（Ocular Melanoma）',
          type: '慢性 · 罕见癌症',
          text: '与焊接产生的紫外辐射（UV）暴露相关，强化了严格眼部过滤防护的必要性。',
        },
        {
          name: '机械飞溅与打磨碎屑',
          type: '急性外伤',
          text: '清渣（chipping slag）或钢丝刷清理焊缝时，必须佩戴防护眼镜/护目镜。',
        },
      ],
    },
    airway: {
      title: '喉部与大气道刺激',
      tags: [
        { text: '臭氧 Ozone / 氮氧化物', cls: 'tag--acute' },
      ],
      desc: '气体和微细颗粒物可引发咽喉干燥、咳嗽和胸闷，多数为短期反应，但极端浓度可危及生命。',
      items: [
        {
          name: 'TIG 焊接臭氧刺激',
          type: '急性刺激',
          text: 'TIG 焊接不锈钢与铝材时尤易生成臭氧。极端浓度暴露甚至可能导致肺水肿（fluid on the lungs）。若闻到臭氧味说明 LEV 失效，应加配 RPE。',
        },
        {
          name: '氮氧化物（Nitrous Oxides）',
          type: '急性刺激',
          text: '大多数电弧焊过程均会产生，高浓度暴露可引起明显呼吸道刺激。',
        },
      ],
    },
    skin: {
      title: '皮肤灼伤与过敏',
      tags: [
        { text: 'UV 辐射 / 化学接触', cls: 'tag--acute' },
      ],
      desc: '焊接辐射反射、金属飞溅及焊后酸洗膏均会对裸露皮肤造成伤害。',
      items: [
        {
          name: '紫外线红斑（Erythema）',
          type: '最常见皮肤问题',
          text: '类似晒伤的皮肤发红。需穿戴遮蔽手臂与腿部的阻燃防护服，室内墙面尽量采用深色涂层减少紫外线反射。',
        },
        {
          name: '过敏性接触性皮炎',
          type: '慢性致敏',
          text: '焊接过程中释放的镍（Nickel）与铬（Chromium）可能诱发皮肤过敏。',
        },
        {
          name: '氢氟酸深层灼伤（酸洗膏）',
          type: '极高危 · 延迟疼痛',
          text: '焊后使用酸洗膏时皮肤接触稀释 HF 可致严重灼伤，痛感可能延迟达 24 小时，须常备葡萄糖酸钙凝胶。',
        },
      ],
    },
    systemic: {
      title: '全身性急危风险：窒息与触电',
      tags: [
        { text: '致死高风险', cls: 'tag--fatal' },
      ],
      desc: '这两种急性安全事故发生极快，受害者往往没有任何自救机会。',
      items: [
        {
          name: '惰性气体缺氧窒息（EIS45）',
          type: '数秒昏迷',
          text: '氩、氦、氮等无色无味保护气置换氧气，哪怕仅将头部伸入受限空间也会迅速失能。严禁使用氧气“增氧”。',
        },
        {
          name: '一氧化碳（CO）中毒',
          type: '急性中毒',
          text: '在有限空间与血液形成碳氧血红蛋白，阻碍携氧，出现头痛、头晕与恶心。',
        },
        {
          name: '触电与杂散电流（Stray Currents）',
          type: '电击/灼伤/失火',
          text: '手工电弧焊（MMA）回线应紧贴焊点夹在清洁金属上。潮湿或金属容器内须加绝缘垫并优先使用空载电压限制装置（VRD）。',
        },
      ],
    },
  };

  const hotspots = document.querySelectorAll('.hotspot');
  const tabBtns = document.querySelectorAll('#hazard-tabs .opt-btn');
  const card = document.getElementById('hazard-detail-card');
  if (!card) return;

  function selectPart(part) {
    hotspots.forEach((h) => h.classList.toggle('is-active', h.dataset.part === part));
    tabBtns.forEach((b) => {
      const active = b.dataset.part === part;
      b.classList.toggle('is-selected', active);
      b.setAttribute('aria-selected', String(active));
    });

    const d = data[part];
    if (!d) return;
    card.innerHTML = `
      <div class="hazard-detail-card__meta">
        ${d.tags.map((t) => `<span class="tag ${t.cls}">${t.text}</span>`).join('')}
      </div>
      <h3>${d.title}</h3>
      <p style="margin:0; font-size:0.9rem; color:var(--text-secondary);">${d.desc}</p>
      <div class="hazard-list">
        ${d.items
          .map(
            (i) => `
          <div class="hazard-item">
            <div class="hazard-item__head">
              <span class="hazard-item__name">${i.name}</span>
              <span class="hazard-item__type">${i.type}</span>
            </div>
            <p>${i.text}</p>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  }

  hotspots.forEach((h) => {
    h.addEventListener('click', () => selectPart(h.dataset.part));
    h.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectPart(h.dataset.part);
      }
    });
  });

  tabBtns.forEach((b) => {
    b.addEventListener('click', () => selectPart(b.dataset.part));
  });

  selectPart('lungs');
}

/* --------------------------------------------------------------------------
   3. Interactive LEV Capture Zone Simulator
   -------------------------------------------------------------------------- */
function initLevSimulator() {
  const slider = document.getElementById('sim-dist-slider');
  const distVal = document.getElementById('sim-dist-val');
  const hoodGroup = document.getElementById('sim-hood-group');
  const plumeGroup = document.getElementById('sim-plume');
  const zonePoly = document.getElementById('sim-zone');
  const rulerLine = document.querySelector('#sim-ruler line');
  const rulerText = document.getElementById('sim-ruler-text');
  const statusBox = document.getElementById('sim-status-box');
  const statusTitle = document.getElementById('sim-status-title');
  const statusDesc = document.getElementById('sim-status-desc');
  const modeBtns = document.querySelectorAll('#sim-mode-btns .opt-btn');

  if (!slider || !hoodGroup || !plumeGroup) return;

  let mode = 'good';

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      modeBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      mode = btn.dataset.mode;
      updateSim();
    });
  });

  slider.addEventListener('input', updateSim);

  function updateSim() {
    const val = Number(slider.value); // 0 (close) to 100 (far)
    const tx = mode === 'wrong-side' ? -205 + val * 0.45 : val * 1.45;
    const ty = mode === 'outdoor' ? -40 : 0;

    hoodGroup.setAttribute('transform', `translate(${tx.toFixed(1)}, ${ty})`);
    hoodGroup.style.opacity = mode === 'outdoor' ? '0.28' : '1';

    if (mode === 'outdoor') {
      distVal.textContent = '室外环境（LEV 失效）';
      zonePoly.setAttribute('fill', '#E5483D');
      zonePoly.setAttribute('stroke', '#E5483D');
      rulerLine.setAttribute('x2', '318');
      rulerText.textContent = 'OUTDOOR WIND DISRUPTION';
      plumeGroup.innerHTML = `
        <path d="M318 220 C275 182, 220 146, 172 126" stroke="#FCA5A0" stroke-width="3" stroke-dasharray="6 5"/>
        <path d="M318 220 C295 155, 250 112, 188 92" stroke="#FCA5A0" stroke-width="2.5" opacity="0.8"/>
        <path d="M318 220 C358 175, 430 135, 535 120" stroke="#E8BA97" stroke-width="2.5" stroke-dasharray="5 5"/>
      `;
      statusBox.className = 'sim-status-box is-danger';
      statusTitle.textContent = '⚠ 室外无法依赖 LEV，必须佩戴 RPE';
      statusDesc.textContent = '风力会破坏局部排风捕获气流。室外焊接必须配备合适等级的 RPE（>1小时选 APF20）并保护周边人员。';
      return;
    }

    if (mode === 'wrong-side') {
      distVal.textContent = '方位错误（烟尘穿过呼吸带）';
      zonePoly.setAttribute('fill', '#E5483D');
      zonePoly.setAttribute('stroke', '#E5483D');
      rulerLine.setAttribute('x2', String(Math.round(370 + tx)));
      rulerText.textContent = 'CROSSES BREATHING ZONE';
      plumeGroup.innerHTML = `
        <path d="M318 220 C268 180, 215 142, 176 126" stroke="#E5483D" stroke-width="3.5"/>
        <path d="M176 126 C168 106, 172 90, 172 140" stroke="#FCA5A0" stroke-width="2" opacity="0.6"/>
        <path d="M318 220 C275 190, 235 162, 198 156" stroke="#E5483D" stroke-width="2.8" stroke-dasharray="5 4"/>
      `;
      statusBox.className = 'sim-status-box is-danger';
      statusTitle.textContent = '✕ 高暴露风险：烟尘穿过焊工呼吸带';
      statusDesc.textContent = '抽风罩位于焊工面前的上方/对面，将烟尘直接抽过面罩与呼吸带！应将抽风罩挪至侧后方或焊点侧上方。';
      return;
    }

    // Good orientation, evaluate relative capture position (qualitative only)
    rulerLine.setAttribute('x2', String(Math.round(370 + tx)));

    if (val <= 35) {
      distVal.textContent = '理想捕获区（定性示意）';
      rulerText.textContent = 'WITHIN CAPTURE ZONE';
      zonePoly.setAttribute('fill', '#4DC4B8');
      zonePoly.setAttribute('stroke', '#4DC4B8');
      const hx = 370 + tx;
      plumeGroup.innerHTML = `
        <path d="M318 220 C328 192, ${hx - 18} 180, ${hx - 12} 166" stroke="#4DC4B8" stroke-width="3"/>
        <path d="M318 220 C338 196, ${hx} 182, ${hx + 4} 166" stroke="#4DC4B8" stroke-width="2.5"/>
        <path d="M318 220 C346 202, ${hx + 18} 184, ${hx + 22} 166" stroke="#4DC4B8" stroke-width="2" stroke-dasharray="5 4"/>
      `;
      statusBox.className = 'sim-status-box';
      statusTitle.textContent = '✓ 烟尘有效捕获（推荐状态）';
      statusDesc.textContent = '焊点位于抽风罩捕获区内，气流稳定将烟尘引离呼吸带。仍须留意是否有可见逃逸烟雾或臭氧异味。';
    } else if (val <= 65) {
      distVal.textContent = '捕获效率下降（偏远示意）';
      rulerText.textContent = 'PARTIAL ESCAPE';
      zonePoly.setAttribute('fill', '#E87A2B');
      zonePoly.setAttribute('stroke', '#E87A2B');
      const hx = 370 + tx;
      plumeGroup.innerHTML = `
        <path d="M318 220 C350 192, ${hx - 20} 180, ${hx - 10} 166" stroke="#4DC4B8" stroke-width="2.4"/>
        <path d="M318 220 C295 168, 250 140, 210 120" stroke="#E87A2B" stroke-width="2.8" stroke-dasharray="5 4"/>
      `;
      statusBox.className = 'sim-status-box is-warn';
      statusTitle.textContent = '⚠ 捕获效率下降，存在逃逸烟尘';
      statusDesc.textContent = '部分烟尘逃出捕获区，可能扩散至呼吸带与车间。请立即拉近抽风罩，若无法拉近则必须加配 RPE。';
    } else {
      distVal.textContent = '超出捕获区（过远示意）';
      rulerText.textContent = 'OUTSIDE CAPTURE ZONE';
      zonePoly.setAttribute('fill', '#E5483D');
      zonePoly.setAttribute('stroke', '#E5483D');
      plumeGroup.innerHTML = `
        <path d="M318 220 C290 168, 232 138, 178 124" stroke="#E5483D" stroke-width="3.2"/>
        <path d="M318 220 C318 160, 295 110, 270 68" stroke="#FCA5A0" stroke-width="2.5" stroke-dasharray="5 5"/>
      `;
      statusBox.className = 'sim-status-box is-danger';
      statusTitle.textContent = '✕ 超出捕获区，LEV 基本失效';
      statusDesc.textContent = '抽风罩距焊点过远，无法形成有效捕捉气流，焊工暴露于高浓度致癌烟尘中。必须挪近 LEV 并佩戴合适 RPE。';
    }
  }

  updateSim();
}

/* --------------------------------------------------------------------------
   4. Specialized Hazards Tabs
   -------------------------------------------------------------------------- */
function initSpecializedTabs() {
  const tabs = document.querySelectorAll('.spec-tab');
  const panels = document.querySelectorAll('.spec-panel');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      panels.forEach((p) => {
        p.classList.toggle('is-active', p.id === `tab-${target}`);
      });
    });
  });
}

/* --------------------------------------------------------------------------
   5. Compliance Checklist (localStorage persisted)
   -------------------------------------------------------------------------- */
function initComplianceChecklist() {
  const STORAGE_KEY = 'ehs_welding_checklist_v1';
  const groups = [
    {
      title: 'A. 风险评估与源头控制',
      items: [
        { id: 'c1', text: '已评估是否可用冷连接（螺栓/铆接/胶粘）或低烟工艺替代' },
        { id: 'c2', text: '已识别母材风险（碳钢致癌、不锈钢致喘、镀锌金属烟热）' },
        { id: 'c3', text: '已确认工件表面清洁（清除油脂、油漆及底漆涂层）' },
      ],
    },
    {
      title: 'B. LEV 与全面通风',
      items: [
        { id: 'c4', text: '室内常规焊接已配适用 LEV，室外/有限空间已另设方案' },
        { id: 'c5', text: 'LEV 每 14 个月内完成胜任工程师全面检验（TExT）' },
        { id: 'c6', text: '所有 LEV 检验与测试记录已完整留存至少 5 年' },
      ],
    },
    {
      title: 'C. RPE、PPE 与防护屏',
      items: [
        { id: 'c7', text: '超过 1 小时 RPE 作业已配 APF20 动力/供气呼吸器' },
        { id: 'c8', text: '紧配合 RPE 佩戴者已刮净胡须并完成面部密合度测试' },
        { id: 'c9', text: '焊接屏/帘符合 BS EN ISO 25980 标准保护周边人员' },
      ],
    },
    {
      title: 'D. 专项应急、监护与培训',
      items: [
        { id: 'c10', text: '不锈钢等致喘作业已落实基线 + 6/12 周 + 年度呼吸监护' },
        { id: 'c11', text: '酸洗膏作业现场配备有效期内（2 年）的葡萄糖酸钙凝胶' },
        { id: 'c12', text: '焊工已接受烟尘危害、LEV 摆放、PPE 保养及应急培训' },
      ],
    },
  ];

  const container = document.getElementById('checklist-groups');
  const progressText = document.getElementById('cl-progress-text');
  const progressFill = document.getElementById('cl-progress-fill');
  const resetBtn = document.getElementById('cl-reset-btn');
  const printBtn = document.getElementById('cl-print-btn');

  if (!container) return;

  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    saved = {};
  }

  function render() {
    container.innerHTML = groups
      .map(
        (g) => `
      <div class="cl-group">
        <h4>${g.title}</h4>
        ${g.items
          .map((item) => {
            const checked = Boolean(saved[item.id]);
            return `
              <label class="cl-item ${checked ? 'is-checked' : ''}">
                <input type="checkbox" data-id="${item.id}" ${checked ? 'checked' : ''}>
                <span>${item.text}</span>
              </label>
            `;
          })
          .join('')}
      </div>
    `
      )
      .join('');
    updateMeter();
  }

  function updateMeter() {
    const total = groups.reduce((sum, g) => sum + g.items.length, 0);
    const done = Object.values(saved).filter(Boolean).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    progressText.textContent = `已完成 ${done} / ${total} 项（${pct}%）`;
    progressFill.style.width = `${pct}%`;
  }

  container.addEventListener('change', (e) => {
    const cb = e.target;
    if (cb.type !== 'checkbox') return;
    const id = cb.dataset.id;
    saved[id] = cb.checked;
    cb.closest('.cl-item').classList.toggle('is-checked', cb.checked);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // ignore storage quota errors
    }
    updateMeter();
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      saved = {};
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }
      render();
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  render();
}

/* --------------------------------------------------------------------------
   6. Interactive Mastery Quiz
   -------------------------------------------------------------------------- */
function initQuiz() {
  const questions = [
    {
      q: '1. 根据 IARC 与 HSE 2019 年安全警示，关于普通碳钢（Mild Steel）焊接烟尘的说法正确的是：',
      opts: [
        '仅有不锈钢焊接烟尘致癌，碳钢烟尘无致癌风险',
        '所有焊接烟尘（包括碳钢）均可致肺癌，无论作业量多小均须控制',
        '只要在室外焊接碳钢，就可以完全不做任何防护',
        '只需偶发焊接每周超过 5 小时才需要考虑风险控制',
      ],
      ans: 1,
      explain: 'IARC 将所有焊接烟尘列为 1 类致癌物（Group 1）。HSE 明确指出哪怕作业量很小，法律也要求采取适当控制措施。',
    },
    {
      q: '2. 当室内使用 LEV 后仍能看到残留烟雾，且单次焊接作业预计超过 1 小时，RPE 应至少选用：',
      opts: [
        '普通医用外科口罩',
        'FFP3 一次性防尘口罩即可满足全天作业',
        '最低指定防护因数 APF 20 的动力送风或供气式呼吸防护装备',
        '不用佩戴 RPE，只需打开车间大门自然通风',
      ],
      ans: 2,
      explain: 'FFP3/P3 半面罩仅适用于不超过 1 小时的颗粒防护（且不防焊接气体）；超过 1 小时须选用最低 APF 20 的动力/供气式 RPE。',
    },
    {
      q: '3. 根据 HSE 要求，LEV 局部排风系统的全面检验与测试最长周期以及记录保存期限分别是：',
      opts: [
        '每 12 个月检验一次，记录保存 2 年',
        '每 14 个月检验一次，记录保存至少 5 年',
        '每 24 个月检验一次，记录保存 10 年',
        '每 6 个月检验一次，无须留存纸质/电子记录',
      ],
      ans: 1,
      explain: '必须由胜任通风工程师至少每 14 个月彻底检验测试一次 LEV 系统，并保留全部检查测试记录至少 5 年。',
    },
    {
      q: '4. 现场使用含氢氟酸（HF）的焊后酸洗膏前，急救箱内必须备有且未过期的关键急救药品是：',
      opts: [
        '酒精棉球',
        '烫伤膏',
        '葡萄糖酸钙凝胶（Calcium Gluconate Gel，保质期 2 年）',
        '小苏打粉末',
      ],
      ans: 2,
      explain: 'HF 灼伤痛感可延迟 24 小时且深层腐蚀组织。HSE 规定若现场无有效期内葡萄糖酸钙凝胶，严禁使用酸洗膏。',
    },
    {
      q: '5. 在有限空间内进行气体保护焊时，关于防止缺氧窒息的正确做法是：',
      opts: [
        '若感觉憋闷，可用纯氧瓶往舱内通气“改善”空气',
        '只需把头伸进去看一眼是否安全，不用带检测仪',
        '入舱前从外部检测整个空间氧气浓度（正常 20.8%），严禁用氧气增氧',
        '氩气有刺鼻气味，闻不到就代表非常安全',
      ],
      ans: 2,
      explain: '惰性气体无色无味，切勿仅靠嗅觉或探头入舱判断。氧气增氧会引发极严重的火灾爆炸风险。',
    },
  ];

  const container = document.getElementById('quiz-container');
  const scoreText = document.getElementById('quiz-score-text');
  const resetBtn = document.getElementById('quiz-reset-btn');
  if (!container) return;

  let answered = {};

  function updateScore() {
    const count = Object.keys(answered).length;
    const correct = Object.values(answered).filter((v) => v.correct).length;
    scoreText.textContent = `已作答 ${count} / ${questions.length} 题 · 正确 ${correct} 题`;
  }

  function render() {
    answered = {};
    container.innerHTML = questions
      .map(
        (item, qi) => `
      <div class="quiz-card" data-qi="${qi}">
        <p class="quiz-q">${item.q}</p>
        <div class="quiz-options">
          ${item.opts
            .map(
              (opt, oi) =>
                `<button type="button" class="quiz-opt" data-qi="${qi}" data-oi="${oi}">${opt}</button>`
            )
            .join('')}
        </div>
        <div class="quiz-explain" id="quiz-exp-${qi}"><strong>解析：</strong>${item.explain}</div>
      </div>
    `
      )
      .join('');
    updateScore();
  }

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.quiz-opt');
    if (!btn) return;
    const qi = Number(btn.dataset.qi);
    const oi = Number(btn.dataset.oi);
    if (answered[qi] !== undefined) return;

    const q = questions[qi];
    const isCorrect = oi === q.ans;
    answered[qi] = { choice: oi, correct: isCorrect };

    const card = btn.closest('.quiz-card');
    card.querySelectorAll('.quiz-opt').forEach((b, idx) => {
      b.disabled = true;
      if (idx === q.ans) b.classList.add('is-correct');
      else if (idx === oi && !isCorrect) b.classList.add('is-wrong');
    });

    card.querySelector(`#quiz-exp-${qi}`).classList.add('is-visible');
    updateScore();
  });

  if (resetBtn) resetBtn.addEventListener('click', render);
  render();
}

/* --------------------------------------------------------------------------
   7. Filterable Official HSE Resources Library
   -------------------------------------------------------------------------- */
function initResourcesLibrary() {
  const resources = [
    {
      code: 'HSE INDEX',
      cat: 'guidance',
      catLabel: '专题主页 · 已核读',
      title: 'Welding — HSE Topic Hub',
      desc: '本专题总入口页，罗列焊接烟尘防护、窒息、预热、酸洗、切割与资源链接。',
      url: 'https://www.hse.gov.uk/welding/index.htm',
    },
    {
      code: 'WL SERIES',
      cat: 'coshh',
      catLabel: 'COSHH 指导页 · 索引已核读',
      title: 'COSHH Essentials for Welding, Cutting & Allied Tasks',
      desc: 'HSE 索引页列示 WL2、WL3、WL14–16、WL18–21 等指导页（各 PDF 正文请点击官网查阅）。',
      url: 'https://www.hse.gov.uk/pubns/guidance/wlseries.htm',
    },
    {
      code: 'EIS45',
      cat: 'guidance',
      catLabel: '信息文档 · 网页已核读',
      title: 'Asphyxiation hazards in welding and allied processes',
      desc: '详述惰性气体吹扫/保护焊导致的缺氧窒息机理、正常空气 20.8% O₂ 及无需入舱检测措施。',
      url: 'https://www.hse.gov.uk/welding/asphyxiation-hazards.htm',
    },
    {
      code: 'PICKLING',
      cat: 'guidance',
      catLabel: '信息文档 · 网页已核读',
      title: 'Post weld cleaning using pickling pastes',
      desc: '氢氟酸与硝酸 WEL 限值、5–10 次/小时换气、防溅 PPE 及葡萄糖酸钙凝胶强制急救规范。',
      url: 'https://www.hse.gov.uk/welding/post-weld-cleaning.htm',
    },
    {
      code: 'PREHEAT',
      cat: 'guidance',
      catLabel: '信息文档 · 网页已核读',
      title: 'The safe use of oxy-propane preheating',
      desc: '解析未燃燃料穿过焊缝坡口冷却吸气后进入爆炸极限的 4 阶段形成机理。',
      url: 'https://www.hse.gov.uk/welding/oxy-propane-preheating.htm',
    },
    {
      code: 'HSG139',
      cat: 'publication',
      catLabel: '仅收录链接 · 未读全文',
      title: 'Safe use of compressed gases in welding & flame cutting',
      desc: 'HSE Resources 页面列示的压缩气瓶安全使用出版物，具体条款请查阅原文。',
      url: 'https://www.hse.gov.uk/welding/resources.htm',
    },
    {
      code: 'HSG129',
      cat: 'publication',
      catLabel: '仅收录链接 · 未读全文',
      title: 'Health and safety in engineering workshops',
      desc: 'HSE Resources 页面列示的工程车间综合健康安全出版物，具体条款请查阅原文。',
      url: 'https://www.hse.gov.uk/welding/resources.htm',
    },
    {
      code: 'INDG327 / 297',
      cat: 'publication',
      catLabel: '仅收录链接 · 未读全文',
      title: 'Take care with acetylene & Gas welding safety',
      desc: 'HSE Resources 页面列示的乙炔与气焊/气割安全简明指导，具体内容请查阅原文。',
      url: 'https://www.hse.gov.uk/welding/resources.htm',
    },
    {
      code: 'INDG314 / 390',
      cat: 'publication',
      catLabel: '仅收录链接 · 未读全文',
      title: 'Hot work on small tanks & Handling welding sets',
      desc: 'HSE Resources 页面列示的小型罐体动火与焊机搬运指南，具体内容请查阅原文。',
      url: 'https://www.hse.gov.uk/welding/resources.htm',
    },
    {
      code: 'IARC VOL 118',
      cat: 'research',
      catLabel: '仅收录链接 · 结论已由 HSE 核实',
      title: 'Welding, Molybdenum Trioxide & Indium Tin Oxide',
      desc: 'HSE 健康风险页面引用的致癌性评估专著（Group 1 结论已在 HSE 网页正文核读）。',
      url: 'https://www.hse.gov.uk/welding/resources.htm',
    },
    {
      code: 'RR683 / RR770',
      cat: 'research',
      catLabel: '仅收录链接 · 未读 PDF',
      title: 'Effective control of gas shielded arc & stainless steel fume',
      desc: 'HSE Resources 页面列示的研究报告 PDF 链接，具体数据请点击官网原文核查。',
      url: 'https://www.hse.gov.uk/welding/resources.htm',
    },
    {
      code: 'VIDEO / BOHS',
      cat: 'media',
      catLabel: '仅收录链接 · 视频/外部工具',
      title: 'Phil Hydes 哮喘案例 & Stop welding fume causing cancer',
      desc: 'HSE Resources 页面列示的官方视频与 BOHS Breathe Freely / LEV 选型工具链接。',
      url: 'https://www.hse.gov.uk/welding/resources.htm',
    },
  ];

  const grid = document.getElementById('res-grid');
  const filterBtns = document.querySelectorAll('#res-filters .opt-btn');
  if (!grid) return;

  function render(cat) {
    const list = cat === 'all' ? resources : resources.filter((r) => r.cat === cat);
    grid.innerHTML = list
      .map(
        (r) => `
      <article class="res-card">
        <div>
          <div class="res-card__top">
            <span class="res-card__code">${r.code}</span>
            <span class="res-card__cat">${r.catLabel}</span>
          </div>
          <h4>${r.title}</h4>
          <p>${r.desc}</p>
        </div>
        <a class="res-card__link" href="${r.url}" target="_blank" rel="noopener noreferrer">访问 HSE 资源 ↗</a>
      </article>
    `
      )
      .join('');
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      render(btn.dataset.cat);
    });
  });

  render('all');
}
