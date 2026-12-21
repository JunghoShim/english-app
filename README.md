# 데일리 실전 영어 — 4파트 × 1주차(Day 1~7) 영어 공부 PWA

> 기초 · 일상 · 여행 · 비즈니스 4파트 / 파트 선택 → 1주차(Day 1~7) → 일차별 학습 / 매일 10분, 바로 써먹는 실전 영어

- **라이브 URL**: https://junghoshim.github.io/english-app/ (새 주소)
- **이전 주소(그대로 유지)**: https://junghoshim.github.io/Test1028/english/
- **배포 위치**: GitHub `JunghoShim/english-app` 저장소의 `main` 브랜치 루트 (GitHub Pages, 완전 무료)
- **이 폴더가 원본(소스)** 이다. 수정 후에는 이 폴더 내용을 `JunghoShim/english-app` 저장소 루트에 복사·푸시한다.
- 모든 경로가 상대 경로(`./`, `audio/...`)라서 저장소 루트든 하위 폴더든 그대로 동작한다.
- 폰에서 링크를 열고 **홈 화면에 추가**하면 앱처럼(PWA, standalone) 열린다. (iPhone: 공유 → 홈 화면에 추가 / Android: 메뉴 → 앱 설치)

## 화면 흐름 (해시 라우팅)

| 화면 | 주소 | 내용 |
|---|---|---|
| 홈 — 파트 선택 | `#/home` (처음 열면 여기) | `01 기초(Foundation)` · `02 일상(Daily Life)` · `03 여행(Travel)` · `04 비즈니스(Business)` 4개 파트 카드. 카드마다 **1주차 진행률(`N/7일 완료`)**, 7칸 진행 점, `Day 1부터 시작하기` / `이어서 학습하기 · Day N` |
| 1주차 일차 목록 | `#/<part>` 예: `#/foundation` | 상단 `← 파트 선택으로`, 파트 히어로 + 1주차 진행률, **Day 1~7 카드**(`Day 1 · 첫 만남, 5분 수다` 형식 제목, 핵심 키워드 1줄, 쉐도잉/청크/롤플레이 개수, `학습 전` / `N/4 진행 중` / `완료`) |
| 일차 학습 | `#/<part>/day/<1~7>` 예: `#/foundation/day/2` | 상단 `← 1주차 목록으로`, Day 히어로(상태 배지), 할당량 체크 → 실전 쉐도잉 → 핵심 청크 → 실전 롤플레이 Q&A → **4. 오늘의 패턴 퀴즈**, 하단 이전/다음 Day 이동 |

- 할당량 4개를 모두 체크하면 그 Day가 **완료** 처리되고, 일차 목록의 상태 배지·파트 진행률(`N/7일 완료`)·홈 카드 진행률에 자동 반영된다(`localStorage` 키 `daily-english-v2`).
- 할당량 4번째 항목(`오늘의 패턴 퀴즈 2문제 모두 맞히기 — …`)은 아래 **4. 오늘의 패턴 퀴즈** 2문제를 모두 맞히면 자동으로 체크된다. 퀴즈 풀이 상태(정답·오답 시도·조립 중인 단어)도 같은 `localStorage`의 `quiz` 필드에 저장되어 새로고침해도 유지된다.
- 기존 v1(`daily-english-v1`) 기록은 첫 로드 때 자동 이전: 날짜별 체크를 합쳐 각 파트 **Day 1** 체크로 옮기고, 암기 배지·롤플레이 답변 메모는 그대로 유지한다.

## 파일 구성

| 파일 | 역할 |
|---|---|
| `index.html` | 앱 셸 (헤더 · 메인 · 푸터 · 토스트). 파트 탭 대신 브랜드를 누르면 홈(`#/home`)으로 |
| `styles.css` | 모바일 퍼스트 스타일. 라이트/다크 자동(`prefers-color-scheme`) + 헤더 버튼으로 자동→밝게→어둡게 수동 전환. 홈 파트 카드·일차 목록·뒤로가기·페이저 스타일 포함 |
| `data.js` | 학습 콘텐츠 전체 (`window.APP_DATA`) — `work/english-tmp/content.json`에서 생성 (`parts[].days[]` 7일 구조, 각 Day에 `quiz` 2문제 포함) |
| `app.js` | 해시 라우팅(홈/일차 목록/일차 학습), localStorage 학습 기록, 쉐도잉/청크/롤플레이 플레이어, 패턴 퀴즈 즉시 채점·자동 체크 연동 |
| `manifest.json` | PWA 매니페스트 (앱 이름, 아이콘 192/512/maskable, standalone, `start_url: "./"`) |
| `sw.js` | 서비스 워커 — 앱 셸 + 오디오 228개 프리캐시(`daily-english-v6`). `Range` 요청은 네트워크로 통과시켜 iOS Safari 미디어 호환. 새 SW가 기존 방문자를 넘겨받으면 페이지를 한 번 새로고침 |
| `icons/` | `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `favicon-16/32/64.png` |
| `audio/` | `speech` 명령으로 만든 원어민 mp3 **228개** (기존 212개 + 비즈니스 Day 1·2 동기화용 미니앱 오디오 16개) |

## 콘텐츠 구성 — 4파트 × 7일 = 28 Day

| 파트 | Day 1 (기존 유지) | Day 2 | Day 3 | Day 4 | Day 5 | Day 6 | Day 7 |
|---|---|---|---|---|---|---|---|
| 01 기초 Foundation | 첫 만남, 5분 수다 (10줄·청크 6·RP 2) | 좋아하는 것 묻기 | 하루 일과 말하기 | 장보기·가격 묻기 | 약속 정하기·시간 표현 | 과거 이야기 | 미래 계획·바람 말하기 |
| 02 일상 Daily Life | 주말 약속 잡기 (10줄·청크 6·RP 2) | 카페에서 주문·취향 말하기 | 식당에서 예약·주문·계산 | 이웃·동료와 가벼운 수다 | 의견·감정 나누기 | 쇼핑·교환·환불 | 약속 변경·사과·괜찮아 |
| 03 여행 Travel | 호텔 체크인, 그리고 길 묻기 (10줄·청크 6·RP 2) | 공항 체크인·수하물·탑승구 | 입국 심사·공항에서 시내로 | 식당에서 주문·추천·알레르기 | 관광지 입장권·투어 예약 | 길 잃었을 때·도움 요청 | 체크아웃·면세·귀국 |
| 04 비즈니스 Business | 마일스톤 일정 변경과 일정 조율 (4줄·청크 6·RP 1) | 지연·블로커 보고와 대안 제시 (4줄·청크 6·RP 1) | 주간 진행 보고 | 일정 지연·리스크 보고 | 견적·예산 협의 | 고객·파트너에게 제안하기 | 피드백·다음 단계 확정 |

- **비즈니스 Day 1·2 (미니앱 `영어 공부 · PO 실무`와 100% 동기화)**: 실전 쉐도잉은 PM–PO 4줄 대화(`shadow-business.mp3`=미니앱 `s1.mp3`, `shadow-business-d2.mp3`=미니앱 `s2.mp3`), 핵심 청크는 미니앱 PO 실무 12선(`p1`~`p12`, Day 1 6개 + Day 2 6개), 롤플레이는 `r1`(일정 조율)·`r2`(회의록·팔로업), 패턴 퀴즈는 각 2문제(빈칸+단어 조립)로 통일했다. 비즈니스 파트 일차 목록·일차 학습 화면에는 **실무 필수 약어 18개**(PO·PM·PMO·CET·CEST·KST·CR·BLUF·ETA·EOD·ASAP·FYI·TBD·API·QA·WIP·OOO·RSVP)를 표시한다.
- **Day 1**: 기존 콘텐츠·오디오 44개(`shadow-*.mp3`, `chunk-f1~f6·d1~d6·t1~t6·b1~b6.mp3`, `rp-f1/f2·d1/d2·t1/t2·b1/b2`)를 파일 이름 그대로 재사용한다.
- **Day 2~7 (24일)**: 각 Day마다
  1. 실전 쉐도잉 2인 대화 1개 — 6~8줄(비즈니스는 8줄), `speech --file` + `--speaker 이름=목소리`, 모든 줄에 연음 한글 발음(`ko`) + 한국어 뜻(`mean`)
  2. 핵심 청크 4개 — 청크 + 한국어 뜻 + 예문(처음부터 펼침) + 연음 발음 + 뜻 + 한 줄 팁 + `speech` 개별 오디오
  3. 실전 롤플레이 Q&A 1개 — 질문·모범 답변 각각 `speech` 오디오 + 한글 발음 + 뜻 + 뉘앙스 팁. 비즈니스 Day 2~7은 `formula` 3단(결론 먼저 BLUF → 다음 액션·마감 → 대안)과 CET/KST 시각 변환(겨울 기준 CET = KST − 8시간)을 함께 담았다.
- 오디오 파일 이름 규칙: `shadow-<part>-d<N>.mp3`, `chunk-<part letter>-d<N>-<1~4>.mp3`, `rp-<part letter>-d<N>-1-q|a.mp3` (part letter: foundation `f`, daily `d`, travel `t`, business `b`).
- 목소리: 쉐도잉은 파트별 2인(기초 Emma=Aoede·Ryan=Charon / 일상 Mia=Kore·Jake=Achird / 여행 Jenny=Kore·Daniel=Charon / 비즈니스 Claire=Aoede·Ben=Achird), 청크 예문은 파트별 1인(Charon/Aoede/Kore/Achird), 롤플레이는 질문·답변 2인.
- 오디오 길이: 쉐도잉 Day 2~7 = 기초 17~24초 · 일상 19~24초 · 여행 20~30초 · 비즈니스 30~36초(문장이 길어 조금 김).

## 학습 기능 (일차 학습 화면)

1. **오늘 이 일차의 할당량 체크리스트** — Day별 4개 항목. 4개를 모두 체크하면 그 Day 완료(토스트 안내) + 목록·홈 진행률 반영.
   - 상단 통계: 이 일차 달성률, 연속 학습일(완료한 날 기준), 누적 완료 Day(`N/28`), 암기한 청크 수 + 최근 7일 학습 점.
2. **실전 쉐도잉 트랙** — 2인 대화 mp3, `1.0x 원어민 속도` / `0.85x 천천히 듣기` 버튼(같은 파일의 playbackRate 전환), 재생 위치 슬라이더, `스크립트 보기/가리기` 토글(처음엔 숨김 → 펼치면 대사별 발음·뜻).
3. **핵심 청크 카드** — 청크 + 예문이 처음부터 펼쳐진 상태. 예문별 연음 발음·뜻·원어민 오디오 버튼·한 줄 팁, `암기` 배지(누르면 "암기 완료"로 저장).
4. **실전 롤플레이 Q&A** — 상대방 질문(영어·발음·뜻·질문 듣기)을 보고 답변을 직접 타이핑(초안 자동 저장, 글자 수 표시) → `모범 답변 & 뉘앙스 팁 보기` → 모범 답변(영어·발음·뜻·답변 듣기) + 뉘앙스 팁. 비즈니스 파트는 **일잘러 3단 공식** 박스가 함께 나온다.
5. **4. 오늘의 패턴 퀴즈 (즉시 채점)** — 28개 Day 전체에 2문제씩(총 56문제): `blank`(빈칸 4지선다) 1문제 + `order`(단어 블록 문장 조립) 1문제. 보기를 누르거나 단어 조립을 마치면 즉시 정답/오답 피드백과 한글 해설이 뜨고, 틀리면 같은 문제를 다시 풀 수 있다(빈칸 오답 보기는 ✕ 표시 후 비활성, 조립은 배열된 단어를 눌러 되돌리기). 2문제를 모두 맞히면 할당량 4번이 자동 체크되고 섹션 하단에 완료 배너가 나타난다.

## 수정·재배포 방법

원본 데이터는 `work/english-tmp/content.json` 하나다 (Day 2~7 원고는 `work/english-tmp/week1/*-d2-7.json` → `merge_content.py`로 합침). 28일 패턴 퀴즈(`quiz`)와 할당량 4번 문구는 `work/english-tmp/add_quiz.py`가 `content.json`과 `data.js`에 함께 넣는다.

```bash
# 0) Day 2~7 원고를 고쳤다면 content.json 다시 합치기 + 구조 검증
python3 work/english-tmp/week1/merge_content.py
python3 work/english-tmp/week1/validate.py
# 1) data.js 생성 + 없는 오디오만 새로 생성 (이미 있는 mp3는 재사용, --force 로 전체 재생성, --no-audio 는 data.js만)
python3 work/english-tmp/build.py
# 2) sw.js 자산 목록·CACHE 버전 갱신 + 누락 검사
python3 work/english-tmp/finalize.py daily-english-v6   # 내용을 바꿀 때 버전을 올린다
# 3) 로컬 검증 (Playwright 390×844, 홈→목록→Day 2→오디오/스크립트/롤플레이/완료 체크)
LD_LIBRARY_PATH=/workspace/.browserlibs/root/usr/lib/x86_64-linux-gnu python3 work/english-tmp/local_test2.py
# 4) 배포 (JunghoShim/english-app 저장소 루트)
cd work/english-app-gh && git pull --ff-only
rsync -av --delete --exclude .git --exclude README.md /workspace/deliverables/english-study-pwa/ ./
# README.md는 저장소 루트 README로도 쓰므로 위 exclude를 빼고 복사해도 된다
git add -A && git commit -m "…" && git push origin main
```

- 파일을 바꿀 때는 `sw.js`의 `CACHE` 값을 올려야(`daily-english-v6` …) 기존 방문자의 캐시가 갱신된다.
- GitHub Pages 빌드 확인: `gh api repos/JunghoShim/english-app/pages/builds/latest --jq '.status'` → `built`.
- 이전 주소 `Test1028/english/`는 삭제하지 않고 그대로 둔다(구버전 캐시 v3).
- `Test1028` 저장소의 다른 경로(`/valuex/`, `/konkuk/`, `/foodbridge/`)는 건드리지 않는다.
- 검증 결과·스크린샷: `deliverables/english-study-pwa-verify/` (`w1_local_verify.json`, `w1_live_verify.json`, `w1_local_*.png`, `w1_live_*.png`, 패턴 퀴즈는 `quiz_local_verify.json`, `quiz_live_verify.json`, `quiz_local_*.png`, `quiz_live_*.png`).
- 패턴 퀴즈 로컬 검증: `LD_LIBRARY_PATH=/workspace/.browserlibs/root/usr/lib/x86_64-linux-gnu python3 work/english-tmp/quiz_local_test.py` (390×844, 61개 체크)
