# 바다를 지킨 장군, 이순신

바로 보기: https://yumanim.github.io/king-sejong/leesunsin/

초등학교 중학년(3~4학년)을 위한 이순신 장군 학습 자료입니다. 세종대왕 자료(`../index.html`)와 같은 구조로, 읽는 자료(생애·업적 TOP 20)와 체험 자료(직접 해 보기 8가지)를 한 페이지에 담았습니다. 순위는 이 자료에서 정한 순서이며 공식 순위가 아닙니다.

업적 카드의 "🎮 직접 해 보기" 버튼으로 체험 섹션에 가고, 체험 섹션의 "📖 업적 카드 보기" 링크로 돌아옵니다. 이동한 뒤에는 화면 오른쪽 아래의 "↩ 돌아가기" 버튼으로 보던 자리로 돌아갑니다.

## 파일 구성

| 파일 | 내용 |
| --- | --- |
| `index.html` | 완성본. CSS와 스크립트가 들어 있는 단일 파일. 색, 글꼴, 간격은 `token.json`의 디자인 값을 따름 |
| `token.json` | 디자인 토큰(색, 글꼴, 간격, 모서리, 그림자, 움직임 값). 페이지마다 `color.primary`만 바꿔 분위기를 바꿀 수 있음 |
| `preview.html` | 1단계 견본(표지, 이순신은 누구일까?, 업적 1~3위, 체험 ①). 비교를 위해 남겨 둔 파일 |
| `SPEC.md` | 내용, 정확도, 사진, 디자인 규칙을 정리한 기획 문서 |
| `STEP1_REPORT.md` | 1단계 사실 확인표와 사진 후보표 |
| `STEP2_REPORT.md` | 2단계 작업 후 보고(업적별 사진·사실 확인, 바꾼 내용) |
| `README.md` | 이 안내 문서 |

## 보는 방법

1. `index.html`을 내려받습니다.
2. 파일을 더블클릭하거나 브라우저(Edge, Chrome 등)로 엽니다.
3. 위쪽 메뉴에서 묶음(이순신은 누구일까? · 업적 TOP 20 · 직접 해 보기 · 퀴즈 · 마무리 · 참고 자료)을 골라 이동합니다.

외부 라이브러리 없이 순수 JavaScript로 만들었습니다. 휴대폰에서도 볼 수 있습니다. 사진과 글꼴은 인터넷에서 불러옵니다. 인터넷이 끊겨도 글은 읽을 수 있고 실험은 모두 작동합니다. 이때 사진 자리에는 안내 상자가 나오고, 글자는 컴퓨터에 있는 글꼴로 보입니다. 인쇄하면 남색 바탕이 흰 바탕으로 바뀝니다.

## 디자인

색, 글꼴, 간격 같은 디자인 값은 `token.json`에 모아 두었습니다. `index.html`은 이 값을 CSS 변수(`--color-sea` 등)로 옮겨 쓰고, 그림도 모두 이 색만 씁니다. 바다는 청록(`color.sea`), 제목과 버튼은 바다 남색(`color.primary`)입니다. 예전 디자인은 git 기록(커밋 `2d99ee3`)에 남아 있습니다.

표지와 ③의 거북선은 복원 거북선 사진과 그림을 참고해 직접 그린 상상도입니다. 뱃머리 상자에서 솟은 용머리, 쇠못이 빽빽한 지붕, 둥근 총구멍, 큰 돛, 위로 휘어 오른 고물을 그렸습니다.

## 체험 섹션

| 번호 | 섹션 | 실험 |
| :---: | --- | --- |
| ① | 학익진을 펼쳐라 | ▶를 누르면 조선 배가 일본 배를 넓은 바다로 끌어내 학 날개 모양으로 에워쌉니다. "좁은 곳 / 넓은 곳"으로 비교합니다. |
| ② | 울돌목의 물살 | 시간 슬라이더를 움직이면 물살의 방향과 세기가 바뀝니다. 좁은 물길에 일본 배가 몇 척씩밖에 들어오지 못하는 모습을 봅니다. |
| ③ | 거북선을 만들어 봐요 | 판옥선에 지붕 → 쇠못 → 용머리 → 꼬리와 총구멍을 하나씩 붙이며 이유를 읽습니다. |
| ④ | 판옥선과 일본 배 | 카드 6장을 뒤집어 배의 생김새, 크기, 싸우는 방법, 무기 등을 비교합니다. |
| ⑤ | 해전 지도 여행 | 남해안 지도에서 옥포·사천·당포·한산도·부산포·명량·노량을 누르면 날짜와 설명이 나옵니다. 연도별로 골라 볼 수 있습니다. |
| ⑥ | 군량을 모아라 | 둔전 농사, 물고기와 소금 팔기, 피란민 맞아들이기를 골라 곡식 창고를 채웁니다. |
| ⑦ | 나도 난중일기 | 날짜, 날씨, 오늘 한 일을 적어 일기장 모양으로 보여 줍니다. 저장하지 않습니다. |
| ⑧ | 꼬마 역사학자 퀴즈 | 6문제를 풀며 바로 해설을 보고, 만점이면 🏆가 나옵니다. "23전 23승"을 바로잡는 문제가 있습니다. |

### 모형에 대한 참고 사항

- ①은 원리를 줄인 모형입니다. 실제로는 조선 배 55척, 일본 배 73척이 싸웠고 땅 모양도 단순하게 그렸습니다.
- ②의 물살 세기와 바뀌는 시간은 이해를 돕기 위해 정한 것으로, 실제 울돌목의 물때와 다릅니다. 조선 배는 13척을 모두 그렸고, 일본 배는 133척 가운데 24척만 그렸습니다.
- ③은 『선조수정실록』 1592년 5월 1일 기사(한국민족문화대백과사전 「거북선」에 실린 번역)에 적힌 생김새를 바탕으로 그린 상상도입니다. 사양서는 장계 「당포파왜병장」을 근거로 하라고 했지만, 장계 원문 사이트가 자동 접근을 막아 실록 기사로 대신했습니다.
- ④는 근거가 확인된 내용만 담았습니다. 일본 배의 크기와 생김새는 배마다 달라 따로 적지 않았습니다.
- ⑤의 지도는 단순하게 그린 것이라 실제 해안선, 섬의 크기와 위치가 정확하지 않습니다.
- ⑥의 "자루"와 숫자는 실험용입니다.

## 사진 출처와 라이선스

사진은 모두 위키미디어 커먼즈의 파일을 불러와 보여 줍니다. 저장소에 사진 파일을 넣지는 않았습니다. 표지와 체험 그림은 직접 그린 그림입니다. 영정(초상화), 동상, 영화·드라마 장면은 쓰지 않았습니다.

| 순위 | 업적 | 파일 | 저작자 | 라이선스 | 구분 |
| ---: | --- | --- | --- | --- | --- |
| 1 | 한산도대첩 | [Korea-Tongyeong-Hansan Island-Overview-01.jpg](https://commons.wikimedia.org/wiki/File:Korea-Tongyeong-Hansan_Island-Overview-01.jpg) | Asfreeas | CC BY-SA 3.0 | 간접 자료 |
| 2 | 명량해전 | [울돌목.jpg](https://commons.wikimedia.org/wiki/File:%EC%9A%B8%EB%8F%8C%EB%AA%A9.jpg) | Jangg8962 | CC BY-SA 4.0 | 간접 자료 |
| 3 | 거북선 | [Korea-Tongyeong Port-Turtle ship replica-03.jpg](https://commons.wikimedia.org/wiki/File:Korea-Tongyeong_Port-Turtle_ship_replica-03.jpg) | Junho Jung(Flickr) | CC BY-SA 3.0 | 현대 복원 |
| 5 | 옥포해전 | [MSC container ship at Okpo Bay.jpg](https://commons.wikimedia.org/wiki/File:MSC_container_ship_at_Okpo_Bay.jpg) | WaffenSS | CC BY-SA 3.0 | 간접 자료 |
| 6 | 노량해전 | [Northern view of Gwaneumpo at Yiraksa.JPG](https://commons.wikimedia.org/wiki/File:Northern_view_of_Gwaneumpo_at_Yiraksa.JPG) | RYU Cheol (Ryuch) | CC BY-SA 3.0 | 간접 자료 |
| 9 | 무너진 수군 다시 세우기 | [해남명량대첩비.jpg](https://commons.wikimedia.org/wiki/File:%ED%95%B4%EB%82%A8%EB%AA%85%EB%9F%89%EB%8C%80%EC%B2%A9%EB%B9%84.jpg) | 뭘로할까 | CC BY-SA 4.0 | 후대 제작 |
| 10 | 첫 삼도수군통제사와 한산도 통제영 | [Korea-Tongyeong-Hansan Island-Jeseungdang-01.jpg](https://commons.wikimedia.org/wiki/File:Korea-Tongyeong-Hansan_Island-Jeseungdang-01.jpg) | Asfreeas | CC BY-SA 3.0 | 간접 자료 |
| 12 | 당포·당항포해전 | [당포승전도 (Battle of Dangpo, 1604).jpg](https://commons.wikimedia.org/wiki/File:%EB%8B%B9%ED%8F%AC%EC%8A%B9%EC%A0%84%EB%8F%84_(Battle_of_Dangpo,_1604).jpg) | 작자 미상 | Public domain | 후대 제작 |
| 13 | 고금도 통제영과 둔전 | [Chungmusa.jpg](https://commons.wikimedia.org/wiki/File:Chungmusa.jpg) | 김은아89 | CC BY-SA 4.0 | 간접 자료 |
| 4 | 난중일기 | [1795WoodblockPrintedBookOnYiSunSin.jpg](https://commons.wikimedia.org/wiki/File:1795WoodblockPrintedBookOnYiSunSin.jpg) | PHGCOM | CC BY-SA 3.0 | 후대 제작(1795) |
| 14 | 피란민 보살피기 | [Peddler merchants of Joseon Dynasty (4476034074).jpg](https://commons.wikimedia.org/wiki/File:Peddler_merchants_of_Joseon_Dynasty_(4476034074).jpg) | Republic of Korea(대한민국 정부 Flickr) | CC BY-SA 2.0 | 간접 자료(1900년대 무렵) |
| 15 | 임진장초 | [이순신 난중일기 및 서간첩 임진장초.jpg](https://commons.wikimedia.org/wiki/File:%EC%9D%B4%EC%88%9C%EC%8B%A0_%EB%82%9C%EC%A4%91%EC%9D%BC%EA%B8%B0_%EB%B0%8F_%EC%84%9C%EA%B0%84%EC%B2%A9_%EC%9E%84%EC%A7%84%EC%9E%A5%EC%B4%88.jpg) | 문화재청(현 국가유산청) | Public domain | 이순신 때 실물 |
| 20 | 녹둔도 전투 | [Daedongyeojido (Gyujanggak) 02-01.jpg](https://commons.wikimedia.org/wiki/File:Daedongyeojido_(Gyujanggak)_02-01.jpg) | 김정호 | Public domain | 후대 제작(1861) |

7·8·11·16·17·18·19위는 알맞은 사진을 찾지 못해 회색 자리표시 상자에 검색 키워드와 커먼즈 검색 링크를 넣었습니다.

### 참고 사항

- 4위: 커먼즈에서 『난중일기』를 직접 찍은 믿을 만한 자유 라이선스 사진을 찾지 못했습니다. 그래서 1795년에 펴낸 『이충무공전서』(이 책을 만들며 『난중일기』라는 이름이 붙음)를 영국박물관에서 찍은 사진을 썼습니다. 펼친 면은 거북선 그림입니다.
- 14위: 커먼즈에 조선 시대 쌀장수 사진이 없어, 1900년대 무렵 강경 장터 엽서 사진을 간접 자료로 썼습니다. 임진왜란보다 300년쯤 뒤의 모습입니다.
- 사진 주소는 Commons API가 돌려준 썸네일 주소를 그대로 썼습니다. API가 `thumb.wikimedia.org`의 960px 썸네일을 돌려줘서, 사양서의 `upload.wikimedia.org` 640px와 다릅니다. 원본이 작은 파일은 `upload.wikimedia.org` 원본 주소입니다.
- 15위 파일은 이름이 "난중일기 및 서간첩 임진장초"이지만 사진 속 책은 『임진장초』입니다. 그래서 4위 난중일기가 아니라 15위에 넣었습니다.
- 공공누리 출처 이미지(웅천왜성, 사천선진리성 등)와 GPL 이미지는 규칙에 따라 뺐습니다. 옥포대첩기념탑 사진은 동상이 들어 있어 뺐습니다.
