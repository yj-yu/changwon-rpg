# HANDOFF: 창원대 RPG

국립창원대학교(Changwon National University) 창원캠퍼스 3D 캠퍼스 RPG. 2026-12-03 전국 국립대, 과학기술원 확장(1순위 추천)으로 만들었다. 지거국 9곳(kyungpook-rpg 등)과 같은 공용 엔진을 그대로 복사했다.

## 지금 상태
- 공개 주소: https://yj-yu.github.io/changwon-rpg/ (main push → `.github/workflows/pages.yml` 배포. Settings → Pages → Source가 GitHub Actions)
- 지도(2026-12-03): `tools/site.json` origin 128.694E 35.2448N, bbox 128.6845~128.7035E, 35.2380~35.2518N, 캠퍼스 경계 OSM way 469495510 → 건물 91(캠퍼스 안 60), 길 464, 북쪽 정병산 비탈(고도 25~425m). 이름 없는 건물이 꽤 있다. 이름을 알게 되면 `overrides`로 넣는다.
- 시작: 창원대학로 정문 안쪽(-212, 112), 대학본부 쪽을 본다. 명소: 정문, 청운지, 대운동장, 정병산 자락(peak 상자). 역할: 새내기, 공대생(공동실험실습관, 공대 1호관, 산학협동관), 교직원, 저녁 산책객.
- KAIST RPG의 GTA식 놀이를 시립대 판(uos-rpg 59a6cd9)을 거쳐 그대로 옮겼다: 사람 캐릭터 모델, 걷기/점프/주먹(F), 차 타기와 차 뺏기(E), 운전, 차종 넷(경차, 세단, SUV, 셔틀)과 로드스터, 경찰차와 수배 별, 보행자 싸움, 셔틀 운전 알바. 예전 공용 `gta.js`는 지웠다.

| 파일 | 하는 일 |
| --- | --- |
| `index.html` | 스크립트 순서: three, config, school, i18n, world, campus-gta, campus-traffic, player, combat, fleet-specs, fleet-roadster, fleet-details, fleet-police-model, fleet-models, fleet-adapter, campus-olev-model, vehicles, wanted, shuttle-job, rpg, ui, roles, main |
| `campus-gta.js` | KAIST 모듈이 기대하는 고리를 이 지도로 채움(`K.walkHeightAt`, `K.roadAt` 20m 격자, 물 빈 값, `K.createShuttleRoute` 셔틀 정류장 7곳 STOPS) |
| `campus-traffic.js` | 학교별 차도 고리(`window.CampusTraffic`: east/west 교내 순환로, north 공대 쪽, research 운동장 둘레, clinic 창원중앙역 앞, southwest 사림동, forecourt 정문 안)와 행인 자리(`window.CampusPeople`, 건물 이름). `python3 tools/traffic_loops.py residential,unclassified,service,tertiary`로 후보를 뽑아 골랐다 |
| `player.js`, `combat.js`, `vehicles.js`, `wanted.js`, `shuttle-job.js`, `fleet-*.js`, `campus-olev-model.js`, `ui.js`, `ui.css` | KAIST(시립대 경유)에서 복사. 바꾼 곳: 시작 위치와 저장 키를 `window.SCHOOL`에서 읽기, 학교 이름 표기, `vehicles.js` makeRoute가 tertiary 길(창원대학로)도 받기 |
| `rpg.js` | 공용 엔진에서 하나 바꿈: 건물 80곳 퀘스트는 캠퍼스 건물 수가 적으면 그 수로 줄인다 |
| `tests/boot.js`, `tests/gta.js` | 부팅(데스크톱, 휴대폰), 차종 넷, 차 뺏기, 운전 |

엔진이 지거국 공용판(gta.js)과 달라졌다. 공용판에도 KAIST 놀이를 옮길 때는 이 저장소와 uos-rpg를 참고한다.

## 다음 할 일
- 이름 없는 캠퍼스 건물(약 15동) 이름 채우기(공개 캠퍼스 지도 확인 뒤 `overrides`)
- 학생회관, 학생식당 위치 확인 뒤 식당 퀘스트와 셔틀 정류장 더하기
- 산업도시 놀이: 산학협동관과 공대를 잇는 납품 배달 알바, 창원중앙역 KTX 마중 같은 짧은 일거리
