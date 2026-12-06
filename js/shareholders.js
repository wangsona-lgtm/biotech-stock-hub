/**
 * BIO·PULSE 全站股東結構深度分析模組（集保股權分散・千張大戶・董監內部人・機構外資・金主持股）
 * 直接串接站內每日自動更新之 stocks.json 即時 TDCC 集保與 Yahoo 機構/內部人持股數據
 * 專為高對比淺色教室投影版面設計
 */
(function () {
  const state = {
    stocks: [],
    selectedId: '6785',
    filter: 'tw',
    sortKey: 'big1000_pct',
    sortDir: 'desc',
    initialized: false,
  };

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function num(v) {
    return typeof v === 'number' && Number.isFinite(v) ? v : null;
  }

  function fmtPct(v, d = 1) {
    const n = num(v);
    return n === null ? '—' : `${n.toFixed(d)}%`;
  }

  function fmtSignedPct(v, d = 2) {
    const n = num(v);
    if (n === null) return '—';
    return `${n > 0 ? '+' : ''}${n.toFixed(d)}%`;
  }

  function fmtSignedInt(v) {
    const n = num(v);
    if (n === null) return '—';
    return `${n > 0 ? '+' : ''}${Math.round(n).toLocaleString('en-US')}`;
  }

  function getMetrics(s) {
    const ch = s.chips || {};
    const td = ch.tdcc || null;
    const big1000 = td ? num(td.big1000_pct) : null;
    const big400 = td ? num(td.big400_pct) : null;
    const retail = td ? num(td.retail_pct) : null;
    const mid400 = big1000 !== null && big400 !== null ? Math.max(0, +(big400 - big1000).toFixed(2)) : null;
    const other =
      big1000 !== null && mid400 !== null && retail !== null
        ? Math.max(0, +(100 - big1000 - mid400 - retail).toFixed(2))
        : null;
    const holders = td ? num(td.total_holders) : null;
    const dBig1000 = td ? num(td.delta_big1000_pct) : null;
    const dHolders = td ? num(td.delta_holders) : null;
    const insiders = num(ch.insiders_pct);
    const inst = num(ch.inst_hold_pct);
    const isAccum = dBig1000 !== null && dHolders !== null && dBig1000 > 0 && dHolders < 0;
    const isHighConc = big1000 !== null && big1000 >= 50;
    const isRetailHeavy = retail !== null && retail >= 12;

    return {
      td,
      big1000,
      big400,
      mid400,
      retail,
      other,
      holders,
      dBig1000,
      dHolders,
      insiders,
      inst,
      isAccum,
      isHighConc,
      isRetailHeavy,
    };
  }

  function classifyBackerType(s) {
    const cb = s.capital_backers || {};
    const txt = `${cb.summary || ''} ${(cb.investors || []).map((i) => `${i.name} ${i.listed_status}`).join(' ')}`;
    if (cb.is_parent_investor) return { label: '🏛️ 生技母艦控股', cls: 'indigo' };
    if (/鴻海|廣達|佳世達|華碩|可成|科技|ICT/i.test(txt)) return { label: '💻 科技集團金主', cls: 'cyan' };
    if (/國發基金|官股|官方/i.test(txt)) return { label: '🏛️ 政策基金＋產業', cls: 'amber' };
    if (cb.has_listed_backer) return { label: '🏦 上市櫃金主入股', cls: 'amber' };
    if (s.market !== 'TW') return { label: '🌐 國際機構主導', cls: 'cyan' };
    return { label: '🧬 創辦團隊＋機構', cls: '' };
  }

  function getDiagnosis(s, m) {
    if (!m.td) {
      const inst = m.inst !== null ? `${m.inst.toFixed(1)}%` : '—';
      const ins = m.insiders !== null ? `${m.insiders.toFixed(1)}%` : '—';
      return {
        title: `🌐 海外機構股權結構（機構 ${inst} ｜ 內部人／母集團 ${ins}）`,
        body:
          m.insiders !== null && m.insiders >= 40
            ? `${s.name} 屬於大股東高度控股結構（如羅氏控股中外製藥模式），籌碼流通度較低但經營權極穩固。`
            : `${s.name} 為典型歐美／日本大型藥廠股權結構，由退休基金、生技 ETF 與外資機構（${inst}）主導定價，股價高度反映基本面與臨床數據。`,
      };
    }

    const notes = [];
    if (m.isHighConc) {
      notes.push(`千張大戶持股高達 ${m.big1000.toFixed(1)}%（≥400張達 ${m.big400.toFixed(1)}%），屬於「高集中控盤型」籌碼，董監／金主或主力鎖碼意願強。`);
    } else if (m.big1000 !== null && m.big1000 >= 38) {
      notes.push(`千張大戶占比 ${m.big1000.toFixed(1)}%、中實戶與機構分佈均衡，股價兼具流動性與籌碼支撐。`);
    } else if (m.big1000 !== null) {
      notes.push(`千張大戶占比 ${m.big1000.toFixed(1)}% 相對分散、散戶（≤5張）占 ${m.retail.toFixed(1)}%，上漲較需量能與基本面題材凝聚共識。`);
    }

    if (m.isAccum) {
      notes.push(`🔥 本週出現「千張大戶增 ${fmtSignedPct(m.dBig1000)} ＋ 總股東人數減 ${fmtSignedInt(m.dHolders)} 人」經典籌碼集中（主力吸籌、散戶退場）訊號！`);
    } else if (m.dBig1000 !== null && m.dBig1000 < -0.1 && m.dHolders !== null && m.dHolders > 0) {
      notes.push(`⚠️ 本週千張大戶微減 ${fmtSignedPct(m.dBig1000)} 且股東人數增加 ${fmtSignedInt(m.dHolders)} 人，短線籌碼略趨發散，宜留意量價變化。`);
    } else if (m.dBig1000 !== null) {
      notes.push(`最新一週（${m.td.date}）千張大戶變動 ${fmtSignedPct(m.dBig1000)}、總股東人數變動 ${fmtSignedInt(m.dHolders)} 人，籌碼結構大致平穩。`);
    }

    return {
      title: m.isAccum
        ? '🔥 籌碼吸籌集中訊號（大戶買進・散戶減少）'
        : m.isHighConc
        ? '👑 高集中控盤結構（千張大戶 ≥ 50%）'
        : m.isRetailHeavy
        ? '🌊 散戶參與度偏高（≤5張占比 ≥ 12%）'
        : '🏛️ 均衡型股東結構（法人與中實戶並進）',
      body: notes.join(' '),
    };
  }

  function buildDonutSvg(s, m) {
    const r = 64;
    const circ = 2 * Math.PI * r;
    let segs = [];
    let centerTop = '';
    let centerVal = '';

    if (m.td && m.big1000 !== null) {
      segs = [
        { label: '千張大戶 (≥1000張)', pct: m.big1000, color: '#d97706' },
        { label: '中實戶 (400~1000張)', pct: m.mid400 || 0, color: '#0284c7' },
        { label: '一般中戶 (5~400張)', pct: m.other || 0, color: '#94a3b8' },
        { label: '小散戶 (≤5張)', pct: m.retail || 0, color: '#db2777' },
      ];
      centerTop = '千張大戶';
      centerVal = `${m.big1000.toFixed(1)}%`;
    } else {
      const inst = m.inst || 0;
      const ins = m.insiders || 0;
      const free = Math.max(0, +(100 - Math.min(100, inst + ins)).toFixed(1));
      segs = [
        { label: '機構／外資持股', pct: Math.min(100, inst), color: '#0284c7' },
        { label: '內部人／母集團', pct: Math.min(100 - Math.min(100, inst), ins), color: '#d97706' },
        { label: '市場自由流通股', pct: free, color: '#cbd5e1' },
      ];
      centerTop = inst >= ins ? '機構持股' : '內部控股';
      centerVal = `${(inst >= ins ? inst : ins).toFixed(1)}%`;
    }

    let offset = 0;
    const circles = segs
      .map((seg) => {
        const len = (Math.max(0, seg.pct) / 100) * circ;
        const el = `<circle cx="90" cy="90" r="${r}" fill="none" stroke="${seg.color}" stroke-width="22" stroke-dasharray="${len.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 90 90)"><title>${seg.label}: ${seg.pct.toFixed(1)}%</title></circle>`;
        offset += len;
        return el;
      })
      .join('');

    const legend = segs
      .map(
        (seg) => `
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.78rem;padding:4px 0;border-bottom:1px dashed #e2e8f0;">
          <span style="display:inline-flex;align-items:center;gap:6px;color:#334155;font-weight:600;">
            <span class="ba-dot" style="background:${seg.color}"></span>${seg.label}
          </span>
          <strong class="mono" style="color:#0f172a;">${seg.pct.toFixed(1)}%</strong>
        </div>
      `
      )
      .join('');

    return `
      <div style="display:flex;flex-direction:column;align-items:center;gap:12px;">
        <svg viewBox="0 0 180 180" width="176" height="176" role="img" aria-label="${esc(s.name)} 股東結構圓環圖">
          <circle cx="90" cy="90" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="22" />
          ${circles}
          <text x="90" y="83" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">${centerTop}</text>
          <text x="90" y="106" text-anchor="middle" font-size="22" font-weight="800" font-family="JetBrains Mono, monospace" fill="#0f172a">${centerVal}</text>
        </svg>
        <div style="width:100%;">${legend}</div>
      </div>
    `;
  }

  function buildScatterSvg(twStocks, selectedId) {
    const W = 760;
    const H = 310;
    const padL = 52;
    const padR = 26;
    const padT = 26;
    const padB = 40;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const valid = twStocks
      .map((s) => ({ s, m: getMetrics(s) }))
      .filter((x) => x.m.big1000 !== null && x.m.retail !== null);

    const maxRetail = Math.max(22, ...valid.map((x) => x.m.retail + 2));
    const minBig = Math.max(0, Math.min(15, ...valid.map((x) => x.m.big1000 - 5)));
    const maxBig = Math.min(95, Math.max(80, ...valid.map((x) => x.m.big1000 + 5)));

    const xOf = (r) => padL + (Math.min(maxRetail, Math.max(0, r)) / maxRetail) * plotW;
    const yOf = (b) => padT + ((maxBig - Math.min(maxBig, Math.max(minBig, b))) / (maxBig - minBig)) * plotH;

    const midX = xOf(10); // 10% 散戶分界
    const midY = yOf(50); // 50% 千張大戶分界

    const dots = valid
      .map(({ s, m }) => {
        const cx = xOf(m.retail);
        const cy = yOf(m.big1000);
        const isSel = s.id === selectedId;
        const fill = isSel
          ? '#0284c7'
          : m.isAccum
          ? '#dc2626'
          : m.isHighConc
          ? '#d97706'
          : m.isRetailHeavy
          ? '#db2777'
          : '#64748b';
        const showLabel = isSel || m.big1000 >= 62 || m.retail >= 15 || m.isAccum;
        return `
          <g class="sh-scatter-pt" data-sh-id="${s.id}" style="cursor:pointer;">
            ${isSel ? `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="12" fill="rgba(2,132,199,0.2)" stroke="#0284c7" stroke-width="2" />` : ''}
            <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${isSel ? 6.5 : m.isAccum ? 5.2 : 4.3}" fill="${fill}" stroke="#ffffff" stroke-width="1.4">
              <title>${esc(s.name)} (${s.id})｜千張大戶 ${m.big1000.toFixed(1)}%｜散戶 ${m.retail.toFixed(1)}%｜總股東 ${m.holders.toLocaleString()}人</title>
            </circle>
            ${
              showLabel
                ? `<text x="${(cx + (cx > W - 110 ? -8 : 8)).toFixed(1)}" y="${(cy + 3.5).toFixed(1)}" text-anchor="${cx > W - 110 ? 'end' : 'start'}" font-size="${isSel ? '11.5' : '9.5'}" font-weight="${isSel ? '800' : '700'}" fill="${isSel ? '#0284c7' : '#1e293b'}">${esc(s.name)}</text>`
                : ''
            }
          </g>
        `;
      })
      .join('');

    return `
      <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="全生技族群股東結構四象限分布圖">
        <rect x="${padL}" y="${padT}" width="${midX - padL}" height="${midY - padT}" fill="rgba(217,119,6,0.08)" />
        <rect x="${midX}" y="${padT}" width="${W - padR - midX}" height="${midY - padT}" fill="rgba(2,132,199,0.06)" />
        <rect x="${padL}" y="${midY}" width="${midX - padL}" height="${H - padB - midY}" fill="rgba(5,150,105,0.06)" />
        <rect x="${midX}" y="${midY}" width="${W - padR - midX}" height="${H - padB - midY}" fill="rgba(219,39,119,0.06)" />

        <line x1="${midX.toFixed(1)}" y1="${padT}" x2="${midX.toFixed(1)}" y2="${H - padB}" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 4" />
        <line x1="${padL}" y1="${midY.toFixed(1)}" x2="${W - padR}" y2="${midY.toFixed(1)}" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 4" />
        <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="none" stroke="#cbd5e1" stroke-width="1" />

        <text x="${padL + 8}" y="${padT + 15}" font-size="10.5" font-weight="800" fill="#b45309">👑 黃金控盤區（大戶≥50%・散戶&lt;10%）</text>
        <text x="${W - padR - 8}" y="${padT + 15}" text-anchor="end" font-size="10" font-weight="700" fill="#0369a1">⚔️ 大戶與散戶並存區</text>
        <text x="${padL + 8}" y="${H - padB - 8}" font-size="10" font-weight="700" fill="#047857">🏛️ 中實戶／均衡配置區</text>
        <text x="${W - padR - 8}" y="${H - padB - 8}" text-anchor="end" font-size="10" font-weight="700" fill="#be185d">🌊 散戶高參與區（散戶≥10%）</text>

        <text x="${padL + plotW / 2}" y="${H - 10}" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">小散戶（≤5張）持股比例 %（越左籌碼越安定） ➔</text>
        <text x="16" y="${padT + plotH / 2}" transform="rotate(-90 16 ${padT + plotH / 2})" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">千張大戶（≥1000張）持股比例 % ➔</text>

        ${dots}
      </svg>
    `;
  }

  function render() {
    const root = document.getElementById('shareholdersRoot');
    if (!root || !state.stocks.length) return;

    const allNonIdx = state.stocks.filter((s) => !s.is_index);
    const twStocks = allNonIdx.filter((s) => s.market === 'TW');
    const overseasStocks = allNonIdx.filter((s) => s.market !== 'TW');

    let cur = allNonIdx.find((s) => s.id === state.selectedId) || twStocks[0] || allNonIdx[0];
    state.selectedId = cur.id;
    const cm = getMetrics(cur);
    const diag = getDiagnosis(cur, cm);
    const backerType = classifyBackerType(cur);

    // Market-wide aggregate stats
    const twMetrics = twStocks.map((s) => ({ s, m: getMetrics(s) })).filter((x) => x.m.big1000 !== null);
    const avgBig1000 = twMetrics.length ? twMetrics.reduce((a, x) => a + x.m.big1000, 0) / twMetrics.length : 0;
    const avgRetail = twMetrics.length ? twMetrics.reduce((a, x) => a + x.m.retail, 0) / twMetrics.length : 0;
    const highConcCount = twMetrics.filter((x) => x.m.isHighConc).length;
    const accumCount = twMetrics.filter((x) => x.m.isAccum).length;
    const ovInstVals = overseasStocks.map((s) => getMetrics(s).inst).filter((v) => v !== null);
    const avgOvInst = ovInstVals.length ? ovInstVals.reduce((a, b) => a + b, 0) / ovInstVals.length : 0;
    const tdccDate = (twMetrics[0] && twMetrics[0].m.td && twMetrics[0].m.td.date) || '最新集保週報';

    // Filter table rows
    const rows = allNonIdx
      .map((s) => ({ s, m: getMetrics(s) }))
      .filter(({ s, m }) => {
        if (state.filter === 'tw') return s.market === 'TW';
        if (state.filter === 'high_conc') return m.isHighConc;
        if (state.filter === 'accum') return m.isAccum;
        if (state.filter === 'licensing') return Boolean(s.licensing && s.licensing.has_licensing);
        if (state.filter === 'backer') return Boolean(s.capital_backers && s.capital_backers.has_listed_backer);
        if (state.filter === 'overseas') return s.market !== 'TW';
        return true;
      });

    const sortVal = (item) => {
      const { m } = item;
      switch (state.sortKey) {
        case 'big1000_pct': return m.big1000;
        case 'big400_pct': return m.big400;
        case 'retail_pct': return m.retail;
        case 'holders': return m.holders;
        case 'dBig1000': return m.dBig1000;
        case 'insiders': return m.insiders;
        case 'inst': return m.inst;
        default: return m.big1000;
      }
    };
    rows.sort((a, b) => {
      const va = sortVal(a);
      const vb = sortVal(b);
      if (va === null && vb === null) return 0;
      if (va === null) return 1;
      if (vb === null) return -1;
      return state.sortDir === 'asc' ? va - vb : vb - va;
    });

    const cb = cur.capital_backers || {};
    const investorsHtml = (cb.investors || []).length
      ? cb.investors
          .map((inv) => {
            const pctNum = typeof inv.pct === 'number' ? Math.min(100, Math.max(0, inv.pct)) : 0;
            return `
              <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;">
                <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:4px;">
                  <strong style="font-size:0.86rem;color:#0f172a;">${esc(inv.name)} <span class="mono" style="color:#0284c7;font-size:0.76rem;">${esc(inv.ticker || '')}</span></strong>
                  <strong class="mono" style="color:#b45309;font-size:0.88rem;">${esc(inv.pct_label || (inv.pct ? inv.pct + '%' : '—'))}</strong>
                </div>
                <div style="font-size:0.75rem;color:#475569;margin-bottom:5px;">${esc(inv.listed_status || '')} · ${esc(inv.role || '')}</div>
                ${pctNum > 0 ? `<div class="ba-bar-track" style="margin-bottom:5px;"><div class="ba-bar-fill" style="width:${pctNum}%;background:linear-gradient(90deg,#d97706,#f59e0b);"></div></div>` : ''}
                ${inv.note ? `<div style="font-size:0.74rem;color:#64748b;line-height:1.45;">${esc(inv.note)}</div>` : ''}
              </div>
            `;
          })
          .join('')
      : `<div style="font-size:0.8rem;color:#64748b;">無單一上市櫃控制性大股東（以機構法人與市場流通籌碼為主）。</div>`;

    const filters = [
      { id: 'tw', label: `🇹🇼 台股集保 (${twStocks.length})` },
      { id: 'all', label: `全部個股 (${allNonIdx.length})` },
      { id: 'high_conc', label: `👑 千張大戶≥50% (${highConcCount})` },
      { id: 'accum', label: `🔥 本週吸籌 (${accumCount})` },
      { id: 'licensing', label: `💰 擁有授權金 (${allNonIdx.filter((s) => s.licensing && s.licensing.has_licensing).length})` },
      { id: 'backer', label: `🏦 有上市櫃金主` },
      { id: 'overseas', label: `🌐 美日機構持股 (${overseasStocks.length})` },
    ];

    const sortArrow = (k) => (state.sortKey === k ? (state.sortDir === 'desc' ? ' ▼' : ' ▲') : '');

    root.innerHTML = `
      <div class="ba-wrap">
        <!-- 1. 全站股東結構總覽 KPI -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">🏛️ 全生技族群股東結構總覽（TDCC 集保股權分散 × 董監內部人 × 機構外資）</div>
            <span class="ba-pill cyan">集保基準日：${esc(tdccDate)}</span>
          </div>
          <div class="ba-kpi-grid">
            <div class="ba-kpi">
              <div class="ba-kpi-lbl">台股追蹤家數</div>
              <div class="ba-kpi-val cyan">${twStocks.length} 檔</div>
              <div class="ba-kpi-sub">外加美日海外指標 ${overseasStocks.length} 檔</div>
            </div>
            <div class="ba-kpi">
              <div class="ba-kpi-lbl">台股平均千張大戶</div>
              <div class="ba-kpi-val amber">${avgBig1000.toFixed(1)}%</div>
              <div class="ba-kpi-sub">≥1,000 張核心主力平均持股</div>
            </div>
            <div class="ba-kpi">
              <div class="ba-kpi-lbl">台股平均小散戶 (≤5張)</div>
              <div class="ba-kpi-val">${avgRetail.toFixed(1)}%</div>
              <div class="ba-kpi-sub">越低代表籌碼越安定</div>
            </div>
            <div class="ba-kpi">
              <div class="ba-kpi-lbl">👑 高集中控盤 (≥50%)</div>
              <div class="ba-kpi-val amber">${highConcCount} 檔</div>
              <div class="ba-kpi-sub">千張大戶掌握半數以上股權</div>
            </div>
            <div class="ba-kpi">
              <div class="ba-kpi-lbl">🔥 本週主力吸籌股</div>
              <div class="ba-kpi-val up">${accumCount} 檔</div>
              <div class="ba-kpi-sub">千張大戶增＋總股東人數減</div>
            </div>
            <div class="ba-kpi">
              <div class="ba-kpi-lbl">🌐 美日藥廠平均機構持股</div>
              <div class="ba-kpi-val cyan">${avgOvInst.toFixed(1)}%</div>
              <div class="ba-kpi-sub">對照台股機構化程度</div>
            </div>
          </div>
        </div>

        <!-- 2. 個股股東結構深度透視卡 -->
        <div class="card">
          <div class="ba-focus-head">
            <div>
              <div class="ba-stock-row">
                <h2 class="ba-stock-name">${esc(cur.name)}</h2>
                <span class="ba-code">${esc(cur.id)}</span>
                <span class="ba-pill">${esc(cur.segment_label)}</span>
                <span class="ba-pill ${backerType.cls}">${backerType.label}</span>
                ${cur.licensing && cur.licensing.has_licensing ? `<span class="bio-badge is-lic">💰 擁有授權金</span>` : ''}
              </div>
              <div style="font-size:0.8rem;color:var(--text-muted);margin-top:4px;">${esc(cur.tagline || '')}</div>
            </div>
            <div class="ba-controls">
              <label style="font-size:0.78rem;font-weight:700;color:var(--text-muted);">切換檢視個股：</label>
              <select class="ba-select" id="shStockSelect">
                ${allNonIdx
                  .map(
                    (s) =>
                      `<option value="${s.id}" ${s.id === cur.id ? 'selected' : ''}>${esc(s.id)} ${esc(s.name)} (${s.market})</option>`
                  )
                  .join('')}
              </select>
              <button type="button" class="btn" id="shJumpTerminalBtn">📊 查看 K 線終端 →</button>
            </div>
          </div>

          <div class="ba-diag-banner">
            <h4>${diag.title}</h4>
            <p>${diag.body}</p>
          </div>

          <div class="ba-radar-layout">
            <div class="ba-chart-box">
              <div style="font-size:0.82rem;font-weight:800;color:#0f172a;margin-bottom:8px;text-align:center;">
                ${cm.td ? '集保股權分級圓環圖（TDCC）' : '海外股權組成圓環圖'}
              </div>
              ${buildDonutSvg(cur, cm)}
            </div>

            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="ba-grid-3">
                <div class="ba-kpi">
                  <div class="ba-kpi-lbl">千張大戶 (≥1000張)</div>
                  <div class="ba-kpi-val amber">${fmtPct(cm.big1000)}</div>
                  <div class="ba-kpi-sub">${cm.td ? `共 ${cm.td.big1000_holders} 人 ｜ 週變動 ${fmtSignedPct(cm.dBig1000)}` : '海外標的無台灣集保'}</div>
                </div>
                <div class="ba-kpi">
                  <div class="ba-kpi-lbl">≥400張大戶合計</div>
                  <div class="ba-kpi-val cyan">${fmtPct(cm.big400)}</div>
                  <div class="ba-kpi-sub">${cm.td ? `共 ${cm.td.big400_holders} 人（含中實戶）` : '—'}</div>
                </div>
                <div class="ba-kpi">
                  <div class="ba-kpi-lbl">小散戶 (≤5張)</div>
                  <div class="ba-kpi-val" style="color:#be185d;">${fmtPct(cm.retail)}</div>
                  <div class="ba-kpi-sub">${cm.retail !== null ? (cm.retail < 8 ? '散戶極少・籌碼安定' : cm.retail >= 12 ? '散戶偏多・留意震盪' : '散戶占比適中') : '—'}</div>
                </div>
                <div class="ba-kpi">
                  <div class="ba-kpi-lbl">總股東人數</div>
                  <div class="ba-kpi-val">${cm.holders !== null ? cm.holders.toLocaleString('en-US') : '—'}</div>
                  <div class="ba-kpi-sub">${cm.dHolders !== null ? `週變動 ${fmtSignedInt(cm.dHolders)} 人` : '—'}</div>
                </div>
                <div class="ba-kpi">
                  <div class="ba-kpi-lbl">董監／內部人持股</div>
                  <div class="ba-kpi-val amber">${fmtPct(cm.insiders)}</div>
                  <div class="ba-kpi-sub">經營層與主要大股東持股</div>
                </div>
                <div class="ba-kpi">
                  <div class="ba-kpi-lbl">機構／外資持股</div>
                  <div class="ba-kpi-val cyan">${fmtPct(cm.inst)}</div>
                  <div class="ba-kpi-sub">外資基金、投信與機構法人</div>
                </div>
              </div>

              <div>
                <div style="font-size:0.84rem;font-weight:800;color:#0f172a;margin-bottom:6px;">
                  🏦 主要大股東與金主持股結構明細
                </div>
                ${cb.summary ? `<div style="font-size:0.79rem;color:#334155;background:#f0f9ff;border:1px solid #bae6fd;border-radius:8px;padding:8px 11px;margin-bottom:8px;line-height:1.55;">${esc(cb.summary)}</div>` : ''}
                <div class="ba-grid-2">${investorsHtml}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- 3. 全台股生技股東結構四象限 -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">🧭 全生技族群「千張大戶 vs 小散戶」股東結構四象限（點擊任一點位可切換個股）</div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;font-size:0.74rem;font-weight:700;color:#475569;">
              <span><span class="ba-dot" style="background:#0284c7"></span> 目前選取</span>
              <span><span class="ba-dot" style="background:#dc2626"></span> 🔥 本週吸籌</span>
              <span><span class="ba-dot" style="background:#d97706"></span> 👑 大戶≥50%</span>
              <span><span class="ba-dot" style="background:#db2777"></span> 🌊 散戶≥12%</span>
            </div>
          </div>
          <div class="ba-chart-box">
            ${buildScatterSvg(twStocks, cur.id)}
          </div>
        </div>

        <!-- 4. 全站 51 檔股東結構總覽排行表 -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">📋 全站 51 檔生技股「股東結構與籌碼集中度」總覽表（點擊表頭可排序・點擊列可透視）</div>
            <span class="ba-pill">目前顯示 ${rows.length} 檔</span>
          </div>
          <div class="ba-row">
            ${filters
              .map(
                (f) =>
                  `<button type="button" class="ba-chip ${state.filter === f.id ? 'active' : ''}" data-sh-filter="${f.id}">${f.label}</button>`
              )
              .join('')}
          </div>
          <div style="overflow-x:auto;">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:42px;">#</th>
                  <th>標的</th>
                  <th>金主／屬性</th>
                  <th style="cursor:pointer;" data-sh-sort="big1000_pct">千張大戶${sortArrow('big1000_pct')}</th>
                  <th style="cursor:pointer;" data-sh-sort="big400_pct">≥400張${sortArrow('big400_pct')}</th>
                  <th style="cursor:pointer;" data-sh-sort="retail_pct">散戶(≤5張)${sortArrow('retail_pct')}</th>
                  <th style="min-width:140px;">股權結構條圖</th>
                  <th style="cursor:pointer;" data-sh-sort="dBig1000">週大戶增減${sortArrow('dBig1000')}</th>
                  <th style="cursor:pointer;" data-sh-sort="holders">總股東人數${sortArrow('holders')}</th>
                  <th style="cursor:pointer;" data-sh-sort="insiders">董監內部人${sortArrow('insiders')}</th>
                  <th style="cursor:pointer;" data-sh-sort="inst">機構／外資${sortArrow('inst')}</th>
                </tr>
              </thead>
              <tbody>
                ${rows
                  .map(({ s, m }, idx) => {
                    const bt = classifyBackerType(s);
                    const isSel = s.id === cur.id;
                    const barHtml =
                      m.td && m.big1000 !== null
                        ? `
                          <div class="chip-bar-track" style="height:10px;margin:0;" title="黃:千張大戶 ${m.big1000.toFixed(1)}% / 藍:中實戶 ${(m.mid400 || 0).toFixed(1)}% / 粉:散戶 ${m.retail.toFixed(1)}%">
                            <div class="chip-bar-whale" style="width:${m.big1000}%"></div>
                            <div class="chip-bar-mid" style="width:${m.mid400 || 0}%"></div>
                            <div style="width:${m.other || 0}%;background:#cbd5e1;"></div>
                            <div class="chip-bar-retail" style="width:${m.retail}%"></div>
                          </div>
                        `
                        : `
                          <div class="chip-bar-track" style="height:10px;margin:0;" title="藍:機構 ${fmtPct(m.inst)} / 黃:內部人 ${fmtPct(m.insiders)}">
                            <div style="width:${Math.min(100, m.inst || 0)}%;background:#0284c7;"></div>
                            <div style="width:${Math.min(100 - Math.min(100, m.inst || 0), m.insiders || 0)}%;background:#d97706;"></div>
                          </div>
                        `;
                    return `
                      <tr class="${isSel ? 'ba-table-row-active' : ''}" data-sh-row="${s.id}" style="cursor:pointer;">
                        <td><span class="ba-rank ${idx < 3 ? 'r' + (idx + 1) : ''}">${idx + 1}</span></td>
                        <td>
                          <strong>${esc(s.name)}</strong> <span class="mono" style="font-size:0.74rem;color:var(--text-dim);">${esc(s.id)}</span>
                          ${m.isAccum ? `<span class="badge-up" style="font-size:0.65rem;padding:1px 5px;border-radius:5px;margin-left:3px;">🔥吸籌</span>` : ''}
                          ${s.licensing && s.licensing.has_licensing ? `<span class="bio-badge is-lic" style="font-size:0.64rem;padding:1px 5px;margin-left:2px;">💰</span>` : ''}
                        </td>
                        <td style="font-size:0.74rem;">${bt.label}</td>
                        <td class="mono" style="font-weight:800;color:${m.isHighConc ? '#b45309' : '#0f172a'};">${fmtPct(m.big1000)}</td>
                        <td class="mono">${fmtPct(m.big400)}</td>
                        <td class="mono" style="color:${m.isRetailHeavy ? '#be185d' : '#334155'};">${fmtPct(m.retail)}</td>
                        <td>${barHtml}</td>
                        <td class="mono ${m.dBig1000 > 0 ? 'up' : m.dBig1000 < 0 ? 'down' : ''}" style="font-weight:700;">${fmtSignedPct(m.dBig1000)}</td>
                        <td class="mono">${m.holders !== null ? m.holders.toLocaleString('en-US') : '—'}${m.dHolders !== null ? `<div style="font-size:0.68rem;color:${m.dHolders < 0 ? '#dc2626' : '#64748b'};">(${fmtSignedInt(m.dHolders)})</div>` : ''}</td>
                        <td class="mono">${fmtPct(m.insiders)}</td>
                        <td class="mono" style="color:#0284c7;font-weight:700;">${fmtPct(m.inst)}</td>
                      </tr>
                    `;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    // Bind events
    const selEl = document.getElementById('shStockSelect');
    if (selEl) {
      selEl.addEventListener('change', (e) => {
        state.selectedId = e.target.value;
        render();
      });
    }

    const jumpBtn = document.getElementById('shJumpTerminalBtn');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => {
        const tabBtn = document.querySelector('.nav-tab[data-tab="terminal"]');
        if (tabBtn) tabBtn.click();
        setTimeout(() => {
          const item = document.querySelector(`.stock-list-item[data-id="${state.selectedId}"]`);
          if (item) {
            item.click();
            item.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 60);
      });
    }

    root.querySelectorAll('[data-sh-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filter = btn.dataset.shFilter;
        render();
      });
    });

    root.querySelectorAll('[data-sh-sort]').forEach((th) => {
      th.addEventListener('click', () => {
        const k = th.dataset.shSort;
        if (state.sortKey === k) {
          state.sortDir = state.sortDir === 'desc' ? 'asc' : 'desc';
        } else {
          state.sortKey = k;
          state.sortDir = k === 'retail_pct' ? 'asc' : 'desc';
        }
        render();
      });
    });

    root.querySelectorAll('[data-sh-id], [data-sh-row]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.shId || el.dataset.shRow;
        if (id) {
          state.selectedId = id;
          render();
          root.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  async function initShareholders() {
    if (state.initialized) return;
    state.initialized = true;

    let list = (window.__BIO_STOCKS_DATA__ && window.__BIO_STOCKS_DATA__.stocks) || [];
    try {
      const resp = await fetch('./data/stocks.json', { cache: 'no-store' });
      if (resp.ok) {
        const d = await resp.json();
        if (Array.isArray(d.stocks)) list = d.stocks;
      }
    } catch (_) {}

    state.stocks = list;
    render();

    const qTab = new URLSearchParams(window.location.search).get('tab');
    if (qTab === 'shareholders' || window.location.hash === '#shareholders') {
      setTimeout(() => {
        const btn = document.querySelector('.nav-tab[data-tab="shareholders"]');
        if (btn) btn.click();
      }, 80);
    }
  }

  document.addEventListener('DOMContentLoaded', initShareholders);
})();
