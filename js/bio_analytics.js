/**
 * BIO·PULSE 深度基本面與同業分析引擎 (v2.0)
 * 直接串接站內每日自動更新之 45 檔生技真實行情、歷史日收盤價 (history)、季度財報 (financials.quarters)、
 * 上市櫃金主轉投資 (capital_backers) 與美日合作 MOU (intl_coop)！
 * 涵蓋：
 *  1. 同業比較矩陣（次族群五力雷達、真實日價多檔累計報酬走勢、全產業估值四象限、同賽道排名表）
 *  2. 剪刀差與匯率 KPI（原料藥 API/耗材傳導毛利時間差、USD/JPY 雙匯率敏感度、次族群專屬 KPI、OCF÷淨利／CapEx／配息率 ＋ 互動試算）
 *  3. 三大護城河指標 ＋ 六大股價變動影響因子
 *  4. EPS 組成與含金量對比 ＋ 內外銷與海外布局（SVG 區域圓餅圖與跨境風險）
 */
(function () {
  const COMPARE_COLORS = ['#0284c7', '#dc2626', '#059669', '#7c3aed'];
  const BASE_FX = { usd: 32.65, jpy: 0.214 };

  const SEGMENT_META = {
    cdmo_bio: {
      label: 'CDMO 生物藥代工',
      color: '#0284c7',
      lag: '約 1.5 ~ 2 季（無菌針劑／生物反應器耗材與美歐代工合約報價調整）',
      passThrough: '高門檻 FDA/EMA 查廠認證使 CDMO 具備長約轉嫁力，獲利關鍵在產能利用率爬坡與美國《生物安全法》轉單。',
      fxUsd: '北美代工與美國學名藥銷售高度美元計價，美元升值直接推升營收與毛利。',
      fxJpy: '日圓影響偏低；但日本生物相似藥與代工聯盟（如台康/保瑞）持續擴展。',
      kpiTitle: 'GMP 廠產能利用率 × 美國商業化批次訂單能見度',
      epsSplit: { core: 74, licensing: 10, fxInvest: 10, oneOff: 6, note: '以商業化代工與美國藥品銷售本業為主，併購廠區初期會出現一次性整合費用或折舊。' },
      region: { us: 64, jpEu: 16, twAsia: 20, note: '北美為全球最大生物藥委託製造與藥品市場，已透過併購美國廠區實現當地製造避開關稅。' }
    },
    new_drug_hub: {
      label: '新藥研發核心',
      color: '#7c3aed',
      lag: '不適用傳統原物料剪刀差（毛利率高達 80%~90%，核心成本在臨床三期 R&D 與藥證推廣）',
      passThrough: '專利新藥與孤兒藥具極強定價權，毛利率常逾 80%；獲利爆發取決於美國保險給付滲透與里程碑授權金入帳。',
      fxUsd: '海外授權簽約金、里程碑金與美國新藥銷售均以美元計價，具顯著正向美元曝險。',
      fxJpy: '日本 PMDA 藥證授權與銷售分潤受日圓匯率折算影響。',
      kpiTitle: 'FDA / PMDA 臨床解盲進度 × 商業化病患處方數 (TRx)',
      epsSplit: { core: 48, licensing: 36, fxInvest: 8, oneOff: 8, note: '新藥股獲利常見「常態藥品銷售＋階段性里程碑授權金」並存，解讀 EPS 須區分經常性銷量與一次性簽約金。' },
      region: { us: 58, jpEu: 24, twAsia: 18, note: '鎖定美國 FDA（全球逾半新藥產值）與日本 PMDA／歐洲 EMA 國際授權出海。' }
    },
    specialty_api: {
      label: '特殊學名藥・原料藥・通路',
      color: '#059669',
      lag: '約 1 ~ 2 季（上游原料藥 API 與化學中間體報價 ➔ 傳導至製劑／保健品毛利率）',
      passThrough: '高門檻癌症／中樞神經特殊學名藥與自有保健／藥局通路轉嫁力強，一般學名藥則受台灣健保藥價砍價牽制。',
      fxUsd: '原料藥出口與美國特殊學名藥（如美時血癌藥）高度受美元計價牽動；進口保健原料則為美元成本。',
      fxJpy: '日本學名藥／API 客戶與日系藥妝進口採購連動日圓匯率。',
      kpiTitle: '高毛利困難學名藥占比 × 藥局門市展店／同店成長',
      epsSplit: { core: 80, licensing: 6, fxInvest: 10, oneOff: 4, note: '商業化營收與營業現金流最扎實，是生技族群中本業 EPS 純度最高、配息最穩定的族群。' },
      region: { us: 42, jpEu: 16, twAsia: 42, note: '兼顧台灣內需藥局／保健剛需與美歐高毛利特殊學名藥／原料藥外銷。' }
    },
    medtech_ai: {
      label: '智慧醫材與 AI 醫療',
      color: '#d97706',
      lag: '約 1 ~ 1.5 季（精密金屬／光學與醫療電子零組件成本傳導至醫材毛利）',
      passThrough: '取得美國 FDA 510(k)／PMA 認證之高階微創與人工關節醫材毛利率常逾 60%~75%，具高定價壁壘。',
      fxUsd: '歐美外銷占比高（如聯合骨科、益安授權），美元走強有利毛利率與外幣資產評價。',
      fxJpy: '日本高齡化醫材與再生醫療市場為亞洲重要成長基地。',
      kpiTitle: 'FDA 510(k) 醫材取證數 × 歐美醫院採用率與授權進度',
      epsSplit: { core: 66, licensing: 18, fxInvest: 10, oneOff: 6, note: '成熟骨科／醫院醫材以本業穩健獲利為主；創新微創醫材則高度連動美系大廠併購或授權金。' },
      region: { us: 46, jpEu: 24, twAsia: 30, note: '以歐美與日本高齡化醫療市場為主要高毛利成長引擎，台灣醫院為臨床驗證起點。' }
    },
    holding_vc: {
      label: '生技金主與控股集團',
      color: '#db2777',
      lag: '複合型態（集團本業製藥毛利穩定，但帳面淨利高度受轉投資生技股公允價值評價波動影響）',
      passThrough: '東洋等製藥母艦本業現金流極穩；晟德、鑽石投資等生技投控則須區分本業與處分／評價損益。',
      fxUsd: '旗下轉投資海外臨床與美日授權分潤受美元與日圓匯率雙向影響。',
      fxJpy: '與日本藥廠合資或代理引進原研藥受日圓採購成本影響（日圓貶值降低進貨成本）。',
      kpiTitle: '旗下金雞母 IPO 進度 × 投資組合淨值 (NAV) 折溢價',
      epsSplit: { core: 42, licensing: 12, fxInvest: 30, oneOff: 16, note: '重要提醒：生技投控帳面 EPS 常含金融資產評價與處分收益，分析時應並看營業利益與股利配發能力！' },
      region: { us: 24, jpEu: 16, twAsia: 60, note: '以台灣為投資與藥品代理基地，透過旗下金雞母公司跨足美日歐新藥與 CDMO 市場。' }
    },
    us_biotech: {
      label: '美股生技巨頭',
      color: '#2563eb',
      lag: '極低原料敏感度（毛利率 75%~85%，核心決定因素為全球專利獨佔與 GLP-1/單抗產能擴張）',
      passThrough: '掌握全球首創重磅藥（如禮來減重藥 GLP-1、再生元眼科藥），具極強議價力，惟須面對美國 IRA 藥價談判。',
      fxUsd: '美元本位巨頭，海外歐日營收換算受美元強弱影響。',
      fxJpy: '日本為全球前三大醫藥市場，日圓走弱微幅壓抑日本區美元換算營收。',
      kpiTitle: '重磅藥物全球市佔 × 新適應症臨床三期管線數',
      epsSplit: { core: 88, licensing: 6, fxInvest: 4, oneOff: 2, note: '全球頂尖藥廠獲利純度極高，以龐大商業化藥品現金流支撐百億美元級研發與併購。' },
      region: { us: 68, jpEu: 22, twAsia: 10, note: '美國本土市場貢獻約三分之二營收與最高藥價利潤，歐洲與日本為次要核心。' }
    },
    jp_pharma: {
      label: '日本藥廠聯盟',
      color: '#e11d48',
      lag: '低原料敏感度（毛利率 65%~75%，核心在 ADC 抗體偶聯藥物等次世代技術授權出海）',
      passThrough: '第一三共 ADC（Enhertu）與中外製藥（羅氏體系）憑藉全球重磅新藥享有極高授權與銷售毛利。',
      fxUsd: '美國銷售與阿斯特捷利康／默沙東美元授權分潤占比高，日圓貶值大幅推升日幣計價 EPS！',
      fxJpy: '日圓偏弱對日本跨國藥廠海外營收換算屬顯著順風（日本國內藥價則受政府定期調降）。',
      kpiTitle: 'ADC / 雙抗全球銷售額 × 跨國藥廠合作里程碑金',
      epsSplit: { core: 76, licensing: 16, fxInvest: 6, oneOff: 2, note: '結合日本穩健藥品銷售與歐美跨國大藥廠高額分潤，為台灣生技股極佳的國際合作與估值對標。' },
      region: { us: 48, jpEu: 38, twAsia: 14, note: '成功擺脫日本國內藥價壓力，近半營收已來自美國與歐洲重磅新藥市場。' }
    },
    esb_biotech: {
      label: '興櫃新藥與潛力生技',
      color: '#0d9488',
      lag: '處於臨床研發或商轉早期，尚未進入常態毛利剪刀差階段；關鍵在現金跑道 (Cash Runway)',
      passThrough: '早期創新藥一旦取得孤兒藥資格或完成跨國授權，價值將呈現非線性重估；反之則承受臨床失敗風險。',
      fxUsd: '多國多中心臨床試驗 (MRCT) 委外 CRO 費用以美元計價，美元升值增加研發支出。',
      fxJpy: '部分再生醫療／細胞治療積極對接日本《再生醫療法》快速審查通道。',
      kpiTitle: '帳上現金跑道 (年) × 臨床二/三期解盲與對外授權進度',
      epsSplit: { core: 20, licensing: 35, fxInvest: 10, oneOff: 35, note: '興櫃研發型生技多數仍處虧損投入期，觀察重點非傳統本益比，而是淨值比 (P/B)、現金跑道與授權里程碑。' },
      region: { us: 50, jpEu: 25, twAsia: 25, note: '研發於台灣起步，目標市場均直指美國 FDA 與日本 PMDA 國際授權。' }
    }
  };

  // 針對重點龍頭股之客製化精準覆寫（區域比重與 EPS 純度）
  const STOCK_OVERRIDES = {
    '6472': {
      region: { us: 78, jpEu: 12, twAsia: 10, note: '保瑞透過併購安成、USL 與北美無菌針劑／大分子廠，近八成營收來自美國市場，直接受惠美國本土製造與《生物安全法》轉單。' },
      epsSplit: { core: 82, licensing: 4, fxInvest: 8, oneOff: 6, note: 'CDMO 商業化代工＋美國特殊學名藥雙引擎本業獲利紮實，須持續追蹤併購新廠整合毛利爬坡。' }
    },
    '6446': {
      region: { us: 72, jpEu: 18, twAsia: 10, note: '藥華藥血癌新藥 BESREMi 在美國商業化高速放量並進軍日本與歐洲，美國為最核心成長引擎。' },
      epsSplit: { core: 84, licensing: 6, fxInvest: 8, oneOff: 2, note: '已成功跨越研發燒錢期進入高毛利 (>85%) 商業化規模獲利階段，本業 EPS 含金量極高！' }
    },
    '1795': {
      region: { us: 56, jpEu: 12, twAsia: 32, note: '美時血癌重磅學名藥 Lenalidomide 暢銷美國，搭配東南亞與韓國品牌藥雙軸布局。' },
      epsSplit: { core: 85, licensing: 5, fxInvest: 7, oneOff: 3, note: '高毛利困難學名藥貢獻絕大部分本業獲利，營業現金流充沛。' }
    },
    '4105': {
      region: { us: 16, jpEu: 14, twAsia: 70, note: '台灣東洋深耕台灣癌症與重症微脂體針劑市場，並透過海外授權拓展美歐日利基通路。' },
      epsSplit: { core: 78, licensing: 8, fxInvest: 10, oneOff: 4, note: '高毛利微脂體針劑＋代理國際大廠疫苗／新藥，本業獲利與高配息紀錄穩居台股生技前段。' }
    },
    '6469': {
      region: { us: 0, jpEu: 2, twAsia: 98, note: '大樹藥局 98% 為台灣本土連鎖藥局與婦嬰保健內需通路，完全不受美國關稅影響。' },
      epsSplit: { core: 92, licensing: 0, fxInvest: 4, oneOff: 4, note: '純正台灣醫療零售內需本業獲利，營運現金流穩健且受高齡化剛需支撐。' }
    },
    '1707': {
      region: { us: 4, jpEu: 4, twAsia: 92, note: '葡萄王涵蓋台灣葡眾直銷、自有品牌保健飲品與上海葡萄王代工，以台灣及亞洲內需為主。' },
      epsSplit: { core: 88, licensing: 0, fxInvest: 8, oneOff: 4, note: '益生菌與樟芝發酵本業毛利率高達 80% 級，現金流與長年配息穩定度居生技股標竿。' }
    },
    '4129': {
      region: { us: 42, jpEu: 36, twAsia: 22, note: '聯合骨科人工關節成功打入美國、歐洲與日本骨科醫院體系，歐美外銷占比近八成！' },
      epsSplit: { core: 86, licensing: 2, fxInvest: 10, oneOff: 2, note: '全球少數從鑄造到塗層一條龍垂直整合之人工關節醫材廠，本業毛利率逾 70%。' }
    }
  };

  const BIO_PRICE_DRIVERS = [
    {
      icon: '🧪',
      title: 'FDA / PMDA 臨床解盲、藥證與查廠認證',
      impact: '新藥 / CDMO / 高階醫材',
      horizon: '重大事件催化',
      desc: '三期臨床數據解盲、FDA BLA/NDA 藥證核准或工廠無缺失查廠（PAI），往往引發非線性估值重估；反之延遲補件（CRL）則帶來劇烈回檔。'
    },
    {
      icon: '🏭',
      title: '美國《生物安全法》與全球 CDMO 供應鏈重組',
      impact: '保瑞 / 台康 / 永昕 / 泰福',
      horizon: '中長線結構紅利',
      desc: '歐美藥廠分散中國 CDMO 依賴，具備 FDA 認證與北美廠區（或大金主資金後盾）的台灣 CDMO 廠迎來長線轉單機會。'
    },
    {
      icon: '💱',
      title: 'USD/TWD 與 JPY/TWD 雙匯率剪刀差',
      impact: '美日出海藥廠 / 原料藥 / 醫材',
      horizon: '即時 ~ 1.5 季',
      desc: '美國新藥銷售、CDMO 代工與授權金多以美元入帳；日本授權分潤與原研藥採購則連動日圓，匯率同時影響營收毛利與帳面匯兌損益。'
    },
    {
      icon: '🏛️',
      title: '美國 IRA 藥價談判、醫藥關稅與台灣健保砍價',
      impact: '學名藥 / 品牌藥 / 跨國藥廠',
      horizon: '年度政策變數',
      desc: '美國推動醫藥本土製造關稅與 IRA 藥價上限，台灣則每年檢討健保藥價，逼迫藥廠轉向高門檻孤兒藥、微脂體與北美自有廠區。'
    },
    {
      icon: '🏦',
      title: '上市櫃金主籌碼、私募增資與股權稀釋',
      impact: '研發期新藥 / 興櫃生技',
      horizon: '籌碼與資本事件',
      desc: '大型 ICT／傳產金主（鴻海、統一、華碩、潤泰、富邦）策略入股提供資金與信譽背書；但研發期頻繁現增亦會短期稀釋每股淨值與 EPS。'
    },
    {
      icon: '⏳',
      title: '重磅藥專利懸崖（Patent Cliff）與授權競合',
      impact: '特殊學名藥 / 生物相似藥 / 原研藥',
      horizon: '跨年度產業週期',
      desc: '2026–2030 全球數百億美元重磅生物藥專利到期，為台康、美時、保瑞等生物相似藥與困難學名藥廠開啟龐大替代商機。'
    }
  ];

  const PRESET_COMBOS = [
    { id: 'cdmo', label: '🏭 CDMO 雙雄與大分子', codes: ['6472', '6589', '4726', '6541'] },
    { id: 'newdrug', label: '💊 新藥出海領航', codes: ['6446', '6838', '4162', '4743'] },
    { id: 'cashcow', label: '💰 高息與獲利生技王', codes: ['1795', '4105', '1707', '6469'] },
    { id: 'global', label: '🌎 美日巨頭 vs 台股龍頭', codes: ['LLY', '4568.T', '6472', '6446'] }
  ];

  let allStocks = [];
  let state = {
    activeId: '6472',
    segmentFilter: 'all',
    subtab: 'radar',
    compareIds: ['6472', '6589', '4726', '6541'],
    compareMonths: 6,
    quadXAxis: 'pe',
    quadYAxis: 'grossMargin'
  };

  function safeNum(v, fallback) {
    return typeof v === 'number' && Number.isFinite(v) ? v : fallback;
  }

  function enrichStock(raw) {
    const f = raw.fundamentals || {};
    const qs = (raw.financials && Array.isArray(raw.financials.quarters)) ? raw.financials.quarters : [];
    const last4 = qs.slice(-4);
    const sum = (k) => last4.reduce((a, q) => a + (typeof q[k] === 'number' && Number.isFinite(q[k]) ? q[k] : 0), 0);

    const ttmRev = last4.length ? sum('rev') : null;
    const ttmNi = last4.length ? sum('ni') : null;
    const ttmOcf = last4.length ? sum('ocf') : null;
    const ttmCapex = last4.length ? Math.abs(sum('capex')) : null;
    const ttmEps = last4.length ? sum('eps') : null;

    const pe = safeNum(f.pe, null);
    const pb = safeNum(f.pb, null);
    const divYield = safeNum(f.dividend_yield, 0);
    const gm = safeNum(f.gross_margin, last4.length ? safeNum(last4[last4.length - 1].gm_pct, 0) : 0);
    const revGrowth = safeNum(f.revenue_growth, 0);

    // Implied ROE (%) = (P/B ÷ P/E) * 100 when profitable
    let roe = null;
    if (pe && pe > 0 && pb && pb > 0) {
      roe = Number(Math.min(85, (pb / pe) * 100).toFixed(1));
    } else if (ttmNi !== null && ttmNi < 0) {
      roe = -12.0;
    } else {
      roe = 0;
    }

    // Implied payout ratio (%) = dividend_yield * pe (when profitable & paying dividend)
    let payout = 0;
    if (divYield > 0 && pe && pe > 0) {
      payout = Number(Math.min(110, divYield * pe).toFixed(1));
    }
    const payoutStability =
      divYield >= 3.5 ? 90 : divYield >= 2.0 ? 78 : divYield >= 0.8 ? 64 : divYield > 0 ? 48 : 16;

    // Cash flow quality: OCF ÷ Net Income (%) and CapEx ÷ Revenue (%)
    let ocfToNi = null;
    let ocfLabel = '研發投入期';
    if (ttmOcf !== null && ttmNi !== null && ttmNi > 0) {
      ocfToNi = Math.round((ttmOcf / ttmNi) * 100);
      ocfLabel = `${ocfToNi}%`;
    } else if (ttmOcf !== null && ttmOcf > 0) {
      ocfLabel = '正現金流';
    } else if (ttmOcf !== null && ttmOcf < 0) {
      ocfLabel = '研發燒錢 (負)';
    } else {
      ocfLabel = '待揭露';
    }

    let capexPct = null;
    if (ttmCapex !== null && ttmRev && ttmRev > 0) {
      capexPct = Number(Math.min(120, (ttmCapex / ttmRev) * 100).toFixed(1));
    }

    const segMeta = SEGMENT_META[raw.segment] || SEGMENT_META.new_drug_hub;
    const ov = STOCK_OVERRIDES[raw.id] || {};

    // Build dynamic 3 Moats using LIVE capital_backers + intl_coop + revenue_mix!
    const backers = Array.isArray(raw.capital_backers) ? raw.capital_backers : [];
    const backerDesc = backers.length
      ? `由 ${backers.map((b) => `${b.backer_name}(${b.pct_label || b.pct + '%'})`).join('、')} 策略入股，提供強大資金後盾、治理信譽與集團通路奧援。`
      : `核心經營團隊深耕專業領域，透過公開資本市場與策略夥伴維持長期研發與商業化投入。`;

    const usCoop = raw.intl_coop && Array.isArray(raw.intl_coop.us) ? raw.intl_coop.us : [];
    const jpCoop = raw.intl_coop && Array.isArray(raw.intl_coop.jp) ? raw.intl_coop.jp : [];
    const coopCount = usCoop.length + jpCoop.length;
    const coopDesc = coopCount
      ? `已建立 ${coopCount} 項美日國際合作／授權聯盟（如 ${[...usCoop, ...jpCoop].slice(0, 2).map((c) => c.partner).join('、')}），驗證國際法規與商業出海能力。`
      : `聚焦深耕台灣與亞太核心醫療通路，正持續推進海外 FDA/PMDA 認證與跨國授權布局。`;

    const revItems = (raw.revenue_mix && Array.isArray(raw.revenue_mix.items)) ? raw.revenue_mix.items : [];
    const prodDesc = revItems.length
      ? `${raw.revenue_mix.note || ''} 主力產品結構包含：${revItems.slice(0, 2).map((it) => `${it.name} (${it.pct}%)`).join('、')}。`
      : `${raw.tagline || segMeta.label}，聚焦高進入門檻生醫技術與法規認證護城河。`;

    return {
      raw,
      id: raw.id,
      name: raw.name,
      market: raw.market || 'TW',
      currency: raw.currency || 'TWD',
      segment: raw.segment,
      segmentLabel: raw.segment_label || segMeta.label,
      tagline: raw.tagline || '',
      close: raw.latest ? raw.latest.c : null,
      ret1d: raw.metrics ? safeNum(raw.metrics.ret_1d, 0) : 0,
      pe,
      pb,
      divYield,
      grossMargin: gm,
      roe,
      revGrowth,
      payout,
      payoutStability,
      ttmRev,
      ttmEps,
      ttmOcf,
      ttmCapex,
      ocfToNi,
      ocfLabel,
      capexPct,
      segMeta,
      epsSplit: ov.epsSplit || segMeta.epsSplit,
      region: ov.region || segMeta.region,
      moats: [
        { title: '核心產品線與法規認證壁壘', desc: prodDesc },
        { title: '美日國際授權與策略聯盟', desc: coopDesc },
        { title: '上市櫃金主與資本結構後盾', desc: backerDesc }
      ]
    };
  }

  function formatRev(val, currency) {
    if (val === null || val === undefined || !Number.isFinite(val)) return '—';
    const cur = currency === 'USD' ? 'US$' : currency === 'JPY' ? '¥' : 'NT$';
    if (currency === 'USD') {
      return val >= 1e9 ? `${cur}${(val / 1e9).toFixed(2)}B` : `${cur}${(val / 1e6).toFixed(1)}M`;
    }
    if (currency === 'JPY') {
      return `${cur}${(val / 1e8).toFixed(0)} 億`;
    }
    return `${cur}${(val / 1e8).toFixed(2)} 億`;
  }

  function getStock(id) {
    return allStocks.find((s) => s.id === id) || allStocks[0];
  }

  function computeFiveForces(s) {
    const norm = (val, min, max, invert) => {
      if (val === null || val === undefined || !Number.isFinite(val)) return 25;
      const c = Math.max(min, Math.min(max, val));
      const r = (c - min) / (max - min || 1);
      return Math.round((invert ? 1 - r : r) * 100);
    };
    const sYield = norm(s.divYield, 0, 5.5, false);
    const sGm = norm(s.grossMargin, 10, 85, false);
    const sRoe = norm(s.roe, -5, 32, false);
    const sLowPe = s.pe && s.pe > 0 ? norm(s.pe, 10, 60, true) : norm(s.pb, 1.0, 8.0, true);
    const sPayout = s.payoutStability;
    const composite = Math.round((sYield + sGm + sRoe + sLowPe + sPayout) / 5);
    return { yield: sYield, grossMargin: sGm, roe: sRoe, lowPe: sLowPe, payout: sPayout, composite };
  }

  function selectStock(id) {
    const found = getStock(id);
    if (!found) return;
    state.activeId = found.id;
    if (state.segmentFilter !== 'all' && found.segment !== state.segmentFilter) {
      state.segmentFilter = 'all';
    }
    renderAll();
  }

  function buildFocusBarHtml(prefix) {
    const s = getStock(state.activeId);
    const segKeys = Object.keys(SEGMENT_META);
    const filtered = state.segmentFilter === 'all' ? allStocks : allStocks.filter((x) => x.segment === state.segmentFilter);

    return `
      <div class="card">
        <div class="ba-focus-head">
          <div>
            <div class="ba-stock-row">
              <h2 class="ba-stock-name">${s.name}</h2>
              <span class="ba-code">${s.id}</span>
              <span class="ba-pill cyan">${s.segmentLabel}</span>
              <span class="ba-pill amber">${s.market} 市場</span>
            </div>
            <div style="font-size:0.8rem; color:var(--text-muted); margin-top:5px;">${s.tagline || s.segMeta.label}</div>
          </div>
          <div class="ba-controls">
            <select class="ba-select" data-ba-seg="${prefix}" aria-label="篩選生技次族群">
              <option value="all" ${state.segmentFilter === 'all' ? 'selected' : ''}>全部生技族群 (${allStocks.length} 檔)</option>
              ${segKeys.map((k) => `<option value="${k}" ${state.segmentFilter === k ? 'selected' : ''}>${SEGMENT_META[k].label}</option>`).join('')}
            </select>
            <select class="ba-select" data-ba-stock="${prefix}" aria-label="切換分析標的">
              ${filtered.map((st) => `<option value="${st.id}" ${st.id === s.id ? 'selected' : ''}>${st.id} ${st.name}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="ba-kpi-grid">
          <div class="ba-kpi">
            <div class="ba-kpi-lbl">最新收盤 / 單日</div>
            <div class="ba-kpi-val ${s.ret1d >= 0 ? 'up' : 'down'}">${s.close !== null ? s.close : '—'} <span style="font-size:0.78rem;">(${s.ret1d >= 0 ? '+' : ''}${s.ret1d.toFixed(2)}%)</span></div>
            <div class="ba-kpi-sub">站內每日自動更新報價</div>
          </div>
          <div class="ba-kpi">
            <div class="ba-kpi-lbl">近四季 TTM 營收</div>
            <div class="ba-kpi-val">${formatRev(s.ttmRev, s.currency)}</div>
            <div class="ba-kpi-sub">毛利率 ${s.grossMargin.toFixed(1)}%｜年增 ${s.revGrowth >= 0 ? '+' : ''}${s.revGrowth.toFixed(1)}%</div>
          </div>
          <div class="ba-kpi">
            <div class="ba-kpi-lbl">PE / PB / 推估 ROE</div>
            <div class="ba-kpi-val cyan">${s.pe ? s.pe.toFixed(1) + 'x' : '虧損'} / ${s.pb ? s.pb.toFixed(2) + 'x' : '—'}</div>
            <div class="ba-kpi-sub">推估 ROE ${s.roe !== null ? s.roe.toFixed(1) + '%' : '—'}</div>
          </div>
          <div class="ba-kpi">
            <div class="ba-kpi-lbl">營業現金流 OCF ÷ 淨利</div>
            <div class="ba-kpi-val ${s.ocfToNi !== null && s.ocfToNi >= 100 ? 'down' : 'amber'}">${s.ocfLabel}</div>
            <div class="ba-kpi-sub">TTM 營業現金流 ${formatRev(s.ttmOcf, s.currency)}</div>
          </div>
          <div class="ba-kpi">
            <div class="ba-kpi-lbl">資本支出 CapEx / 營收</div>
            <div class="ba-kpi-val">${s.capexPct !== null ? s.capexPct.toFixed(1) + '%' : '—'}</div>
            <div class="ba-kpi-sub">TTM CapEx ${formatRev(s.ttmCapex, s.currency)}</div>
          </div>
          <div class="ba-kpi">
            <div class="ba-kpi-lbl">殖利率 / 推估配息率</div>
            <div class="ba-kpi-val ${s.divYield >= 2.5 ? 'up' : ''}">${s.divYield.toFixed(2)}% / ${s.payout > 0 ? s.payout.toFixed(0) + '%' : '不配息'}</div>
            <div class="ba-kpi-sub">TTM 累計 EPS ${s.ttmEps !== null ? s.ttmEps.toFixed(2) : '—'}</div>
          </div>
        </div>
      </div>
    `;
  }

  function bindFocusBar(container) {
    container.querySelectorAll('[data-ba-seg]').forEach((sel) => {
      sel.addEventListener('change', () => {
        state.segmentFilter = sel.value;
        const list = state.segmentFilter === 'all' ? allStocks : allStocks.filter((x) => x.segment === state.segmentFilter);
        if (list.length && !list.some((x) => x.id === state.activeId)) {
          state.activeId = list[0].id;
        }
        renderAll();
      });
    });
    container.querySelectorAll('[data-ba-stock]').forEach((sel) => {
      sel.addEventListener('change', () => selectStock(sel.value));
    });
  }

  /* ==========================================================================
     TAB 1: 同業比較矩陣 ＋ 剪刀差與匯率 KPI
     ========================================================================== */
  function renderMatrixTab() {
    const root = document.getElementById('bioMatrixRoot');
    if (!root || !allStocks.length) return;
    const s = getStock(state.activeId);

    root.innerHTML = `
      <div class="ba-wrap">
        ${buildFocusBarHtml('matrix')}

        <!-- 區塊一：同業比較矩陣 -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">🎯 生技同業比較矩陣（五力雷達・真實累計報酬・全產業四象限・同賽道排名）</div>
            <span class="ba-pill cyan">即時串接全站真實財報與日收盤價</span>
          </div>

          <div class="ba-subtabs" role="tablist">
            <button type="button" class="ba-subtab ${state.subtab === 'radar' ? 'active' : ''}" data-bsub="radar">🕸️ 次族群五力雷達 &amp; 同賽道排名表</button>
            <button type="button" class="ba-subtab ${state.subtab === 'returns' ? 'active' : ''}" data-bsub="returns">📈 多檔真實累計報酬走勢</button>
            <button type="button" class="ba-subtab ${state.subtab === 'quadrant' ? 'active' : ''}" data-bsub="quadrant">💠 全產業估值四象限</button>
          </div>

          <div id="baSubRadar" style="display:${state.subtab === 'radar' ? 'block' : 'none'}"></div>
          <div id="baSubReturns" style="display:${state.subtab === 'returns' ? 'block' : 'none'}"></div>
          <div id="baSubQuadrant" style="display:${state.subtab === 'quadrant' ? 'block' : 'none'}"></div>
        </div>

        <!-- 區塊二：剪刀差與匯率 KPI ＋ 現金流品質 ＋ 互動試算 -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">✂️ 剪刀差與匯率 KPI：原料傳導時間差・雙匯率敏感度・次族群 KPI・現金流品質</div>
            <span class="ba-pill amber">USD ${BASE_FX.usd} / JPY ${BASE_FX.jpy}</span>
          </div>

          <div class="ba-grid-2">
            <div class="ba-info-card">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <h4>✂️ 原料藥 API / 耗材傳導至毛利率時間差</h4>
                <span class="ba-pill cyan">${s.segMeta.lag.split('（')[0]}</span>
              </div>
              <p><strong>傳導遞延：</strong>${s.segMeta.lag}</p>
              <p><strong>定價與轉嫁機制：</strong>${s.segMeta.passThrough}</p>
            </div>

            <div class="ba-info-card">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <h4>💱 雙匯率敏感度（USD/TWD &amp; JPY/TWD）</h4>
                <span class="ba-pill indigo">${s.segmentLabel}</span>
              </div>
              <p><strong>美元敏感度：</strong>${s.segMeta.fxUsd}</p>
              <p><strong>日圓敏感度：</strong>${s.segMeta.fxJpy}</p>
            </div>

            <div class="ba-info-card">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <h4>🎯 次族群專屬核心營運 KPI</h4>
                <span class="ba-pill amber">關鍵追蹤</span>
              </div>
              <p><strong>核心指標：</strong>${s.segMeta.kpiTitle}</p>
              <p><strong>${s.name} 現況摘要：</strong>毛利率 <code class="mono">${s.grossMargin.toFixed(1)}%</code>、營收年增 <code class="mono">${s.revGrowth >= 0 ? '+' : ''}${s.revGrowth.toFixed(1)}%</code>；${s.tagline}</p>
            </div>

            <div class="ba-info-card">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <h4>💰 現金流品質（OCF ÷ 淨利・資本支出・配息率）</h4>
                <span class="ba-pill cyan">${s.ocfToNi !== null && s.ocfToNi >= 100 ? '高含金量收現' : '研發／資本投入期'}</span>
              </div>
              <div class="ba-grid-3" style="gap:8px; margin-top:4px;">
                <div class="ba-kpi">
                  <div class="ba-kpi-lbl">OCF ÷ 淨利</div>
                  <div class="ba-kpi-val cyan">${s.ocfLabel}</div>
                </div>
                <div class="ba-kpi">
                  <div class="ba-kpi-lbl">CapEx / 營收</div>
                  <div class="ba-kpi-val">${s.capexPct !== null ? s.capexPct.toFixed(1) + '%' : '—'}</div>
                </div>
                <div class="ba-kpi">
                  <div class="ba-kpi-lbl">推估配息率</div>
                  <div class="ba-kpi-val amber">${s.payout > 0 ? s.payout.toFixed(0) + '%' : '0%'}</div>
                </div>
              </div>
              <p style="margin-top:4px;">${
                s.ocfToNi !== null && s.ocfToNi >= 100
                  ? '近四季營業現金流大於帳面淨利，代表藥品銷售／CDMO 收現品質紮實，具備支撐研發與穩定配息之底氣。'
                  : '生技新藥或擴產期企業常見研發支出或建廠 CapEx 高於當期獲利，投資人須同步檢視帳上現金與授權金入帳節奏。'
              }</p>
            </div>
          </div>

          <div class="ba-sim-box">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
              <div>
                <div class="mono" style="font-size:0.72rem; color:var(--cyan); font-weight:800;">INTERACTIVE SCISSORS &amp; FX SIMULATOR</div>
                <div style="font-size:0.92rem; font-weight:800; color:var(--text-main); margin-top:2px;">互動試算：API／臨床成本 × USD/TWD × JPY/TWD 對「${s.name}」毛利與匯兌影響</div>
              </div>
              <button type="button" id="baResetSim" class="ba-chip">↺ 重置基準情境</button>
            </div>
            <div class="ba-slider-grid">
              <div class="ba-slider-item">
                <label for="baSlApi"><span>API／臨床耗材成本變動</span><strong id="baValApi">0%</strong></label>
                <input type="range" id="baSlApi" min="-15" max="15" step="1" value="0" />
              </div>
              <div class="ba-slider-item">
                <label for="baSlUsd"><span>USD/TWD 匯率</span><strong id="baValUsd">${BASE_FX.usd}</strong></label>
                <input type="range" id="baSlUsd" min="30.0" max="34.5" step="0.1" value="${BASE_FX.usd}" />
              </div>
              <div class="ba-slider-item">
                <label for="baSlJpy"><span>JPY/TWD 匯率</span><strong id="baValJpy">${BASE_FX.jpy}</strong></label>
                <input type="range" id="baSlJpy" min="0.190" max="0.250" step="0.002" value="${BASE_FX.jpy}" />
              </div>
            </div>
            <div class="ba-sim-out" id="baSimOut"></div>
          </div>
        </div>
      </div>
    `;

    bindFocusBar(root);
    root.querySelectorAll('[data-bsub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.subtab = btn.dataset.bsub;
        renderMatrixTab();
      });
    });

    if (state.subtab === 'radar') renderRadarSub(s);
    if (state.subtab === 'returns') renderReturnsSub();
    if (state.subtab === 'quadrant') renderQuadrantSub(s);

    const runSim = () => {
      const dApi = Number(document.getElementById('baSlApi').value);
      const usd = Number(document.getElementById('baSlUsd').value);
      const jpy = Number(document.getElementById('baSlJpy').value);
      const dUsd = Number((usd - BASE_FX.usd).toFixed(2));
      const dJpyPct = Number((((jpy - BASE_FX.jpy) / BASE_FX.jpy) * 100).toFixed(1));

      document.getElementById('baValApi').textContent = `${dApi > 0 ? '+' : ''}${dApi}%`;
      document.getElementById('baValUsd').textContent = `${usd.toFixed(2)} (${dUsd >= 0 ? '+' : ''}${dUsd})`;
      document.getElementById('baValJpy').textContent = `${jpy.toFixed(3)} (${dJpyPct >= 0 ? '+' : ''}${dJpyPct}%)`;

      const usRatio = s.region.us / 100;
      const jpRatio = s.region.jpEu / 100;
      const apiSensitivity = s.segment === 'specialty_api' ? 0.24 : s.segment === 'cdmo_bio' ? 0.16 : 0.08;
      const apiEff = -dApi * apiSensitivity;
      const usdEff = s.market === 'US' ? -dUsd * 0.12 : dUsd * (usRatio * 1.45);
      const jpyEff = s.market === 'JP' ? -dJpyPct * 0.25 : dJpyPct * (jpRatio * 0.12);
      const net = Number((apiEff + usdEff + jpyEff).toFixed(2));
      const color = net > 0.35 ? 'var(--up)' : net < -0.35 ? 'var(--down)' : 'var(--amber)';
      const verdict = net > 0.35 ? '偏正向利差順風' : net < -0.35 ? '偏成本／匯兌逆風' : '多空因子大致平衡';

      document.getElementById('baSimOut').innerHTML = `
        <strong style="color:${color};">情境試算：${verdict}（預估營業利潤率敏感度變化 ${net >= 0 ? '+' : ''}${net} 個百分點）</strong><br>
        拆解 ➔ 原料／耗材剪刀差 <code class="mono">${apiEff >= 0 ? '+' : ''}${apiEff.toFixed(2)}%</code> ｜
        美元匯率（美國營收占比 ${s.region.us}%）<code class="mono">${usdEff >= 0 ? '+' : ''}${usdEff.toFixed(2)}%</code> ｜
        日圓／日歐敞口 <code class="mono">${jpyEff >= 0 ? '+' : ''}${jpyEff.toFixed(2)}%</code>
      `;
    };

    ['baSlApi', 'baSlUsd', 'baSlJpy'].forEach((id) => {
      document.getElementById(id).addEventListener('input', runSim);
    });
    document.getElementById('baResetSim').addEventListener('click', () => {
      document.getElementById('baSlApi').value = 0;
      document.getElementById('baSlUsd').value = BASE_FX.usd;
      document.getElementById('baSlJpy').value = BASE_FX.jpy;
      runSim();
    });
    runSim();
  }

  function renderRadarSub(s) {
    const el = document.getElementById('baSubRadar');
    if (!el) return;
    const peers = allStocks.filter((x) => x.segment === s.segment);
    const fMe = computeFiveForces(s);
    const avg = {
      yield: Math.round(peers.reduce((a, b) => a + computeFiveForces(b).yield, 0) / peers.length),
      grossMargin: Math.round(peers.reduce((a, b) => a + computeFiveForces(b).grossMargin, 0) / peers.length),
      roe: Math.round(peers.reduce((a, b) => a + computeFiveForces(b).roe, 0) / peers.length),
      lowPe: Math.round(peers.reduce((a, b) => a + computeFiveForces(b).lowPe, 0) / peers.length),
      payout: Math.round(peers.reduce((a, b) => a + computeFiveForces(b).payout, 0) / peers.length)
    };

    const axes = [
      { key: 'yield', label: '殖利率' },
      { key: 'grossMargin', label: '毛利率' },
      { key: 'roe', label: 'ROE' },
      { key: 'lowPe', label: '低本益比' },
      { key: 'payout', label: '配息穩定度' }
    ];

    const cx = 165, cy = 158, maxR = 102;
    const pt = (i, pct) => {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      const r = (pct / 100) * maxR;
      return [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r];
    };

    const rings = [25, 50, 75, 100]
      .map((p) => `<polygon points="${axes.map((_, i) => pt(i, p).map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="rgba(71,85,105,0.22)" stroke-width="1" stroke-dasharray="${p === 100 ? '' : '3 3'}" />`)
      .join('');
    const spokes = axes
      .map((ax, i) => {
        const [x, y] = pt(i, 100);
        const [lx, ly] = pt(i, 123);
        return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(71,85,105,0.22)" stroke-width="1" />
                <text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">${ax.label}</text>`;
      })
      .join('');

    const avgPts = axes.map((ax, i) => pt(i, avg[ax.key]).map((n) => n.toFixed(1)).join(',')).join(' ');
    const mePts = axes.map((ax, i) => pt(i, fMe[ax.key]).map((n) => n.toFixed(1)).join(',')).join(' ');
    const meDots = axes
      .map((ax, i) => {
        const [x, y] = pt(i, fMe[ax.key]);
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="#0284c7" stroke="#ffffff" stroke-width="1.5"><title>${ax.label}: ${fMe[ax.key]} 分</title></circle>`;
      })
      .join('');

    const ranked = peers.map((p) => ({ stock: p, f: computeFiveForces(p) })).sort((a, b) => b.f.composite - a.f.composite);
    const myRank = ranked.findIndex((r) => r.stock.id === s.id) + 1;
    const bestAx = axes.slice().sort((a, b) => fMe[b.key] - fMe[a.key])[0];
    const weakAx = axes.slice().sort((a, b) => fMe[a.key] - fMe[b.key])[0];

    el.innerHTML = `
      <div class="ba-radar-layout">
        <div class="ba-chart-box" style="text-align:center;">
          <div style="font-size:0.82rem; font-weight:800; color:var(--text-main); margin-bottom:6px;">${s.name} (${s.id}) vs「${s.segmentLabel}」平均</div>
          <svg viewBox="0 0 330 310" width="100%" style="max-width:320px;" role="img" aria-label="生技次族群五力雷達圖">
            ${rings}${spokes}
            <polygon points="${avgPts}" fill="rgba(71,85,105,0.16)" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3" />
            <polygon points="${mePts}" fill="rgba(2,132,199,0.22)" stroke="#0284c7" stroke-width="2.6" />
            ${meDots}
          </svg>
          <div style="display:flex; justify-content:center; gap:14px; font-size:0.75rem; color:var(--text-muted);">
            <span><span class="ba-dot" style="background:#38bdf8"></span> 焦點標的</span>
            <span><span class="ba-dot" style="background:#94a3b8"></span> 同賽道平均</span>
          </div>
        </div>

        <div>
          <div class="ba-diag-banner">
            <h4>🎯 同賽道五力與現金流診斷：${s.name}（${s.segmentLabel} 第 ${myRank} / ${ranked.length} 名，綜合 ${fMe.composite} 分）</h4>
            <p>
              最強維度為 <strong>${bestAx.label} (${fMe[bestAx.key]} 分)</strong>，相對需留意 <strong>${weakAx.label} (${fMe[weakAx.key]} 分)</strong>。
              最新毛利率 <strong class="mono">${s.grossMargin.toFixed(1)}%</strong>、殖利率 <strong class="mono">${s.divYield.toFixed(2)}%</strong>、
              OCF ÷ 淨利為 <strong class="mono">${s.ocfLabel}</strong>，資本支出占營收 <strong class="mono">${s.capexPct !== null ? s.capexPct.toFixed(1) + '%' : '—'}</strong>。
            </p>
          </div>

          <div style="font-size:0.84rem; font-weight:800; margin-bottom:8px;">同賽道排名表：${s.segmentLabel}（共 ${ranked.length} 檔，點擊任一列切換焦點）</div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>名次</th><th>標的</th><th>綜合五力</th><th>毛利率</th><th>ROE</th><th>殖利率</th><th>PE / PB</th><th>OCF÷淨利</th><th>CapEx%</th>
                </tr>
              </thead>
              <tbody>
                ${ranked.map((r, i) => `
                  <tr data-bpick="${r.stock.id}" class="${r.stock.id === s.id ? 'ba-table-row-active' : ''}" style="cursor:pointer;">
                    <td><span class="ba-rank ${i === 0 ? 'r1' : i === 1 ? 'r2' : i === 2 ? 'r3' : ''}">${i + 1}</span></td>
                    <td><strong>${r.stock.name}</strong> <span class="mono" style="font-size:0.72rem; color:var(--text-muted);">${r.stock.id}</span></td>
                    <td><div class="ba-bar-wrap"><div class="ba-bar-track"><div class="ba-bar-fill" style="width:${r.f.composite}%"></div></div><strong class="mono">${r.f.composite}</strong></div></td>
                    <td class="mono">${r.stock.grossMargin.toFixed(1)}%</td>
                    <td class="mono">${r.stock.roe.toFixed(1)}%</td>
                    <td class="mono" style="color:${r.stock.divYield >= 2.5 ? 'var(--up)' : 'inherit'}">${r.stock.divYield.toFixed(2)}%</td>
                    <td class="mono">${r.stock.pe ? r.stock.pe.toFixed(1) + 'x' : '—'} / ${r.stock.pb ? r.stock.pb.toFixed(2) + 'x' : '—'}</td>
                    <td class="mono" style="color:var(--cyan); font-weight:700;">${r.stock.ocfLabel}</td>
                    <td class="mono">${r.stock.capexPct !== null ? r.stock.capexPct.toFixed(1) + '%' : '—'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-bpick]').forEach((tr) => {
      tr.addEventListener('click', () => selectStock(tr.dataset.bpick));
    });
  }

  function renderReturnsSub() {
    const el = document.getElementById('baSubReturns');
    if (!el) return;
    const daysMap = { 3: 63, 6: 126, 12: 252 };
    const lookback = daysMap[state.compareMonths] || 126;

    // Extract REAL daily closing returns from stocks.json history!
    const seriesList = state.compareIds.map((id, idx) => {
      const st = getStock(id);
      const hist = (st.raw.history || []).filter((h) => typeof h.c === 'number' && h.c > 0);
      const sliced = hist.slice(-lookback);
      const base = sliced.length ? sliced[0].c : 1;
      // Downsample to <= 60 points for crisp SVG rendering
      const stride = Math.max(1, Math.floor(sliced.length / 55));
      const pts = [];
      for (let i = 0; i < sliced.length; i += stride) {
        pts.push({ d: sliced[i].d, v: Number((((sliced[i].c - base) / base) * 100).toFixed(2)) });
      }
      if (sliced.length && pts[pts.length - 1]?.d !== sliced[sliced.length - 1].d) {
        const last = sliced[sliced.length - 1];
        pts.push({ d: last.d, v: Number((((last.c - base) / base) * 100).toFixed(2)) });
      }
      return { stock: st, color: COMPARE_COLORS[idx % COMPARE_COLORS.length], pts };
    });

    const allVals = seriesList.flatMap((s) => s.pts.map((p) => p.v));
    const minV = allVals.length ? Math.min(-5, Math.floor(Math.min(...allVals) / 10) * 10 - 5) : -15;
    const maxV = allVals.length ? Math.max(10, Math.ceil(Math.max(...allVals) / 10) * 10 + 5) : 25;

    const W = 840, H = 300, padL = 54, padR = 78, padT = 22, padB = 34;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const yOf = (v) => padT + ((maxV - v) / (maxV - minV || 1)) * plotH;

    const step = maxV - minV > 80 ? 25 : maxV - minV > 40 ? 15 : 10;
    let grid = '';
    for (let v = Math.ceil(minV / step) * step; v <= maxV; v += step) {
      const y = yOf(v);
      grid += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="${v === 0 ? '#94a3b8' : 'rgba(71,85,105,0.16)'}" stroke-width="${v === 0 ? '1.4' : '1'}" stroke-dasharray="${v === 0 ? '4 3' : ''}" />
               <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="10.5" font-family="JetBrains Mono, monospace" fill="#475569">${v > 0 ? '+' : ''}${v}%</text>`;
    }

    const refPts = seriesList[0]?.pts || [];
    const xTicks = [0, Math.floor(refPts.length * 0.33), Math.floor(refPts.length * 0.66), refPts.length - 1]
      .filter((i, idx, arr) => i >= 0 && i < refPts.length && arr.indexOf(i) === idx)
      .map((i) => {
        const x = padL + (i / Math.max(1, refPts.length - 1)) * plotW;
        return `<text x="${x.toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono, monospace" fill="#475569">${refPts[i].d.slice(2)}</text>`;
      })
      .join('');

    const paths = seriesList
      .map((ser) => {
        if (!ser.pts.length) return '';
        const d = ser.pts
          .map((p, i) => {
            const x = padL + (i / Math.max(1, ser.pts.length - 1)) * plotW;
            return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${yOf(p.v).toFixed(1)}`;
          })
          .join(' ');
        const last = ser.pts[ser.pts.length - 1];
        const lx = padL + plotW;
        const ly = yOf(last.v);
        return `<path d="${d}" fill="none" stroke="${ser.color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
                <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="4.5" fill="${ser.color}" stroke="#ffffff" stroke-width="1.5" />
                <text x="${(lx + 7).toFixed(1)}" y="${(ly + 4).toFixed(1)}" font-size="11" font-weight="800" font-family="JetBrains Mono, monospace" fill="${ser.color}">${last.v >= 0 ? '+' : ''}${last.v.toFixed(1)}%</text>`;
      })
      .join('');

    el.innerHTML = `
      <div class="ba-row">
        <span style="font-size:0.78rem; color:var(--text-muted); font-weight:700;">一鍵預設組合：</span>
        ${PRESET_COMBOS.map((p) => `<button type="button" class="ba-chip" data-bpreset="${p.id}">${p.label}</button>`).join('')}
      </div>
      <div class="ba-row">
        <select id="baAddSel" class="ba-select">${allStocks.map((st) => `<option value="${st.id}">${st.id} ${st.name} · ${st.segmentLabel}</option>`).join('')}</select>
        <button type="button" id="baAddBtn" class="ba-chip active">+ 加入比較 (最多 4 檔)</button>
        <div style="margin-left:auto; display:flex; gap:6px;">
          ${[3, 6, 12].map((m) => `<button type="button" class="ba-chip ${state.compareMonths === m ? 'active' : ''}" data-bm="${m}">近 ${m === 12 ? '1 年' : m + ' 個月'}</button>`).join('')}
        </div>
      </div>
      <div class="ba-row">
        ${seriesList.map((ser) => `<button type="button" class="ba-chip" data-brm="${ser.stock.id}" title="點擊移除"><span class="ba-dot" style="background:${ser.color}"></span>${ser.stock.id} ${ser.stock.name}${seriesList.length > 1 ? ' ✕' : ''}</button>`).join('')}
      </div>
      <div class="ba-chart-box">
        <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="多檔生技股真實日收盤累計報酬走勢">${grid}${xTicks}${paths}</svg>
        <div style="font-size:0.72rem; color:var(--text-dim); text-align:right; margin-top:4px;">採用 BIO·PULSE 真實歷史每日收盤價，基準日歸一化至 0%（近 ${state.compareMonths} 個月）</div>
      </div>
      <div class="ba-grid-4" style="margin-top:12px;">
        ${seriesList.map((ser) => {
          const vals = ser.pts.map((p) => p.v);
          const endR = vals.length ? vals[vals.length - 1] : 0;
          const hi = vals.length ? Math.max(...vals) : 0;
          const lo = vals.length ? Math.min(...vals) : 0;
          return `<div class="ba-kpi" style="border-top:3px solid ${ser.color}; cursor:pointer;" data-bret="${ser.stock.id}">
            <div class="ba-kpi-lbl">${ser.stock.id} ${ser.stock.name}</div>
            <div class="ba-kpi-val ${endR >= 0 ? 'up' : 'down'}">${endR >= 0 ? '+' : ''}${endR.toFixed(1)}%</div>
            <div class="ba-kpi-sub">區間高 ${hi >= 0 ? '+' : ''}${hi.toFixed(1)}% / 低 ${lo >= 0 ? '+' : ''}${lo.toFixed(1)}%</div>
          </div>`;
        }).join('')}
      </div>
    `;

    el.querySelectorAll('[data-bpreset]').forEach((b) => {
      b.addEventListener('click', () => {
        const p = PRESET_COMBOS.find((x) => x.id === b.dataset.bpreset);
        if (p) { state.compareIds = p.codes.filter((c) => allStocks.some((st) => st.id === c)); renderMatrixTab(); }
      });
    });
    const addBtn = el.querySelector('#baAddBtn');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        const id = el.querySelector('#baAddSel').value;
        if (!id || state.compareIds.includes(id)) return;
        if (state.compareIds.length >= 4) state.compareIds.shift();
        state.compareIds.push(id);
        renderMatrixTab();
      });
    }
    el.querySelectorAll('[data-bm]').forEach((b) => {
      b.addEventListener('click', () => { state.compareMonths = Number(b.dataset.bm); renderMatrixTab(); });
    });
    el.querySelectorAll('[data-brm]').forEach((b) => {
      b.addEventListener('click', () => {
        if (state.compareIds.length <= 1) return;
        state.compareIds = state.compareIds.filter((c) => c !== b.dataset.brm);
        renderMatrixTab();
      });
    });
    el.querySelectorAll('[data-bret]').forEach((card) => {
      card.addEventListener('click', () => selectStock(card.dataset.bret));
    });
  }

  function renderQuadrantSub(me) {
    const el = document.getElementById('baSubQuadrant');
    if (!el) return;
    const isPB = state.quadXAxis === 'pb';
    const xLabel = isPB ? '淨值比 P/B（含研發期全站生技股，越左越便宜）➔' : '本益比 P/E（獲利生技股，越左越便宜）➔';
    const xMin = isPB ? 0.4 : 6;
    const xMax = isPB ? 10 : 65;
    const xMed = isPB ? 3.2 : 24;

    const yMap = {
      grossMargin: { label: '營業毛利率 (%)', min: 0, max: 95, med: 45 },
      divYield: { label: '現金殖利率 (%)', min: 0, max: 6.5, med: 2.2 },
      roe: { label: '推估 ROE (%)', min: -15, max: 40, med: 10 },
      revGrowth: { label: '營收年增率 (%)', min: -30, max: 80, med: 12 }
    };
    const ym = yMap[state.quadYAxis];

    const visibleStocks = allStocks.filter((st) => (isPB ? st.pb && st.pb > 0 : st.pe && st.pe > 0));
    const W = 840, H = 370, padL = 56, padR = 26, padT = 26, padB = 42;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const xOf = (v) => padL + ((Math.min(xMax, Math.max(xMin, v)) - xMin) / (xMax - xMin)) * plotW;
    const yOf = (v) => padT + ((ym.max - Math.min(ym.max, Math.max(ym.min, v))) / (ym.max - ym.min)) * plotH;
    const mx = xOf(xMed), my = yOf(ym.med);

    const pts = visibleStocks
      .map((st) => {
        const xv = isPB ? st.pb : st.pe;
        const yv = st[state.quadYAxis];
        const cx = xOf(xv), cy = yOf(yv);
        const isMe = st.id === me.id;
        const col = st.segMeta.color;
        return `<g data-bq="${st.id}" style="cursor:pointer;">
          ${isMe ? `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="12" fill="rgba(220,38,38,0.18)" stroke="#dc2626" stroke-width="2" />` : ''}
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${isMe ? 6.5 : 4.8}" fill="${isMe ? '#dc2626' : col}" stroke="#ffffff" stroke-width="1.4">
            <title>${st.id} ${st.name}｜${isPB ? 'P/B' : 'P/E'} ${xv.toFixed(1)}x｜${ym.label}: ${yv.toFixed(1)}%</title>
          </circle>
          <text x="${(cx + 7).toFixed(1)}" y="${(cy + 3.5).toFixed(1)}" font-size="${isMe ? '11.5' : '9.5'}" font-weight="${isMe ? '800' : '600'}" fill="${isMe ? '#dc2626' : '#cbd5e1'}">${st.name}</text>
        </g>`;
      })
      .join('');

    el.innerHTML = `
      <div class="ba-row">
        <span style="font-size:0.76rem; color:var(--text-muted); font-weight:700;">X 軸估值：</span>
        <button type="button" class="ba-chip ${!isPB ? 'active' : ''}" data-bqx="pe">本益比 P/E (獲利股)</button>
        <button type="button" class="ba-chip ${isPB ? 'active' : ''}" data-bqx="pb">淨值比 P/B (全站含新藥)</button>
        <span style="font-size:0.76rem; color:var(--text-muted); font-weight:700; margin-left:10px;">Y 軸指標：</span>
        ${Object.entries(yMap).map(([k, v]) => `<button type="button" class="ba-chip ${state.quadYAxis === k ? 'active' : ''}" data-bqy="${k}">${v.label}</button>`).join('')}
      </div>
      <div class="ba-chart-box">
        <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="生技全產業估值四象限散佈圖">
          <rect x="${padL}" y="${padT}" width="${mx - padL}" height="${my - padT}" fill="rgba(5,150,105,0.07)" />
          <rect x="${mx}" y="${padT}" width="${W - padR - mx}" height="${my - padT}" fill="rgba(2,132,199,0.07)" />
          <rect x="${padL}" y="${my}" width="${mx - padL}" height="${H - padB - my}" fill="rgba(217,119,6,0.07)" />
          <rect x="${mx}" y="${my}" width="${W - padR - mx}" height="${H - padB - my}" fill="rgba(220,38,38,0.07)" />
          <text x="${padL + 10}" y="${padT + 18}" font-size="11" font-weight="800" fill="#059669">★ 黃金價值區（低倍數＋高${ym.label.split(' ')[0]}）</text>
          <text x="${W - padR - 10}" y="${padT + 18}" text-anchor="end" font-size="11" font-weight="800" fill="#0284c7">高成長／高壁壘溢價區</text>
          <text x="${padL + 10}" y="${H - padB - 10}" font-size="10.5" font-weight="700" fill="#d97706">低估修復觀察區</text>
          <text x="${W - padR - 10}" y="${H - padB - 10}" text-anchor="end" font-size="10.5" font-weight="700" fill="#dc2626">研發投入／高估值警戒區</text>
          <line x1="${mx.toFixed(1)}" y1="${padT}" x2="${mx.toFixed(1)}" y2="${H - padB}" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4" />
          <line x1="${padL}" y1="${my.toFixed(1)}" x2="${W - padR}" y2="${my.toFixed(1)}" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4" />
          <text x="${(mx + 4).toFixed(1)}" y="${H - padB + 15}" font-size="10.5" font-family="JetBrains Mono, monospace" fill="#475569">中位 ${xMed}x</text>
          <text x="${padL - 6}" y="${(my + 4).toFixed(1)}" text-anchor="end" font-size="10.5" font-family="JetBrains Mono, monospace" fill="#475569">${ym.med}%</text>
          <text x="${padL + plotW / 2}" y="${H - 6}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">${xLabel}</text>
          <text x="15" y="${padT + plotH / 2}" transform="rotate(-90 15 ${padT + plotH / 2})" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">${ym.label}</text>
          ${pts}
        </svg>
      </div>
      <div class="ba-row" style="margin-top:10px; font-size:0.75rem; color:var(--text-muted);">
        <span>目前顯示 ${visibleStocks.length} 檔（點擊任一圓點即切換全站焦點）｜</span>
        ${Object.values(SEGMENT_META).map((m) => `<span><span class="ba-dot" style="background:${m.color}"></span> ${m.label}</span>`).join('')}
      </div>
    `;

    el.querySelectorAll('[data-bqx]').forEach((b) => {
      b.addEventListener('click', () => { state.quadXAxis = b.dataset.bqx; renderMatrixTab(); });
    });
    el.querySelectorAll('[data-bqy]').forEach((b) => {
      b.addEventListener('click', () => { state.quadYAxis = b.dataset.bqy; renderMatrixTab(); });
    });
    el.querySelectorAll('[data-bq]').forEach((g) => {
      g.addEventListener('click', () => selectStock(g.dataset.bq));
    });
  }

  /* ==========================================================================
     TAB 2: 三大護城河・六大股價影響因子・EPS 組成與對比・內外銷與海外布局
     ========================================================================== */

  function buildAllSegmentsEpsSvg(activeSegId) {
    const rows = [
      { id: 'esb_biotech',   label: '興櫃新藥與潛力生技', core: 20, lic: 35, fx: 10, one: 35 },
      { id: 'jp_pharma',     label: '日本藥廠聯盟',       core: 76, lic: 16, fx: 6,  one: 2  },
      { id: 'us_biotech',    label: '美股生技巨頭',       core: 88, lic: 6,  fx: 4,  one: 2  },
      { id: 'holding_vc',    label: '生技金主與控股集團', core: 42, lic: 12, fx: 30, one: 16 },
      { id: 'medtech_ai',    label: '智慧醫材與 AI 醫療', core: 66, lic: 18, fx: 10, one: 6  },
      { id: 'specialty_api', label: '特殊學名藥',         core: 80, lic: 6,  fx: 10, one: 4  },
      { id: 'new_drug_hub',  label: '新藥研發核心',       core: 48, lic: 36, fx: 8,  one: 8  },
      { id: 'cdmo_bio',      label: 'CDMO 生物藥代工',    core: 74, lic: 10, fx: 10, one: 6  },
    ];
    const W = 820, padL = 152, padR = 24, padT = 36, rowH = 34, barH = 22, padB = 34;
    const plotW = W - padL - padR;
    const H = padT + rows.length * rowH + padB;
    const xOf = (v) => padL + (v / 100) * plotW;

    const gridLines = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
      .map((t) => {
        const x = xOf(t).toFixed(1);
        return `
          <line x1="${x}" y1="${padT - 4}" x2="${x}" y2="${H - padB}" stroke="#e2e8f0" stroke-width="1" />
          <text x="${x}" y="${H - padB + 16}" text-anchor="middle" font-size="10.5" fill="#475569" font-family="JetBrains Mono, monospace">${t}</text>
        `;
      })
      .join('');

    const bars = rows
      .map((r, i) => {
        const y = padT + i * rowH + (rowH - barH) / 2;
        const isHi = activeSegId && (Array.isArray(activeSegId) ? activeSegId.includes(r.id) : activeSegId === r.id);
        const segs = [
          { val: r.core, color: '#0f766e', txt: '#ffffff', name: '本業' },
          { val: r.lic,  color: '#dc264c', txt: '#ffffff', name: '授權' },
          { val: r.fx,   color: '#cbd5e1', txt: '#0f172a', name: '匯兌／轉投資' },
          { val: r.one,  color: '#525c67', txt: '#ffffff', name: '一次性' },
        ];
        let acc = 0;
        const rects = segs
          .map((sg) => {
            const x = xOf(acc);
            const w = (sg.val / 100) * plotW;
            acc += sg.val;
            return `
              <g>
                <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${barH}" fill="${sg.color}">
                  <title>${r.label}｜${sg.name} ${sg.val}%</title>
                </rect>
                ${sg.val >= 2 ? `<text x="${(x + w / 2).toFixed(1)}" y="${(y + barH / 2 + 4).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="${sg.txt}">${sg.val}</text>` : ''}
              </g>
            `;
          })
          .join('');

        return `
          <g>
            ${isHi ? `<rect x="4" y="${(y - 3).toFixed(1)}" width="${(W - 8).toFixed(1)}" height="${barH + 6}" rx="6" fill="rgba(2,132,199,0.08)" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="3 2" />` : ''}
            <text x="${padL - 10}" y="${(y + barH / 2 + 4).toFixed(1)}" text-anchor="end" font-size="11.5" font-weight="${isHi ? '800' : '700'}" fill="${isHi ? '#0369a1' : '#1e293b'}">${r.label}</text>
            ${rects}
          </g>
        `;
      })
      .join('');

    return `
      <div style="background:#ffffff;border:1px solid #d5e0ec;border-radius:12px;padding:14px 16px;margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="display:inline-block;width:5px;height:20px;border-radius:3px;background:#0f766e;"></span>
            <strong style="font-size:0.98rem;color:#0f172a;">各族群的 EPS 結構：新藥與投控要小心</strong>
          </div>
          <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:0.75rem;font-weight:700;color:#334155;">
            <span style="display:inline-flex;align-items:center;gap:5px;"><span style="width:10px;height:10px;border-radius:2px;background:#0f766e;display:inline-block;"></span>本業 %</span>
            <span style="display:inline-flex;align-items:center;gap:5px;"><span style="width:10px;height:10px;border-radius:2px;background:#dc264c;display:inline-block;"></span>授權 %</span>
            <span style="display:inline-flex;align-items:center;gap:5px;"><span style="width:10px;height:10px;border-radius:2px;background:#cbd5e1;display:inline-block;"></span>匯兌／轉投資 %</span>
            <span style="display:inline-flex;align-items:center;gap:5px;"><span style="width:10px;height:10px;border-radius:2px;background:#525c67;display:inline-block;"></span>一次性 %</span>
          </div>
        </div>
        <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="各族群的 EPS 結構：新藥與投控要小心">
          ${gridLines}
          ${bars}
        </svg>
        <div style="font-size:0.76rem;color:#475569;margin-top:4px;line-height:1.5;">
          ⚠️ <strong>關鍵對比：</strong>美股巨頭（本業 88%）、特殊學名藥（80%）、日本藥廠（76%）、CDMO（74%）本業純度最高；反之<strong>新藥研發核心（授權 36%）</strong>、<strong>興櫃新藥（授權 35%＋一次性 35%）</strong>與<strong>生技金主投控（匯兌／轉投資 30%＋一次性 16%）</strong>的帳面 EPS 波動極大，切勿直接套用傳統本益比！
        </div>
      </div>
    `;
  }

  function renderDeepTab() {
    const root = document.getElementById('bioDeepRoot');
    if (!root || !allStocks.length) return;
    const s = getStock(state.activeId);
    const eps = s.epsSplit;
    const reg = s.region;

    const r = 58, circ = 2 * Math.PI * r;
    const d1 = (reg.us / 100) * circ;
    const d2 = (reg.jpEu / 100) * circ;
    const d3 = (reg.twAsia / 100) * circ;

    const bellCodes = ['6472', '6446', '1795', '4105', '6589', '1707', '6469', '4129', 'LLY', '4568.T'];
    const bellwethers = bellCodes.map((id) => allStocks.find((x) => x.id === id)).filter(Boolean);

    root.innerHTML = `
      <div class="ba-wrap">
        ${buildFocusBarHtml('deep')}

        <!-- 1. 三大護城河指標 -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">🛡️ 三大護城河指標：${s.name} (${s.id})</div>
            <span class="ba-pill cyan">動態串聯金主轉投資・美日 MOU・核心管線</span>
          </div>
          <div class="ba-grid-3">
            ${s.moats.map((m, idx) => `
              <article class="ba-info-card" style="border-top:3px solid ${['#0284c7', '#7c3aed', '#059669'][idx]};">
                <h4>0${idx + 1}. ${m.title}</h4>
                <p>${m.desc}</p>
              </article>
            `).join('')}
          </div>
        </div>

        <!-- 2. 六大股價變動影響因子 -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">⚡ 六大生技股價變動影響因子</div>
            <span style="font-size:0.75rem; color:var(--text-dim);">FDA/PMDA ・ 生物安全法 ・ 雙匯率 ・ 藥價關稅 ・ 金主籌碼 ・ 專利懸崖</span>
          </div>
          <div class="ba-grid-3">
            ${BIO_PRICE_DRIVERS.map((d) => `
              <article class="ba-info-card">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                  <h4>${d.icon} ${d.title}</h4>
                  <span class="ba-pill amber">${d.horizon}</span>
                </div>
                <div style="font-size:0.74rem; color:var(--cyan); font-weight:700;">受影響族群：${d.impact}</div>
                <p>${d.desc}</p>
              </article>
            `).join('')}
          </div>
        </div>

        <!-- 3. EPS 組成與含金量對比 -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">🧩 EPS 組成與含金量對比：本業營運 vs 授權里程碑金 vs 匯兌／轉投資 vs 研發／業外</div>
            <span class="ba-pill indigo">防踩虛胖 EPS 地雷</span>
          </div>

          ${buildAllSegmentsEpsSvg(s.segment)}

          <div class="ba-grid-4" style="margin-bottom:14px;">
            <div class="ba-info-card" style="border-left:4px solid #0f766e;"><h4>① 本業藥品 / CDMO / 醫材</h4><p>具高度重複性之商業化銷售與代工獲利，市場給予最高本益比。</p></div>
            <div class="ba-info-card" style="border-left:4px solid #dc264c;"><h4>② 授權簽約與里程碑金</h4><p>跨國授權入帳具爆發力，但屬階段性收入須搭配後續銷售分潤檢視。</p></div>
            <div class="ba-info-card" style="border-left:4px solid #94a3b8;"><h4>③ 匯兌與轉投資權益法</h4><p>美元／日圓匯兌損益及生技投控轉投資評價，易放大單季波動。</p></div>
            <div class="ba-info-card" style="border-left:4px solid #525c67;"><h4>④ 一次性業外／研發費用</h4><p>處分資產、廠區併購整合費用或大型臨床三期 R&amp;D 一次性影響。</p></div>
          </div>

          <div class="ba-chart-box">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
              <strong>${s.name} (${s.id}) 獲利結構參考拆解（近四季 TTM EPS：<span class="mono" style="color:var(--cyan);">${s.ttmEps !== null ? s.ttmEps.toFixed(2) : '—'}</span>）</strong>
              <span class="ba-pill cyan">本業純度 ${eps.core}%</span>
            </div>
            <div class="ba-eps-stack" role="img" aria-label="生技個股 EPS 組成堆疊比例條">
              ${eps.core > 0 ? `<div class="ba-eps-seg" style="width:${eps.core}%; background:#0f766e;">本業 ${eps.core}%</div>` : ''}
              ${eps.licensing > 0 ? `<div class="ba-eps-seg" style="width:${eps.licensing}%; background:#dc264c;">${eps.licensing >= 8 ? '授權 ' + eps.licensing + '%' : ''}</div>` : ''}
              ${eps.fxInvest > 0 ? `<div class="ba-eps-seg" style="width:${eps.fxInvest}%; background:#cbd5e1; color:#0f172a;">${eps.fxInvest >= 8 ? '匯兌/轉投 ' + eps.fxInvest + '%' : ''}</div>` : ''}
              ${eps.oneOff > 0 ? `<div class="ba-eps-seg" style="width:${eps.oneOff}%; background:#525c67;">${eps.oneOff >= 8 ? '業外 ' + eps.oneOff + '%' : ''}</div>` : ''}
            </div>
            <p style="font-size:0.81rem; color:var(--text-main); margin:6px 0 0;">💡 <strong>含金量診斷：</strong>${eps.note}</p>
          </div>

          <div style="font-size:0.84rem; font-weight:800; margin:14px 0 8px;">10 檔台美日生技指標股「EPS 純度 × 現金流」橫向對比（點擊切換焦點）</div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>公司</th><th>次族群</th><th>TTM EPS</th><th>毛利率</th><th>本業純度</th><th>授權占比</th><th>OCF÷淨利</th><th>CapEx%</th><th>殖利率</th>
                </tr>
              </thead>
              <tbody>
                ${bellwethers.map((b) => `
                  <tr data-bdeep="${b.id}" class="${b.id === s.id ? 'ba-table-row-active' : ''}" style="cursor:pointer;">
                    <td><strong>${b.name}</strong> <span class="mono" style="font-size:0.72rem; color:var(--text-muted);">${b.id}</span></td>
                    <td style="font-size:0.75rem; color:var(--text-muted);">${b.segmentLabel}</td>
                    <td class="mono" style="font-weight:800;">${b.ttmEps !== null ? b.ttmEps.toFixed(2) : '—'}</td>
                    <td class="mono">${b.grossMargin.toFixed(1)}%</td>
                    <td class="mono" style="color:var(--cyan); font-weight:700;">${b.epsSplit.core}%</td>
                    <td class="mono" style="color:var(--indigo);">${b.epsSplit.licensing}%</td>
                    <td class="mono" style="font-weight:700;">${b.ocfLabel}</td>
                    <td class="mono">${b.capexPct !== null ? b.capexPct.toFixed(1) + '%' : '—'}</td>
                    <td class="mono">${b.divYield.toFixed(2)}%</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- 4. 內外銷與海外布局 -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">🌍 內外銷與海外布局：${s.name} 區域營收結構與美日監管風險</div>
            <span class="ba-pill cyan">美國 ${reg.us}% ・ 日歐 ${reg.jpEu}% ・ 台灣/亞洲 ${reg.twAsia}%</span>
          </div>

          <div class="ba-radar-layout">
            <div class="ba-chart-box" style="text-align:center;">
              <svg viewBox="0 0 180 180" width="174" height="174" role="img" aria-label="生技個股內外銷區域圓餅圖">
                <circle cx="90" cy="90" r="${r}" fill="none" stroke="#0284c7" stroke-width="24" stroke-dasharray="${d1.toFixed(1)} ${circ.toFixed(1)}" transform="rotate(-90 90 90)" />
                <circle cx="90" cy="90" r="${r}" fill="none" stroke="#7c3aed" stroke-width="24" stroke-dasharray="${d2.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-d1).toFixed(1)}" transform="rotate(-90 90 90)" />
                <circle cx="90" cy="90" r="${r}" fill="none" stroke="#059669" stroke-width="24" stroke-dasharray="${d3.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-(d1 + d2)).toFixed(1)}" transform="rotate(-90 90 90)" />
                <text x="90" y="84" text-anchor="middle" font-size="11" fill="#475569">美國占比</text>
                <text x="90" y="106" text-anchor="middle" font-size="21" font-weight="800" font-family="JetBrains Mono, monospace" fill="#0284c7">${reg.us}%</text>
              </svg>
              <div style="display:flex; justify-content:center; gap:12px; font-size:0.74rem; color:var(--text-muted); margin-top:4px;">
                <span><span class="ba-dot" style="background:#38bdf8"></span> 美國 ${reg.us}%</span>
                <span><span class="ba-dot" style="background:#a78bfa"></span> 日歐 ${reg.jpEu}%</span>
                <span><span class="ba-dot" style="background:#00d084"></span> 台灣/亞洲 ${reg.twAsia}%</span>
              </div>
            </div>

            <div>
              <div class="ba-diag-banner">
                <h4>🌐 海外出海與廠區／授權戰略摘要</h4>
                <p>${reg.note}</p>
              </div>
              <div class="ba-grid-3">
                <div class="ba-info-card">
                  <h4>💱 區域匯率風險</h4>
                  <p>${s.segMeta.fxUsd}</p>
                </div>
                <div class="ba-info-card">
                  <h4>🛂 法規與關稅壁壘</h4>
                  <p>須持續符合 FDA / PMDA cGMP 查廠標準；具美國在地廠區（如保瑞）或純內需通路（如大樹）較具抗醫藥關稅韌性。</p>
                </div>
                <div class="ba-info-card">
                  <h4>🚀 區域市場動能</h4>
                  <p>${s.segMeta.kpiTitle}；美國占全球生技醫藥逾半利潤，日本高齡化市場則為台廠策略授權首選跳板。</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    bindFocusBar(root);
    root.querySelectorAll('[data-bdeep]').forEach((tr) => {
      tr.addEventListener('click', () => selectStock(tr.dataset.bdeep));
    });
  }

  function renderAll() {
    renderMatrixTab();
    renderDeepTab();
  }

  async function boot() {
    let rawData = window.__BIO_STOCKS_DATA__ || null;
    try {
      const resp = await fetch('./data/stocks.json', { cache: 'no-store' });
      if (resp.ok) rawData = await resp.json();
    } catch (_) {
      // Fallback to window.__BIO_STOCKS_DATA__ cleanly
    }
    if (!rawData || !Array.isArray(rawData.stocks)) return;

    allStocks = rawData.stocks.filter((s) => !s.is_index).map(enrichStock);
    if (!allStocks.length) return;
    if (!allStocks.some((s) => s.id === state.activeId)) state.activeId = allStocks[0].id;

    renderAll();

    // Support URL deep links (?tab=bio-matrix or ?tab=bio-deep)
    const qTab = new URLSearchParams(window.location.search).get('tab');
    if (qTab === 'bio-matrix' || qTab === 'bio-deep') {
      setTimeout(() => {
        const btn = document.querySelector(`.nav-tab[data-tab="${qTab}"]`);
        if (btn) btn.click();
      }, 90);
    }
  }

  document.addEventListener('DOMContentLoaded', boot);
})();
