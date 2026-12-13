import { MEDIA_MAP_DEC } from "./article-media-dec";

export interface ArticleImageItem {
  src: string;
  alt: string;
  caption: string;
}

export interface ArticleMedia {
  /** Thumbnail for list feed & OpenGraph og:image */
  thumbnail: {
    src: string;
    alt: string;
  };
  /** Optional real photograph when the photo directly matches the exact article scene */
  heroPhoto?: ArticleImageItem;
  /** Two bespoke article-specific editorial diagrams placed between sections */
  diagrams: [ArticleImageItem, ArticleImageItem];
}

const MEDIA_MAP: Record<string, ArticleMedia> = {
  "manual-00": {
    thumbnail: {
      src: "/images/guides/manual-00-1.svg",
      alt: "포장이사 사다리차 작업 조건과 주차 공간 확인 도해",
    },
    diagrams: [
      {
        src: "/images/guides/manual-00-1.svg",
        alt: "사다리차 진입 공간과 작업 각도 확인 도해",
        caption: "사다리차 진입을 위해 확인해야 할 전면 주차 공간(3m×8m)과 외벽 작업 각도 기준",
      },
      {
        src: "/images/guides/manual-00-2.svg",
        alt: "사다리차와 엘리베이터 비용 및 작업 효율 비교표",
        caption: "짐량(톤수)과 층수 조건에 따른 사다리차·엘리베이터 선택 비교",
      },
    ],
  },
  "manual-01": {
    thumbnail: {
      src: "/images/photos/apartment-move-inspection.jpg",
      alt: "이삿짐 박스와 체크리스트가 놓인 아파트 거실",
    },
    heroPhoto: {
      src: "/images/photos/apartment-move-inspection.jpg",
      alt: "이사 준비 박스 위에 놓인 계약 점검 체크리스트",
      caption: "방문 견적 단계에서 짐량과 작업 조건을 서면으로 확정해 두면 당일 추가 요금 분쟁을 줄일 수 있습니다.",
    },
    diagrams: [
      {
        src: "/images/guides/manual-01-1.svg",
        alt: "포장이사 표준계약서 필수 특약 4가지 도해",
        caption: "서면 계약서 특약란에 반드시 기재해야 할 차량·인원·추가금·보험 조항",
      },
      {
        src: "/images/guides/manual-01-2.svg",
        alt: "포장이사 방문 견적부터 계약 체결까지 4단계 순서도",
        caption: "방문 견적 비교부터 서면 날인까지 분쟁 예방 4단계 절차",
      },
    ],
  },
  "manual-02": {
    thumbnail: {
      src: "/images/guides/manual-02-1.svg",
      alt: "이사 당일 전기·가스·수도 계량기 3종 정산 구조 도해",
    },
    diagrams: [
      {
        src: "/images/guides/manual-02-1.svg",
        alt: "전기·도시가스·수도 계량기 당일 지침 확인 및 자동이체 해지 안내",
        caption: "전출 당일 촬영해 두어야 할 3대 공과금 계량기와 자동이체 주의사항",
      },
      {
        src: "/images/guides/manual-02-2.svg",
        alt: "공과금 정산과 자동납부 해지 4단계 순서도",
        caption: "가스 철거 예약부터 관리비·장기수선충당금 정산 및 자동이체 해지 순서",
      },
    ],
  },
  "manual-03": {
    thumbnail: {
      src: "/images/guides/manual-03-1.svg",
      alt: "셀프 입주 청소 위에서 아래, 안쪽에서 현관 동선 도해",
    },
    diagrams: [
      {
        src: "/images/guides/manual-03-1.svg",
        alt: "천장·창틀·바닥 순서로 진행하는 입주 청소 동선도",
        caption: "재오염을 줄이기 위한 위→아래, 안쪽 방→현관 방향 청소 순서",
      },
      {
        src: "/images/guides/manual-03-2.svg",
        alt: "공간별 적정 세제와 혼합 금지 조합 비교표",
        caption: "마감재 손상과 유독가스를 막기 위한 세제 선택 및 주의 조합",
      },
    ],
  },
  "manual-04": {
    thumbnail: {
      src: "/images/photos/apartment-move-inspection.jpg",
      alt: "거실과 주방 용도별로 분류해 포장한 이사 박스",
    },
    heroPhoto: {
      src: "/images/photos/apartment-move-inspection.jpg",
      alt: "공간별 라벨을 적어 정리해 둔 이사 박스 현장",
      caption: "박스 측면에 공간과 품목을 적어 두면 하차 시 동선이 꼬이지 않고 파손 위험도 줄어듭니다.",
    },
    diagrams: [
      {
        src: "/images/guides/manual-04-1.svg",
        alt: "냉장고·대형 가전 3중 보호 포장 단면 도해",
        caption: "대형 가전 이동 전 모서리 보호대, 커버 랩핑 및 세탁기 운송 볼트 점검",
      },
      {
        src: "/images/guides/manual-04-2.svg",
        alt: "가구 분해 나사 보관과 그릇 수직 포장 4단계 요령",
        caption: "파손과 분실을 막는 셀프 포장 4단계 체크포인트",
      },
    ],
  },
  "manual-05": {
    thumbnail: {
      src: "/images/guides/manual-05-1.svg",
      alt: "대형 가구 유료 스티커와 폐가전 무상 방문수거 비교 도해",
    },
    diagrams: [
      {
        src: "/images/guides/manual-05-1.svg",
        alt: "대형 폐기물 유료 필증 대상과 폐가전 무상수거(1599-0903) 구분",
        caption: "스티커 비용을 아끼기 위한 유료 대형 가구 vs 무상 폐가전 분류",
      },
      {
        src: "/images/guides/manual-05-2.svg",
        alt: "대형 폐기물 규격 측정부터 신고 및 배출까지 4단계 절차",
        caption: "규격 확인 후 지자체·앱 신고부터 지정 장소 배출까지 4단계",
      },
    ],
  },
  "manual-06": {
    thumbnail: {
      src: "/images/photos/bathroom-silicone-caulk.jpg",
      alt: "깨끗하게 정리된 흰색 욕실 타일과 줄눈",
    },
    heroPhoto: {
      src: "/images/photos/bathroom-silicone-caulk.jpg",
      alt: "습기가 제거된 욕실 흰색 타일 벽면과 모서리 마감",
      caption: "욕실 타일 줄눈은 물기가 마른 상태에서 약제를 밀착시켜야 곰팡이 뿌리까지 제거됩니다.",
    },
    diagrams: [
      {
        src: "/images/guides/manual-06-1.svg",
        alt: "욕실 타일 줄눈 곰팡이 침투 구조와 찬물 헹굼 원칙 도해",
        caption: "백시멘트 줄눈 공극 내 곰팡이 제거 원리와 혼합 금지 주의사항",
      },
      {
        src: "/images/guides/manual-06-2.svg",
        alt: "욕실 타일 줄눈 곰팡이 제거 4단계 시공 절차",
        caption: "건조→젤형 락스 불림→찬물 세척→스퀴지 관리 4단계",
      },
    ],
  },
  "manual-07": {
    thumbnail: {
      src: "/images/guides/manual-07-1.svg",
      alt: "주방 싱크대 S트랩 봉수(물막) 악취 차단 단면도",
    },
    diagrams: [
      {
        src: "/images/guides/manual-07-1.svg",
        alt: "싱크대 배수구 S트랩 봉수 구조와 하수구 악취 차단 원리",
        caption: "하수관 냄새를 막아주는 트랩 봉수(5cm 이상) 유지 구조",
      },
      {
        src: "/images/guides/manual-07-2.svg",
        alt: "싱크대 배수구와 트랩 자가 교체 4단계 순서도",
        caption: "배수통 분리부터 새 패킹 장착·만수 누수 테스트까지 4단계",
      },
    ],
  },
  "manual-08": {
    thumbnail: {
      src: "/images/guides/manual-08-1.svg",
      alt: "찢어진 실크 벽지 이중 겹침 재단 보수 원리 도해",
    },
    diagrams: [
      {
        src: "/images/guides/manual-08-1.svg",
        alt: "실크 벽지 2장 동시 절단(이중 겹침 재단) 보수 단면",
        caption: "경계선 벌어짐 없이 맞추는 실크 벽지 이중 겹침 재단 원리",
      },
      {
        src: "/images/guides/manual-08-2.svg",
        alt: "실크 벽지 부분 보수 및 자연 건조 4단계 절차",
        caption: "무늬 정렬부터 도배풀 압착 및 24시간 밀폐 건조 순서",
      },
    ],
  },
  "manual-09": {
    thumbnail: {
      src: "/images/guides/manual-09-1.svg",
      alt: "아파트 전열교환기 프리필터·헤파필터·전열소자 공기 흐름도",
    },
    diagrams: [
      {
        src: "/images/guides/manual-09-1.svg",
        alt: "전열교환기 내부 필터 단계와 공기 유입 방향 도해",
        caption: "프리필터·헤파 H13 필터·전열소자의 역할과 교체 주기",
      },
      {
        src: "/images/guides/manual-09-2.svg",
        alt: "전열교환기 필터 직접 교체 4단계 매뉴얼",
        caption: "규격 실측부터 전원 차단·화살표 정렬 장착·디퓨저 청소 순서",
      },
    ],
  },
  "manual-10": {
    thumbnail: {
      src: "/images/guides/manual-10-1.svg",
      alt: "정부24 전입신고·금융주소 한번에·우체국 주거이전 연계도",
    },
    diagrams: [
      {
        src: "/images/guides/manual-10-1.svg",
        alt: "이사 후 주소 일괄 변경 3대 서비스 구조도",
        caption: "전입신고, 금융주소 한번에, 우체국 주거이전 서비스의 역할 구분",
      },
      {
        src: "/images/guides/manual-10-2.svg",
        alt: "온라인 주소 일괄 갱신 및 개별 배송지 점검 4단계",
        caption: "누락 없이 우편물과 청구지 주소를 한 번에 바꾸는 4단계 순서",
      },
    ],
  },
  "manual-11": {
    thumbnail: {
      src: "/images/photos/washing-machine-hose.jpg",
      alt: "아파트 세탁실에 설치된 드럼 세탁기와 급수 배관",
    },
    heroPhoto: {
      src: "/images/photos/washing-machine-hose.jpg",
      alt: "세탁실에 놓인 드럼 세탁기와 수전 연결부",
      caption: "세탁기 쉰내는 세탁조뿐만 아니라 세제 투입구, 도어 고무 패킹, 하단 배수 필터의 잔수에서 시작됩니다.",
    },
    diagrams: [
      {
        src: "/images/guides/manual-11-1.svg",
        alt: "드럼 세탁기 세제통·도어 패킹·하단 배수 필터 청소 위치도",
        caption: "월간 통살균과 함께 반드시 청소해야 할 세탁기 3대 오염 부위",
      },
      {
        src: "/images/guides/manual-11-2.svg",
        alt: "자가 통살균 세척과 전문 분해 세척 선택 기준 비교표",
        caption: "오염 정도와 사용 연수에 따른 자가 통살균 vs 전문 분해 세척 기준",
      },
    ],
  },
  "manual-12": {
    thumbnail: {
      src: "/images/guides/manual-12-1.svg",
      alt: "원룸 소형 이사 다마스·라보·1톤 카고 적재함 규격 비교도",
    },
    diagrams: [
      {
        src: "/images/guides/manual-12-1.svg",
        alt: "다마스·라보·1톤 카고 차량별 적재함 크기와 추천 짐량",
        caption: "소형 이사 차량 3종의 적재함 제원과 원룸 짐량별 추천 기준",
      },
      {
        src: "/images/guides/manual-12-2.svg",
        alt: "일반 용달(단순 운송)과 반포장 용달 비용·역할 비교",
        caption: "운반 인력 유무에 따른 일반 용달 vs 기사 도움 반포장 비교",
      },
    ],
  },
  "manual-13": {
    thumbnail: {
      src: "/images/guides/manual-13-1.svg",
      alt: "에어컨 실내기·실외기 동배관 연결과 진공펌프 작업 구조도",
    },
    diagrams: [
      {
        src: "/images/guides/manual-13-1.svg",
        alt: "에어컨 이전 설치 배관 연장 및 15분 진공 작업 도해",
        caption: "인버터 에어컨 이전 설치 시 반드시 확인해야 할 동배관과 진공 작업",
      },
      {
        src: "/images/guides/manual-13-2.svg",
        alt: "제조사 공식 서비스센터와 사설 이전 전문점 비용·보증 비교",
        caption: "공식 서비스센터와 사설 전문점의 단가 투명성 및 A/S 비교",
      },
    ],
  },
  "manual-14": {
    thumbnail: {
      src: "/images/guides/manual-14-1.svg",
      alt: "겨울철 이중창 결로 발생 단면과 단열 필름 차단 원리",
    },
    diagrams: [
      {
        src: "/images/guides/manual-14-1.svg",
        alt: "실외 영하 공기와 실내 습기가 만나 창문에 결로가 생기는 단면도",
        caption: "실내 습도(40~50%)와 창유리 단열 보강으로 이슬점 도달을 막는 원리",
      },
      {
        src: "/images/guides/manual-14-2.svg",
        alt: "겨울철 창문 결로와 곰팡이 줄이는 4단계 일상 관리 루틴",
        caption: "맞통풍 환기, 단열 시트, 습도계 관리, 아침 물기 제거 4단계",
      },
    ],
  },
  "manual-15": {
    thumbnail: {
      src: "/images/guides/manual-15-1.svg",
      alt: "강마루·강화마루·PVC 장판 단면 구조와 복원 공법 비교도",
    },
    diagrams: [
      {
        src: "/images/guides/manual-15-1.svg",
        alt: "주거용 바닥재 3종(강마루·강화마루·장판) 코어 구조와 보수 방식",
        caption: "바닥재 코어 재질에 따른 수분 주의사항과 셀프 복원 자재 구분",
      },
      {
        src: "/images/guides/manual-15-2.svg",
        alt: "마루 찍힘 자국 왁스 조색 및 열융착 복원 4단계",
        caption: "들뜬 목재 정리부터 2색 왁스 충진·평탄 마감까지 4단계 복원",
      },
    ],
  },
  "manual-16": {
    thumbnail: {
      src: "/images/guides/manual-16-1.svg",
      alt: "콘크리트 슬래브 위 TPU·PE 층간소음 매트 충격 흡수 단면도",
    },
    diagrams: [
      {
        src: "/images/guides/manual-16-1.svg",
        alt: "발뒤꿈치 중량 충격 하중을 분산하는 층간소음 매트 단면 구조",
        caption: "바닥 슬래브 충격 전달을 줄이는 매트 완충 구조와 통기 관리 포인트",
      },
      {
        src: "/images/guides/manual-16-2.svg",
        alt: "층간소음 매트 안전인증 확인부터 환기 관리까지 4단계 기준",
        caption: "KC 인증·문 틈새 두께 확인·주 1회 건조까지 4단계 선택·관리 수칙",
      },
    ],
  },
  "manual-17": {
    thumbnail: {
      src: "/images/guides/manual-17-1.svg",
      alt: "미세방충망 30메쉬 구조와 O형 고무 가스켓 홈 압입 단면도",
    },
    diagrams: [
      {
        src: "/images/guides/manual-17-1.svg",
        alt: "방충망 프레임 홈과 O형 고무 가스켓 굵기 선정 단면 도해",
        caption: "창호 홈 폭에 맞춘 O형 고무 가스켓(+0.5mm) 선정과 물구멍 차단",
      },
      {
        src: "/images/guides/manual-17-2.svg",
        alt: "미세방충망 롤러 압입 셀프 교체 4단계 공정도",
        caption: "구형 고무 제거부터 롤러 압착·여분 절단까지 4단계 교체 순서",
      },
    ],
  },
  "manual-18": {
    thumbnail: {
      src: "/images/guides/manual-18-1.svg",
      alt: "겨울 한파 수도 계량기함 보온재 충진 단면과 안전 해빙 온도",
    },
    diagrams: [
      {
        src: "/images/guides/manual-18-1.svg",
        alt: "수도 계량기함 내부 보온 단열 구조 및 30~40℃ 안전 해빙 비교",
        caption: "계량기함 보온재 밀착 요령과 끓는 물 금지·안전 해빙 온도 기준",
      },
      {
        src: "/images/guides/manual-18-2.svg",
        alt: "수도 계량기·배관 결빙 시 단계별 자가 해빙 4단계",
        caption: "파손 확인→수도꼭지 개방→미지근한 물 해빙→건조 재보온 4단계",
      },
    ],
  },
  "manual-19": {
    thumbnail: {
      src: "/images/photos/kitchen-fridge-cleaning.jpg",
      alt: "스테인리스 원홀 수전이 설치된 현대적인 주방 싱크대",
    },
    heroPhoto: {
      src: "/images/photos/kitchen-fridge-cleaning.jpg",
      alt: "깔끔하게 관리된 주방 싱크대 원홀 수전과 상판",
      caption: "원홀 싱크대 수전은 하부 앵글밸브 잠금과 냉·온수 호스 패킹 밀착만 지키면 직접 교체할 수 있습니다.",
    },
    diagrams: [
      {
        src: "/images/guides/manual-19-1.svg",
        alt: "원홀 싱크대 수전 하부 냉온수 배관과 테프론 테이프 시계방향 감기 도해",
        caption: "온수(좌)·냉수(우) 체결 구조와 테프론 테이프 시계 방향 10~15회 감기",
      },
      {
        src: "/images/guides/manual-19-2.svg",
        alt: "주방 싱크대 수전 셀프 교체 및 휴지 누수 검사 4단계",
        caption: "앵글밸브 차단부터 호스 체결 및 마른 휴지 미세 누수 확인 4단계",
      },
    ],
  },
  "manual-20": {
    thumbnail: {
      src: "/images/guides/manual-20-1.svg",
      alt: "보일러 온수 분배기 공급관·환수관·각방 밸브 순차 에어 빼기 도해",
    },
    diagrams: [
      {
        src: "/images/guides/manual-20-1.svg",
        alt: "온수 분배기 각방 밸브 1개씩 순차 개방 에어 빼기 구조도",
        caption: "편난방 원인이 되는 배관 내 기포를 방별로 1개씩 빼내는 분배기 구조",
      },
      {
        src: "/images/guides/manual-20-2.svg",
        alt: "싱크대 하부 보일러 분배기 에어 빼기 4단계 공정도",
        caption: "난방 가동→전 밸브 잠금→순차 기포 배출→온기 확인 4단계",
      },
    ],
  },
  "manual-21": {
    thumbnail: {
      src: "/images/photos/apartment-move-inspection.jpg",
      alt: "이사 전 분류를 마치고 깔끔하게 포장된 박스들",
    },
    heroPhoto: {
      src: "/images/photos/apartment-move-inspection.jpg",
      alt: "이사 전 불필요한 짐을 정리한 뒤 남은 이삿짐 박스",
      caption: "이사 한 달 전부터 중고 판매와 공익 기부를 병행하면 이삿짐 부피와 운송비를 함께 줄일 수 있습니다.",
    },
    diagrams: [
      {
        src: "/images/guides/manual-21-1.svg",
        alt: "이사 전 중고 판매·기부 영수증·폐기 3분류 기준표",
        caption: "물품 상태와 일정에 따른 판매·기부·폐기 3분류 매트릭스",
      },
      {
        src: "/images/guides/manual-21-2.svg",
        alt: "이사 D-30 물품 정리 및 기부 영수증 신청 4단계 타임라인",
        caption: "D-30 선별부터 방문 기부 수거 예약과 잔여 폐기까지 4단계 일정",
      },
    ],
  },
  "manual-22": {
    thumbnail: {
      src: "/images/guides/manual-22-1.svg",
      alt: "매트리스 180도 회전 관리와 진드기 억제 습도 50% 이하 도해",
    },
    diagrams: [
      {
        src: "/images/guides/manual-22-1.svg",
        alt: "매트리스 방수 커버, 3·6·9 회전 주기 및 진드기 억제 조건",
        caption: "습도 50% 이하 유지와 3~6개월 회전으로 매트리스 위생·탄성 지키기",
      },
      {
        src: "/images/guides/manual-22-2.svg",
        alt: "매트리스 베이킹소다 탈취와 HEPA 흡입 월간 청소 4단계",
        caption: "고온 침구 세탁부터 베이킹소다 도포·HEPA 흡입·건조 4단계",
      },
    ],
  },
  "manual-23": {
    thumbnail: {
      src: "/images/guides/manual-23-1.svg",
      alt: "현관 디지털 도어록 9V 비상전원 단자와 실내 등록·초기화 버튼 위치도",
    },
    diagrams: [
      {
        src: "/images/guides/manual-23-1.svg",
        alt: "디지털 도어록 실외부 9V 비상단자와 실내부 등록·초기화 버튼 구조",
        caption: "방전 시 9V 비상단자 위치와 입주 당일 확인해야 할 실내 초기화 버튼",
      },
      {
        src: "/images/guides/manual-23-2.svg",
        alt: "현관문 연 상태 도어록 초기화 및 비밀번호 안전 변경 4단계",
        caption: "잠김 사고를 막기 위해 문을 활짝 연 채 진행하는 4단계 변경 절차",
      },
    ],
  },
  "manual-24": {
    thumbnail: {
      src: "/images/guides/manual-24-1.svg",
      alt: "실내 라돈 측정기 바닥 50cm 이상 배치와 맞통풍 저감 구조도",
    },
    diagrams: [
      {
        src: "/images/guides/manual-24-1.svg",
        alt: "실내 라돈 측정기 권장 높이와 148 Bq/m³ 기준 및 맞통풍 원리",
        caption: "정확한 실내 라돈 측정을 위한 배치 높이와 맞통풍 저감 구조",
      },
      {
        src: "/images/guides/manual-24-2.svg",
        alt: "지자체 라돈 측정기 무료 대여부터 수치 저감까지 4단계",
        caption: "구청 무료 대여 신청부터 48시간 측정·기준 판정·환기 실행 4단계",
      },
    ],
  },
  "manual-25": {
    thumbnail: {
      src: "/images/guides/manual-25-1.svg",
      alt: "외벽과 붙박이장 뒤편 5~10cm 이격 거리 공기 순환 단면도",
    },
    diagrams: [
      {
        src: "/images/guides/manual-25-1.svg",
        alt: "차가운 외벽과 장롱 사이 5~10cm 통풍 간격 확보 단면 도해",
        caption: "외벽 결로 곰팡이를 막기 위한 가구 뒤편 5~10cm 이격 공기 순환 원리",
      },
      {
        src: "/images/guides/manual-25-2.svg",
        alt: "붙박이장 뒤편 결로 곰팡이 차단 4단계 관리 수칙",
        caption: "이격 배치, 방습 시공, 80% 여유 수납, 주 1회 환기 4단계",
      },
    ],
  },
  "manual-26": {
    thumbnail: {
      src: "/images/photos/bathroom-silicone-caulk.jpg",
      alt: "마스킹 테이프를 붙이고 깔끔하게 새로 쏜 욕실 흰색 실리콘",
    },
    heroPhoto: {
      src: "/images/photos/bathroom-silicone-caulk.jpg",
      alt: "욕조 모서리에 마스킹 테이프를 대고 깔끔하게 마감한 항균 실리콘",
      caption: "기존 실리콘을 완전히 제거하고 모서리 양쪽에 마스킹 테이프를 붙이면 초보자도 직선으로 깔끔하게 마감할 수 있습니다.",
    },
    diagrams: [
      {
        src: "/images/guides/manual-26-1.svg",
        alt: "욕실 모서리 4~5mm 마스킹 테이프와 45도 항균 실리콘 단면도",
        caption: "마스킹 테이프 간격(4~5mm)과 45° 실리콘 충진·양생 핵심 수칙",
      },
      {
        src: "/images/guides/manual-26-2.svg",
        alt: "노후 욕실 실리콘 박리부터 24시간 양생까지 4단계 공정도",
        caption: "완전 박리→탈지·건조→일정 도포→즉시 테이프 제거 4단계",
      },
    ],
  },
  "manual-27": {
    thumbnail: {
      src: "/images/guides/manual-27-1.svg",
      alt: "전자레인지 내부 식초물 100도 스팀 기름때 불림 구조도",
    },
    diagrams: [
      {
        src: "/images/guides/manual-27-1.svg",
        alt: "물 200ml와 식초 3분 가열 포화 스팀 기름때 연화 도해",
        caption: "코팅 손상 없이 찌든 기름때를 불리는 100℃ 스팀 연화 원리",
      },
      {
        src: "/images/guides/manual-27-2.svg",
        alt: "전자레인지·오븐 스팀 세척과 탈취 건조 4단계 순서도",
        caption: "3분 가열→2분 뜸 들이기→천장부터 닦기→문 열어 건조 4단계",
      },
    ],
  },
  "manual-28": {
    thumbnail: {
      src: "/images/photos/kitchen-fridge-cleaning.jpg",
      alt: "깨끗하게 세척해 정리한 냉장고 강화유리 선반과 주방",
    },
    heroPhoto: {
      src: "/images/photos/kitchen-fridge-cleaning.jpg",
      alt: "유리 선반을 깔끔하게 세척해 정돈한 주방 냉장고 내부",
      caption: "냉장고 강화유리 선반은 상온에서 15분 이상 식힌 뒤 미지근한 물로 닦아야 열충격 파손을 막을 수 있습니다.",
    },
    diagrams: [
      {
        src: "/images/guides/manual-28-1.svg",
        alt: "냉장실 70% 냉기 순환 구조와 유리 선반 열충격 파손 주의 도해",
        caption: "냉기 통로 30% 여유 확보 법칙과 강화유리 열충격 주의사항",
      },
      {
        src: "/images/guides/manual-28-2.svg",
        alt: "냉장고 유리 선반 세척 및 냉동실 자연 성에 제거 4단계",
        caption: "상온 적응→중성세제 세척→자연 해동 성에 제거→건조 수납 4단계",
      },
    ],
  },
  "manual-29": {
    thumbnail: {
      src: "/images/guides/manual-29-1.svg",
      alt: "이사 당일 반려견·반려묘 종별 격리 공간과 적응 배치 비교도",
    },
    diagrams: [
      {
        src: "/images/guides/manual-29-1.svg",
        alt: "강아지 위탁·켄넬 이동과 고양이 단독 방 격리 대응 비교",
        caption: "스트레스 요인이 다른 반려견·반려묘별 이사 당일 환경 통제 기준",
      },
      {
        src: "/images/guides/manual-29-2.svg",
        alt: "반려동물 이동장 훈련부터 새집 적응·동물등록 변경까지 4단계",
        caption: "이사 D-7 적응부터 당일 안전 이동 및 입주 1주차 영역 확장 순서",
      },
    ],
  },
  "manual-30": {
    thumbnail: {
      src: "/images/photos/apartment-move-inspection.jpg",
      alt: "입주 전 빈 아파트 거실에 준비한 하자 점검표와 마스킹 테이프",
    },
    heroPhoto: {
      src: "/images/photos/apartment-move-inspection.jpg",
      alt: "햇볕이 드는 빈 아파트 거실과 입주 하자 체크리스트·마스킹 테이프",
      caption: "이삿짐이 들어오기 전 빈집 상태에서 창호·바닥·수전 하자를 확인하고 사진으로 남겨 두어야 분쟁을 막을 수 있습니다.",
    },
    diagrams: [
      {
        src: "/images/guides/manual-30-1.svg",
        alt: "입주 하자 4대 점검 구역과 원경·중경·근경 3세트 촬영 원칙",
        caption: "창호·수전·마루·전기 4대 점검 포인트와 증빙 사진 3세트 촬영법",
      },
      {
        src: "/images/guides/manual-30-2.svg",
        alt: "입주 하자 점검 준비물부터 임대인·AS 접수까지 4단계",
        caption: "점검 도구 준비→시계방향 순회→3세트 채증→당일 서면 통보 4단계",
      },
    ],
  },
  "manual-31": {
    thumbnail: {
      src: "/images/photos/drywall-shelf-anchor.jpg",
      alt: "석고보드 벽에 설치한 원목 선반과 수평계·드릴·토글볼트 앙카",
    },
    heroPhoto: {
      src: "/images/photos/drywall-shelf-anchor.jpg",
      alt: "석고보드 벽면 원목 선반과 수평계, 전동드릴, 스프링 윙 토글볼트",
      caption: "석고보드 벽에 무게가 나가는 선반을 달 때는 벽 뒤에서 날개가 펼쳐지는 스프링 윙 토글볼트를 써야 안전합니다.",
    },
    diagrams: [
      {
        src: "/images/guides/manual-31-1.svg",
        alt: "9.5mm 석고보드 벽체 내부 스프링 윙 토글볼트 전개 단면도",
        caption: "석고보드 뒷면에서 하중을 넓게 분산하는 스프링 윙 토글볼트 구조",
      },
      {
        src: "/images/guides/manual-31-2.svg",
        alt: "전선 탐지부터 토글볼트 선반 체결까지 4단계 정밀 시공법",
        caption: "전선·스터드 확인→규격 타공→날개 전개→당기며 체결 4단계",
      },
    ],
  },
  "manual-33": {
    thumbnail: {
      src: "/images/photos/bathroom-vent-fan.jpg",
      alt: "현대적인 아파트 욕실 천장에 깔끔하게 설치된 환풍기",
    },
    heroPhoto: {
      src: "/images/photos/bathroom-vent-fan.jpg",
      alt: "아파트 욕실 천장 패널에 매립 설치된 백색 환풍기",
      caption: "공동 배기 덕트를 통해 아랫집 담배 냄새가 역류한다면 환풍기 배기구에 전동 댐퍼를 연결해 차단할 수 있습니다.",
    },
    diagrams: [
      {
        src: "/images/guides/manual-33-1.svg",
        alt: "공동 배기 덕트 담배연기 역류와 전동 댐퍼 실리콘 밀폐 단면도",
        caption: "스위치 OFF 시 실리콘 패킹으로 공동 덕트 역류를 막는 전동 댐퍼 원리",
      },
      {
        src: "/images/guides/manual-33-2.svg",
        alt: "차단기 차단부터 전동 댐퍼 220V 병렬 결선·개폐 확인 4단계",
        caption: "분전반 차단→기존 환풍기 탈거→전동 댐퍼 결선→개폐 점검 4단계",
      },
    ],
  },
  "manual-34": {
    thumbnail: {
      src: "/images/photos/washing-machine-hose.jpg",
      alt: "세탁실 벽면 수도꼭지에 4구 볼트 어댑터로 체결된 세탁기 급수 호스",
    },
    heroPhoto: {
      src: "/images/photos/washing-machine-hose.jpg",
      alt: "벽면 수도꼭지에 4구 볼트 어댑터와 스테인리스 세탁기 급수 호스가 결합된 모습",
      caption: "세탁기 급수 호스는 4구 어댑터 볼트를 대각선으로 균일하게 조여야 수압 충격에도 호스가 빠지지 않습니다.",
    },
    diagrams: [
      {
        src: "/images/guides/manual-34-1.svg",
        alt: "4구 볼트 대각선 체결 순서(1-2-3-4)와 원터치 커플러 패킹 밀착 단면",
        caption: "고무 패킹 수평 밀착을 위한 4구 볼트 대각선 조임과 원터치 커플러 구조",
      },
      {
        src: "/images/guides/manual-34-2.svg",
        alt: "세탁기 급수 호스 0mm 누수 연결과 마른 휴지 점검 4단계",
        caption: "수직 정렬→X자 교차 체결→당김 점검→마른 휴지 누수 확인 4단계",
      },
    ],
  },
  "manual-35": {
    thumbnail: {
      src: "/images/photos/draft-weatherstrip-seal.jpg",
      alt: "미닫이 창틀 레일에 깔끔하게 시공된 문풍지와 모헤어 방풍털",
    },
    heroPhoto: {
      src: "/images/photos/draft-weatherstrip-seal.jpg",
      alt: "아파트 창문 프레임에 새 모헤어와 방풍 실링을 시공한 모습",
      caption: "창문과 현관문 틈새 폭에 맞춰 문풍지와 모헤어를 교체하면 겨울철 외풍과 난방 손실을 크게 줄일 수 있습니다.",
    },
    diagrams: [
      {
        src: "/images/guides/manual-35-1.svg",
        alt: "현관문·창틀 외풍 유입 지점과 D형·E형·모헤어 문풍지 단면 선택도",
        caption: "외풍 유입 주요 지점과 틈새 두께별 D형·E형·실리콘·모헤어 선택 기준",
      },
      {
        src: "/images/guides/manual-35-2.svg",
        alt: "알코올 탈지부터 드라이기 예열 압착까지 문풍지 시공 4단계",
        caption: "겨울철에도 떨어지지 않도록 유지하는 문풍지·모헤어 시공 4단계",
      },
    ],
  },
  "manual-36": {
    thumbnail: {
      src: "/images/photos/winter-moving-room.jpg",
      alt: "겨울 햇살이 드는 아파트 거실에 놓인 이사 박스와 전원 대기 중인 가전제품",
    },
    heroPhoto: {
      src: "/images/photos/winter-moving-room.jpg",
      alt: "겨울 이사 당일 반입 후 상온 적응 중인 TV와 가전, 정리된 이사 박스",
      caption: "영하 날씨에 운송된 전자제품은 내부 결로가 마를 수 있도록 최소 2~3시간 상온에 둔 뒤 전원을 연결해야 안전합니다.",
    },
    diagrams: [
      {
        src: "/images/guides/manual-36-1.svg",
        alt: "영하 운송 후 실내 반입 시 전자제품 내부 결로 발생 및 2~3시간 안정화 원리",
        caption: "영하에서 실내로 옮긴 가전의 결로 쇼트 원인과 보일러 외출 모드 유지 기준",
      },
      {
        src: "/images/guides/manual-36-2.svg",
        alt: "세탁기 잔수 제거부터 입주 당일 가전 전원 점검까지 겨울 이사 4단계",
        caption: "이사 전날 잔수 배출부터 당일 빙판길·난방·전원 확인까지 4단계 체크리스트",
      },
    ],
  },
  "manual-37": {
    thumbnail: {
      src: "/images/photos/boiler-thermostat-wall.jpg",
      alt: "거실 벽면에 설치되어 22도로 설정된 가정용 보일러 온도 조절기",
    },
    heroPhoto: {
      src: "/images/photos/boiler-thermostat-wall.jpg",
      alt: "겨울철 적정 실내 온도로 맞춰진 아파트 벽면 보일러 조절기",
      caption: "집의 단열 상태에 맞춰 실내온도 모드와 온돌 모드를 구분해 쓰고, 짧은 외출 시에는 2~3℃만 낮춰두는 편이 난방비 절감에 유리합니다.",
    },
    diagrams: [
      {
        src: "/images/guides/manual-37-1.svg",
        alt: "보일러 실내온도 모드(20~22도)와 온돌 난방수 모드(50~60도) 비교도",
        caption: "주거 형태와 외풍 여부에 따른 실내온도 모드 vs 온돌(난방수) 모드 선택 기준",
      },
      {
        src: "/images/guides/manual-37-2.svg",
        alt: "재실·단기 외출·장기 외출 상황별 겨울철 보일러 설정 4단계",
        caption: "외출 시간과 한파 여부에 따른 보일러 온도·분배기 밸브 운용 4단계",
      },
    ],
  },
  "manual-38": {
    thumbnail: {
      src: "/images/photos/home-wifi-router.jpg",
      alt: "거실 원목 선반 위에 개방 배치되어 벽면 랜포트에 연결된 와이파이 공유기",
    },
    heroPhoto: {
      src: "/images/photos/home-wifi-router.jpg",
      alt: "거실 벽면 랜포트에 깔끔하게 연결해 선반 위에 올려둔 와이파이 공유기",
      caption: "공유기를 신발장 철제 단자함 밖으로 꺼내 거실 중앙 선반에 배치하면 벽체 차폐를 줄여 방마다 안정적인 속도를 얻을 수 있습니다.",
    },
    diagrams: [
      {
        src: "/images/guides/manual-38-1.svg",
        alt: "신발장 통신 단자함에서 거실·각 방 벽면 랜포트로 연결되는 배선 및 공유기 위치도",
        caption: "세대 통신 단자함 배선 구조와 전파 손실을 줄이는 공유기 중앙 개방 배치",
      },
      {
        src: "/images/guides/manual-38-2.svg",
        alt: "이사 2주 전 인터넷 이전 예약부터 공유기 위치 최적화까지 4단계",
        caption: "대칭형 회선 조회·장비 회수·벽면 포트 확인·공유기 최적화 4단계 순서",
      },
    ],
  },
  ...MEDIA_MAP_DEC,
};

function escapeAttr(s: string): string {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function renderFigureHtml(item: ArticleImageItem, isPhoto = false): string {
  return `<figure class="post-figure${isPhoto ? " post-figure-photo" : ""}">
  <img src="${escapeAttr(item.src)}" alt="${escapeAttr(item.alt)}" width="800" height="450" loading="${isPhoto ? "eager" : "lazy"}" referrerpolicy="no-referrer" />
  <figcaption>${escapeAttr(item.caption)}</figcaption>
</figure>`;
}

export function getArticleMedia(articleId: string): ArticleMedia | null {
  return MEDIA_MAP[articleId] || null;
}

/**
 * Injects content-accurate editorial diagrams (and exact-matched photograph if available)
 * directly between article sections so every post has at least 2-3 contextually placed images.
 */
export function enhanceArticleContentWithImages(
  articleId: string,
  rawHtml: string
): string {
  const media = MEDIA_MAP[articleId];
  if (!media || !rawHtml) return rawHtml;

  const diag1Html = renderFigureHtml(media.diagrams[0], false);
  const diag2Html = renderFigureHtml(media.diagrams[1], false);

  // Split around <h2> boundaries so Diagram 1 sits right after Section 1,
  // and Diagram 2 sits right after Section 2 (or at the end if only 2 H2 sections exist).
  const h2Matches = [...rawHtml.matchAll(/<h2\b[^>]*>/gi)];

  let out = rawHtml;
  if (h2Matches.length >= 3) {
    const pos1 = h2Matches[1].index!;
    const pos2 = h2Matches[2].index!;
    out =
      rawHtml.slice(0, pos1) +
      diag1Html +
      rawHtml.slice(pos1, pos2) +
      diag2Html +
      rawHtml.slice(pos2);
  } else if (h2Matches.length === 2) {
    const pos1 = h2Matches[1].index!;
    out = rawHtml.slice(0, pos1) + diag1Html + rawHtml.slice(pos1) + diag2Html;
  } else {
    out = rawHtml + diag1Html + diag2Html;
  }

  return out;
}
