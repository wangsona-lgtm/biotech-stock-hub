/**
 * BIO·PULSE 「💰 授權金專題」獨立主題分頁
 * 聚焦全站 19 家擁有國際授權金（簽約金 Upfront × 里程碑金 Milestone × 銷售分潤 Royalty）之台灣生技公司
 * 直接串接每日自動更新之 stocks.json 即時股價、財報毛利率、估值與 TDCC 集保籌碼
 */
(function () {
  const STAGE_META = {
    commercial: {
      label: '💵 商轉收割期（Royalty）',
      short: '商轉收割',
      color: '#059669',
      bg: '#dcfce7',
      border: '#16a34a',
      xPos: 82,
      ids: ['4162', '6576', '6620', '6838', '1760', '4147', '6446'],
    },
    milestone: {
      label: '🚀 重磅簽約／臨床推進期',
      short: '簽約・里程碑',
      color: '#0284c7',
      bg: '#e0f2fe',
      border: '#38bdf8',
      xPos: 48,
      ids: ['6785', '6875', '4743', '6589', '6499', '4157', '4168', '6535', '6945'],
    },
    emerging: {
      label: '🌱 興櫃潛力授權組',
      short: '興櫃授權',
      color: '#7c3aed',
      bg: '#ede9fe',
      border: '#a78bfa',
      xPos: 18,
      ids: ['7754', '7729', '6634'],
    },
  };

  const state = {
    stocks: [],
    filter: 'all',
    viewMode: 'cards', // 'cards' | 'table'
    yAxis: 'gm', // 'gm' | 'whale'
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

  function getStageKey(s) {
    if (STAGE_META.commercial.ids.includes(s.id)) return 'commercial';
    if (STAGE_META.emerging.ids.includes(s.id) || s.exchange === 'ESB') return 'emerging';
    return 'milestone';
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

  function chgClass(v) {
    const n = num(v);
    if (n === null || n === 0) return 'flat';
    return n > 0 ? 'up' : 'down';
  }

  function buildStageMatrixSvg(licStocks) {
    const W = 780;
    const H = 310;
    const padL = 54;
    const padR = 26;
    const padT = 28;
    const padB = 42;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const isGm = state.yAxis === 'gm';

    const pts = licStocks.map((s, i) => {
      const sk = getStageKey(s);
      const sm = STAGE_META[sk];
      // Deterministic horizontal spread inside each stage column so labels don't collide
      const sameStage = licStocks.filter((x) => getStageKey(x) === sk);
      const idxInStage = sameStage.findIndex((x) => x.id === s.id);
      const spread = sameStage.length > 1 ? ((idxInStage / (sameStage.length - 1)) - 0.5) * 20 : 0;
      const xPct = Math.max(8, Math.min(93, sm.xPos + spread));

      const f = s.fundamentals || {};
      const td = (s.chips && s.chips.tdcc) || {};
      const yRaw = isGm ? num(f.gross_margin) : num(td.big1000_pct);
      return { s, sk, sm, xPct, yRaw };
    });

    const validY = pts.filter((p) => p.yRaw !== null);
    const minY = isGm ? 0 : 15;
    const maxY = isGm ? 105 : 85;

    const xOf = (xp) => padL + (xp / 100) * plotW;
    const yOf = (v) => padT + ((maxY - Math.min(maxY, Math.max(minY, v))) / (maxY - minY)) * plotH;

    const b1 = xOf(33);
    const b2 = xOf(66);

    const nodes = validY
      .map((p) => {
        const cx = xOf(p.xPct);
        const cy = yOf(p.yRaw);
        return `
          <g class="lic-plot-pt" data-lic-jump="${p.s.id}" style="cursor:pointer;">
            <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="6" fill="${p.sm.color}" stroke="#ffffff" stroke-width="1.6">
              <title>${esc(p.s.name)} (${p.s.id})｜${p.sm.short}｜${isGm ? '毛利率 ' + p.yRaw.toFixed(1) + '%' : '千張大戶 ' + p.yRaw.toFixed(1) + '%'}｜${esc((p.s.licensing || {}).deal_value || '')}</title>
            </circle>
            <text x="${(cx + (p.xPct > 84 ? -8 : 8)).toFixed(1)}" y="${(cy + 3.5).toFixed(1)}" text-anchor="${p.xPct > 84 ? 'end' : 'start'}" font-size="10" font-weight="700" fill="#1e293b">${esc(p.s.name)}</text>
          </g>
        `;
      })
      .join('');

    return `
      <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="台灣授權金生技公司商業化階段矩陣圖">
        <rect x="${padL}" y="${padT}" width="${b1 - padL}" height="${plotH}" fill="rgba(124,58,237,0.06)" />
        <rect x="${b1}" y="${padT}" width="${b2 - b1}" height="${plotH}" fill="rgba(2,132,199,0.06)" />
        <rect x="${b2}" y="${padT}" width="${W - padR - b2}" height="${plotH}" fill="rgba(5,150,105,0.07)" />

        <line x1="${b1.toFixed(1)}" y1="${padT}" x2="${b1.toFixed(1)}" y2="${H - padB}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4" />
        <line x1="${b2.toFixed(1)}" y1="${padT}" x2="${b2.toFixed(1)}" y2="${H - padB}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4" />
        <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="none" stroke="#cbd5e1" stroke-width="1" />

        <text x="${(padL + b1) / 2}" y="${padT + 15}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#6d28d9">Stage 1：興櫃潛力授權</text>
        <text x="${(b1 + b2) / 2}" y="${padT + 15}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">Stage 2：重磅簽約／臨床里程碑</text>
        <text x="${(b2 + W - padR) / 2}" y="${padT + 15}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#047857">Stage 3：美國／全球商轉收割 Royalty</text>

        <text x="${padL + plotW / 2}" y="${H - 10}" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">商業化成熟度（初期授權 ➔ 里程碑推進 ➔ 穩定權利金現金牛） ➔</text>
        <text x="16" y="${padT + plotH / 2}" transform="rotate(-90 16 ${padT + plotH / 2})" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">${isGm ? '最新毛利率 %（純權利金常達 70%~95%） ➔' : 'TDCC 千張大戶持股比例 % ➔'}</text>

        ${nodes}
      </svg>
    `;
  }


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

  function render() {
    const root = document.getElementById('licensingHubRoot');
    if (!root || !state.stocks.length) return;

    const allLic = state.stocks.filter((s) => s.licensing && s.licensing.has_licensing);
    const commCount = allLic.filter((s) => getStageKey(s) === 'commercial').length;
    const mileCount = allLic.filter((s) => getStageKey(s) === 'milestone').length;
    const emgCount = allLic.filter((s) => getStageKey(s) === 'emerging').length;
    const usCount = allLic.filter((s) => s.intl_coop && s.intl_coop.has_us).length;
    const jpCount = allLic.filter((s) => s.intl_coop && s.intl_coop.has_jp).length;

    const gmVals = allLic.map((s) => num((s.fundamentals || {}).gross_margin)).filter((v) => v !== null && v > 0);
    const avgGm = gmVals.length ? gmVals.reduce((a, b) => a + b, 0) / gmVals.length : 0;
    const whaleVals = allLic.map((s) => num((s.chips && s.chips.tdcc && s.chips.tdcc.big1000_pct))).filter((v) => v !== null);
    const avgWhale = whaleVals.length ? whaleVals.reduce((a, b) => a + b, 0) / whaleVals.length : 0;
    const upCount = allLic.filter((s) => (s.latest && s.latest.change_pct) > 0).length;
    const downCount = allLic.filter((s) => (s.latest && s.latest.change_pct) < 0).length;

    const filtered = allLic.filter((s) => {
      if (state.filter === 'commercial') return getStageKey(s) === 'commercial';
      if (state.filter === 'milestone') return getStageKey(s) === 'milestone';
      if (state.filter === 'emerging') return getStageKey(s) === 'emerging';
      if (state.filter === 'us') return Boolean(s.intl_coop && s.intl_coop.has_us);
      if (state.filter === 'jp') return Boolean(s.intl_coop && s.intl_coop.has_jp);
      return true;
    });

    // Sort: commercial first, then milestone, then emerging; within stage by 20d return desc
    const stageOrder = { commercial: 1, milestone: 2, emerging: 3 };
    filtered.sort((a, b) => {
      const sa = stageOrder[getStageKey(a)] || 9;
      const sb = stageOrder[getStageKey(b)] || 9;
      if (sa !== sb) return sa - sb;
      return ((b.metrics && b.metrics.ret_20d) || -999) - ((a.metrics && a.metrics.ret_20d) || -999);
    });

    const filters = [
      { id: 'all', label: `💰 全部授權金標的 (${allLic.length})` },
      { id: 'commercial', label: `💵 商轉收割期 Royalty (${commCount})` },
      { id: 'milestone', label: `🚀 重磅簽約／里程碑 (${mileCount})` },
      { id: 'emerging', label: `🌱 興櫃潛力授權 (${emgCount})` },
      { id: 'us', label: `🇺🇸 歐美授權夥伴 (${usCount})` },
      { id: 'jp', label: `🇯🇵 日本授權夥伴 (${jpCount})` },
    ];

    const cardsHtml = `
      <div class="ba-grid-2">
        ${filtered
          .map((s) => {
            const lic = s.licensing || {};
            const sk = getStageKey(s);
            const sm = STAGE_META[sk];
            const f = s.fundamentals || {};
            const td = (s.chips && s.chips.tdcc) || {};
            const pct = s.latest ? s.latest.change_pct : null;
            return `
              <article class="card" style="margin:0;border-left:4px solid ${sm.color};display:flex;flex-direction:column;gap:10px;">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
                  <div>
                    <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
                      <strong style="font-size:1.05rem;color:#0f172a;">${esc(s.name)}</strong>
                      <span class="ba-code">${esc(s.id)}</span>
                      <span style="font-size:0.7rem;font-weight:800;padding:2px 8px;border-radius:999px;background:${sm.bg};color:${sm.color};border:1px solid ${sm.border};">${sm.short}</span>
                      <span class="ba-pill" style="font-size:0.68rem;">${esc(s.exchange)}</span>
                    </div>
                    <div style="font-size:0.76rem;color:#475569;margin-top:3px;">${esc(s.en_name)}</div>
                  </div>
                  <div style="text-align:right;">
                    <div class="mono ${chgClass(pct)}" style="font-size:1.08rem;font-weight:800;">${s.latest ? s.latest.close : '—'} <span style="font-size:0.72rem;">TWD</span></div>
                    <div class="mono ${chgClass(pct)}" style="font-size:0.76rem;font-weight:700;">${fmtSignedPct(pct)}</div>
                  </div>
                </div>

                <div style="background:linear-gradient(135deg,#ecfdf5,#f8fafc);border:1px solid #a7f3d0;border-radius:10px;padding:10px 12px;font-size:0.79rem;line-height:1.55;color:#0f172a;">
                  <div><span style="color:#475569;font-weight:600;">💊 授權藥物：</span><strong>${esc(lic.drug)}</strong></div>
                  <div><span style="color:#475569;font-weight:600;">🤝 國際夥伴：</span><strong>${esc(lic.partner)}</strong></div>
                  <div><span style="color:#475569;font-weight:600;">💰 合約規模：</span><strong style="color:#047857;">${esc(lic.deal_value)}</strong></div>
                  <div><span style="color:#475569;font-weight:600;">📈 收入模式：</span>${esc(lic.revenue_type)}</div>
                  <div><span style="color:#475569;font-weight:600;">📍 目前進度：</span>${esc(lic.stage)}</div>
                </div>

                <div style="font-size:0.77rem;color:#334155;line-height:1.5;">${esc(lic.summary)}</div>

                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding-top:8px;border-top:1px solid #e2e8f0;margin-top:auto;">
                  <div class="mono" style="font-size:0.73rem;color:#475569;display:flex;gap:10px;flex-wrap:wrap;">
                    <span>毛利 <strong style="color:#b45309;">${fmtPct(f.gross_margin)}</strong></span>
                    <span>P/B <strong>${num(f.pb) !== null ? f.pb.toFixed(2) + 'x' : '—'}</strong></span>
                    <span>大戶 <strong style="color:#0284c7;">${fmtPct(td.big1000_pct)}</strong></span>
                  </div>
                  <div style="display:flex;gap:6px;">
                    <button type="button" class="btn" style="padding:4px 9px;font-size:0.73rem;" data-lic-jump="${s.id}">📊 K 線</button>
                    <button type="button" class="btn" style="padding:4px 9px;font-size:0.73rem;" data-lic-sh="${s.id}">🏛️ 股東結構</button>
                  </div>
                </div>
              </article>
            `;
          })
          .join('')}
      </div>
    `;

    const tableHtml = `
      <div style="overflow-x:auto;">
        <table class="data-table">
          <thead>
            <tr>
              <th>公司</th>
              <th>授權階段</th>
              <th>最新價 / 漲跌</th>
              <th>授權藥物／核心產品</th>
              <th>國際授權夥伴</th>
              <th>授權金與分潤規模</th>
              <th>毛利率</th>
              <th>P/B · P/E</th>
              <th>千張大戶</th>
            </tr>
          </thead>
          <tbody>
            ${filtered
              .map((s) => {
                const lic = s.licensing || {};
                const sm = STAGE_META[getStageKey(s)];
                const f = s.fundamentals || {};
                const td = (s.chips && s.chips.tdcc) || {};
                const pct = s.latest ? s.latest.change_pct : null;
                return `
                  <tr data-lic-jump="${s.id}" style="cursor:pointer;">
                    <td>
                      <strong>${esc(s.name)}</strong>
                      <div class="mono" style="font-size:0.72rem;color:var(--text-dim);">${esc(s.id)} · ${esc(s.exchange)}</div>
                    </td>
                    <td><span style="font-size:0.7rem;font-weight:800;padding:2px 8px;border-radius:999px;background:${sm.bg};color:${sm.color};border:1px solid ${sm.border};white-space:nowrap;">${sm.short}</span></td>
                    <td class="mono ${chgClass(pct)}" style="font-weight:700;white-space:nowrap;">${s.latest ? s.latest.close : '—'}<div style="font-size:0.72rem;">${fmtSignedPct(pct)}</div></td>
                    <td style="max-width:190px;white-space:normal;font-size:0.76rem;font-weight:600;">${esc(lic.drug)}</td>
                    <td style="max-width:170px;white-space:normal;font-size:0.76rem;color:#0369a1;font-weight:600;">${esc(lic.partner)}</td>
                    <td style="max-width:220px;white-space:normal;font-size:0.75rem;color:#047857;font-weight:600;">${esc(lic.deal_value)}</td>
                    <td class="mono" style="color:#b45309;font-weight:700;">${fmtPct(f.gross_margin)}</td>
                    <td class="mono" style="font-size:0.75rem;">${num(f.pb) !== null ? f.pb.toFixed(2) + 'x' : '—'} / ${num(f.pe) !== null ? f.pe.toFixed(1) + 'x' : '虧損'}</td>
                    <td class="mono" style="font-weight:700;">${fmtPct(td.big1000_pct)}</td>
                  </tr>
                `;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    `;

    root.innerHTML = `
      <div class="ba-wrap">
        <!-- 1. 主題 Hero 與總覽 KPI -->
        <div class="card" style="background:linear-gradient(135deg,#ecfdf5 0%,#ffffff 55%,#eff6ff 100%);border:1.5px solid #6ee7b7;">
          <div class="ba-focus-head">
            <div>
              <div class="ba-stock-row">
                <span class="bio-badge is-lic">💰 獨立專題主題</span>
                <span class="ba-pill cyan">Upfront 簽約金 × Milestone 里程碑 × Royalty 銷售分潤</span>
              </div>
              <h2 class="ba-stock-name" style="margin-top:6px;">台灣生技「授權金商業模式」全艦隊專題（${allLic.length} 家精選標的）</h2>
              <div style="font-size:0.82rem;color:#334155;margin-top:4px;line-height:1.55;">
                聚焦將台灣研發新藥／生物相似藥／高階醫材成功授權國際藥廠、具備實質簽約金、臨床里程碑金或美國／全球銷售權利金分潤之上市櫃與興櫃生技公司。
              </div>
            </div>
          </div>

          <div class="ba-kpi-grid">
            <div class="ba-kpi">
              <div class="ba-kpi-lbl">收錄授權金公司</div>
              <div class="ba-kpi-val" style="color:#047857;">${allLic.length} 檔</div>
              <div class="ba-kpi-sub">漲 ${upCount} / 跌 ${downCount} / 平 ${allLic.length - upCount - downCount}</div>
            </div>
            <div class="ba-kpi">
              <div class="ba-kpi-lbl">💵 商轉收割期</div>
              <div class="ba-kpi-val" style="color:#059669;">${commCount} 檔</div>
              <div class="ba-kpi-sub">已上市收取銷售權利金 Royalty</div>
            </div>
            <div class="ba-kpi">
              <div class="ba-kpi-lbl">🚀 重磅簽約／里程碑</div>
              <div class="ba-kpi-val cyan">${mileCount} 檔</div>
              <div class="ba-kpi-sub">已簽國際大案・推進臨床取證</div>
            </div>
            <div class="ba-kpi">
              <div class="ba-kpi-lbl">🌱 興櫃潛力授權</div>
              <div class="ba-kpi-val" style="color:#7c3aed;">${emgCount} 檔</div>
              <div class="ba-kpi-sub">罕病／幹細胞美日授權黑馬</div>
            </div>
            <div class="ba-kpi">
              <div class="ba-kpi-lbl">族群平均毛利率</div>
              <div class="ba-kpi-val amber">${avgGm.toFixed(1)}%</div>
              <div class="ba-kpi-sub">輕資產授權具超高毛利特性</div>
            </div>
            <div class="ba-kpi">
              <div class="ba-kpi-lbl">平均千張大戶持股</div>
              <div class="ba-kpi-val cyan">${avgWhale.toFixed(1)}%</div>
              <div class="ba-kpi-sub">大戶籌碼集中度參考</div>
            </div>
          </div>
        </div>

        <!-- 2. 三階段授權金商業模式教學卡片 -->
        <div class="ba-grid-3">
          <div class="ba-info-card" style="border-top:3px solid #7c3aed;">
            <h4>① 簽約金（Upfront Fee）</h4>
            <p>授權合約簽署後立即入帳，不須退還，能快速挹注現金流並驗證技術含金量。代表如<strong>昱展新藥 (6785)</strong> 收取 Indivior 1,500 萬美元簽約金直接轉虧為盈、<strong>國邑* (6875)</strong> 獲 Liquidia 1,000 萬美元簽約金。</p>
          </div>
          <div class="ba-info-card" style="border-top:3px solid #0284c7;">
            <h4>② 開發與藥證里程碑金（Milestones）</h4>
            <p>隨臨床二／三期達標、NDA 送件、FDA／PMDA 核准分階段認列，能大幅分攤跨國臨床燒錢壓力。代表如<strong>合一 (4743)</strong>、<strong>台康生技 (6589)</strong>、<strong>益安 (6499)</strong>、<strong>太景*-KY (4157)</strong>、<strong>醣聯 (4168)</strong>、<strong>安基生技 (7754)</strong>。</p>
          </div>
          <div class="ba-info-card" style="border-top:3px solid #059669;">
            <h4>③ 上市銷售權利金（Royalty）</h4>
            <p>新藥上市後依終端淨銷售額抽取固定或階梯比例分潤（常達 10%~20%+），毛利率極高且具複利成長性，是估值從「本淨比 P/B」跨入「本益比 P/E」的關鍵！代表如<strong>智擎 (4162)</strong>、<strong>逸達 (6576)</strong>、<strong>漢達 (6620)</strong>、<strong>台新藥 (6838)</strong>、<strong>寶齡富錦 (1760)</strong>。</p>
          </div>
        </div>

        <!-- 3. 商業化階段 × 毛利率／籌碼視覺矩陣 -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">📈 授權金三階段商業化進程圖（點擊任一圓點可直接查看 K 線與財務）</div>
            <div class="ba-row" style="margin:0;">
              <button type="button" class="ba-chip ${state.yAxis === 'gm' ? 'active' : ''}" data-lic-y="gm">縱軸：毛利率 %</button>
              <button type="button" class="ba-chip ${state.yAxis === 'whale' ? 'active' : ''}" data-lic-y="whale">縱軸：千張大戶 %</button>
            </div>
          </div>
          <div class="ba-chart-box">
            ${buildStageMatrixSvg(allLic)}
          </div>
        </div>

        <!-- 4. 19 家授權金標的完整卡片 / 總覽表 -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">📋 擁有授權金公司完整檔案（目前顯示 ${filtered.length} 家）</div>
            <div class="ba-row" style="margin:0;">
              <button type="button" class="ba-chip ${state.viewMode === 'cards' ? 'active' : ''}" data-lic-view="cards">🗂️ 卡片詳解</button>
              <button type="button" class="ba-chip ${state.viewMode === 'table' ? 'active' : ''}" data-lic-view="table">📑 總覽比較表</button>
            </div>
          </div>
          <div class="ba-row">
            ${filters
              .map(
                (f) =>
                  `<button type="button" class="ba-chip ${state.filter === f.id ? 'active' : ''}" data-lic-filter="${f.id}">${f.label}</button>`
              )
              .join('')}
          </div>
          ${state.viewMode === 'cards' ? cardsHtml : tableHtml}
        </div>

        <!-- 4.5 各族群 EPS 結構橫向對比圖（凸顯新藥研發與興櫃授權占比） -->
        ${buildAllSegmentsEpsSvg(['new_drug_hub', 'esb_biotech'])}

        <!-- 5. 課堂財報判讀三大關鍵提醒 -->
        <div class="card" style="background:linear-gradient(135deg,#fffbeb,#f8fafc);border:1px solid #f59e0b;">
          <div class="card-header" style="margin-bottom:8px;">
            <div class="card-title" style="color:#92400e;">🎓 授權金生技股財報判讀三大關鍵（上課重點整理）</div>
            <span class="ba-pill amber">研究教學指引・非投資建議</span>
          </div>
          <div class="ba-grid-3">
            <div class="ba-info-card">
              <h4>1. 區分「一次性簽約金」與「經常性權利金」</h4>
              <p>簽約金入帳常使單季 EPS 暴增，但不可直接乘以 4 推算全年本益比；真正支撐長線估值的是藥品上市後逐季放大的終端銷售分潤（Royalty）。</p>
            </div>
            <div class="ba-info-card">
              <h4>2. 看穿「最高總授權金額」背後的達成門檻</h4>
              <p>新聞標題常見「數億美元授權大案」，實務上多數金額落在後期銷售里程碑；研讀合約時應重點檢視「簽約金比例」、「退貨／終止條款」及授權夥伴的商業推廣實力。</p>
            </div>
            <div class="ba-info-card">
              <h4>3. 搭配毛利率、OCF 與專利年限驗證含金量</h4>
              <p>純權利金分潤模式毛利率常高於 75%，但需同步檢視營業現金流（OCF）是否實質收現，以及主力授權藥品專利到期前是否已備妥下一代接棒管線（如拿百磷後之新藥接軌）。</p>
            </div>
          </div>
        </div>
      </div>
    `;

    // Bind interactive controls
    root.querySelectorAll('[data-lic-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filter = btn.dataset.licFilter;
        render();
      });
    });
    root.querySelectorAll('[data-lic-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.viewMode = btn.dataset.licView;
        render();
      });
    });
    root.querySelectorAll('[data-lic-y]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.yAxis = btn.dataset.licY;
        render();
      });
    });
    root.querySelectorAll('[data-lic-jump]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.licJump;
        const tabBtn = document.querySelector('.nav-tab[data-tab="terminal"]');
        if (tabBtn) tabBtn.click();
        setTimeout(() => {
          const item = document.querySelector(`.stock-list-item[data-id="${id}"]`);
          if (item) {
            item.click();
            item.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 60);
      });
    });
    root.querySelectorAll('[data-lic-sh]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.licSh;
        const tabBtn = document.querySelector('.nav-tab[data-tab="shareholders"]');
        if (tabBtn) tabBtn.click();
        setTimeout(() => {
          const sel = document.getElementById('shStockSelect');
          if (sel) {
            sel.value = id;
            sel.dispatchEvent(new Event('change'));
          }
        }, 80);
      });
    });
  }

  async function initLicensingHub() {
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
    if (qTab === 'licensing-hub' || window.location.hash === '#licensing-hub') {
      setTimeout(() => {
        const btn = document.querySelector('.nav-tab[data-tab="licensing-hub"]');
        if (btn) btn.click();
      }, 80);
    }
  }

  document.addEventListener('DOMContentLoaded', initLicensingHub);
})();
