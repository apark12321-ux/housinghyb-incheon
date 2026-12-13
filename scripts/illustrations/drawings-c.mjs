const F = "'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif";

export const DRAWINGS_C = {
  // manual-39: 욕실 샤워기 헤드 · 호스 분해 및 수압 체크 단면
  "manual-39": `
    <rect x="36" y="42" width="166" height="180" rx="7" fill="#ffffff" stroke="#57534e" stroke-width="1.5"/>
    <text x="119" y="66" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#1c1917">샤워기 헤드 · 패킹 구조</text>
    <ellipse cx="119" cy="100" rx="44" ry="18" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>
    <path d="M 88 100 L 150 100" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 3"/>
    <rect x="108" y="118" width="22" height="36" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
    <rect x="104" y="156" width="30" height="9" rx="3" fill="#2f5d50"/>
    <text x="166" y="164" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#2f5d50">고무 패킹</text>
    <path d="M 119 165 L 119 196 Q 119 208 138 208 L 176 208" fill="none" stroke="#64748b" stroke-width="8" stroke-linecap="round"/>
    <text x="119" y="214" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#57534e">국제 규격 G1/2 (15mm)</text>

    <rect x="218" y="42" width="168" height="180" rx="7" fill="#f5f8f6" stroke="#2f5d50" stroke-width="1.5"/>
    <text x="302" y="66" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#2f5d50">수압 저하 원인 점검</text>
    <rect x="234" y="84" width="136" height="34" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="302" y="100" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#1c1917">1. 살수판 석회·물때</text>
    <text x="302" y="113" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">구연산 30분 침지·칫솔질</text>
    <rect x="234" y="128" width="136" height="34" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="302" y="144" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#1c1917">2. 필터·호스 내부 꺾임</text>
    <text x="302" y="157" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">노후 필터 교체·호스 직선화</text>
    <rect x="234" y="172" width="136" height="34" rx="5" fill="#fef3c7" stroke="#d97706"/>
    <text x="302" y="188" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#92400e">3. 수전 편심밸브 개도</text>
    <text x="302" y="201" text-anchor="middle" font-family="${F}" font-size="9" fill="#92400e">일자 드라이버 반시계 개방</text>
    <text x="210" y="252" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">호스 교체 시 양쪽 고무 패킹 누락 여부 확인이 누수 예방의 핵심</text>
  `,

  // manual-40: 인터넷 전입신고 · 확정일자 2단계 흐름도
  "manual-40": `
    <rect x="34" y="42" width="154" height="178" rx="7" fill="#f5f8f6" stroke="#2f5d50" stroke-width="1.6"/>
    <text x="111" y="68" text-anchor="middle" font-family="${F}" font-size="12" font-weight="700" fill="#2f5d50">정부24 · 전입신고</text>
    <rect x="48" y="84" width="126" height="36" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="111" y="100" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#1c1917">이사 후 14일 이내</text>
    <text x="111" y="114" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">간편인증 로그인·주소 입력</text>
    <rect x="48" y="130" width="126" height="36" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="111" y="146" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#1c1917">우편물 주소이전 동시</text>
    <text x="111" y="160" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">체크박스 한 번으로 연계</text>
    <text x="111" y="198" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#2f5d50">효력: 신고 다음 날 0시</text>

    <path d="M 192 132 L 226 132" stroke="#2f5d50" stroke-width="2.5" marker-end="url(#arrow)"/>

    <rect x="232" y="42" width="154" height="178" rx="7" fill="#ffffff" stroke="#475569" stroke-width="1.6"/>
    <text x="309" y="68" text-anchor="middle" font-family="${F}" font-size="12" font-weight="700" fill="#1c1917">등기소 · 확정일자</text>
    <rect x="246" y="84" width="126" height="36" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="309" y="100" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#1c1917">계약서 스캔본 첨부</text>
    <text x="309" y="114" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">PDF·JPG 선명하게 촬영</text>
    <rect x="246" y="130" width="126" height="36" rx="5" fill="#fef3c7" stroke="#d97706"/>
    <text x="309" y="146" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#92400e">주택임대차신고 연동</text>
    <text x="309" y="160" text-anchor="middle" font-family="${F}" font-size="9" fill="#92400e">대상 계약은 신고 시 자동부여</text>
    <text x="309" y="198" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#b45309">수수료: 온라인 500원</text>

    <text x="210" y="252" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">이사 당일 전입신고와 확정일자를 함께 마무리해 두는 것이 가장 안전</text>
  `,

  // manual-41: 주방 후드 기름때 필터 분해 및 세척 구조
  "manual-41": `
    <path d="M 105 46 L 235 46 L 265 92 L 75 92 Z" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
    <text x="170" y="74" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#1e293b">주방 레인지 후드 본체</text>
    <rect x="86" y="104" width="168" height="44" rx="4" fill="#ffffff" stroke="#2f5d50" stroke-width="2"/>
    <path d="M 98 114 L 242 114 M 98 126 L 242 126 M 98 138 L 242 138" stroke="#94a3b8" stroke-width="1.2"/>
    <path d="M 118 108 L 118 144 M 152 108 L 152 144 M 186 108 L 186 144 M 220 108 L 220 144" stroke="#94a3b8" stroke-width="1.2"/>
    <text x="170" y="166" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#2f5d50">알루미늄 메쉬 필터 분리</text>

    <rect x="282" y="48" width="110" height="156" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <text x="337" y="72" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#92400e">침지 세척 비율</text>
    <text x="337" y="98" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#1c1917">뜨거운 물 50~60℃</text>
    <text x="337" y="118" text-anchor="middle" font-family="${F}" font-size="10" fill="#57534e">+ 과탄산소다 반 컵</text>
    <text x="337" y="138" text-anchor="middle" font-family="${F}" font-size="10" fill="#57534e">+ 주방세제 2~3펌프</text>
    <line x1="296" y1="154" x2="378" y2="154" stroke="#d97706" stroke-dasharray="3 2"/>
    <text x="337" y="176" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#b91c1c">알루미늄 변색 주의</text>
    <text x="337" y="192" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#7f1d1d">15~20분 이내 단기 침지</text>

    <rect x="46" y="182" width="222" height="36" rx="5" fill="#f5f8f6" stroke="#2f5d50"/>
    <text x="157" y="204" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#2f5d50">후드 주변 기름받이·팬 커버도 월 1회 닦기</text>
    <text x="210" y="252" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">요리 전 5분 먼저 켜고 종료 후 10분 유지하면 기름때 축적 절반 감소</text>
  `,

  // manual-42: 이사 당일 생존 가방 4개 구역 구성도
  "manual-42": `
    <rect x="34" y="40" width="168" height="86" rx="7" fill="#f5f8f6" stroke="#2f5d50" stroke-width="1.6"/>
    <text x="118" y="64" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#2f5d50">1. 서류 · 귀중품</text>
    <text x="118" y="86" text-anchor="middle" font-family="${F}" font-size="10" fill="#1c1917">계약서 · 신분증 · 도장</text>
    <text x="118" y="106" text-anchor="middle" font-family="${F}" font-size="10" fill="#57534e">현금 · 열쇠 · 카드키</text>

    <rect x="218" y="40" width="168" height="86" rx="7" fill="#ffffff" stroke="#475569" stroke-width="1.6"/>
    <text x="302" y="64" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#1c1917">2. 첫날 세면 · 의류</text>
    <text x="302" y="86" text-anchor="middle" font-family="${F}" font-size="10" fill="#1c1917">수건 2장 · 칫솔 · 샴푸</text>
    <text x="302" y="106" text-anchor="middle" font-family="${F}" font-size="10" fill="#57534e">갈아입을 옷 · 실내 슬리퍼</text>

    <rect x="34" y="138" width="168" height="86" rx="7" fill="#ffffff" stroke="#475569" stroke-width="1.6"/>
    <text x="118" y="162" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#1c1917">3. 전자 · 공구</text>
    <text x="118" y="184" text-anchor="middle" font-family="${F}" font-size="10" fill="#1c1917">충전기 · 멀티탭 1개</text>
    <text x="118" y="204" text-anchor="middle" font-family="${F}" font-size="10" fill="#57534e">커터칼 · 가위 · 매직펜</text>

    <rect x="218" y="138" width="168" height="86" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
    <text x="302" y="162" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#92400e">4. 위생 · 응급</text>
    <text x="302" y="184" text-anchor="middle" font-family="${F}" font-size="10" fill="#1c1917">휴지 2롤 · 물티슈 · 쓰레기봉투</text>
    <text x="302" y="204" text-anchor="middle" font-family="${F}" font-size="10" fill="#57534e">상비약 · 생수 · 마스크</text>

    <text x="210" y="252" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">생존 가방은 이삿짐 트럭에 싣지 말고 자차·대중교통으로 직접 휴대</text>
  `,

  // manual-43: 가습기 배치 거리(벽·전자기기·침대) 및 세척 주기 도해
  "manual-43": `
    <rect x="36" y="42" width="230" height="178" rx="7" fill="#ffffff" stroke="#57534e" stroke-width="1.5"/>
    <text x="151" y="66" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#1c1917">실내 가습기 권장 배치 거리</text>
    <rect x="46" y="84" width="16" height="120" fill="#cbd5e1"/>
    <text x="54" y="148" text-anchor="middle" font-family="${F}" font-size="9" font-weight="700" fill="#475569" transform="rotate(-90 54 148)">외벽·창문</text>
    <rect x="122" y="128" width="44" height="58" rx="6" fill="#2f5d50"/>
    <text x="144" y="160" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#ffffff">가습기</text>
    <path d="M 144 126 Q 138 108 144 94 M 154 126 Q 160 110 154 96" fill="none" stroke="#3b82f6" stroke-width="2" stroke-dasharray="3 2"/>
    <line x1="66" y1="158" x2="118" y2="158" stroke="#b91c1c" stroke-width="1.5"/>
    <text x="92" y="150" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#b91c1c">30cm 이상</text>
    <rect x="206" y="138" width="46" height="48" rx="4" fill="#f1f5f9" stroke="#64748b"/>
    <text x="229" y="166" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#334155">머리·침대</text>
    <line x1="168" y1="158" x2="204" y2="158" stroke="#2f5d50" stroke-width="1.5"/>
    <text x="186" y="150" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#2f5d50">1~2m</text>
    <text x="151" y="206" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#57534e">바닥에서 70~100cm 높이 테이블 권장</text>

    <rect x="280" y="42" width="108" height="178" rx="7" fill="#f5f8f6" stroke="#2f5d50" stroke-width="1.5"/>
    <text x="334" y="66" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#2f5d50">목표 습도</text>
    <text x="334" y="106" text-anchor="middle" font-family="${F}" font-size="22" font-weight="800" fill="#1c1917">40~55%</text>
    <line x1="294" y1="124" x2="374" y2="124" stroke="#cbd5e1"/>
    <text x="334" y="148" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#1c1917">물 교체: 매일</text>
    <text x="334" y="170" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#2f5d50">세척: 2~3일 1회</text>
    <text x="334" y="194" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#57534e">완전 건조 후 보관</text>
    <text x="210" y="252" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">가습기 살균제는 절대 사용하지 않고 베이킹소다·구연산·물 세척만 유지</text>
  `,

  // manual-44: 화장실 양변기 물탱크 내부 부속품(필밸브·플래퍼·오버플로우관) 단면
  "manual-44": `
    <rect x="44" y="44" width="206" height="176" rx="8" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
    <rect x="52" y="102" width="190" height="110" fill="#dbeafe" opacity="0.65"/>
    <line x1="52" y1="102" x2="242" y2="102" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 3"/>
    <text x="147" y="94" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#1d4ed8">적정 수위선 (오버플로우관 1~2cm 아래)</text>

    <rect x="74" y="74" width="22" height="136" rx="3" fill="#475569"/>
    <rect x="64" y="88" width="42" height="22" rx="4" fill="#2f5d50"/>
    <text x="85" y="66" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#2f5d50">필밸브(급수)</text>

    <rect x="144" y="86" width="14" height="124" rx="2" fill="#94a3b8"/>
    <text x="151" y="78" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#475569">오버플로우</text>

    <ellipse cx="194" cy="196" rx="24" ry="12" fill="#b91c1c"/>
    <line x1="194" y1="184" x2="218" y2="122" stroke="#475569" stroke-width="2" stroke-dasharray="3 2"/>
    <text x="194" y="176" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#b91c1c">고무 마개(플래퍼)</text>

    <rect x="266" y="44" width="122" height="176" rx="7" fill="#ffffff" stroke="#57534e" stroke-width="1.5"/>
    <text x="327" y="68" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">증상별 원인</text>
    <text x="327" y="96" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#b91c1c">물 계속 흐름</text>
    <text x="327" y="112" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">플래퍼 경화·체인 꼬임</text>
    <line x1="278" y1="126" x2="376" y2="126" stroke="#e5e7eb"/>
    <text x="327" y="148" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#2f5d50">수압 약함</text>
    <text x="327" y="164" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">수위 낮음·앵글밸브 반잠김</text>
    <line x1="278" y1="178" x2="376" y2="178" stroke="#e5e7eb"/>
    <text x="327" y="200" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#92400e">작업 전 하부 밸브 잠금</text>

    <text x="210" y="252" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">물탱크에 색소(또는 커피) 몇 방울을 떨어뜨려 변기로 번지면 플래퍼 누수</text>
  `,

  // manual-45: 이사 전 냉장고 비우기 · 냉동식품 보냉 이동 타임라인
  "manual-45": `
    <rect x="34" y="44" width="110" height="174" rx="7" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
    <text x="89" y="68" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#1c1917">D-7 ~ D-3</text>
    <text x="89" y="98" text-anchor="middle" font-family="${F}" font-size="10" fill="#1c1917">냉동실 재고 소진</text>
    <text x="89" y="122" text-anchor="middle" font-family="${F}" font-size="10" fill="#57534e">장보기 중단·소분</text>
    <text x="89" y="146" text-anchor="middle" font-family="${F}" font-size="10" fill="#57534e">개봉 소스·유통기한</text>
    <text x="89" y="164" text-anchor="middle" font-family="${F}" font-size="10" fill="#57534e">지난 식재료 처분</text>
    <rect x="48" y="182" width="82" height="24" rx="4" fill="#e2e8f0"/>
    <text x="89" y="198" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#334155">아이스팩 얼려두기</text>

    <rect x="156" y="44" width="110" height="174" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <text x="211" y="68" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#92400e">이사 전날 밤</text>
    <text x="211" y="98" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#1c1917">선반·서랍 물세척</text>
    <text x="211" y="122" text-anchor="middle" font-family="${F}" font-size="10" fill="#57534e">아이스박스 미리 준비</text>
    <text x="211" y="146" text-anchor="middle" font-family="${F}" font-size="10" fill="#57534e">물받이·성애 점검</text>
    <rect x="170" y="182" width="82" height="24" rx="4" fill="#fde68a"/>
    <text x="211" y="198" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#92400e">당일 아침 코드 분리</text>

    <rect x="278" y="44" width="110" height="174" rx="7" fill="#f5f8f6" stroke="#2f5d50" stroke-width="1.5"/>
    <text x="333" y="68" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#2f5d50">도착 후 재가동</text>
    <text x="333" y="98" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#1c1917">수평 배치 확인</text>
    <text x="333" y="122" text-anchor="middle" font-family="${F}" font-size="10" fill="#57534e">컴프레서 오일 안정</text>
    <text x="333" y="146" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#2f5d50">2~4시간 대기 후</text>
    <text x="333" y="164" text-anchor="middle" font-family="${F}" font-size="10" fill="#57534e">전원 연결 권장</text>
    <rect x="292" y="182" width="82" height="24" rx="4" fill="#2f5d50"/>
    <text x="333" y="198" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#ffffff">냉기 확인 후 수납</text>

    <text x="210" y="252" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">냉동식품은 아이스박스 바닥·위쪽에 아이스팩을 겹쳐 빈틈없이 채워 이동</text>
  `,

  // manual-46: 건조기 2중 먼지 필터 · 열교환기 청소 부위 단면
  "manual-46": `
    <rect x="38" y="42" width="184" height="178" rx="8" fill="#ffffff" stroke="#475569" stroke-width="2"/>
    <circle cx="130" cy="116" r="52" fill="#f1f5f9" stroke="#64748b" stroke-width="2.5"/>
    <circle cx="130" cy="116" r="34" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="130" y="114" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#1c1917">드럼 · 고무 패킹</text>
    <text x="130" y="130" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">사용 후 문 열어 건조</text>
    <rect x="92" y="176" width="76" height="26" rx="4" fill="#2f5d50"/>
    <text x="130" y="193" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#ffffff">2중 먼지필터</text>

    <rect x="238" y="42" width="148" height="82" rx="7" fill="#f5f8f6" stroke="#2f5d50" stroke-width="1.5"/>
    <text x="312" y="66" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#2f5d50">매회 · 주 1회 관리</text>
    <text x="312" y="88" text-anchor="middle" font-family="${F}" font-size="10" fill="#1c1917">내·외부 먼지필터 털기</text>
    <text x="312" y="108" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#57534e">물세척 후 완전 건조 장착</text>

    <rect x="238" y="136" width="148" height="84" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <text x="312" y="160" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#92400e">월 1회 · 콘덴서 관리</text>
    <text x="312" y="182" text-anchor="middle" font-family="${F}" font-size="10" fill="#1c1917">열교환기 세척 코스 실행</text>
    <text x="312" y="202" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#92400e">핀 손상 주의(부드러운 솔)</text>

    <text x="210" y="252" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">배수통 물 비우기와 필터 건조만 지켜도 건조기 꿉꿉한 냄새 대폭 감소</text>
  `,

  // manual-47: 새집 베이크아웃 온도·환기 사이클 도해
  "manual-47": `
    <rect x="34" y="42" width="352" height="178" rx="8" fill="#ffffff" stroke="#57534e" stroke-width="1.5"/>
    <text x="210" y="66" text-anchor="middle" font-family="${F}" font-size="12" font-weight="700" fill="#1c1917">베이크아웃 1일 1사이클 (3~5회 반복 권장)</text>

    <rect x="50" y="84" width="96" height="92" rx="6" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.5"/>
    <text x="98" y="108" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#b91c1c">1. 가열 · 밀폐</text>
    <text x="98" y="132" text-anchor="middle" font-family="${F}" font-size="14" font-weight="800" fill="#1c1917">35~40℃</text>
    <text x="98" y="154" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#57534e">5~6시간 유지</text>
    <text x="98" y="168" text-anchor="middle" font-family="${F}" font-size="9" fill="#991b1b">가구 서랍 모두 개방</text>

    <path d="M 150 130 L 166 130" stroke="#475569" stroke-width="2" marker-end="url(#arrow)"/>

    <rect x="170" y="84" width="96" height="92" rx="6" fill="#f5f8f6" stroke="#2f5d50" stroke-width="1.5"/>
    <text x="218" y="108" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#2f5d50">2. 집중 환기</text>
    <text x="218" y="132" text-anchor="middle" font-family="${F}" font-size="14" font-weight="800" fill="#1c1917">1~2시간</text>
    <text x="218" y="154" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#57534e">맞통풍 창문 개방</text>
    <text x="218" y="168" text-anchor="middle" font-family="${F}" font-size="9" fill="#2f5d50">선풍기 창밖 배출</text>

    <path d="M 270 130 L 286 130" stroke="#475569" stroke-width="2" marker-end="url(#arrow)"/>

    <rect x="290" y="84" width="80" height="92" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <text x="330" y="108" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#92400e">3. 주의사항</text>
    <text x="330" y="132" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#1c1917">입주 전 빈집</text>
    <text x="330" y="150" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#1c1917">40℃ 초과 금지</text>
    <text x="330" y="168" text-anchor="middle" font-family="${F}" font-size="9" fill="#92400e">마루·가구 변형</text>

    <text x="210" y="206" text-anchor="middle" font-family="${F}" font-size="10" fill="#57534e">작업 중 실내 체류 금지 · 환기 시 마스크 착용 후 창문 개방</text>
    <text x="210" y="252" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">입주 청소 전후로 3~5회 반복하고 입주 후에도 매일 2회 이상 맞통풍 유지</text>
  `,

  // manual-48: 인조대리석 싱크대 상판 얼룩 유형별 제거 매트릭스
  "manual-48": `
    <rect x="34" y="42" width="352" height="178" rx="8" fill="#ffffff" stroke="#57534e" stroke-width="1.5"/>
    <text x="210" y="66" text-anchor="middle" font-family="${F}" font-size="12" font-weight="700" fill="#1c1917">인조대리석 상판 얼룩 단계별 대응 기준</text>

    <rect x="48" y="82" width="102" height="122" rx="6" fill="#f5f8f6" stroke="#2f5d50"/>
    <text x="99" y="104" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#2f5d50">1단계 · 생활 얼룩</text>
    <text x="99" y="126" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#1c1917">물때 · 얕은 커피</text>
    <text x="99" y="150" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#2f5d50">중성세제 + 스펀지</text>
    <text x="99" y="172" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">베이킹소다 반죽</text>
    <text x="99" y="190" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">부드럽게 문지르기</text>

    <rect x="159" y="82" width="102" height="122" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="210" y="104" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#92400e">2단계 · 색소 침착</text>
    <text x="210" y="126" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#1c1917">김칫국물 · 카레</text>
    <text x="210" y="150" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#92400e">희석 락스 팩</text>
    <text x="210" y="172" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">키친타월 10~15분</text>
    <text x="210" y="190" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">즉시 물세척·건조</text>

    <rect x="270" y="82" width="102" height="122" rx="6" fill="#fef2f2" stroke="#b91c1c"/>
    <text x="321" y="104" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#b91c1c">절대 금지 3가지</text>
    <text x="321" y="130" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#7f1d1d">뜨거운 냄비 직배치</text>
    <text x="321" y="152" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#7f1d1d">철수세미 · 거친 사포</text>
    <text x="321" y="174" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#7f1d1d">강산·강알칼리 방치</text>
    <text x="321" y="194" text-anchor="middle" font-family="${F}" font-size="8.5" fill="#991b1b">크랙·황변 영구 손상</text>

    <text x="210" y="252" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">상판 보호 코팅이 벗겨지면 오염이 빨라지므로 멜라민 스펀지 과용도 피하기</text>
  `,

  // manual-49: 전기장판 · 온수매트 안전 배치 & 라텍스 화재 예방 단면
  "manual-49": `
    <rect x="36" y="42" width="180" height="178" rx="7" fill="#f5f8f6" stroke="#2f5d50" stroke-width="1.5"/>
    <text x="126" y="66" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#2f5d50">안전한 침구 층 구성</text>
    <rect x="54" y="86" width="144" height="26" rx="4" fill="#ffffff" stroke="#64748b"/>
    <text x="126" y="103" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#1c1917">얇은 면 패드 (피부 보호)</text>
    <rect x="54" y="120" width="144" height="24" rx="4" fill="#fef3c7" stroke="#d97706"/>
    <text x="126" y="136" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#92400e">전기장판 · 온수매트</text>
    <rect x="54" y="152" width="144" height="32" rx="4" fill="#e2e8f0" stroke="#475569"/>
    <text x="126" y="172" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#334155">스프링 매트리스 · 바닥</text>
    <text x="126" y="206" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#2f5d50">벽면 단독 콘센트 직결 권장</text>

    <rect x="232" y="42" width="154" height="178" rx="7" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.5"/>
    <text x="309" y="66" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#b91c1c">화재 · 화상 위험 3대 금지</text>
    <rect x="246" y="84" width="126" height="36" rx="4" fill="#ffffff" stroke="#fca5a5"/>
    <text x="309" y="100" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#991b1b">라텍스·메모리폼 위</text>
    <text x="309" y="114" text-anchor="middle" font-family="${F}" font-size="9" fill="#7f1d1d">열 축적 → 자연 발화 위험</text>
    <rect x="246" y="128" width="126" height="36" rx="4" fill="#ffffff" stroke="#fca5a5"/>
    <text x="309" y="144" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#991b1b">접어서 보관·무거운 짐</text>
    <text x="309" y="158" text-anchor="middle" font-family="${F}" font-size="9" fill="#7f1d1d">열선 단선 → 과열 원인</text>
    <rect x="246" y="172" width="126" height="36" rx="4" fill="#ffffff" stroke="#fca5a5"/>
    <text x="309" y="188" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#991b1b">고온 장시간 수면</text>
    <text x="309" y="202" text-anchor="middle" font-family="${F}" font-size="9" fill="#7f1d1d">40℃대 저온화상 주의</text>

    <text x="210" y="252" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">전기장판은 접지 말고 돌돌 말아 보관하고, 멀티탭 문어발 연결은 피하기</text>
  `,

  // manual-50: 이사 후 종량제 봉투 전입 인증 스티커 및 분리배출 흐름
  "manual-50": `
    <rect x="34" y="44" width="164" height="174" rx="7" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
    <text x="116" y="68" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#1c1917">이전 지역 종량제 봉투</text>
    <rect x="76" y="84" width="80" height="86" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
    <text x="116" y="116" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#334155">기존 지자체</text>
    <text x="116" y="134" text-anchor="middle" font-family="${F}" font-size="10" fill="#57534e">종량제 봉투</text>
    <rect x="86" y="144" width="60" height="18" rx="3" fill="#2f5d50"/>
    <text x="116" y="156" text-anchor="middle" font-family="${F}" font-size="8.5" font-weight="700" fill="#ffffff">인증 스티커</text>
    <text x="116" y="196" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#2f5d50">전입 주민센터 무료 배부</text>

    <path d="M 202 132 L 222 132" stroke="#2f5d50" stroke-width="2.2" marker-end="url(#arrow)"/>

    <rect x="228" y="44" width="158" height="174" rx="7" fill="#f5f8f6" stroke="#2f5d50" stroke-width="1.5"/>
    <text x="307" y="68" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#2f5d50">이사 첫 주 배출 확인</text>
    <rect x="242" y="84" width="130" height="34" rx="4" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="307" y="100" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#1c1917">1. 일반·음식물 배출일</text>
    <text x="307" y="113" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">요일·시간·지정 장소 확인</text>
    <rect x="242" y="126" width="130" height="34" rx="4" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="307" y="142" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#1c1917">2. 박스·완충재 배출</text>
    <text x="307" y="155" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">테이프·송장 제거 후 접기</text>
    <rect x="242" y="168" width="130" height="34" rx="4" fill="#fef3c7" stroke="#d97706"/>
    <text x="307" y="184" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#92400e">3. 대형 폐기물</text>
    <text x="307" y="197" text-anchor="middle" font-family="${F}" font-size="9" fill="#92400e">구청·앱 신고 후 스티커</text>

    <text x="210" y="252" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">지자체마다 인증 스티커 지급 매수·규정이 다르므로 주민센터 방문 전 확인</text>
  `,

  // manual-51: 현관문 도어클로저 1속·2속 조절 나사 및 닫힘 구간 도해
  "manual-51": `
    <rect x="36" y="42" width="186" height="178" rx="7" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
    <text x="129" y="66" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#1c1917">도어클로저 본체 나사 위치</text>
    <rect x="54" y="92" width="150" height="58" rx="6" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
    <circle cx="88" cy="121" r="13" fill="#2f5d50"/>
    <line x1="80" y1="121" x2="96" y2="121" stroke="#ffffff" stroke-width="2.5"/>
    <text x="88" y="166" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#2f5d50">1속 (S · 닫힘)</text>
    <circle cx="144" cy="121" r="13" fill="#d97706"/>
    <line x1="136" y1="121" x2="152" y2="121" stroke="#ffffff" stroke-width="2.5"/>
    <text x="144" y="166" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#b45309">2속 (L · 래치)</text>
    <text x="129" y="194" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#1c1917">시계 방향 = 느리게 (잠금)</text>
    <text x="129" y="210" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#57534e">반시계 방향 = 빠르게 (열림)</text>

    <rect x="236" y="42" width="150" height="178" rx="7" fill="#f5f8f6" stroke="#2f5d50" stroke-width="1.5"/>
    <text x="311" y="66" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#2f5d50">닫힘 구간 각도</text>
    <path d="M 262 172 L 262 96 L 352 172 Z" fill="#e8f0ed" stroke="#2f5d50" stroke-width="1.5"/>
    <path d="M 262 172 L 336 140 L 352 172 Z" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/>
    <text x="304" y="128" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#2f5d50">1속: 90° → 15°</text>
    <text x="330" y="164" text-anchor="middle" font-family="${F}" font-size="9" font-weight="700" fill="#92400e">2속: 15°→0°</text>
    <text x="311" y="198" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#b91c1c">90°씩 소량 조절 필수</text>
    <text x="311" y="212" text-anchor="middle" font-family="${F}" font-size="8.5" fill="#7f1d1d">나사 과도 풀림 → 오일 누유</text>

    <text x="210" y="252" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">나사를 조절해도 쾅 닫히고 본체에서 검은 오일이 비치면 본체 수명 종료</text>
  `,

  // manual-52: 욕실 거울 물때(석회) 제거 & 김 서림 방지 코팅 층 도해
  "manual-52": `
    <rect x="38" y="42" width="166" height="178" rx="7" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
    <rect x="54" y="58" width="134" height="122" rx="4" fill="#e0f2fe" stroke="#64748b" stroke-width="1.5"/>
    <line x1="72" y1="74" x2="108" y2="110" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
    <line x="92" y1="74" x2="116" y2="98" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
    <text x="121" y="138" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#0f172a">욕실 유리 거울</text>
    <text x="121" y="156" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#334155">하단 물 고임 부위 주의</text>
    <text x="121" y="204" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#2f5d50">스퀴지로 물기 즉시 제거</text>

    <rect x="220" y="42" width="166" height="178" rx="7" fill="#ffffff" stroke="#2f5d50" stroke-width="1.5"/>
    <text x="303" y="66" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#2f5d50">물때 제거 · 김 방지</text>
    <rect x="234" y="82" width="138" height="36" rx="4" fill="#f5f8f6" stroke="#cbd5e1"/>
    <text x="303" y="98" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#1c1917">1. 구연산수 분사</text>
    <text x="303" y="112" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">하얀 석회 물때 중화</text>
    <rect x="234" y="126" width="138" height="36" rx="4" fill="#f5f8f6" stroke="#cbd5e1"/>
    <text x="303" y="142" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#1c1917">2. 극세사 완전 건조</text>
    <text x="303" y="156" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">물방울 자국·부식 방지</text>
    <rect x="234" y="170" width="138" height="36" rx="4" fill="#fef3c7" stroke="#d97706"/>
    <text x="303" y="186" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#92400e">3. 린스·김방지 코팅</text>
    <text x="303" y="200" text-anchor="middle" font-family="${F}" font-size="9" fill="#92400e">얇게 도포 후 마른 천 닦기</text>

    <text x="210" y="252" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">거울 테두리 틈으로 물이 스며들면 흑화 부식이 생기므로 하단 물기 건조 필수</text>
  `,

  // manual-53: 아파트 관리사무소 입주 등록 4종 체크 보드
  "manual-53": `
    <rect x="34" y="40" width="168" height="86" rx="7" fill="#f5f8f6" stroke="#2f5d50" stroke-width="1.6"/>
    <text x="118" y="64" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#2f5d50">1. 입주자 카드 · 주차</text>
    <text x="118" y="86" text-anchor="middle" font-family="${F}" font-size="10" fill="#1c1917">차량등록증 · 임대차계약서</text>
    <text x="118" y="106" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#57534e">입주 당일 차단기 등록</text>

    <rect x="218" y="40" width="168" height="86" rx="7" fill="#ffffff" stroke="#475569" stroke-width="1.6"/>
    <text x="302" y="64" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#1c1917">2. 공동현관 · 승강기 카드</text>
    <text x="302" y="86" text-anchor="middle" font-family="${F}" font-size="10" fill="#1c1917">전 세입자 반납분 인계 확인</text>
    <text x="302" y="106" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#57534e">추가 발급 실비·비밀번호 변경</text>

    <rect x="34" y="138" width="168" height="86" rx="7" fill="#ffffff" stroke="#475569" stroke-width="1.6"/>
    <text x="118" y="162" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#1c1917">3. 음식물 RFID 카드</text>
    <text x="118" y="184" text-anchor="middle" font-family="${F}" font-size="10" fill="#1c1917">세대 전용 카드 수령·분실 확인</text>
    <text x="118" y="204" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#57534e">종량기 무게 정산 방식 확인</text>

    <rect x="218" y="138" width="168" height="86" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
    <text x="302" y="162" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#92400e">4. 관리비 자동이체 · 앱</text>
    <text x="302" y="184" text-anchor="middle" font-family="${F}" font-size="10" fill="#1c1917">아파트아이·관리비 고지서</text>
    <text x="302" y="204" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#92400e">전 세대 정산 완료 확인</text>

    <text x="210" y="252" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">이사 3~5일 전 엘리베이터 사용 예약 시 관리사무소 준비 서류를 함께 문의</text>
  `,

  // manual-54: 공기청정기 3단계 필터 구조 & 실내 배치 이격 거리
  "manual-54": `
    <rect x="36" y="42" width="194" height="178" rx="7" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
    <text x="133" y="66" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#1c1917">3중 필터 구조 · 관리 방식</text>
    <rect x="52" y="82" width="44" height="114" rx="4" fill="#e8f0ed" stroke="#2f5d50" stroke-width="1.5"/>
    <text x="74" y="128" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#2f5d50">프리</text>
    <text x="74" y="144" text-anchor="middle" font-family="${F}" font-size="8.5" fill="#2f5d50">물세척</text>
    <text x="74" y="160" text-anchor="middle" font-family="${F}" font-size="8" fill="#57534e">2~4주</text>

    <rect x="108" y="82" width="48" height="114" rx="4" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
    <text x="132" y="128" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#1c1917">탈취</text>
    <text x="132" y="144" text-anchor="middle" font-family="${F}" font-size="8.5" fill="#b91c1c">물세척 X</text>
    <text x="132" y="160" text-anchor="middle" font-family="${F}" font-size="8" fill="#57534e">교체형</text>

    <rect x="168" y="82" width="48" height="114" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <text x="192" y="128" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#92400e">헤파</text>
    <text x="192" y="144" text-anchor="middle" font-family="${F}" font-size="8.5" fill="#b91c1c">물세척 X</text>
    <text x="192" y="160" text-anchor="middle" font-family="${F}" font-size="8" fill="#57534e">6~12개월</text>

    <rect x="244" y="42" width="142" height="178" rx="7" fill="#f5f8f6" stroke="#2f5d50" stroke-width="1.5"/>
    <text x="315" y="66" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#2f5d50">권장 배치 기준</text>
    <rect x="260" y="86" width="110" height="44" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="315" y="104" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#1c1917">벽·가구와 20~30cm</text>
    <text x="315" y="120" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">흡입구 막힘 방지</text>
    <rect x="260" y="142" width="110" height="58" rx="5" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="315" y="162" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#b91c1c">피해야 할 곳</text>
    <text x="315" y="178" text-anchor="middle" font-family="${F}" font-size="9" fill="#7f1d1d">초음파 가습기 바로 옆</text>
    <text x="315" y="192" text-anchor="middle" font-family="${F}" font-size="9" fill="#7f1d1d">주방 조리대 바로 앞</text>

    <text x="210" y="252" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">프리필터를 2~4주마다 청소하면 내부 헤파·탈취 필터 수명이 크게 연장</text>
  `,

  // manual-55: 방문 레버 손잡이 구조(래치·백셋·고정나사) 단면
  "manual-55": `
    <rect x="38" y="42" width="214" height="178" rx="7" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
    <text x="145" y="66" text-anchor="middle" font-family="${F}" font-size="11.5" font-weight="700" fill="#1c1917">방문 레버 · 래치 규격 구조</text>
    <rect x="64" y="84" width="160" height="106" rx="4" fill="#f5f5f4" stroke="#78716c" stroke-width="1.5"/>
    <rect x="206" y="120" width="22" height="32" rx="3" fill="#475569"/>
    <text x="218" y="112" text-anchor="middle" font-family="${F}" font-size="9" font-weight="700" fill="#475569">래치</text>
    <circle cx="136" cy="136" r="24" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
    <rect x="86" y="128" width="54" height="16" rx="6" fill="#2f5d50"/>
    <line x1="136" y1="172" x2="224" y2="172" stroke="#b45309" stroke-width="2"/>
    <text x="180" y="186" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#b45309">백셋 60mm (표준)</text>
    <text x="145" y="208" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#57534e">커버 돌리면 내부 고정 나사 2개 노출</text>

    <rect x="266" y="42" width="120" height="178" rx="7" fill="#f5f8f6" stroke="#2f5d50" stroke-width="1.5"/>
    <text x="326" y="66" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#2f5d50">구매 전 실측 3가지</text>
    <text x="326" y="98" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#1c1917">1. 문 두께</text>
    <text x="326" y="114" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#57534e">보통 35~45mm</text>
    <text x="326" y="142" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#1c1917">2. 백셋 길이</text>
    <text x="326" y="158" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#57534e">문 끝~중심 60mm</text>
    <text x="326" y="186" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#1c1917">3. 래치 경사 방향</text>
    <text x="326" y="202" text-anchor="middle" font-family="${F}" font-size="9.5" fill="#57534e">닫히는 방향 일치</text>

    <text x="210" y="252" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">단순 헐거움은 커버를 열어 내부 십자 나사 2개와 하단 무두볼트만 조여도 해결</text>
  `,

  // manual-56: 장거리 · 타지역 이사 보관 및 당일 동선 타임라인
  "manual-56": `
    <rect x="34" y="42" width="352" height="178" rx="8" fill="#ffffff" stroke="#57534e" stroke-width="1.5"/>
    <text x="210" y="66" text-anchor="middle" font-family="${F}" font-size="12" font-weight="700" fill="#1c1917">장거리 · 타지역 이사 당일 표준 타임라인</text>

    <rect x="48" y="84" width="76" height="92" rx="6" fill="#f5f8f6" stroke="#2f5d50"/>
    <text x="86" y="106" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#2f5d50">07:30~11:00</text>
    <text x="86" y="128" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#1c1917">상차 · 정산</text>
    <text x="86" y="148" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">잔금·공과금</text>
    <text x="86" y="164" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">계량기 촬영</text>

    <path d="M 127 130 L 139 130" stroke="#475569" stroke-width="1.8" marker-end="url(#arrow)"/>

    <rect x="142" y="84" width="76" height="92" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="180" y="106" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#92400e">11:00~14:30</text>
    <text x="180" y="128" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#1c1917">장거리 이동</text>
    <text x="180" y="148" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">휴게소·교통체증</text>
    <text x="180" y="164" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">도착 시간 공유</text>

    <path d="M 221 130 L 233 130" stroke="#475569" stroke-width="1.8" marker-end="url(#arrow)"/>

    <rect x="236" y="84" width="76" height="92" rx="6" fill="#f8fafc" stroke="#475569"/>
    <text x="274" y="106" text-anchor="middle" font-family="${F}" font-size="10.5" font-weight="700" fill="#1c1917">14:30~18:00</text>
    <text x="274" y="128" text-anchor="middle" font-family="${F}" font-size="10" font-weight="700" fill="#1c1917">하차 · 배치</text>
    <text x="274" y="148" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">가전 수평 점검</text>
    <text x="274" y="164" text-anchor="middle" font-family="${F}" font-size="9" fill="#57534e">파손 여부 확인</text>

    <rect x="320" y="84" width="54" height="92" rx="6" fill="#fef2f2" stroke="#b91c1c"/>
    <text x="347" y="114" text-anchor="middle" font-family="${F}" font-size="9.5" font-weight="700" fill="#b91c1c">일정 어긋남</text>
    <text x="347" y="138" text-anchor="middle" font-family="${F}" font-size="9" fill="#7f1d1d">1박2일</text>
    <text x="347" y="156" text-anchor="middle" font-family="${F}" font-size="9" fill="#7f1d1d">보관이사</text>

    <text x="210" y="206" text-anchor="middle" font-family="${F}" font-size="10" fill="#57534e">사다리차·엘리베이터 사용 마감 시간(보통 18~19시) 사전 확인 필수</text>
    <text x="210" y="252" text-anchor="middle" font-family="${F}" font-size="11" font-weight="700" fill="#1c1917">이동 거리가 3시간 이상이면 당일 강행 대신 1박2일 이사나 보관 일정을 비교</text>
  `,
};
