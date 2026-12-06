const F = "'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif";

export const DRAWINGS_A = {
  // manual-00: 사다리차 vs 엘리베이터 작업 구조
  "manual-00": `
    <rect x="28" y="34" width="128" height="214" rx="4" fill="#f5f5f2" stroke="#57534e" stroke-width="1.6"/>
    <text x="92" y="24" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">아파트 외벽 · 베란다</text>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="46" y="${50 + i * 38}" width="36" height="24" rx="2" fill="#e0ecff" stroke="#64748b" stroke-width="1"/><rect x="102" y="${50 + i * 38}" width="36" height="24" rx="2" fill="#e0ecff" stroke="#64748b" stroke-width="1"/>`).join("")}
    <rect x="102" y="50" width="36" height="24" rx="2" fill="#d1fae5" stroke="#2f5d50" stroke-width="2"/>
    <line x1="138" y1="62" x2="294" y2="220" stroke="#2f5d50" stroke-width="6" stroke-linecap="round"/>
    <line x1="146" y1="62" x2="302" y2="220" stroke="#2f5d50" stroke-width="2.5" stroke-dasharray="4 6"/>
    <rect x="200" y="122" width="32" height="22" rx="3" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
    <text x="216" y="137" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#92400e">짐</text>
    <rect x="278" y="218" width="106" height="30" rx="4" fill="#2f5d50"/>
    <rect x="352" y="206" width="32" height="22" rx="3" fill="#475569"/>
    <circle cx="300" cy="252" r="10" fill="#1c1917"/>
    <circle cx="364" cy="252" r="10" fill="#1c1917"/>
    <line x1="162" y1="264" x2="386" y2="264" stroke="#b45309" stroke-width="1.4" marker-start="url(#arrowWarn)" marker-end="url(#arrowWarn)"/>
    <text x="274" y="274" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#b45309">주차 공간 폭 3m · 길이 8m+ 필수</text>
    <text x="250" y="106" font-family="${F}" font-size="10.5" font-weight="600" fill="#2f5d50">사다리 각도 45~70°</text>
    <text x="250" y="122" font-family="${F}" font-size="10" fill="#57534e">전선·가로수 간섭 점검</text>
  `,

  // manual-01: 포장이사 서면 계약서 특약 체크 도면
  "manual-01": `
    <rect x="74" y="24" width="272" height="232" rx="6" fill="#ffffff" stroke="#57534e" stroke-width="1.6"/>
    <rect x="74" y="24" width="272" height="38" rx="6" fill="#e8f0ed"/>
    <text x="210" y="48" text-anchor="middle" font-family="${F}" font-size="13" font-weight="700" fill="#1c1917">포장이사 표준계약서 특약란</text>
    ${[
      ["1. 적재량 확정", "5톤 차량 1대 기준, 추가금 없음"],
      ["2. 작업 인원", "남성 3명 + 여성 1명 정직원 투입"],
      ["3. 파손 배상", "적재물배상보험 가입·현장 확인"],
      ["4. 사다리·식대", "사다리차 비용 및 식대 별도 없음"],
    ]
      .map(
        ([k, v], i) => `
      <rect x="94" y="${78 + i * 40}" width="16" height="16" rx="3" fill="#2f5d50"/>
      <path d="M ${98} ${86 + i * 40} l 3 3 l 6 -6" fill="none" stroke="#fff" stroke-width="2"/>
      <text x="120" y="${90 + i * 40}" font-family="${F}" font-size="11.5" font-weight="700" fill="#1c1917">${k}</text>
      <text x="120" y="${105 + i * 40}" font-family="${F}" font-size="10.5" fill="#57534e">${v}</text>
    `
      )
      .join("")}
    <circle cx="308" cy="226" r="18" fill="none" stroke="#b91c1c" stroke-width="2"/>
    <text x="308" y="230" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#b91c1c">서명·날인</text>
  `,

  // manual-02: 전기·가스·수도 계량기 3종 정산 구조
  "manual-02": `
    ${[
      { x: 26, title: "전기 계량기", sub: "한전 123", val: "04821 kWh", col: "#b45309", bg: "#fef3c7" },
      { x: 152, title: "도시가스", sub: "관할 도시가스", val: "1205.4 m³", col: "#2f5d50", bg: "#e8f0ed" },
      { x: 278, title: "수도 계량기", sub: "관리실·수도사업소", val: "00319 m³", col: "#1e40af", bg: "#e0ecff" },
    ]
      .map(
        (m) => `
      <rect x="${m.x}" y="38" width="114" height="148" rx="8" fill="#ffffff" stroke="#57534e" stroke-width="1.5"/>
      <rect x="${m.x}" y="38" width="114" height="34" rx="8" fill="${m.bg}"/>
      <text x="${m.x + 57}" y="60" text-anchor="middle" font-family="${F}" font-size="12" font-weight="700" fill="${m.col}">${m.title}</text>
      <rect x="${m.x + 12}" y="88" width="90" height="32" rx="4" fill="#1c1917"/>
      <text x="${m.x + 57}" y="109" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="#a7f3d0">${m.val}</text>
      <text x="${m.x + 57}" y="144" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="600" fill="#44403c">당일 지침 촬영</text>
      <text x="${m.x + 57}" y="164" text-anchor="middle" font-family="${F}" font-size="10" fill="#78716c">${m.sub}</text>
    `
      )
      .join("")}
    <rect x="26" y="206" width="366" height="48" rx="6" fill="#fef2f2" stroke="#fecaca" stroke-width="1.2"/>
    <text x="209" y="226" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#b91c1c">자동이체 해지 필수 (전출 당일)</text>
    <text x="209" y="244" text-anchor="middle" font-family="${F}" font-size="10.5" fill="#7f1d1d">계좌·카드 자동납부 미해지 시 다음 세입자 요금 이중 출금 주의</text>
  `,

  // manual-03: 셀프 입주 청소 동선 (위 -> 아래, 안 -> 밖)
  "manual-03": `
    <rect x="34" y="32" width="352" height="196" rx="6" fill="#ffffff" stroke="#57534e" stroke-width="1.6"/>
    <line x1="34" y1="90" x2="386" y2="90" stroke="#e5e2dc" stroke-dasharray="4 4"/>
    <line x1="34" y1="162" x2="386" y2="162" stroke="#e5e2dc" stroke-dasharray="4 4"/>
    <text x="52" y="66" font-family="${F}" font-size="12" font-weight="700" fill="#2f5d50">① 천장 · 몰딩 · 조명등</text>
    <text x="260" y="66" font-family="${F}" font-size="10.5" fill="#57534e">마른 먼지 털기</text>
    <text x="52" y="130" font-family="${F}" font-size="12" font-weight="700" fill="#1e40af">② 창틀 · 수납장 · 벽면</text>
    <text x="260" y="130" font-family="${F}" font-size="10.5" fill="#57534e">서랍 분리 후 닦기</text>
    <text x="52" y="198" font-family="${F}" font-size="12" font-weight="700" fill="#b45309">③ 바닥 · 배수구 · 현관</text>
    <text x="260" y="198" font-family="${F}" font-size="10.5" fill="#57534e">진공 흡입 → 물걸레</text>
    <line x1="20" y1="42" x2="20" y2="218" stroke="#2f5d50" stroke-width="2.5" marker-end="url(#arrow)"/>
    <text x="210" y="254" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#1c1917">기본 원칙: 위에서 아래로 · 안쪽 방에서 현관 방향으로</text>
  `,

  // manual-04: 대형 가전·가구 3중 보호 포장 단면
  "manual-04": `
    <rect x="42" y="54" width="150" height="170" rx="6" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
    <rect x="52" y="64" width="130" height="72" rx="3" fill="#ffffff" stroke="#94a3b8"/>
    <rect x="52" y="144" width="130" height="70" rx="3" fill="#ffffff" stroke="#94a3b8"/>
    <rect x="34" y="46" width="24" height="24" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <rect x="176" y="46" width="24" height="24" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <rect x="34" y="208" width="24" height="24" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <rect x="176" y="208" width="24" height="24" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <rect x="28" y="40" width="178" height="198" rx="10" fill="none" stroke="#2f5d50" stroke-width="2.2" stroke-dasharray="6 4"/>
    <text x="117" y="106" text-anchor="middle" font-family="${F}" font-size="12" font-weight="700" fill="#334155">냉장고 · 가전</text>
    <text x="117" y="182" text-anchor="middle" font-family="${F}" font-size="10.5" fill="#475569">도어 테이프 고정</text>
    <line x1="206" y1="58" x2="242" y2="58" stroke="#b45309" stroke-width="1.5"/>
    <text x="248" y="62" font-family="${F}" font-size="11.5" font-weight="700" fill="#b45309">모서리 골판지 보호대</text>
    <line x1="206" y1="118" x2="242" y2="118" stroke="#2f5d50" stroke-width="1.5"/>
    <text x="248" y="122" font-family="${F}" font-size="11.5" font-weight="700" fill="#2f5d50">전용 누빔 커버 + 랩핑</text>
    <line x1="184" y1="178" x2="242" y2="178" stroke="#475569" stroke-width="1.5"/>
    <text x="248" y="182" font-family="${F}" font-size="11.5" font-weight="700" fill="#334155">전원 12시간 전 차단·물기 제거</text>
    <text x="248" y="220" font-family="${F}" font-size="10.5" fill="#57534e">세탁기는 운송 볼트(고정핀) 체결</text>
  `,

  // manual-05: 대형 폐기물 vs 폐가전 무상수거 분류
  "manual-05": `
    <rect x="26" y="42" width="174" height="192" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
    <text x="113" y="70" text-anchor="middle" font-family="${F}" font-size="13" font-weight="700" fill="#92400e">대형 가구 (유료 스티커)</text>
    <rect x="52" y="90" width="122" height="58" rx="4" fill="#ffffff" stroke="#d97706"/>
    <text x="113" y="114" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">지자체 필증 부착</text>
    <text x="113" y="134" text-anchor="middle" font-family="${F}" font-size="10" fill="#57534e">침대·장롱·책상·소파</text>
    <text x="113" y="176" text-anchor="middle" font-family="${F}" font-size="10.5" fill="#78350f">구청 홈페이지 / 빼기 앱</text>
    <text x="113" y="196" text-anchor="middle" font-family="${F}" font-size="10.5" fill="#78350f">규격별 3,000~15,000원</text>

    <rect x="220" y="42" width="174" height="192" rx="8" fill="#e8f0ed" stroke="#2f5d50" stroke-width="1.5"/>
    <text x="307" y="70" text-anchor="middle" font-family="${F}" font-size="13" font-weight="700" fill="#2f5d50">폐가전 (무상 방문수거)</text>
    <rect x="246" y="90" width="122" height="58" rx="4" fill="#ffffff" stroke="#2f5d50"/>
    <text x="307" y="114" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">1599-0903 예약</text>
    <text x="307" y="134" text-anchor="middle" font-family="${F}" font-size="10" fill="#57534e">냉장고·세탁기·TV·에어컨</text>
    <text x="307" y="176" text-anchor="middle" font-family="${F}" font-size="10.5" fill="#1f443a">단일 대형가전 무료 수거</text>
    <text x="307" y="196" text-anchor="middle" font-family="${F}" font-size="10.5" fill="#1f443a">소형가전은 5개 이상 묶음</text>
  `,

  // manual-06: 욕실 타일 줄눈 곰팡이 침투 & 제거 단면
  "manual-06": `
    <rect x="36" y="54" width="140" height="74" rx="3" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
    <rect x="214" y="54" width="140" height="74" rx="3" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
    <rect x="36" y="148" width="140" height="74" rx="3" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
    <rect x="214" y="148" width="140" height="74" rx="3" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
    <rect x="176" y="54" width="38" height="168" fill="#44403c"/>
    <rect x="36" y="128" width="318" height="20" fill="#44403c"/>
    <rect x="180" y="60" width="30" height="156" fill="#d1fae5" opacity="0.85"/>
    <text x="106" y="96" text-anchor="middle" font-family="${F}" font-size="12" font-weight="600" fill="#334155">욕실 타일</text>
    <text x="284" y="96" text-anchor="middle" font-family="${F}" font-size="12" font-weight="600" fill="#334155">욕실 타일</text>
    <text x="195" y="42" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#2f5d50">줄눈 (백시멘트 공극)</text>
    <text x="195" y="248" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">물기 제거 → 젤형 락스 도포 1~2시간 → 솔질·찬물 헹굼</text>
    <text x="195" y="266" text-anchor="middle" font-family="${F}" font-size="10" fill="#b91c1c">※ 뜨거운 물·산성 세제(식초/구연산) 혼합 절대 금지</text>
  `,

  // manual-07: 주방 싱크대 S트랩 봉수(수막) 악취 차단 구조
  "manual-07": `
    <rect x="52" y="30" width="170" height="54" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>
    <text x="137" y="62" text-anchor="middle" font-family="${F}" font-size="12" font-weight="700" fill="#1c1917">싱크대 볼 · 거름망</text>
    <path d="M 122 84 L 122 152 Q 122 192 162 192 Q 202 192 202 152 L 202 136 Q 202 104 242 104 Q 282 104 282 144 L 282 238" fill="none" stroke="#64748b" stroke-width="24" stroke-linecap="round"/>
    <path d="M 122 84 L 122 152 Q 122 192 162 192 Q 202 192 202 152 L 202 136 Q 202 104 242 104 Q 282 104 282 144 L 282 238" fill="none" stroke="#f8fafc" stroke-width="18" stroke-linecap="round"/>
    <path d="M 122 146 Q 122 192 162 192 Q 202 192 202 146 Z" fill="#93c5fd" opacity="0.85"/>
    <text x="162" y="176" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#1e3a8a">봉수(물막)</text>
    <line x1="282" y1="226" x2="282" y2="178" stroke="#b91c1c" stroke-width="2" marker-end="url(#arrowWarn)"/>
    <text x="336" y="198" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#b91c1c">하수구 악취</text>
    <text x="336" y="214" text-anchor="middle" font-family="${F}" font-size="10" fill="#7f1d1d">봉수로 역류 차단</text>
    <text x="210" y="264" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#2f5d50">호스 직선 처짐 → U·S자 굴곡(봉수 5cm 이상) 유지 필수</text>
  `,

  // manual-08: 실크 벽지 V자 겹침 재단 보수 도해
  "manual-08": `
    <rect x="34" y="42" width="160" height="170" rx="6" fill="#faf9f6" stroke="#78716c" stroke-width="1.5"/>
    <path d="M 88 94 L 128 134 L 114 156 L 94 128 Z" fill="#fed7aa" stroke="#b45309" stroke-width="1.5"/>
    <text x="114" y="66" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#b45309">1. 손상 부위 (찢김)</text>
    <text x="114" y="194" text-anchor="middle" font-family="${F}" font-size="10" fill="#57534e">조각 벽지를 2~3cm 넓게 덧댐</text>

    <line x1="200" y1="126" x2="220" y2="126" stroke="#2f5d50" stroke-width="2" marker-end="url(#arrow)"/>

    <rect x="226" y="42" width="160" height="170" rx="6" fill="#faf9f6" stroke="#2f5d50" stroke-width="1.6"/>
    <rect x="266" y="88" width="80" height="72" fill="#e8f0ed" stroke="#2f5d50" stroke-width="1.8" stroke-dasharray="4 3"/>
    <text x="306" y="66" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#2f5d50">2. 이중 겹침 재단</text>
    <text x="306" y="128" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#2f5d50">2장 동시 절단</text>
    <text x="306" y="194" text-anchor="middle" font-family="${F}" font-size="10" fill="#57534e">밑지 제거 후 이음매 롤러 압착</text>
    <text x="210" y="250" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">핵심: 벽지 무늬(결) 방향 맞춘 뒤 칼날 1회 교체로 깔끔 재단</text>
  `,

  // manual-09: 전열교환기 환기 필터 2단계 공기 흐름
  "manual-09": `
    <rect x="34" y="54" width="352" height="156" rx="8" fill="#f8fafc" stroke="#475569" stroke-width="1.6"/>
    <rect x="74" y="74" width="44" height="116" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
    <text x="96" y="136" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#92400e">프리필터</text>
    <rect x="136" y="74" width="54" height="116" rx="4" fill="#d1fae5" stroke="#2f5d50" stroke-width="1.8"/>
    <text x="163" y="130" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#1f443a">헤파</text>
    <text x="163" y="146" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#1f443a">H13</text>
    <polygon points="222,132 272,82 322,132 272,182" fill="#e0ecff" stroke="#1e40af" stroke-width="1.5"/>
    <text x="272" y="136" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#1e3a8a">전열소자</text>
    <line x1="16" y1="132" x2="68" y2="132" stroke="#2f5d50" stroke-width="2.2" marker-end="url(#arrow)"/>
    <line x1="328" y1="132" x2="398" y2="132" stroke="#2f5d50" stroke-width="2.2" marker-end="url(#arrow)"/>
    <text x="42" y="118" font-family="${F}" font-size="10" font-weight="600" fill="#57534e">외기</text>
    <text x="348" y="118" font-family="${F}" font-size="10" font-weight="600" fill="#2f5d50">실내 급기</text>
    <text x="210" y="242" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">프리필터(물세척 1~2개월) · 헤파필터(교체 3~6개월) · 화살표 방향 일치</text>
  `,

  // manual-10: 이사 후 주소 일괄 변경 흐름 (정부24 + KT무빙 + 우체국)
  "manual-10": `
    <rect x="130" y="28" width="160" height="50" rx="8" fill="#2f5d50"/>
    <text x="210" y="50" text-anchor="middle" font-family="${F}" font-size="12" font-weight="700" fill="#ffffff">1. 정부24 전입신고</text>
    <text x="210" y="66" text-anchor="middle" font-family="${F}" font-size="10" fill="#d1fae5">전입 14일 이내 완료</text>
    <line x1="165" y1="78" x2="108" y2="122" stroke="#2f5d50" stroke-width="1.8" marker-end="url(#arrow)"/>
    <line x1="255" y1="78" x2="312" y2="122" stroke="#2f5d50" stroke-width="1.8" marker-end="url(#arrow)"/>
    <rect x="28" y="128" width="166" height="84" rx="7" fill="#e0ecff" stroke="#1e40af" stroke-width="1.4"/>
    <text x="111" y="152" text-anchor="middle" font-family="${F}" font-size="12" font-weight="700" fill="#1e3a8a">2. 금융주소 한번에</text>
    <text x="111" y="172" text-anchor="middle" font-family="${F}" font-size="10.5" fill="#334155">은행·카드·보험·증권</text>
    <text x="111" y="192" text-anchor="middle" font-family="${F}" font-size="10" fill="#1e40af">KT무빙 / 주거래은행 앱</text>
    <rect x="226" y="128" width="166" height="84" rx="7" fill="#fef3c7" stroke="#b45309" stroke-width="1.4"/>
    <text x="309" y="152" text-anchor="middle" font-family="${F}" font-size="12" font-weight="700" fill="#92400e">3. 우체국 주거이전</text>
    <text x="309" y="172" text-anchor="middle" font-family="${F}" font-size="10.5" fill="#44403c">3개월간 우편물 자동 전송</text>
    <text x="309" y="192" text-anchor="middle" font-family="${F}" font-size="10" fill="#b45309">동일 권역 무료 신청</text>
    <text x="210" y="248" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">개별 변경 필수: 쇼핑몰 배송지 · 자동차 등록 · 통신사 청구지</text>
  `,

  // manual-11: 세탁기 세탁조 오염 부위 & 관리 포인트
  "manual-11": `
    <rect x="78" y="34" width="164" height="196" rx="10" fill="#f8fafc" stroke="#475569" stroke-width="1.8"/>
    <rect x="92" y="48" width="136" height="22" rx="3" fill="#e2e8f0"/>
    <circle cx="160" cy="144" r="54" fill="#e0ecff" stroke="#475569" stroke-width="8"/>
    <circle cx="160" cy="144" r="38" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>
    <rect x="190" y="196" width="32" height="22" rx="3" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
    <line x1="228" y1="58" x2="264" y2="58" stroke="#2f5d50" stroke-width="1.5"/>
    <text x="270" y="62" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">① 세제 투입구 분리 세척</text>
    <line x1="214" y1="136" x2="264" y2="124" stroke="#1e40af" stroke-width="1.5"/>
    <text x="270" y="128" font-family="${F}" font-size="11" font-weight="700" fill="#1e40af">② 고무 패킹 틈새 닦기</text>
    <line x1="222" y1="206" x2="264" y2="200" stroke="#b45309" stroke-width="1.5"/>
    <text x="270" y="204" font-family="${F}" font-size="11" font-weight="700" fill="#b45309">③ 하단 배수 필터 청소</text>
    <text x="210" y="256" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#2f5d50">월 1회 60℃ 통살균 · 세탁 후 도어 열어 습기 건조</text>
  `,

  // manual-12: 소형 이사 용달 차량 적재함 규격 비교
  "manual-12": `
    ${[
      { y: 36, name: "다마스 (0.45t)", size: "1.6×1.1m · 박스 10~15개", w: 120, col: "#64748b" },
      { y: 106, name: "라보 (0.5t)", size: "2.2×1.4m · 소형 가전+박스", w: 175, col: "#1e40af" },
      { y: 176, name: "1톤 카고 (추천)", size: "2.8×1.6m · 원룸·침대·냉장고", w: 255, col: "#2f5d50" },
    ]
      .map(
        (t) => `
      <text x="34" y="${t.y + 18}" font-family="${F}" font-size="12" font-weight="700" fill="${t.col}">${t.name}</text>
      <rect x="34" y="${t.y + 26}" width="${t.w}" height="32" rx="4" fill="${t.col}" opacity="0.16" stroke="${t.col}" stroke-width="1.6"/>
      <text x="44" y="${t.y + 47}" font-family="${F}" font-size="10.5" font-weight="600" fill="#1c1917">${t.size}</text>
    `
      )
      .join("")}
    <text x="210" y="258" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#b45309">매트리스(Q)·행거·책상 포함 시 1톤 차량 선택이 안전</text>
  `,

  // manual-13: 에어컨 이전 설치 배관·진공 작업 구조
  "manual-13": `
    <rect x="34" y="48" width="118" height="70" rx="6" fill="#ffffff" stroke="#475569" stroke-width="1.8"/>
    <text x="93" y="88" text-anchor="middle" font-family="${F}" font-size="12" font-weight="700" fill="#1c1917">실내기</text>
    <rect x="268" y="94" width="118" height="106" rx="6" fill="#f1f5f9" stroke="#475569" stroke-width="1.8"/>
    <circle cx="316" cy="148" r="32" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>
    <text x="327" y="114" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">실외기</text>
    <path d="M 152 84 L 210 84 L 210 148 L 268 148" fill="none" stroke="#b45309" stroke-width="4"/>
    <path d="M 152 96 L 198 96 L 198 160 L 268 160" fill="none" stroke="#1e40af" stroke-width="4"/>
    <rect x="150" y="196" width="102" height="36" rx="5" fill="#e8f0ed" stroke="#2f5d50" stroke-width="1.4"/>
    <text x="201" y="218" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#2f5d50">진공펌프 15분+</text>
    <text x="208" y="68" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#b45309">동배관 (m당 단가 확인)</text>
    <text x="210" y="258" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">인버터 에어컨: 진공 작업 생략 시 냉방 저하·고장 원인</text>
  `,

  // manual-14: 겨울철 이중창 결로 발생 단면 & 단열 필름
  "manual-14": `
    <rect x="36" y="40" width="110" height="184" rx="4" fill="#dbeafe"/>
    <text x="91" y="94" text-anchor="middle" font-family="${F}" font-size="13" font-weight="700" fill="#1e3a8a">실외 -5℃</text>
    <text x="91" y="116" text-anchor="middle" font-family="${F}" font-size="10.5" fill="#1e40af">찬 공기 접촉</text>
    <rect x="146" y="34" width="16" height="196" fill="#93c5fd" stroke="#2563eb" stroke-width="1.4"/>
    <rect x="162" y="34" width="22" height="196" fill="#ffffff" stroke="#94a3b8"/>
    <rect x="184" y="34" width="16" height="196" fill="#93c5fd" stroke="#2563eb" stroke-width="1.4"/>
    <rect x="200" y="34" width="10" height="196" fill="#fef3c7" stroke="#b45309" stroke-width="1.2"/>
    <rect x="210" y="40" width="174" height="184" rx="4" fill="#fff7ed"/>
    <text x="297" y="94" text-anchor="middle" font-family="${F}" font-size="13" font-weight="700" fill="#9a3412">실내 22℃</text>
    <text x="297" y="118" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#2f5d50">권장 습도 40~50%</text>
    <text x="297" y="142" text-anchor="middle" font-family="${F}" font-size="10" fill="#57534e">60% 초과 시 이슬점 도달</text>
    <text x="297" y="162" text-anchor="middle" font-family="${F}" font-size="10" fill="#b45309">단열 필름·에어캡으로 열차단</text>
    <text x="210" y="256" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">창유리 표면 온도 상승 + 1일 2회 맞통풍 환기가 결로 차단 핵심</text>
  `,

  // manual-15: 강마루·강화마루·장판 단면 구조 & 보수
  "manual-15": `
    ${[
      { x: 26, t: "강마루", sub: "합판 코어+접착", fix: "보수용 왁스·퍼티", bg: "#e8f0ed", col: "#2f5d50" },
      { x: 152, t: "강화마루", sub: "HDF 코어+클릭", fix: "습기 엄금·틈새 보강", bg: "#fef3c7", col: "#b45309" },
      { x: 278, t: "PVC 장판", sub: "연질 시트", fix: "열풍 복원·조각 땜질", bg: "#e0ecff", col: "#1e40af" },
    ]
      .map(
        (m) => `
      <rect x="${m.x}" y="42" width="114" height="176" rx="7" fill="#ffffff" stroke="#57534e" stroke-width="1.4"/>
      <rect x="${m.x}" y="42" width="114" height="36" rx="7" fill="${m.bg}"/>
      <text x="${m.x + 57}" y="65" text-anchor="middle" font-family="${F}" font-size="12.5" font-weight="700" fill="${m.col}">${m.t}</text>
      <rect x="${m.x + 14}" y="92" width="86" height="16" fill="${m.col}" opacity="0.25"/>
      <rect x="${m.x + 14}" y="110" width="86" height="24" fill="#d6d3d1"/>
      <text x="${m.x + 57}" y="158" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="600" fill="#44403c">${m.sub}</text>
      <text x="${m.x + 57}" y="180" text-anchor="middle" font-family="${F}" font-size="10" fill="${m.col}">${m.fix}</text>
    `
      )
      .join("")}
    <text x="210" y="250" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">찍힘 복원: 색조 왁스 열융착 후 평탄 스크래퍼로 마감</text>
  `,

  // manual-16: 층간소음 매트 충격 흡수 단면 구조
  "manual-16": `
    <rect x="34" y="182" width="352" height="46" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
    <text x="210" y="210" text-anchor="middle" font-family="${F}" font-size="12" font-weight="700" fill="#334155">콘크리트 바닥 슬래브 (중량 충격음 전달층)</text>
    <rect x="34" y="156" width="352" height="26" fill="#fef3c7" stroke="#d97706"/>
    <text x="210" y="173" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="600" fill="#92400e">마루 바닥재 (통기 간격 확보 · 주기적 환기)</text>
    <rect x="34" y="106" width="352" height="50" rx="6" fill="#d1fae5" stroke="#2f5d50" stroke-width="1.8"/>
    <text x="210" y="128" text-anchor="middle" font-family="${F}" font-size="12" font-weight="700" fill="#1f443a">TPU / 고밀도 PE 완충 매트 (두께 2.0~4.0cm)</text>
    <text x="210" y="146" text-anchor="middle" font-family="${F}" font-size="10" fill="#2f5d50">충격 에너지 분산 · 복원력 우수</text>
    <line x1="210" y1="36" x2="210" y2="98" stroke="#b45309" stroke-width="2.5" marker-end="url(#arrowWarn)"/>
    <text x="210" y="28" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#b45309">발뒤꿈치 중량 충격 하중</text>
    <text x="210" y="256" text-anchor="middle" font-family="${F}" font-size="10.5" fill="#57534e">주 1회 매트 들어올려 습기 건조 시 바닥 곰팡이·변색 예방</text>
  `,
};
