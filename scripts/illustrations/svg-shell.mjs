const FONT = "'Pretendard Variable','Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif";

export function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function wrapSvg({ kicker, title, note, body }) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450" role="img" aria-label="${esc(title)}">
  <defs>
    <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#eceae4" stroke-width="0.8"/>
    </pattern>
    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2f5d50"/>
    </marker>
    <marker id="arrowWarn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect width="800" height="450" fill="#f7f6f2"/>
  <rect x="20" y="20" width="760" height="410" rx="8" fill="#ffffff" stroke="#e5e2dc" stroke-width="1.2"/>
  <rect x="20" y="20" width="760" height="62" rx="8" fill="#faf9f6"/>
  <line x1="20" y1="82" x2="780" y2="82" stroke="#e5e2dc" stroke-width="1"/>
  <rect x="40" y="34" width="6" height="34" rx="2" fill="#2f5d50"/>
  <text x="58" y="48" font-family="${FONT}" font-size="11" font-weight="600" fill="#2f5d50" letter-spacing="0.04em">${esc(kicker)}</text>
  <text x="58" y="70" font-family="${FONT}" font-size="18" font-weight="700" fill="#1c1917">${esc(title)}</text>
  <g>${body}</g>
  <line x1="40" y1="396" x2="760" y2="396" stroke="#eeece6" stroke-width="1"/>
  <text x="40" y="416" font-family="${FONT}" font-size="11.5" fill="#78716c">${esc(note)}</text>
  <text x="760" y="416" text-anchor="end" font-family="${FONT}" font-size="11" font-weight="600" fill="#a8a29e">이사·집관리 노트</text>
</svg>`;
}

/**
 * Clean 4-step editorial workflow diagram (horizontal 4 cards with step badges & arrows)
 */
export function renderStepsBody(steps, tip) {
  const cardW = 162;
  const gap = 18;
  const startX = 48;
  const y = 112;
  const cardH = 220;

  const cards = steps
    .slice(0, 4)
    .map((st, idx) => {
      const x = startX + idx * (cardW + gap);
      const isLast = idx === steps.length - 1;
      const lines = st.lines || [];
      const textLines = lines
        .map(
          (ln, li) =>
            `<text x="${x + 14}" y="${y + 114 + li * 20}" font-family="${FONT}" font-size="12" fill="#57534e">${esc(ln)}</text>`
        )
        .join("");
      const arrow = !isLast
        ? `<line x1="${x + cardW + 3}" y1="${y + 110}" x2="${x + cardW + gap - 3}" y2="${y + 110}" stroke="#2f5d50" stroke-width="1.8" marker-end="url(#arrow)"/>`
        : "";
      const accent = st.warn ? "#b45309" : "#2f5d50";
      const softBg = st.warn ? "#fef3c7" : "#e8f0ed";
      return `
        <rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" rx="7" fill="#fafaf8" stroke="#e5e2dc" stroke-width="1.2"/>
        <rect x="${x}" y="${y}" width="${cardW}" height="6" rx="3" fill="${accent}"/>
        <circle cx="${x + 28}" cy="${y + 34}" r="14" fill="${softBg}"/>
        <text x="${x + 28}" y="${y + 39}" text-anchor="middle" font-family="${FONT}" font-size="12.5" font-weight="700" fill="${accent}">0${idx + 1}</text>
        <text x="${x + 50}" y="${y + 39}" font-family="${FONT}" font-size="11.5" font-weight="600" fill="#78716c">${esc(st.tag || `단계 ${idx + 1}`)}</text>
        <text x="${x + 14}" y="${y + 78}" font-family="${FONT}" font-size="14" font-weight="700" fill="#1c1917">${esc(st.heading)}</text>
        <line x1="${x + 14}" y1="${y + 90}" x2="${x + cardW - 14}" y2="${y + 90}" stroke="#e7e5e4" stroke-width="1"/>
        ${textLines}
        ${st.metric ? `<rect x="${x + 12}" y="${y + cardH - 36}" width="${cardW - 24}" height="24" rx="4" fill="${softBg}"/><text x="${x + cardW / 2}" y="${y + cardH - 20}" text-anchor="middle" font-family="${FONT}" font-size="11.5" font-weight="700" fill="${accent}">${esc(st.metric)}</text>` : ""}
        ${arrow}
      `;
    })
    .join("");

  const tipBar = tip
    ? `<rect x="48" y="346" width="704" height="36" rx="6" fill="#f3f6f4" stroke="#d5e2dc" stroke-width="1"/>
       <text x="64" y="369" font-family="${FONT}" font-size="12.5" font-weight="600" fill="#2f5d50">핵심 기준</text>
       <text x="130" y="369" font-family="${FONT}" font-size="12.5" fill="#292524">${esc(tip)}</text>`
    : "";

  return `${cards}${tipBar}`;
}

/**
 * Side-by-side comparison visual (Left vs Right editorial panels with visual header icons & spec rows)
 */
export function renderCompareBody({ left, right, footerTip, sceneSvg = "" }) {
  const renderPanel = (p, x, accent, softBg) => {
    const rows = p.items
      .map(
        (item, i) => `
        <g transform="translate(${x + 18}, ${188 + i * 38})">
          <circle cx="7" cy="-4" r="3.5" fill="${accent}"/>
          <text x="18" y="0" font-family="${FONT}" font-size="12.5" font-weight="600" fill="#1c1917">${esc(item.k)}</text>
          <text x="18" y="16" font-family="${FONT}" font-size="11.5" fill="#57534e">${esc(item.v)}</text>
        </g>`
      )
      .join("");
    return `
      <rect x="${x}" y="102" width="338" height="236" rx="8" fill="#fafaf8" stroke="#e5e2dc" stroke-width="1.2"/>
      <rect x="${x}" y="102" width="338" height="58" rx="8" fill="${softBg}"/>
      <text x="${x + 18}" y="125" font-family="${FONT}" font-size="11.5" font-weight="700" fill="${accent}">${esc(p.badge)}</text>
      <text x="${x + 18}" y="148" font-family="${FONT}" font-size="16" font-weight="700" fill="#1c1917">${esc(p.title)}</text>
      ${rows}
    `;
  };

  const tipBar = footerTip
    ? `<rect x="48" y="348" width="704" height="34" rx="6" fill="#f5f5f2" stroke="#e5e2dc"/>
       <text x="64" y="369" font-family="${FONT}" font-size="12.5" fill="#44403c">${esc(footerTip)}</text>`
    : "";

  return `
    ${renderPanel(left, 48, left.warn ? "#b45309" : "#2f5d50", left.warn ? "#fef3c7" : "#e8f0ed")}
    ${renderPanel(right, 414, right.warn ? "#b91c1c" : "#1e40af", right.warn ? "#fee2e2" : "#e0ecff")}
    <circle cx="400" cy="220" r="16" fill="#ffffff" stroke="#d6d3d1" stroke-width="1.2"/>
    <text x="400" y="225" text-anchor="middle" font-family="${FONT}" font-size="11.5" font-weight="700" fill="#57534e">VS</text>
    ${sceneSvg}
    ${tipBar}
  `;
}

/**
 * Illustrated blueprint + right-side callout specs panel
 */
export function renderBlueprintBody({ drawingSvg, specs, bottomNote }) {
  const specRows = specs
    .map((sp, i) => {
      const y = 122 + i * 62;
      const accent = sp.warn ? "#b45309" : "#2f5d50";
      const bg = sp.warn ? "#fffbeb" : "#f5f8f6";
      return `
        <rect x="482" y="${y}" width="272" height="52" rx="6" fill="${bg}" stroke="#e5e2dc" stroke-width="1"/>
        <rect x="482" y="${y}" width="4" height="52" rx="2" fill="${accent}"/>
        <text x="498" y="${y + 21}" font-family="${FONT}" font-size="12.5" font-weight="700" fill="#1c1917">${esc(sp.label)}</text>
        <text x="498" y="${y + 40}" font-family="${FONT}" font-size="11.5" fill="#57534e">${esc(sp.detail)}</text>
      `;
    })
    .join("");

  return `
    <rect x="44" y="102" width="420" height="278" rx="8" fill="url(#grid)" stroke="#e5e2dc" stroke-width="1.2"/>
    <g transform="translate(44, 102)">${drawingSvg}</g>
    ${specRows}
    ${bottomNote ? `<text x="482" y="376" font-family="${FONT}" font-size="11.5" font-weight="600" fill="#2f5d50">${esc(bottomNote)}</text>` : ""}
  `;
}
