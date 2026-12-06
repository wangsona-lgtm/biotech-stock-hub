/**
 * BIO·PULSE 專題模組：台智雲 (TWS) × 醫療 AI 算力個案研究
 * 說明：台智雲為興櫃公司，未列入 BIO·PULSE 46 檔追蹤標的，無即時行情／財報自動串接，亦不設買賣評等。
 */
(function () {
  const TWS_DATA = {
    profile: [
      { label: '成立時間', value: '2021 年 2 月', sub: '華碩超級電腦團隊衍生', cls: '' },
      { label: '華碩集團持股', value: '74.18%', sub: 'ICT 集團主導（非生技投控）', cls: 'cyan' },
      { label: '總經理', value: '吳漢章', sub: '推動全棧 AI 與醫療落地', cls: '' },
      { label: '實收資本額', value: '4 億 3,331 萬元', sub: '依公司檔案登記口徑', cls: 'amber' },
      { label: '資本市場進度', value: '2026/05 底興櫃', sub: '目標推進轉上市', cls: 'green' },
      { label: '2025 全年營收', value: '25.83 億元', sub: '年增約 +198.5%（轉虧為盈）', cls: 'cyan' }
    ],
    timeline: [
      {
        year: '2018–2020 起源',
        title: '華碩承攬「台灣杉二號」國家級超級電腦標案',
        desc: '累積大型 GPU 叢集建置、散熱機房工程與國家級 HPC 維運實績，成為日後獨立成立算力公司的核心技術底座。'
      },
      {
        year: '2021 年 2 月',
        title: '正式成立「台智雲 (TWS)」',
        desc: '由華碩集團合計持股 74.18% 主導設立，總經理吳漢章領軍，將國家級超級電腦建置與營運能力全面商業化。'
      },
      {
        year: '2022 年',
        title: '建置生醫專屬超級電腦「國衛一號」',
        desc: '正式切入生醫研究算力領域，支援基因體分析、生醫影像與精準醫療大型運算需求。'
      },
      {
        year: '2023 年',
        title: '推出「福爾摩沙大模型 (FFM)」',
        desc: '打造繁體中文企業級基礎大模型，從純硬體算力建置向上延伸至主權 AI 軟體與生成式 AI 平台。'
      },
      {
        year: '2025 年',
        title: '全年轉虧為盈（營收 25.83 億，年增 ~198.5%）× 布局台生科',
        desc: '受惠 AI 算力基礎設施爆發式需求，營運正式跨過損益兩平轉盈，並同步深化與「台生科」等生醫生態夥伴連結。'
      },
      {
        year: '2026 年',
        title: '5 月底登錄興櫃 × 藥事 AI Agent × 24.05 億元國網中心標案',
        desc: '邁向公開資本市場（目標轉上市）；落地社區藥局處方比對 AI Agent（首批約 50 家示範藥局），並奪下 24.05 億元國網中心大型算力標案。'
      }
    ],
    revenueMix: [
      {
        name: '算力基建',
        pct: 92.23,
        approx: '約 23.82 億元',
        color: '#38bdf8',
        desc: 'AI 超級電腦與算力基礎設施建置（含國網中心等大型專案）—— 2025 年絕對營收主力，占逾九成。'
      },
      {
        name: '算力加值',
        pct: 5.58,
        approx: '約 1.44 億元',
        color: '#818cf8',
        desc: '福爾摩沙大模型 (FFM)、企業／醫院 AI 平台軟體、模型微調與產業應用方案（如藥事 AI Agent）。'
      },
      {
        name: '算力調度',
        pct: 2.19,
        approx: '約 0.57 億元',
        color: '#00d084',
        desc: '雲端 GPU 算力排程、切片租賃與跨叢集調度服務，為未來提升經常性毛利率的關鍵觀察項目。'
      }
    ],
    concepts: [
      {
        tag: 'CONCEPT 01',
        title: '全棧 AI 代工（Full-Stack AI Foundry）',
        desc: '整合底層 GPU 伺服器與機房基建、中層高速網路與排程軟體、到上層大模型 (FFM) 客製化訓練的一站式交付，協助政府與企業快速擁有專屬 AI 算力中心。',
        meta: '核心價值：縮短客戶自建 AI 超級電腦的技術學習曲線與整合風險'
      },
      {
        tag: 'CONCEPT 02',
        title: '主權 AI 與永續 AI（Sovereign & Sustainable AI）',
        desc: '兼顧在地繁體中文語料、醫療／公部門資料不出境的資料主權合規需求，同時透過高能源效率機房設計與綠電管理降低大型算力中心的碳排與能耗負擔。',
        meta: '核心價值：對應醫療院所高度敏感的個資合規與 ESG 減碳門檻'
      },
      {
        tag: 'CONCEPT 03',
        title: '算力調度（Compute Orchestration）',
        desc: '透過軟體層將昂貴的 GPU 算力叢集進行彈性切分、任務排程與跨場域動態調度，讓研究機構、醫院與中小企業能依實際推論／訓練負載高效使用算力。',
        meta: '核心價值：商業模式從一次性硬體建置邁向高黏著經常性服務的關鍵橋樑'
      }
    ],
    medicalScenarios: [
      {
        icon: '🧬',
        stage: '上游研發端',
        title: '生醫研究（國衛一號）',
        desc: '建置生醫領域專屬超級電腦「國衛一號」，提供高吞吐量運算能力，支援基因體定序、精準醫學資料集訓練與 AI 藥物探索研究。',
        status: '基礎算力落地・強化國家級生醫研發能量'
      },
      {
        icon: '🏥',
        stage: '中游院所端',
        title: '醫院臨床（AI 推論雲平台）',
        desc: '提供符合醫院資安與病歷個資規範的 AI 推論雲平台，協助臨床團隊將影像判讀、醫療語音／病歷摘要與決策輔助模型安全部署至院內流程。',
        status: '平台導入驗證・仰賴院方長期合規與維運信任'
      },
      {
        icon: '💊',
        stage: '下游社區端',
        title: '社區藥局（藥事 AI Agent）',
        desc: '導入「藥事 AI Agent」協助藥師進行處方比對與交互作用檢核，降低人工作業負擔並提升用藥安全，2026 年首批約 50 家示範藥局啟動實測。',
        status: '示範階段（首批約 50 家示範藥局）・驗證商業擴散模式'
      }
    ],
    extendedObservations: [
      {
        num: 'OBSERVATION 01',
        title: '營收與題材要分清：九成仍是算力基建，醫療 AI 屬示範期',
        desc: '從 2025 年 25.83 億元營收結構可見，算力基建高達 92.23%，算力加值 (5.58%) 與算力調度 (2.19%) 合計不到 8%。醫院推論雲與首批約 50 家社區藥局處方比對目前皆屬早期示範階段，閱讀產業新聞時務必區分「長期醫療 AI 題材想像」與「當下實際貢獻獲利的算力基建本業」。'
      },
      {
        num: 'OBSERVATION 02',
        title: '大型政府標案驅動爆發，亦伴隨客戶與認列集中風險',
        desc: '2025 年營收年增約 198.5% 且 2026 年再取得 24.05 億元國網中心標案，顯示公部門與國家級 HPC 專案具高度影響力；然而專案型基建收入易受驗收與預算週期波動，中長期須持續追蹤算力加值與算力調度比重是否穩定提升，以降低單一標案集中度風險。'
      },
      {
        num: 'OBSERVATION 03',
        title: '金主型態對比：ICT 科技集團主導（華碩 74.18%），而非生技投控',
        desc: '對照 BIO·PULSE 站內由生技投控（如晟德、中天、東洋）或傳產金主扶植的生技新藥／CDMO 企業，台智雲由華碩集團合計持股 74.18%，屬於典型「ICT 硬體大廠跨界醫療 AI」。其強項在於伺服器供應鏈、資本實力與系統整合，但仍需時間累積臨床法規（TFDA/醫材認證）與醫療通路實戰經驗。'
      },
      {
        num: 'OBSERVATION 04',
        title: '醫院採購最在意業者的「長期投入與永續維運承諾」',
        desc: '醫療院所導入臨床 AI 攸關病患安全、電子病歷整合與法規責任，最擔心科技廠商在專案補助結束後撤離或停止更新。相較單次技術展示，醫院更看重業者是否願意在資料治理、模型更新與臨床工作流磨合上投入跨年度資源，這也是觀察台智雲醫療布局能否從示範走向規模商轉的試金石。'
      }
    ]
  };

  function renderTwsCase() {
    const root = document.getElementById('twsCaseRoot');
    if (!root) return;

    // SVG Donut for 2025 Revenue Mix (92.23% / 5.58% / 2.19%)
    const r = 64;
    const circ = 2 * Math.PI * r;
    const s1 = (TWS_DATA.revenueMix[0].pct / 100) * circ;
    const s2 = (TWS_DATA.revenueMix[1].pct / 100) * circ;
    const s3 = (TWS_DATA.revenueMix[2].pct / 100) * circ;

    root.innerHTML = `
      <div class="tws-wrap">
        <!-- 使用前請留意（置頂明確揭露） -->
        <div class="tws-notice-banner" role="note" aria-label="使用前請留意事項">
          <div class="tws-notice-icon" aria-hidden="true">⚠️</div>
          <div>
            <div class="tws-notice-title">使用前請留意（標的範圍・資本額口徑・分析界線聲明）</div>
            <ul class="tws-notice-list">
              <li><strong>不在網站 46 檔追蹤標的內：</strong>台智雲為<strong>興櫃公司</strong>（2026 年 5 月底登錄興櫃），<strong>未列入 BIO·PULSE 的 46 檔生技上市櫃標的</strong>，故本站無台智雲即時行情或自動抓取財報，本頁亦<strong>不提供任何買賣評等或目標價</strong>。</li>
              <li><strong>資本額口徑：</strong>公司檔案採用實收資本額 <strong>4 億 3,331 萬元</strong>。</li>
              <li><strong>報導與分析明確區隔：</strong>頁面下方「延伸觀察」區塊係編者額外加入之產業分析視角，<strong>非原始報導內容</strong>，已於區塊標題明確標示。</li>
            </ul>
          </div>
        </div>

        <!-- 1. 公司檔案 Hero Card -->
        <div class="card">
          <div class="tws-hero-head">
            <div>
              <div class="tws-badge-row">
                <span class="tws-pill">🧠 專題個案研究</span>
                <span class="tws-pill amber">🌱 興櫃公司（未列入 46 檔行情標的）</span>
                <span class="tws-pill indigo">🏦 ICT 集團金主：華碩集團 74.18%</span>
                <span class="tws-pill rose">🚫 無買賣評等</span>
              </div>
              <h2 class="tws-main-title">台智雲（台灣智慧雲端服務 / TWS）× 醫療 AI 算力專題檔案</h2>
              <p class="tws-main-sub">從國家級超級電腦「台灣杉二號」出發，跨足生醫算力（國衛一號）、醫院推論雲與社區藥局藥事 AI Agent 的 ICT 算力旗艦案例</p>
            </div>
          </div>

          <div class="tws-profile-grid">
            ${TWS_DATA.profile
              .map(
                (p) => `
              <div class="tws-stat-box">
                <div class="tws-stat-lbl">${p.label}</div>
                <div class="tws-stat-val mono ${p.cls}">${p.value}</div>
                <div class="tws-stat-sub">${p.sub}</div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <!-- 2. 2025 營收結構 × 發展時間軸 -->
        <div class="tws-grid-2">
          <div class="card">
            <div class="card-header">
              <div class="card-title">📊 2025 年營收結構拆解（全年 25.83 億元｜年增約 198.5%）</div>
              <span class="tws-pill">九成以上為算力基建</span>
            </div>

            <div class="tws-rev-layout">
              <div class="tws-donut-wrap">
                <svg viewBox="0 0 180 180" width="176" height="176" role="img" aria-label="台智雲 2025 年營收結構圓餅圖">
                  <circle cx="90" cy="90" r="${r}" fill="none" stroke="#38bdf8" stroke-width="24"
                    stroke-dasharray="${s1.toFixed(1)} ${circ.toFixed(1)}" transform="rotate(-90 90 90)" />
                  <circle cx="90" cy="90" r="${r}" fill="none" stroke="#818cf8" stroke-width="24"
                    stroke-dasharray="${s2.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-s1).toFixed(1)}" transform="rotate(-90 90 90)" />
                  <circle cx="90" cy="90" r="${r}" fill="none" stroke="#00d084" stroke-width="24"
                    stroke-dasharray="${s3.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-(s1 + s2)).toFixed(1)}" transform="rotate(-90 90 90)" />
                  <text x="90" y="83" text-anchor="middle" font-size="11" fill="#94a3b8">算力基建占比</text>
                  <text x="90" y="105" text-anchor="middle" font-size="21" font-weight="800" font-family="JetBrains Mono, monospace" fill="#38bdf8">92.23%</text>
                </svg>
                <div class="mono" style="font-size:0.74rem; color:var(--text-muted); margin-top:4px;">2025 轉虧為盈｜2026 再獲 24.05 億標案</div>
              </div>

              <div class="tws-rev-bars">
                ${TWS_DATA.revenueMix
                  .map(
                    (m) => `
                  <div>
                    <div class="tws-rev-row-head">
                      <span style="font-weight:800; color:var(--text-main);">
                        <span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${m.color};margin-right:6px;"></span>${m.name}
                      </span>
                      <span class="mono" style="font-weight:800; color:${m.color};">${m.pct.toFixed(2)}% <span style="color:var(--text-muted); font-weight:500; font-size:0.74rem;">(${m.approx})</span></span>
                    </div>
                    <div class="tws-rev-track">
                      <div class="tws-rev-fill" style="width:${Math.max(4, m.pct)}%; background:${m.color};"></div>
                    </div>
                    <div class="tws-rev-desc">${m.desc}</div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <div class="card-title">🗓️ 台智雲關鍵發展時間軸（台灣杉二號 ➔ 2026 興櫃與標案）</div>
              <span style="font-size:0.72rem; color:var(--text-dim);">2018 – 2026</span>
            </div>
            <div class="tws-timeline">
              ${TWS_DATA.timeline
                .map(
                  (t) => `
                <div class="tws-tl-item">
                  <span class="tws-tl-dot" aria-hidden="true"></span>
                  <div class="tws-tl-year">${t.year}</div>
                  <div class="tws-tl-title">${t.title}</div>
                  <div class="tws-tl-desc">${t.desc}</div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        </div>

        <!-- 3. 三個關鍵概念 -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">💡 理解台智雲商業模式的三個關鍵概念</div>
            <span style="font-size:0.74rem; color:var(--text-dim);">全棧 AI 代工 ・ 主權 AI 與永續 AI ・ 算力調度</span>
          </div>
          <div class="tws-grid-3">
            ${TWS_DATA.concepts
              .map(
                (c) => `
              <article class="tws-feature-card">
                <div class="tws-feature-head">
                  <span class="tws-pill">${c.tag}</span>
                </div>
                <div class="tws-feature-title">${c.title}</div>
                <div class="tws-feature-desc">${c.desc}</div>
                <div class="tws-feature-meta">${c.meta}</div>
              </article>
            `
              )
              .join('')}
          </div>
        </div>

        <!-- 4. AI 走進醫療的三個場景 -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">🏥 AI 走進醫療的三個場景（生醫研究 ➔ 醫院臨床 ➔ 社區藥局）</div>
            <span class="tws-pill indigo">從國家級算力延伸至基層用藥安全</span>
          </div>
          <div class="tws-grid-3">
            ${TWS_DATA.medicalScenarios
              .map(
                (sc) => `
              <article class="tws-feature-card">
                <div class="tws-feature-head">
                  <span style="font-size:1.35rem;" aria-hidden="true">${sc.icon}</span>
                  <span class="tws-pill amber">${sc.stage}</span>
                </div>
                <div class="tws-feature-title">${sc.title}</div>
                <div class="tws-feature-desc">${sc.desc}</div>
                <div class="tws-feature-meta">${sc.status}</div>
              </article>
            `
              )
              .join('')}
          </div>
        </div>

        <!-- 5. 延伸觀察（明確標示為分析視角、非報導內容） -->
        <div class="tws-analysis-card">
          <div class="card-header" style="margin-bottom:10px;">
            <div class="card-title">🔍 延伸觀察與產業解讀（編者研究分析視角）</div>
            <span class="tws-pill indigo">📝 延伸分析・非原始報導內容</span>
          </div>
          <div class="tws-analysis-callout">
            📌 <strong>內容屬性標明：</strong>本區塊為講義與投影片補充之<strong>延伸觀察分析，非原始新聞報導內容</strong>；僅供理解「ICT 算力廠切入醫療 AI」的財報結構與產業限制，不構成任何投資推薦或買賣評等。
          </div>
          <div class="tws-grid-2">
            ${TWS_DATA.extendedObservations
              .map(
                (obs) => `
              <article class="tws-obs-item">
                <div class="tws-obs-num">${obs.num}</div>
                <div class="tws-obs-title">${obs.title}</div>
                <div class="tws-obs-desc">${obs.desc}</div>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    `;
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderTwsCase();
    const qTab = new URLSearchParams(window.location.search).get('tab');
    if (qTab === 'tws-case' || window.location.hash === '#tws-case') {
      setTimeout(() => {
        const btn = document.querySelector('.nav-tab[data-tab="tws-case"]');
        if (btn) btn.click();
      }, 80);
    }
  });
})();
