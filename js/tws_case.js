/**
 * BIO·PULSE 專題模組：台智雲 (7735 / TWS) × 醫療 AI 算力個案研究
 * 報導資料來源：《環球生技月刊》2026 Vol. 142（p. 24–27），撰文／吳康瑋〈台智雲拚轉上市 從算力基建走進醫療 AI〉
 * 說明：台智雲為興櫃公司，未列入 BIO·PULSE 46 檔追蹤標的，無即時行情／財報自動串接，亦不設買賣評等。
 */
(function () {
  const TWS_DATA = {
    sourceCitation: '《環球生技月刊》2026 Vol. 142（p. 24–27）｜撰文：吳康瑋〈台智雲拚轉上市 從算力基建走進醫療 AI〉',
    ceoQuote: '「基建是今天的生意，加值是明天，調度是後天的生意。」—— 台智雲總經理 吳漢章',
    profile: [
      { label: '公司代號 / 狀態', value: '台智雲 (7735)', sub: '2026 年 5 月底興櫃・目標轉上市', cls: 'green' },
      { label: '成立時間', value: '2021 年 2 月 26 日', sub: '進駐華碩 AI 雲創園區（原輝瑞據點）', cls: '' },
      { label: '主要股東', value: '華碩集團 74.18%', sub: '母公司 2357（持股截至 2026/04 底）', cls: 'cyan' },
      { label: '總經理', value: '吳漢章', sub: '台大電機＋電子背景・華碩雲端/健康舵手', cls: '' },
      { label: '實收資本額', value: '4 億 3,331 萬元', sub: '2022 華碩/台哥大/兆豐/永豐曾合計注資 6.7 億', cls: 'amber' },
      { label: '2025 全年營收', value: '25.83 億元', sub: '年增約 +198.5%・2025 轉虧為盈', cls: 'cyan' }
    ],
    timeline: [
      {
        year: '2018–2020 起源',
        title: '華碩連三年承攬國網中心「台灣杉二號」＋買下原輝瑞據點',
        desc: '華碩自 2018 年承攬「台灣杉二號」超級電腦標案，並於 2019 年向國際藥廠輝瑞 (Pfizer) 買下據點轉型「華碩 AI 雲創園區」。2020 年計畫尾聲政府邀華碩籌組公司承接營運（原要求資本額至少 6 億），改以長期租約減輕初期購置支出。'
      },
      {
        year: '2021 年 2 月 26 日',
        title: '台智雲 (TWS) 正式成立・2022 年策略股東注資 6.7 億元',
        desc: '2022 年 3 月華碩注資 5.4 億元並與台灣大哥大推出「台灣 AI 雲」；同年 11 月台灣大哥大、兆豐商銀與永豐證創接續投資共 1.3 億元（兩次合計 6.7 億元）。'
      },
      {
        year: '2022 年',
        title: '華碩 × 國衛院 × NVIDIA 建置生醫超級電腦「國衛一號」',
        desc: '台灣首座生醫專用 AI 超級電腦，將醫藥衛生研究資料與高速運算結合，支援醫療影像分析、藥物與疫苗開發；台智雲負責平台運作維護諮詢與訓練。'
      },
      {
        year: '2023 年',
        title: '發表「福爾摩沙大模型 (FFM)」與 AI 代工服務 (AFS)',
        desc: '著重繁體中文理解與生成，客戶可選用 FFM 或其他開源模型，由台智雲依用途微調並部署至雲端或客戶自有設備。'
      },
      {
        year: '2024 年',
        title: '「友智雲」算力調度 × 國眾電腦醫院 AI 推論雲接上 HIS',
        desc: '協助正崴與優必達合資之「友崴超級運算」建置中心並推出「友智雲」；與國眾電腦、醫院共同建置 AI 推論雲平台接軌 HIS 輔助判讀 X 光／超音波；華碩並與國衛院續簽次世代醫療資訊系統合作意向書。'
      },
      {
        year: '2025 年',
        title: '1 月 PPP 模式創立「台生科」× 全年營收 25.83 億元轉虧為盈',
        desc: '2025 年 1 月華碩與國衛院以公私協力 (PPP) 模式創立「台灣生醫大數據科技（台生科）」（吳漢章擔任重責）；台智雲 2025 年營收達 25.83 億元（年增約 198.5%）順利轉盈。'
      },
      {
        year: '2026 年 5 月–9 月',
        title: '5 月底興櫃＋AFS Suite × 9/2 藥事 AI Agent × 9/4 奪 24.05 億國網大案',
        desc: '5 月推出企業 AI 平台 AFS Suite 並於 5 月底登錄興櫃（7735）、進駐華碩 AI 雲創園區；9 月 2 日高通與華碩啟動「藥事 AI Agent」（台生科培訓、嘉南高屏逾 50 家藥局）；9 月 4 日獲選國網中心 24.05 億元「115 年人工智慧高速計算大型通用主機建置採購案」優勝廠商。'
      }
    ],
    revenueMix: [
      {
        name: '算力基建（今天的生意）',
        pct: 92.23,
        approx: '約 23.82 億元',
        color: '#38bdf8',
        desc: '替政府、科研機構與企業建置 AI 運算中心及算力租用（如台灣 AI 雲、國網中心 24.05 億元建置案），為目前核心獲利支柱。'
      },
      {
        name: '算力加值（明天的生意）',
        pct: 5.58,
        approx: '約 1.44 億元',
        color: '#818cf8',
        desc: '福爾摩沙大模型 (FFM)、AI 代工服務 (AFS) 與 2026 年 5 月推出之企業平台 AFS Suite，隨企業日常 Token 用量提升而成長。'
      },
      {
        name: '算力調度（後天的生意）',
        pct: 2.19,
        approx: '約 0.57 億元',
        color: '#00d084',
        desc: '如「叫車平台」媒合閒置與臨時算力供需（如與友崴合作之「友智雲」，友崴供算力、台智雲營運平台）。'
      }
    ],
    concepts: [
      {
        tag: 'CONCEPT 01',
        title: '全棧 AI 代工（AFS Suite）',
        desc: '2026 年 5 月推出企業 AI 平台 AFS Suite，整合算力分配、資料權限管理、模型調整部署與上線維運。企業可在同一平台設定哪些步驟交給 AI，不必再為每個環節分別找廠商。',
        meta: '關鍵訊號：客戶算力用途從研究轉向日常業務，模型 Token 處理用量明顯增加'
      },
      {
        tag: 'CONCEPT 02',
        title: '主權 AI 與永續 AI',
        desc: '「主權 AI」指企業可自主決定敏感資料留在自有環境處理、其他工作交公有雲；「永續 AI」則是當 AI 成為日常工具後，能否長期管好資料權限、負擔持續運算支出並確保隨時有足夠算力。',
        meta: '關鍵價值：同時解決醫療與企業「資料不出境」與「長期維運成本可控」兩大痛點'
      },
      {
        tag: 'CONCEPT 03',
        title: '算力調度（吳漢章「叫車」比喻）',
        desc: '算力供應不只看設備有多少，更看何時有空。吳漢章以「叫車」比喻：平台替乘客找到當下有空的車，台智雲替客戶找到當下可用的算力，例如與正崴／優必達合資之友崴推出「友智雲」。',
        meta: '定位：「基建是今天、加值是明天、調度是後天的生意」'
      }
    ],
    medicalScenarios: [
      {
        icon: '🧬',
        stage: '生醫研究端',
        title: '國衛一號 × 台生科 (PPP) × 院內權限管理',
        desc: '2022 年與國衛院、NVIDIA 建置「國衛一號」支援影像、藥物與疫苗研發；2025 年 1 月華碩與國衛院以公私協力 (PPP) 創立「台生科」。針對教學醫院資料不能移出限制，於平台加入醫研部核准之精細權限控管。',
        status: '由國家級生醫算力延伸至醫療大數據治理與跨院協作籌備'
      },
      {
        icon: '🏥',
        stage: '醫院臨床端',
        title: 'AI 推論雲平台接軌 HIS × 看好 FHIR 標準',
        desc: '2024 年與國眾電腦、醫院共同建置 AI 推論雲平台，將模型直接接入醫療資訊系統 (HIS)，醫護免切換系統即可整理檢查報告、輔助判讀 X 光與超音波，已服務該體系旗下所有醫院，並可依科別設定算力上限控管日常支出；同步看好 FHIR 交換標準。',
        status: '台智雲工程師直接對接醫護端維運，減少轉述誤差'
      },
      {
        icon: '💊',
        stage: '社區藥局端',
        title: '藥事 AI Agent（高通 × 華碩地端 AI 電腦）',
        desc: '2026 年 9 月 2 日高通與華碩啟動示範計畫、台生科串聯培訓。工具直接安裝於藥局內之華碩 AI 電腦，用藥資料無須上傳外部雲端即可彙整慢性病多張處方、提示藥物交互作用或重複用藥。',
        status: '高通公益計畫支持：首批涵蓋嘉南高屏逾 50 家示範藥局（含佑全、長青）'
      }
    ],
    extendedObservations: [
      {
        num: 'OBSERVATION 01',
        title: '營收與題材要分清：醫療 AI 屬示範階段，九成仍靠算力基建',
        desc: '報導本身也直言「藥局試行處方比對時，支撐營運的仍是算力基建」。2025 年 25.83 億元營收中算力基建占 92.23%，加值 (5.58%) 與調度 (2.19%) 合計不到 8%。醫院推論雲與首批由高通公益支持之逾 50 家示範藥局仍處商業模式驗證期，不宜將醫療 AI 題材直接等同當期獲利主力。'
      },
      {
        num: 'OBSERVATION 02',
        title: '大型公部門標案集中度與認列波動風險',
        desc: '2025 年營收暴增約 198.5%，2026 年 9 月 4 日再獲 24.05 億元國網中心建置採購案，顯示國家級標案對台智雲營收貢獻舉足輕重。然而大型專案基建具標案集中與驗收認列波動特性，長期體質關鍵仍在於「明天（加值）」與「後天（調度）」經常性收入能否接棒放大。'
      },
      {
        num: 'OBSERVATION 03',
        title: '金主型態是 ICT 科技集團（華碩 74.18%），而非生技投控',
        desc: '對照 BIO·PULSE 站內由生技投控（晟德、中天、東洋等）主導之生技新藥或 CDMO 公司，台智雲背靠華碩集團（2357）並串聯華碩雲端、華碩健康與台生科，屬於「ICT 算力大廠往醫療場域延伸」。其硬體採購、資金與系統整合力極強，但商業估值邏輯更接近 AI 基礎設施與雲端服務商。'
      },
      {
        num: 'OBSERVATION 04',
        title: '醫院最在意「長期投入承諾」——決定能否跨越示範鴻溝',
        desc: '吳漢章在訪談中亦點出院方最怕業者「投入太短期」。醫院導入 AI 牽涉 HIS 系統整合、FHIR 資料交換、法規責任與上線後長期維運，唯有展現跨年度第一線工程師駐點與生態聯盟（跨院協作）耐心，醫療 AI 才有機會從公益／示範專案轉化為可複製的經常性營收。'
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
            <div class="tws-notice-title">使用前請留意（標的範圍・資本額口徑・報導與分析界線）</div>
            <ul class="tws-notice-list">
              <li><strong>不在網站 46 檔追蹤標的內：</strong>台智雲 (7735) 為<strong>興櫃公司</strong>（2026 年 5 月底登錄興櫃），<strong>未列入 BIO·PULSE 的 46 檔標的</strong>，故本站無其即時行情或自動財報，本專題亦<strong>不提供任何買賣評等或目標價</strong>。</li>
              <li><strong>資本額口徑：</strong>公司檔案採用實收資本額 <strong>4 億 3,331 萬元</strong>（截至 2026 年 4 月底，華碩集團合計持股 74.18%）。</li>
              <li><strong>報導與分析明確區隔：</strong>基本事實整理自<strong>${TWS_DATA.sourceCitation}</strong>；最下方「延伸觀察」區塊係額外補充之研究分析視角，<strong>非原始報導內容</strong>。</li>
            </ul>
          </div>
        </div>

        <!-- 1. 公司檔案 Hero Card -->
        <div class="card">
          <div class="tws-hero-head">
            <div>
              <div class="tws-badge-row">
                <span class="tws-pill">🧠 專題個案研究</span>
                <span class="tws-pill amber">🌱 興櫃公司 7735（未列入 46 檔行情標的）</span>
                <span class="tws-pill indigo">🏦 ICT 集團金主：華碩 (2357) 74.18%</span>
                <span class="tws-pill rose">🚫 無買賣評等</span>
              </div>
              <h2 class="tws-main-title">台智雲（台灣智慧雲端服務 / 7735）× 從算力基建走進醫療 AI</h2>
              <p class="tws-main-sub">${TWS_DATA.ceoQuote}</p>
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
                <div class="mono" style="font-size:0.74rem; color:var(--text-muted); margin-top:4px; text-align:center;">2025 轉虧為盈<br>2026/09/04 再奪 24.05 億標案</div>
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
            <span style="font-size:0.74rem; color:var(--text-dim);">全棧 AI 代工 (AFS Suite) ・ 主權 AI 與永續 AI ・ 算力調度</span>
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
            <span class="tws-pill indigo">國衛一號 ・ HIS 推論雲 / FHIR ・ 地端藥事 AI Agent</span>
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
            📌 <strong>內容屬性標明：</strong>本區塊為講義與投影片補充之<strong>延伸觀察分析，非原始報導內容</strong>；原始事實整理自 ${TWS_DATA.sourceCitation}。本專題不對興櫃標的提供任何買賣評等或投資建議。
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
