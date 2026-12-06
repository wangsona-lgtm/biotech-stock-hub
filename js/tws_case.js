/**
 * BIO·PULSE 專題模組：台智雲 (7735 / TWS) × 醫療 AI 算力個案研究（完整深度分析版）
 * 原始報導來源：《環球生技月刊》2026 Vol. 142（p. 24–27），撰文／吳康瑋〈台智雲拚轉上市 從算力基建走進醫療 AI〉
 * 說明：台智雲為興櫃公司，未列入 BIO·PULSE 46 檔追蹤標的，無即時行情／自動財報，亦不設買賣評等。
 *      下方同業對照之「6841 長佳智能 / 4116 明基醫 / 4129 聯合 / 6499 益安 / 6733 博晟」係直接串接站內每日更新之真實數據。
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
        color: '#0284c7',
        desc: '替政府、科研機構與企業建置 AI 運算中心及算力租用（如台灣 AI 雲、國網中心 24.05 億元建置案），為目前核心獲利支柱。'
      },
      {
        name: '算力加值（明天的生意）',
        pct: 5.58,
        approx: '約 1.44 億元',
        color: '#4f46e5',
        desc: '福爾摩沙大模型 (FFM)、AI 代工服務 (AFS) 與 2026 年 5 月推出之企業平台 AFS Suite，隨企業日常 Token 用量提升而成長。'
      },
      {
        name: '算力調度（後天的生意）',
        pct: 2.19,
        approx: '約 0.57 億元',
        color: '#059669',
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
    // ===== 新增：台智雲專屬深度基本面結構（延伸分析視角，非原始報導） =====
    moats: [
      {
        title: '國家級超級電腦實戰與第一線維運口碑',
        desc: '從「台灣杉二號」、「國衛一號」到 2026/09/04 拿下 24.05 億元國網中心大案，長期留住原工程師團隊於第一線維運，建立公部門與大型醫院難以輕易替換的信任門檻。'
      },
      {
        title: '華碩集團 (74.18%) 硬體＋雲端＋醫療邊緣垂直生態',
        desc: '進駐華碩 AI 雲創園區，串聯母公司華碩 (2357) 伺服器／藥局地端 AI 電腦、華碩雲端、華碩健康與 PPP 模式「台生科」，從底層算力到基層終端一次整合。'
      },
      {
        title: '主權 AI (FFM / AFS Suite) 與醫療資料合規架構',
        desc: '深耕繁體中文語境、教學醫院醫研部資料權限管理、HIS 系統無縫串接、FHIR 資料交換標準，以及資料無須上雲之藥局地端推論方案。'
      }
    ],
    priceDrivers: [
      {
        icon: '🏛️',
        title: '國家級／公部門算力標案得標與驗收時點',
        impact: '算力基建 (92.23%)',
        horizon: '季～年度營收主開關',
        desc: '如 2026 年 9 月 4 日 24.05 億元國網中心標案，大型建置專案的設備到貨、驗收與分期認列節奏，是左右單季與年度營收跳動的最核心變數。'
      },
      {
        icon: '⚡',
        title: 'NVIDIA GPU 世代交替、交期與美元採購匯率',
        impact: '硬體採購毛利剪刀差',
        horizon: '1 ~ 2 季傳導',
        desc: 'AI 伺服器 GPU、高速網通與液冷設備多以美元採購，而台灣公部門標案多為新台幣固定預算，USD/TWD 匯率與 GPU 報價直接牽動基建毛利率。'
      },
      {
        icon: '🧩',
        title: '「明天(加值)」與「後天(調度)」比重爬坡',
        impact: '毛利率升級與估值重評',
        horizon: '中長線結構轉型',
        desc: '目前算力加值 (5.58%) 與算力調度 (2.19%) 合計不到 8%；隨客戶日常 Token 用量與「友智雲」等調度平台成長，經常性軟體收入占比將決定轉上市後估值倍數。'
      },
      {
        icon: '🏥',
        title: '醫療 AI 由「示範／公益」走向規模付費商轉',
        impact: '醫院推論雲・藥事 AI Agent',
        horizon: '中長期驗證指標',
        desc: '醫院 HIS/FHIR 跨院聯盟與首批高通公益支持之逾 50 家示範藥局，能否在補助結束後轉為醫院／連鎖藥局自費訂閱，是醫療題材兌現獲利的試金石。'
      },
      {
        icon: '📈',
        title: '興櫃轉上市掛牌進度、增資稀釋與華碩動向',
        impact: '股本與流動性結構',
        horizon: '資本市場事件',
        desc: '2026 年 5 月底登錄興櫃（實收資本額 4 億 3,331 萬元），未來轉上市前若辦理現金增資擴充算力設備，須同步追蹤華碩集團 (74.18%) 持股變化與股本稀釋效應。'
      },
      {
        icon: '☁️',
        title: '國際公有雲巨頭 (AWS/Azure/GCP) 與本土算力競合',
        impact: '企業主權 AI 定價權',
        horizon: '長期產業競爭',
        desc: '台智雲須在「地端資料主權、繁中模型微調、在地工程師貼身維運」上持續拉開與國際公有雲及本土同業的差異化，才能守住 AFS Suite 客戶黏著度。'
      }
    ],
    // 同賽道商業定位五維度（註：台智雲為興櫃個案未列入 46 檔行情，故採「結構特徵五力」與「站內同業實測財報」雙軌並呈！）
    radarComparison: {
      axes: ['營收爆發動能', 'AI 算力基建力', '主權AI/軟體層', '醫療臨床深度', '經常性收入純度'],
      tws: [96, 95, 76, 54, 28],
      medAiPeerAvg: [58, 32, 72, 82, 74]
    },
    quadrantPeers: [
      { name: '台智雲 (7735 興櫃)', x: 18, y: 88, color: '#0284c7', isTws: true, note: '算力基建 92.23%・醫療 AI 示範擴張期' },
      { name: '長佳智能 (6841)', x: 76, y: 42, color: '#7c3aed', isTws: false, note: '站內純醫療 AI 軟體／FDA 醫材取證代表' },
      { name: '明基醫 (4116)', x: 68, y: 58, color: '#059669', isTws: false, note: 'ICT 佳世達集團醫療設備與通路整合代表' },
      { name: '聯合骨科 (4129)', x: 84, y: 66, color: '#d97706', isTws: false, note: '成熟高毛利醫材外銷歐美日代表' },
      { name: '保瑞 (6472)', x: 80, y: 82, color: '#db2777', isTws: false, note: 'CDMO 商業化代工＋美國銷售雙引擎標竿' }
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

  function buildTwsRadarSvg() {
    const axes = TWS_DATA.radarComparison.axes;
    const tws = TWS_DATA.radarComparison.tws;
    const avg = TWS_DATA.radarComparison.medAiPeerAvg;
    const cx = 165, cy = 156, maxR = 98;
    const pt = (i, pct) => {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      const r = (pct / 100) * maxR;
      return [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r];
    };
    const rings = [25, 50, 75, 100]
      .map((p) => `<polygon points="${axes.map((_, i) => pt(i, p).map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="rgba(71,85,105,0.22)" stroke-width="1" stroke-dasharray="${p === 100 ? '' : '3 3'}" />`)
      .join('');
    const spokes = axes
      .map((lbl, i) => {
        const [x, y] = pt(i, 100);
        const [lx, ly] = pt(i, 124);
        return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(71,85,105,0.22)" stroke-width="1" />
                <text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0f172a">${lbl}</text>`;
      })
      .join('');
    const avgPts = avg.map((v, i) => pt(i, v).map((n) => n.toFixed(1)).join(',')).join(' ');
    const twsPts = tws.map((v, i) => pt(i, v).map((n) => n.toFixed(1)).join(',')).join(' ');
    const dots = tws
      .map((v, i) => {
        const [x, y] = pt(i, v);
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="#0284c7" stroke="#ffffff" stroke-width="1.5"><title>${axes[i]}: ${v}</title></circle>`;
      })
      .join('');
    return `
      <svg viewBox="0 0 330 306" width="100%" style="max-width:320px;" role="img" aria-label="台智雲 vs 醫療 AI 同業五維雷達圖">
        ${rings}${spokes}
        <polygon points="${avgPts}" fill="rgba(124,58,237,0.16)" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="4 3" />
        <polygon points="${twsPts}" fill="rgba(2,132,199,0.22)" stroke="#0284c7" stroke-width="2.6" />
        ${dots}
      </svg>
    `;
  }

  function buildTwsQuadrantSvg() {
    const W = 540, H = 290, padL = 48, padR = 22, padT = 22, padB = 38;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const xOf = (v) => padL + (v / 100) * plotW;
    const yOf = (v) => padT + ((100 - v) / 100) * plotH;
    const mx = xOf(50), my = yOf(50);

    const pts = TWS_DATA.quadrantPeers
      .map((p) => {
        const cx = xOf(p.x), cy = yOf(p.y);
        return `
          <g>
            ${p.isTws ? `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="12" fill="rgba(2,132,199,0.18)" stroke="#0284c7" stroke-width="2" />` : ''}
            <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${p.isTws ? 6.5 : 5}" fill="${p.color}" stroke="#ffffff" stroke-width="1.4"><title>${p.name}：${p.note}</title></circle>
            <text x="${(cx + (p.x > 70 ? -8 : 9)).toFixed(1)}" y="${(cy + 4).toFixed(1)}" text-anchor="${p.x > 70 ? 'end' : 'start'}" font-size="${p.isTws ? '11' : '10'}" font-weight="${p.isTws ? '800' : '600'}" fill="${p.isTws ? '#0284c7' : '#1e293b'}">${p.name}</text>
          </g>
        `;
      })
      .join('');

    return `
      <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="台智雲與站內生技醫材同業商業定位四象限">
        <rect x="${padL}" y="${padT}" width="${mx - padL}" height="${my - padT}" fill="rgba(2,132,199,0.07)" />
        <rect x="${mx}" y="${padT}" width="${W - padR - mx}" height="${my - padT}" fill="rgba(5,150,105,0.07)" />
        <rect x="${padL}" y="${my}" width="${mx - padL}" height="${H - padB - my}" fill="rgba(217,119,6,0.07)" />
        <rect x="${mx}" y="${my}" width="${W - padR - mx}" height="${H - padB - my}" fill="rgba(124,58,237,0.07)" />
        <text x="${padL + 8}" y="${padT + 15}" font-size="10" font-weight="800" fill="#0284c7">大型 AI 算力基建主導區（台智雲現況）</text>
        <text x="${W - padR - 8}" y="${padT + 15}" text-anchor="end" font-size="10" font-weight="800" fill="#059669">商業化規模醫材／代工區</text>
        <text x="${W - padR - 8}" y="${H - padB - 8}" text-anchor="end" font-size="10" font-weight="700" fill="#7c3aed">純醫療 AI 軟體／利基研發區</text>
        <line x1="${mx.toFixed(1)}" y1="${padT}" x2="${mx.toFixed(1)}" y2="${H - padB}" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 4" />
        <line x1="${padL}" y1="${my.toFixed(1)}" x2="${W - padR}" y2="${my.toFixed(1)}" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 4" />
        <text x="${padL + plotW / 2}" y="${H - 8}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">專案硬體基建 ⬅──── 經常性醫療／軟體營收純度 ────➔</text>
        <text x="14" y="${padT + plotH / 2}" transform="rotate(-90 14 ${padT + plotH / 2})" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">營收規模與產能／算力體量 ➔</text>
        ${pts}
      </svg>
    `;
  }

  function formatLiveRev(qArr, currency) {
    if (!Array.isArray(qArr) || !qArr.length) return '—';
    const sum = qArr.slice(-4).reduce((a, q) => a + (typeof q.rev === 'number' ? q.rev : 0), 0);
    if (!sum) return '—';
    return currency === 'USD' ? `US$${(sum / 1e9).toFixed(2)}B` : `NT$${(sum / 1e8).toFixed(2)} 億`;
  }

  function buildLivePeerRows(liveStocks) {
    const peerIds = ['6841', '4116', '4129', '6499', '6733'];
    const twsRow = `
      <tr class="ba-table-row-active">
        <td><strong>台智雲 (7735)</strong> <span class="tws-pill amber" style="margin-left:4px;">興櫃個案</span></td>
        <td>ICT 算力基建＋醫療 AI</td>
        <td class="mono" style="color:var(--cyan); font-weight:800;">NT$25.83 億 <span style="font-size:0.7rem;color:var(--up);">(+198.5%)</span></td>
        <td class="mono" style="color:var(--text-muted);">未列入站內標的（2025 轉盈）</td>
        <td class="mono" style="color:var(--text-muted);">興櫃無即時 PE</td>
        <td class="mono" style="color:var(--amber);">剛轉盈尚未配息</td>
        <td style="font-size:0.75rem; color:var(--text-muted);">華碩集團 74.18%（ICT 金主）</td>
      </tr>
    `;

    const realRows = peerIds
      .map((id) => {
        const s = (liveStocks || []).find((x) => x.id === id);
        if (!s) return '';
        const f = s.fundamentals || {};
        const qs = (s.financials && s.financials.quarters) || [];
        const last4 = qs.slice(-4);
        const ni = last4.reduce((a, q) => a + (typeof q.ni === 'number' ? q.ni : 0), 0);
        const ocf = last4.reduce((a, q) => a + (typeof q.ocf === 'number' ? q.ocf : 0), 0);
        const capex = Math.abs(last4.reduce((a, q) => a + (typeof q.capex === 'number' ? q.capex : 0), 0));
        const rev = last4.reduce((a, q) => a + (typeof q.rev === 'number' ? q.rev : 0), 0);
        const ocfStr = ni > 0 ? `${Math.round((ocf / ni) * 100)}%` : ocf > 0 ? '正現金流' : '投入期';
        const capStr = rev > 0 ? `${((capex / rev) * 100).toFixed(1)}%` : '—';
        const inv = s.capital_backers && Array.isArray(s.capital_backers.investors) && s.capital_backers.investors[0];
        const backer = inv ? `${inv.name}（${inv.pct_label || (inv.pct ? inv.pct + '%' : '')}）` : '站內上市櫃同業';
        return `
          <tr>
            <td><strong>${s.name} (${s.id})</strong></td>
            <td style="font-size:0.76rem; color:var(--text-muted);">${s.segment_label || '智慧醫材/AI'}</td>
            <td class="mono">${formatLiveRev(qs, s.currency)}</td>
            <td class="mono">${typeof f.gross_margin === 'number' ? f.gross_margin.toFixed(1) + '%' : '—'}</td>
            <td class="mono">${typeof f.pe === 'number' ? f.pe.toFixed(1) + 'x' : '虧損'} / PB ${typeof f.pb === 'number' ? f.pb.toFixed(2) + 'x' : '—'}</td>
            <td class="mono" style="color:var(--cyan);">OCF/淨利 ${ocfStr} · CapEx ${capStr} · 殖利 ${typeof f.dividend_yield === 'number' ? f.dividend_yield.toFixed(2) + '%' : '0%'}</td>
            <td style="font-size:0.75rem; color:var(--text-muted);">${backer}</td>
          </tr>
        `;
      })
      .join('');

    return twsRow + realRows;
  }

  async function renderTwsCase() {
    const root = document.getElementById('twsCaseRoot');
    if (!root) return;

    let liveStocks = (window.__BIO_STOCKS_DATA__ && window.__BIO_STOCKS_DATA__.stocks) || [];
    try {
      const resp = await fetch('./data/stocks.json', { cache: 'no-store' });
      if (resp.ok) {
        const d = await resp.json();
        if (Array.isArray(d.stocks)) liveStocks = d.stocks;
      }
    } catch (_) {}

    // SVG Donut 1: 2025 Revenue Mix (92.23% / 5.58% / 2.19%)
    const r = 64, circ = 2 * Math.PI * r;
    const s1 = (TWS_DATA.revenueMix[0].pct / 100) * circ;
    const s2 = (TWS_DATA.revenueMix[1].pct / 100) * circ;
    const s3 = (TWS_DATA.revenueMix[2].pct / 100) * circ;

    // SVG Donut 2: Domestic vs Overseas Region Split (Taiwan Sovereign AI ~94% / Cross-border & Tech Partners ~6%)
    const r2 = 58, c2 = 2 * Math.PI * r2;
    const domSeg = 0.94 * c2;
    const ovSeg = 0.06 * c2;

    root.innerHTML = `
      <div class="tws-wrap">
        <!-- 使用前請留意（置頂明確揭露） -->
        <div class="tws-notice-banner" role="note" aria-label="使用前請留意事項">
          <div class="tws-notice-icon" aria-hidden="true">⚠️</div>
          <div>
            <div class="tws-notice-title">使用前請留意（標的範圍・資本額口徑・報導與分析界線）</div>
            <ul class="tws-notice-list">
              <li><strong>不在網站 52 檔追蹤標的內：</strong>台智雲 (7735) 為<strong>興櫃公司</strong>（2026 年 5 月底登錄興櫃），<strong>未列入 BIO·PULSE 的 52 檔追蹤標的（51 檔個股＋^NBI）</strong>，故本站無其即時行情或自動財報，本專題亦<strong>不提供任何買賣評等或目標價</strong>。</li>
              <li><strong>資本額口徑：</strong>公司檔案採用實收資本額 <strong>4 億 3,331 萬元</strong>（截至 2026 年 4 月底，華碩集團合計持股 74.18%）。</li>
              <li><strong>報導與分析明確區隔：</strong>基本事實整理自<strong>${TWS_DATA.sourceCitation}</strong>；以下「同業比較、剪刀差／匯率、護城河、影響因子、EPS 結構、內外銷與延伸觀察」均屬<strong>延伸分析視角，非原始報導內容</strong>。</li>
            </ul>
          </div>
        </div>

        <!-- 1. 公司檔案 Hero Card -->
        <div class="card">
          <div class="tws-hero-head">
            <div>
              <div class="tws-badge-row">
                <span class="tws-pill">🧠 專題個案研究</span>
                <span class="tws-pill amber">🌱 興櫃公司 7735（未列入站內行情標的）</span>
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
                  <circle cx="90" cy="90" r="${r}" fill="none" stroke="#0284c7" stroke-width="24"
                    stroke-dasharray="${s1.toFixed(1)} ${circ.toFixed(1)}" transform="rotate(-90 90 90)" />
                  <circle cx="90" cy="90" r="${r}" fill="none" stroke="#4f46e5" stroke-width="24"
                    stroke-dasharray="${s2.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-s1).toFixed(1)}" transform="rotate(-90 90 90)" />
                  <circle cx="90" cy="90" r="${r}" fill="none" stroke="#059669" stroke-width="24"
                    stroke-dasharray="${s3.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-(s1 + s2)).toFixed(1)}" transform="rotate(-90 90 90)" />
                  <text x="90" y="83" text-anchor="middle" font-size="11" fill="#475569">算力基建占比</text>
                  <text x="90" y="105" text-anchor="middle" font-size="21" font-weight="800" font-family="JetBrains Mono, monospace" fill="#0284c7">92.23%</text>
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
                <div class="tws-feature-head"><span class="tws-pill">${c.tag}</span></div>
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

        <!-- ==================== 以下為補齊之深度基本面分析模組（延伸分析視角） ==================== -->

        <!-- 5. 台智雲 × 醫療 AI／醫材同業比較矩陣 -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">🎯 同業比較矩陣：台智雲 (7735) vs 站內智慧醫療／醫材同業（五維雷達・商業四象限・現金流對照）</div>
            <span class="tws-pill indigo">📝 延伸分析・同業數據即時串接站內 stocks.json</span>
          </div>

          <div class="tws-grid-2" style="margin-bottom:14px;">
            <div class="ba-chart-box" style="text-align:center;">
              <div style="font-size:0.82rem; font-weight:800; margin-bottom:4px;">商業結構五維雷達：台智雲 (7735) vs 純醫療 AI 同業</div>
              ${buildTwsRadarSvg()}
              <div style="display:flex; justify-content:center; gap:14px; font-size:0.74rem; color:var(--text-muted);">
                <span><span class="ba-dot" style="background:#38bdf8"></span> 台智雲 (強在算力基建與爆發力)</span>
                <span><span class="ba-dot" style="background:#a78bfa"></span> 純醫療 AI/醫材平均</span>
              </div>
            </div>

            <div class="ba-chart-box">
              <div style="font-size:0.82rem; font-weight:800; margin-bottom:6px; text-align:center;">商業模式四象限：專案基建 vs 經常性醫療營收純度</div>
              ${buildTwsQuadrantSvg()}
              <div style="font-size:0.73rem; color:var(--text-muted); margin-top:4px; text-align:center;">一眼看清台智雲「92.23% 算力基建」與長佳智能、明基醫、保瑞的賽道位置差異</div>
            </div>
          </div>

          <div style="font-size:0.82rem; font-weight:800; margin-bottom:8px;">同賽道真實財務與現金流對照表（台智雲採公開專題口徑；站內同業採 BIO·PULSE 真實近四季財報）</div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>公司 / 代號</th>
                  <th>賽道定位</th>
                  <th>年度 / TTM 營收</th>
                  <th>毛利率 / 狀態</th>
                  <th>估值 (PE / PB)</th>
                  <th>現金流 (OCF÷淨利・CapEx・殖利率)</th>
                  <th>主要金主型態</th>
                </tr>
              </thead>
              <tbody>${buildLivePeerRows(liveStocks)}</tbody>
            </table>
          </div>
        </div>

        <!-- 6. 剪刀差、匯率 KPI 與現金流體質（台智雲專屬） -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">✂️ 剪刀差、匯率 KPI 與現金流體檢（台智雲專屬結構）</div>
            <span class="tws-pill amber">GPU 美元採購 × 新台幣標案 × 現金流觀察</span>
          </div>

          <div class="tws-grid-2">
            <div class="tws-feature-card">
              <div class="tws-feature-head">
                <div class="tws-feature-title">✂️ GPU／伺服器成本傳導至毛利率時間差</div>
                <span class="tws-pill">約 1 ~ 2 季（專案招標期）</span>
              </div>
              <div class="tws-feature-desc">
                大型算力中心標案（如 24.05 億元國網中心案）多採固定預算招標，簽約到交機驗收歷經 1~2 季以上；若上游 NVIDIA GPU、高速網路或液冷機櫃報價變動，將直接影響專案毛利。台智雲靠<strong>華碩集團採購規模</strong>與<strong>長期租約承接</strong>（如當年台灣杉二號模式）控管前期風險。
              </div>
            </div>

            <div class="tws-feature-card">
              <div class="tws-feature-head">
                <div class="tws-feature-title">💱 USD/TWD 匯率敏感度</div>
                <span class="tws-pill amber">美元採購 / 台幣收款</span>
              </div>
              <div class="tws-feature-desc">
                高階 GPU 與 AI 伺服器關鍵料件多以<strong>美元計價進口</strong>，而台灣國網中心、醫院與本土企業客戶以<strong>新台幣結算</strong>為主。美元急升將墊高硬體進口成本，考驗專案報價預留緩衝與母公司外匯避險能力；台幣升值反而對設備採購毛利較有利。
              </div>
            </div>

            <div class="tws-feature-card">
              <div class="tws-feature-head">
                <div class="tws-feature-title">🎯 台智雲專屬四大追蹤 KPI</div>
                <span class="tws-pill indigo">商業化驗證指標</span>
              </div>
              <div class="tws-feature-desc">
                ① <strong>企業模型 Token 處理用量</strong>（吳漢章指出的日常業務化訊號）；② <strong>算力加值 (5.58%) ＋ 算力調度 (2.19%)</strong> 合計占比能否突破雙位數；③ <strong>醫院 HIS/FHIR 接入院區數</strong>；④ <strong>藥事 AI Agent 藥局數</strong>（由首批逾 50 家走向連鎖體系自費擴散）。
              </div>
            </div>

            <div class="tws-feature-card">
              <div class="tws-feature-head">
                <div class="tws-feature-title">💰 現金流品質觀察（OCF ÷ 淨利・CapEx・配息率）</div>
                <span class="tws-pill rose">轉上市必查三大指標</span>
              </div>
              <div class="tws-feature-desc">
                台智雲 2025 年甫轉虧為盈、尚未進入穩定高配息階段（實收資本額 4.33 億元）。因大型算力標案在驗收前常需先墊付硬體採購與營運資金，未來公開說明書與轉上市審查期間，建議重點檢視：<strong>OCF ÷ 淨利是否穩定大於 100%</strong>、<strong>CapEx 資本支出與設備租賃結構</strong>，以及是否需辦理現增補充營運資金。
              </div>
            </div>
          </div>

          <!-- 台智雲互動敏感度試算器 -->
          <div class="ba-sim-box">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
              <div>
                <div class="mono" style="font-size:0.72rem; color:var(--cyan); font-weight:800;">TWS COMPUTE MARGIN &amp; MIX SIMULATOR</div>
                <div style="font-size:0.9rem; font-weight:800; color:var(--text-main); margin-top:2px;">互動試算：GPU 美元匯率 × 加值/調度營收占比爬坡 對台智雲結構毛利之影響</div>
              </div>
              <button type="button" id="twsResetSim" class="ba-chip">↺ 重置 2025 基準</button>
            </div>
            <div class="ba-slider-grid">
              <div class="ba-slider-item">
                <label for="twsSlUsd"><span>USD/TWD 進口匯率</span><strong id="twsValUsd">32.65</strong></label>
                <input type="range" id="twsSlUsd" min="30.0" max="34.5" step="0.1" value="32.65" />
              </div>
              <div class="ba-slider-item">
                <label for="twsSlVal"><span>算力加值占比 (基準 5.58%)</span><strong id="twsValVal">5.6%</strong></label>
                <input type="range" id="twsSlVal" min="5" max="30" step="1" value="6" />
              </div>
              <div class="ba-slider-item">
                <label for="twsSlOrch"><span>算力調度占比 (基準 2.19%)</span><strong id="twsValOrch">2.2%</strong></label>
                <input type="range" id="twsSlOrch" min="2" max="20" step="1" value="2" />
              </div>
            </div>
            <div class="ba-sim-out" id="twsSimOut"></div>
          </div>
        </div>

        <!-- 7. 三大護城河指標 & 六大股價／估值變動影響因子 -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">🛡️ 台智雲三大護城河指標</div>
            <span class="tws-pill">國家級實績 ・ 華碩全棧生態 ・ 主權 AI 醫療合規</span>
          </div>
          <div class="tws-grid-3">
            ${TWS_DATA.moats
              .map(
                (m, i) => `
              <article class="tws-feature-card" style="border-top:3px solid ${['#0284c7', '#818cf8', '#00d084'][i]};">
                <div class="tws-feature-title">0${i + 1}. ${m.title}</div>
                <div class="tws-feature-desc">${m.desc}</div>
              </article>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div class="card-title">⚡ 台智雲六大股價／估值變動影響因子</div>
            <span class="tws-pill indigo">📝 延伸分析・追蹤轉上市與商轉催化劑</span>
          </div>
          <div class="tws-grid-3">
            ${TWS_DATA.priceDrivers
              .map(
                (d) => `
              <article class="tws-feature-card">
                <div class="tws-feature-head">
                  <div class="tws-feature-title">${d.icon} ${d.title}</div>
                  <span class="tws-pill amber">${d.horizon}</span>
                </div>
                <div style="font-size:0.74rem; color:var(--cyan); font-weight:700;">影響面向：${d.impact}</div>
                <div class="tws-feature-desc">${d.desc}</div>
              </article>
            `
              )
              .join('')}
          </div>
        </div>

        <!-- 8. EPS／獲利來源組成對比 & 內外銷與海外布局 -->
        <div class="tws-grid-2">
          <div class="card">
            <div class="card-header">
              <div class="card-title">🧩 獲利／EPS 來源組成結構（營收純度檢驗）</div>
              <span class="tws-pill amber">算力基建 92.23% 主導</span>
            </div>
            <div class="ba-chart-box">
              <div style="font-size:0.82rem; font-weight:800;">台智雲 (7735) 2025 營收與獲利來源拆解（全年 25.83 億・轉虧為盈）</div>
              <div class="ba-eps-stack" role="img" aria-label="台智雲營收與獲利結構堆疊條">
                <div class="ba-eps-seg" style="width:92.23%; background:#0284c7;">算力基建 92.23%</div>
                <div class="ba-eps-seg" style="width:5.58%; background:#7c3aed;" title="算力加值 5.58%"></div>
                <div class="ba-eps-seg" style="width:2.19%; background:#059669;" title="算力調度 2.19%"></div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:10px; font-size:0.74rem; color:var(--text-muted); margin-bottom:8px;">
                <span><span class="ba-dot" style="background:#0284c7"></span> 算力基建 92.23%（主力獲利）</span>
                <span><span class="ba-dot" style="background:#7c3aed"></span> 算力加值 5.58%（含 FFM/AFS）</span>
                <span><span class="ba-dot" style="background:#059669"></span> 算力調度 2.19%（友智雲等）</span>
              </div>
              <p style="font-size:0.8rem; color:var(--text-main); line-height:1.6; margin:0;">
                💡 <strong>EPS 純度提醒：</strong>醫療 AI（醫院推論雲與首批逾 50 家藥局）屬早期示範與公益支持階段，目前真正支撐台智雲轉虧為盈的是<strong>大型算力基建本業</strong>；相較站內純醫材／新藥股，估值更應留意專案毛利率與加值軟體占比是否提升。
              </p>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <div class="card-title">🌍 內外銷與海外／生態布局</div>
              <span class="tws-pill cyan">台灣境內主權 AI 為主體</span>
            </div>
            <div class="tws-rev-layout">
              <div class="tws-donut-wrap">
                <svg viewBox="0 0 180 180" width="160" height="160" role="img" aria-label="台智雲內外銷區域分布示意圖">
                  <circle cx="90" cy="90" r="${r2}" fill="none" stroke="#0284c7" stroke-width="22" stroke-dasharray="${domSeg.toFixed(1)} ${c2.toFixed(1)}" transform="rotate(-90 90 90)" />
                  <circle cx="90" cy="90" r="${r2}" fill="none" stroke="#7c3aed" stroke-width="22" stroke-dasharray="${ovSeg.toFixed(1)} ${c2.toFixed(1)}" stroke-dashoffset="${(-domSeg).toFixed(1)}" transform="rotate(-90 90 90)" />
                  <text x="90" y="84" text-anchor="middle" font-size="10.5" fill="#475569">台灣境內主權</text>
                  <text x="90" y="105" text-anchor="middle" font-size="20" font-weight="800" font-family="JetBrains Mono, monospace" fill="#0284c7">核心主力</text>
                </svg>
              </div>
              <div style="display:flex; flex-direction:column; gap:8px;">
                <div class="tws-feature-meta"><strong>🇹🇼 台灣境內為主：</strong>聚焦台灣國網中心、政府機構、醫學中心（HIS/FHIR）與在地社區藥局，深耕繁體中文主權 AI 與資料不出境剛需。</div>
                <div class="tws-feature-meta" style="border-color:#a5b4fc; background:#eef2ff; color:#4338ca;"><strong>🌐 國際科技結盟：</strong>技術與公益合作串聯 <strong>NVIDIA</strong>（國衛一號算力）與 <strong>高通 Qualcomm</strong>（藥事 AI Agent 邊緣運算），未來具隨華碩集團跨足海外區域主權雲之潛力。</div>
              </div>
            </div>
          </div>
        </div>

        <!-- 9. 延伸觀察（明確標示為分析視角、非報導內容） -->
        <div class="tws-analysis-card">
          <div class="card-header" style="margin-bottom:10px;">
            <div class="card-title">🔍 延伸觀察與產業解讀（編者研究分析視角）</div>
            <span class="tws-pill indigo">📝 延伸分析・非原始報導內容</span>
          </div>
          <div class="tws-analysis-callout">
            📌 <strong>內容屬性標明：</strong>本區塊（含上述同業定位、剪刀差試算與護城河架構）為講義與投影片補充之<strong>延伸觀察分析，非原始報導內容</strong>；原始事實整理自 ${TWS_DATA.sourceCitation}。本專題不對興櫃標的提供任何買賣評等或投資建議。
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

    // Bind TWS Margin & Mix Simulator
    const runTwsSim = () => {
      const usd = Number(document.getElementById('twsSlUsd').value);
      const valPct = Number(document.getElementById('twsSlVal').value);
      const orchPct = Number(document.getElementById('twsSlOrch').value);
      const infraPct = Math.max(0, 100 - valPct - orchPct);
      const dUsd = Number((usd - 32.65).toFixed(2));

      document.getElementById('twsValUsd').textContent = `${usd.toFixed(2)} (${dUsd >= 0 ? '+' : ''}${dUsd})`;
      document.getElementById('twsValVal').textContent = `${valPct}%`;
      document.getElementById('twsValOrch').textContent = `${orchPct}%`;

      // Illustrative structural gross-margin shift relative to 2025 mix (92.23 / 5.58 / 2.19)
      const baseMixBoost = (valPct - 6) * 0.35 + (orchPct - 2) * 0.45;
      const fxShift = -dUsd * (infraPct / 100) * 0.45;
      const net = Number((baseMixBoost + fxShift).toFixed(2));
      const color = net > 0.5 ? 'var(--up)' : net < -0.5 ? 'var(--down)' : 'var(--amber)';

      document.getElementById('twsSimOut').innerHTML = `
        <strong style="color:${color};">結構敏感度試算：預估綜合毛利率相對 2025 基準變動 ${net >= 0 ? '+' : ''}${net} 個百分點</strong><br>
        模擬組合 ➔ 算力基建 <code class="mono">${infraPct}%</code> ｜ 算力加值 <code class="mono">${valPct}%</code> ｜ 算力調度 <code class="mono">${orchPct}%</code>；
        高毛利軟體／調度拉升貢獻 <code class="mono">${baseMixBoost >= 0 ? '+' : ''}${baseMixBoost.toFixed(2)}%</code>，美元進口採購匯率影響 <code class="mono">${fxShift >= 0 ? '+' : ''}${fxShift.toFixed(2)}%</code>（教學示意模型，非財務預測）。
      `;
    };

    ['twsSlUsd', 'twsSlVal', 'twsSlOrch'].forEach((id) => {
      document.getElementById(id).addEventListener('input', runTwsSim);
    });
    document.getElementById('twsResetSim').addEventListener('click', () => {
      document.getElementById('twsSlUsd').value = 32.65;
      document.getElementById('twsSlVal').value = 6;
      document.getElementById('twsSlOrch').value = 2;
      runTwsSim();
    });
    runTwsSim();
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
