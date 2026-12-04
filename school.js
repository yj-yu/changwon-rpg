/* school.js: 이 저장소의 학교 설정. 엔진 파일은 지거국, 국립대 *-rpg 저장소가 같고 학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   campus.json 은 국립창원대 창원캠퍼스 OSM(tools/site.json). start 는 창원대학로 정문 안쪽. */
window.SCHOOL = {
 "id": "changwon",
 "short": [
  "창원대",
  "CWNU"
 ],
 "full": [
  "국립창원대학교",
  "Changwon National University"
 ],
 "campus": [
  "창원캠퍼스",
  "Changwon campus"
 ],
 "start": [
  -192,
  89
 ],
 "yaw": 2.419,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "캠퍼스 산책러",
   "Campus Stroller"
  ],
  [
   5,
   "지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "연못 벤치 단골",
   "Pond Bench Regular"
  ],
  [
   12,
   "도서관 단골",
   "Library Regular"
  ],
  [
   16,
   "연구실 야행성",
   "Lab Night Owl"
  ],
  [
   20,
   "졸업 프로젝트 생존자",
   "Capstone Survivor"
  ],
  [
   25,
   "캠퍼스 안내자",
   "Campus Guide"
  ],
  [
   30,
   "창원대 전설",
   "CWNU Legend"
  ]
 ],
 "quests": [
  {
   "id": "lib",
   "t": [
    "중앙도서관 찾아가기",
    "Visit the Central Library"
   ],
   "kind": "library",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "eng",
   "t": [
    "공대 1~5호관 가운데 네 곳 둘러보기",
    "Visit four of Engineering Bldgs 1 to 5"
   ],
   "rx": "^공대 ?[1-5]호관",
   "goal": 4,
   "xp": 120
  },
  {
   "id": "ind",
   "t": [
    "산학협동관 세 동 찾기",
    "Find all three Industry Cooperation Halls"
   ],
   "rx": "산학협동관",
   "goal": 3,
   "xp": 100
  },
  {
   "id": "art",
   "t": [
    "예술대 네 동 둘러보기",
    "Tour the four College of Arts buildings"
   ],
   "rx": "예술대",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "sci",
   "t": [
    "자연대 세 동 들르기",
    "Drop by three College of Natural Sciences buildings"
   ],
   "rx": "자연대",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "hum",
   "t": [
    "인문대, 사회과학대, 경상대 들르기",
    "Visit Humanities, Social Sciences and Business"
   ],
   "rx": "인문대학|사회과학대학|경상대학",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "dorm",
   "t": [
    "생활관 다섯 동 둘러보기",
    "Tour five dorm buildings"
   ],
   "kind": "dorm",
   "goal": 5,
   "xp": 90
  },
  {
   "id": "club",
   "t": [
    "체육관 들르기",
    "Drop by the gym"
   ],
   "kind": "club",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "labs",
   "t": [
    "연구동 3곳 들여다보기",
    "Peek into 3 research buildings"
   ],
   "kind": "lab",
   "goal": 3,
   "xp": 90
  }
 ],
 "testBuilding": "대학본부"
}
document.documentElement.style.setProperty("--c1", "#003c8f");
document.documentElement.style.setProperty("--c2", "#f39800");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#003f88",
  "accent": "#5bc0eb"
 },
 "mascot": {
  "kind": "blob",
  "hat": "fin",
  "body": "#2f6fc0",
  "accent": "#5bc0eb",
  "name": [
   "방패둥이 (게임 창작)",
   "Shieldy (fan-made)"
  ],
  "about": [
   "창원대는 아직 공식 마스코트가 없어 게임에서 만든 친구예요. 학교의 새 상징은 방패가 배, 로켓, 우주선으로 이어지는 신뢰의 방패예요.",
   "Changwon has no official mascot yet, so this buddy is made up for the game. The school's new emblem is a Shield of Trust that becomes a boat, a rocket and a spacecraft."
  ],
  "source": "https://dhnews.co.kr/news/view/1065574645973731",
  "emoji": "🛡️"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "parts", "at": [-212, 112], "name": ["창원대학교 정문", "CWNU Main Gate"], "plate": ["국립창원대학교", "CHANGWON NATIONAL UNIVERSITY"], "about": ["차도를 가로지르지 않는 정문이에요. 양쪽 보도 위에 회색 화강석 기둥 두 개를 보로 이은 사람 문이 하나씩 있고, 분리대 섬에는 파란 영문 글자가 서 있어요.", "This gate does not span the road. Each sidewalk gets its own walk-through portal of two grey granite pillars and a lintel, and blue letters spell the school name on the median island."], "w": 16, "parts": [{"t": "box", "s": [1.5, 5, 1.5], "p": [8.8, 2.5, 0], "c": "#b8b6b0", "m": 1}, {"t": "box", "s": [1.5, 5, 1.5], "p": [13.6, 2.5, 0], "c": "#b8b6b0", "m": 1}, {"t": "box", "s": [1.8, 0.35, 1.8], "p": [8.8, 5.17, 0], "c": "#a3a19b", "m": 1}, {"t": "box", "s": [1.8, 0.35, 1.8], "p": [13.6, 5.17, 0], "c": "#a3a19b", "m": 1}, {"t": "box", "s": [6.6, 0.9, 1.6], "p": [11.2, 4.3, 0], "c": "#b8b6b0", "m": 1}, {"t": "box", "s": [9, 1.2, 0.6], "p": [19, 0.6, 0], "c": "#aeaca6", "m": 1}, {"t": "box", "s": [10, 0.35, 0.6], "p": [0, 0.17, 6], "c": "#e9e9e6"}, {"t": "plate", "s": [9.2, 1.0], "p": [0, 0.9, 6.32], "text": ["CHANGWON NATIONAL UNIVERSITY", "CHANGWON NATIONAL UNIVERSITY"], "bg": "#f4f4f2", "fg": "#1d4f9c"}, {"t": "plate", "s": [4.8, 0.6], "p": [11.2, 4.3, 0.82], "bg": "#b8b6b0", "fg": "#2a2a2a", "m": 1}]},
 {"id": "mascot", "kind": "animal", "at": [-190, -40]}
];

/* 교내 셔틀(공용 school-routes.js): loop는 campus-traffic.js 의 고리 이름, stops는 [id, 한국어, English, 건물 이름, 건물이 없을 때 [x, z], 길에서 물러설 거리] */
window.SCHOOL.shuttle = Object.assign({ loop: "east", name: ["교내 순환 셔틀", "Campus loop shuttle"], stops: [
    ["gate", "정문", "Main Gate", null, [-212, 55], 3.5],
    ["hq", "대학본부", "Administration Building", "대학본부", null, 3.5],
    ["lib", "중앙도서관", "Central Library", "창원대학교 중앙도서관", null, 3.5],
    ["hum", "인문대학", "College of Humanities", "인문대학", null, 3.5],
    ["dongbaek", "동백관", "Dongbaek Hall", "동백관", null, 3.5],
    ["arts", "예술대", "College of Arts", "예술대 2호관", null, 3.5],
    ["field", "대운동장", "Main Field", null, [60, 170], 3.5]
  ] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["아귀찜", "Spicy braised monkfish", "🐟", 1.15, 150], ["복국", "Pufferfish soup", "🍲", 1.13, 170]];
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 나무위키 학교 문서에 오래된 건물은 붉은 벽돌이고 2020년 무렵부터 오래된 순으로 고쳐 짓는다고 나옴, 대학본부는 2020년 증축 리모델링 준공(대학저널 기사) 로드뷰(2026-12-04): 최충경도서관은 금빛 금속판에 가로 띠창, 둥근 모서리, 초록 유리 현관.
window.SCHOOL.facades = { mix: {brick:.55, ribbon:.2, stone:.15, glass:.1}, names: [["도서관", "ribbon", "#f0b85c"], ["^대학본부$", "stone"], ["^생활관", "dorm"]] };
