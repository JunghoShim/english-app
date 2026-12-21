/* 데일리 실전 영어 — 학습 데이터 (content.json에서 생성) */
window.APP_DATA = {
 "app": {
  "name": "데일리 실전 영어",
  "subtitle": "기초 · 일상 · 여행 · 비즈니스 4단계",
  "tagline": "매일 10분, 바로 써먹는 실전 영어",
  "description": "기초 · 일상 · 여행 · 비즈니스 4단계로 매일 10분, 실전 영어를 익히는 무료 학습 웹앱"
 },
 "parts": [
  {
   "id": "foundation",
   "num": "01",
   "name": "기초",
   "en": "Foundation",
   "tag": "필수 뼈대 문장",
   "desc": "현재 · 과거 · 미래, 질문하기, 부탁하기까지 영어의 뼈대가 되는 문장을 몸에 익혀요.",
   "days": [
    {
     "day": 1,
     "title": "첫 만남, 5분 수다",
     "keywords": "현재 · 과거 · 미래 · 질문 · 부탁",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 6개 예문 소리 내어 읽기",
      "롤플레이 2개에 직접 영어로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — I'm learning ~"
     ],
     "shadow": {
      "id": "shadow-foundation",
      "title": "첫 만남, 5분 수다",
      "subtitle": "새로 만난 친구와의 스몰토크 — 현재 · 과거 · 미래 · 질문 · 부탁",
      "audio": "audio/shadow-foundation.mp3",
      "speakers": [
       {
        "name": "Emma",
        "voice": "Aoede",
        "desc": "여성 · 밝고 가벼운 목소리"
       },
       {
        "name": "Ryan",
        "voice": "Charon",
        "desc": "남성 · 차분한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Emma",
        "en": "Hi Ryan! How are you today?",
        "ko": "하이 라이언! 하우 아 유 투데이?",
        "mean": "안녕 라이언! 오늘 기분 어때?"
       },
       {
        "spk": "Ryan",
        "en": "I'm good, thanks. I started a new job this week.",
        "ko": "아임 굿, 땡스. 아이 스타리드 어 뉴 잡 디스 위크.",
        "mean": "잘 지내, 고마워. 이번 주에 새 일을 시작했어."
       },
       {
        "spk": "Emma",
        "en": "Oh, nice! What do you do?",
        "ko": "오, 나이스! 왓 두 유 두?",
        "mean": "오, 좋네! 무슨 일 해?"
       },
       {
        "spk": "Ryan",
        "en": "I work at a small design studio. I'm learning English in the evening.",
        "ko": "아이 워캣 어 스몰 디자인 스튜디오. 아임 러닝 잉글리시 인 디 이브닝.",
        "mean": "작은 디자인 스튜디오에서 일해. 저녁에는 영어를 배우고 있어."
       },
       {
        "spk": "Emma",
        "en": "That's great. Do you have time tomorrow? We're going to a cafe.",
        "ko": "댓츠 그레잇. 두 유 해브 타임 투마로우? 위어 고잉투 어 캐페.",
        "mean": "멋지다. 내일 시간 있어? 우리 카페에 갈 거야."
       },
       {
        "spk": "Ryan",
        "en": "Tomorrow? Sorry, I can't. I have a meeting in the morning.",
        "ko": "투마로우? 쏘리, 아이 캔트. 아이 해버 미팅 인 더 모닝.",
        "mean": "내일? 미안, 못 가. 아침에 회의가 있어."
       },
       {
        "spk": "Emma",
        "en": "No problem. Could you send me a message tonight?",
        "ko": "노 프라블럼. 쿠쥬 센 미 어 메시지 투나잇?",
        "mean": "괜찮아. 오늘 밤에 나한테 메시지 보내 줄 수 있어?"
       },
       {
        "spk": "Ryan",
        "en": "Sure, I will. What's your phone number?",
        "ko": "슈어, 아이 윌. 왓처 폰 넘버?",
        "mean": "물론이지. 네 전화번호 뭐야?"
       },
       {
        "spk": "Emma",
        "en": "It's on my card. Let's meet on Saturday.",
        "ko": "잇츠 온 마이 카드. 레츠 미턴 새터데이.",
        "mean": "내 명함에 있어. 토요일에 만나자."
       },
       {
        "spk": "Ryan",
        "en": "Sounds good! I'll text you.",
        "ko": "사운즈 굿! 아일 텍스츄.",
        "mean": "좋아! 문자할게."
       }
      ]
     },
     "chunks": [
      {
       "id": "f1",
       "chunk": "I'm learning ~",
       "chunkKo": "~을 배우고 있어요",
       "example": "I'm learning English these days.",
       "exampleKo": "아임 러닝 잉글리시 디즈 데이즈.",
       "exampleMean": "요즘 영어를 배우고 있어요.",
       "tip": "지금 하고 있는 일은 be동사 + -ing로 말해요.",
       "audio": "audio/chunk-f1.mp3"
      },
      {
       "id": "f2",
       "chunk": "I started ~ last week.",
       "chunkKo": "지난주에 ~을 시작했어요",
       "example": "I started a new job last week.",
       "exampleKo": "아이 스타리드 어 뉴 잡 래스 위크.",
       "exampleMean": "지난주에 새 일을 시작했어요.",
       "tip": "이미 끝난 과거 일은 동사 뒤에 -ed. start → started.",
       "audio": "audio/chunk-f2.mp3"
      },
      {
       "id": "f3",
       "chunk": "I'm going to ~ tomorrow.",
       "chunkKo": "내일 ~할 거예요",
       "example": "I'm going to call you tomorrow.",
       "exampleKo": "아임 고나 콜 유 투마로우.",
       "exampleMean": "내일 전화드릴게요.",
       "tip": "going to는 빠른 말에서 '고나'처럼 들려요.",
       "audio": "audio/chunk-f3.mp3"
      },
      {
       "id": "f4",
       "chunk": "Could you ~?",
       "chunkKo": "~해 주시겠어요?",
       "example": "Could you say that again?",
       "exampleKo": "쿠쥬 세이 댓 어겐?",
       "exampleMean": "다시 한번 말씀해 주시겠어요?",
       "tip": "Can you보다 한 단계 더 정중한 부탁 표현이에요.",
       "audio": "audio/chunk-f4.mp3"
      },
      {
       "id": "f5",
       "chunk": "Do you have ~?",
       "chunkKo": "~ 있으세요?",
       "example": "Do you have a minute?",
       "exampleKo": "두 유 해버 미닛?",
       "exampleMean": "잠깐 시간 있으세요?",
       "tip": "have a는 '해버'로 이어져 들려요.",
       "audio": "audio/chunk-f5.mp3"
      },
      {
       "id": "f6",
       "chunk": "What do you do?",
       "chunkKo": "무슨 일을 하세요?",
       "example": "Nice to meet you. What do you do?",
       "exampleKo": "나이스 투 미츄. 왓 두 유 두?",
       "exampleMean": "만나서 반가워요. 무슨 일을 하세요?",
       "tip": "직업을 물을 때 가장 흔한 질문이에요. 'What do you do for work?'도 같아요.",
       "audio": "audio/chunk-f6.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-f1",
       "situation": "새로 만난 사람과 첫인사",
       "q": "Hi! I'm Alex. What's your name?",
       "qKo": "하이! 아임 알렉스. 왓츠 유어 네임?",
       "qMean": "안녕하세요! 저는 알렉스예요. 이름이 뭐예요?",
       "qAudio": "audio/rp-f1-q.mp3",
       "a": "Hi Alex, I'm Sujin. Nice to meet you!",
       "aKo": "하이 알렉스, 아임 수진. 나이스 투 미츄!",
       "aMean": "안녕 알렉스, 나는 수진이야. 만나서 반가워!",
       "aAudio": "audio/rp-f1-a.mp3",
       "tip": "이름 다음에 'Nice to meet you.'를 바로 붙이면 대화가 자연스럽게 이어져요. 'My name is ~'보다 'I'm ~'이 회화에서 더 흔해요."
      },
      {
       "id": "rp-f2",
       "situation": "친구에게 도움 부탁하기",
       "q": "Hey, you look busy. Do you need any help?",
       "qKo": "헤이, 유 룩 비지. 두 유 니드 애니 헬프?",
       "qMean": "어이, 바빠 보이네. 뭐 도와줄 거 있어?",
       "qAudio": "audio/rp-f2-q.mp3",
       "a": "Yes, please. Could you help me with this box?",
       "aKo": "예스, 플리즈. 쿠쥬 헬프 미 위드 디스 박스?",
       "aMean": "응, 그래 줘. 이 상자 좀 도와줄 수 있어?",
       "aAudio": "audio/rp-f2-a.mp3",
       "tip": "'Could you help me with + 물건' 형태로 통째로 외워 두면 바로 써먹을 수 있어요. 'Yes, please.'로 시작하면 부탁이 훨씬 부드러워져요."
      }
     ],
     "quiz": [
      {
       "id": "qz-f-d1-1",
       "type": "blank",
       "prompt": "‘요즘 영어를 배우고 있어요.’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "I ___ learning English these days.",
       "options": [
        "is",
        "am",
        "do",
        "have"
       ],
       "answer": "am",
       "explain": "‘~하고 있어요’(현재 진행)는 be동사 + -ing: I'm learning ~. 주어 I에는 be동사 am(I am = I'm)을 써요. is는 he/she/it용이고, do·have는 일반동사라서 learning 같은 -ing 형태와 바로 붙지 않아요."
      },
      {
       "id": "qz-f-d1-2",
       "type": "order",
       "prompt": "‘지난주에 새 일을 시작했어요.’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "I",
        "started",
        "a",
        "new",
        "job",
        "last",
        "week."
       ],
       "explain": "I started ~ last week. ‘지난주에’는 문장 끝에 last week를 두고, 과거 일이라 started(과거형)를 써요. ‘새 일’은 관사 a를 붙여 a new job."
      }
     ]
    },
    {
     "day": 2,
     "title": "좋아하는 것 묻기",
     "keywords": "좋아하는 것 · 취미 · 음식 · 취향 질문",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 직접 영어로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — I'm really into ~"
     ],
     "shadow": {
      "id": "shadow-foundation-d2",
      "title": "주말에 뭐 해?",
      "subtitle": "친구와 취미·음식 취향 나누기 — usually · kind of · into · especially",
      "audio": "audio/shadow-foundation-d2.mp3",
      "speakers": [
       {
        "name": "Emma",
        "voice": "Aoede",
        "desc": "여성 · 밝고 가벼운 목소리"
       },
       {
        "name": "Ryan",
        "voice": "Charon",
        "desc": "남성 · 차분한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Emma",
        "en": "What do you usually do on weekends?",
        "ko": "와두유 유주얼리 두 온 위켄즈?",
        "mean": "주말에 보통 뭐 해?"
       },
       {
        "spk": "Ryan",
        "en": "I usually play basketball or watch movies at home.",
        "ko": "아이 유주얼리 플레이 베스킷볼 어 워치 무비즈 앳 홈.",
        "mean": "보통 농구를 하거나 집에서 영화를 봐."
       },
       {
        "spk": "Emma",
        "en": "Nice! What kind of movies do you like?",
        "ko": "나이스! 왓 카인더 무비즈 두 유 라이크?",
        "mean": "좋네! 어떤 영화 좋아해?"
       },
       {
        "spk": "Ryan",
        "en": "I like action movies, but my favorite is comedy.",
        "ko": "아이 라이크 액션 무비즈, 벗 마이 페이버릿 이즈 코미디.",
        "mean": "액션 영화를 좋아하는데, 제일 좋아하는 건 코미디야."
       },
       {
        "spk": "Emma",
        "en": "Me too. I'm really into cooking these days.",
        "ko": "미 투. 아임 리얼리 인투 쿠킹 디즈 데이즈.",
        "mean": "나도 그래. 요즘 요리에 푹 빠졌어."
       },
       {
        "spk": "Ryan",
        "en": "Really? What's your favorite food?",
        "ko": "리얼리? 왓츠 유어 페이버릿 푸드?",
        "mean": "정말? 제일 좋아하는 음식이 뭐야?"
       },
       {
        "spk": "Emma",
        "en": "I love spicy food, especially Korean barbecue.",
        "ko": "아이 러브 스파이시 푸드, 이스페셜리 코리안 바베큐.",
        "mean": "매운 음식을 좋아해, 특히 한국 바비큐를."
       },
       {
        "spk": "Ryan",
        "en": "Then let's try a Korean barbecue place next time!",
        "ko": "덴 레츠 트라이 어 코리안 바베큐 플레이스 넥스트 타임!",
        "mean": "그럼 다음에 한국 바비큐 집 가 보자!"
       }
      ]
     },
     "chunks": [
      {
       "id": "f-d2-1",
       "chunk": "What do you usually do ~?",
       "chunkKo": "~에 보통 뭐 해요?",
       "example": "What do you usually do on weekends?",
       "exampleKo": "와두유 유주얼리 두 온 위켄즈?",
       "exampleMean": "주말에 보통 뭐 해요?",
       "tip": "usually(~보통)는 습관을 물을 때 넣어요. What do you는 '와두유'처럼 빨라져요.",
       "audio": "audio/chunk-f-d2-1.mp3"
      },
      {
       "id": "f-d2-2",
       "chunk": "What kind of ~ do you like?",
       "chunkKo": "어떤 ~을 좋아해요?",
       "example": "What kind of music do you like?",
       "exampleKo": "왓 카인더 뮤직 두 유 라이크?",
       "exampleMean": "어떤 음악을 좋아해요?",
       "tip": "kind of는 '카인더'로 이어져 들려요. favorite을 쓰면 'What's your favorite music?'도 같은 뜻.",
       "audio": "audio/chunk-f-d2-2.mp3"
      },
      {
       "id": "f-d2-3",
       "chunk": "I'm really into ~",
       "chunkKo": "~에 푹 빠졌어요",
       "example": "I'm really into cooking these days.",
       "exampleKo": "아임 리얼리 인투 쿠킹 디즈 데이즈.",
       "exampleMean": "요즘 요리에 푹 빠졌어요.",
       "tip": "into는 '좋아하다'보다 더 적극적인 요즘 취미에 써요. be into + 명사/-ing.",
       "audio": "audio/chunk-f-d2-3.mp3"
      },
      {
       "id": "f-d2-4",
       "chunk": "I love ~, especially ~",
       "chunkKo": "~을 좋아해요, 특히 ~",
       "example": "I love spicy food, especially Korean barbecue.",
       "exampleKo": "아이 러브 스파이시 푸드, 이스페셜리 코리안 바베큐.",
       "exampleMean": "매운 음식을 좋아해요, 특히 한국 바비큐를요.",
       "tip": "especially는 '특히'. 좋아하는 것 하나를 콕 집어 말할 때 붙여요.",
       "audio": "audio/chunk-f-d2-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-f-d2-1",
       "situation": "처음 만난 사람과 취미 이야기",
       "q": "What do you do in your free time?",
       "qKo": "왓 두 유 두 인 유어 프리 타임?",
       "qMean": "여가 시간에 뭐 하세요?",
       "qAudio": "audio/rp-f-d2-1-q.mp3",
       "a": "I usually play basketball with my friends. I'm also into cooking these days.",
       "aKo": "아이 유주얼리 플레이 베스킷볼 위드 마이 프렌즈. 아임 올소 인투 쿠킹 디즈 데이즈.",
       "aMean": "보통 친구들이랑 농구를 해요. 요즘은 요리에도 빠져 있어요.",
       "aAudio": "audio/rp-f-d2-1-a.mp3",
       "tip": "취미를 답할 때 'I usually ~'로 하나, 'I'm also into ~'로 하나 더 얹으면 대화가 끊기지 않아요. 'I like ~'만 반복하면 밋밋해져요."
      }
     ],
     "quiz": [
      {
       "id": "qz-f-d2-1",
       "type": "blank",
       "prompt": "‘어떤 음악을 좋아해요?’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "What kind of music ___ you like?",
       "options": [
        "does",
        "are",
        "do",
        "is"
       ],
       "answer": "do",
       "explain": "What kind of ~ do you like? 일반동사 like가 있으니 조동사 do로 질문해요. 주어 you에는 do를 쓰고, does는 he/she/it에만 써요. be동사 are·is를 쓰면 like와 동사가 겹쳐 틀려요."
      },
      {
       "id": "qz-f-d2-2",
       "type": "order",
       "prompt": "‘요즘 요리에 푹 빠졌어요.’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "I'm",
        "really",
        "into",
        "cooking",
        "these",
        "days."
       ],
       "explain": "I'm really into ~ ‘~에 푹 빠졌어요’. be동사 다음에 really(정말) + into(~에)를 붙이고, ‘요즘’은 these days를 문장 끝에 둬요. into는 전치사라 뒤에 동명사 cooking이 와요."
      }
     ]
    },
    {
     "day": 3,
     "title": "하루 일과 말하기",
     "keywords": "하루 루틴 · 시간 · 빈도 (always · usually · never)",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 직접 영어로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — I usually ~ at (time)"
     ],
     "shadow": {
      "id": "shadow-foundation-d3",
      "title": "출근 전 아침 루틴",
      "subtitle": "평일 아침과 출근길 — what time · usually · it takes · never",
      "audio": "audio/shadow-foundation-d3.mp3",
      "speakers": [
       {
        "name": "Emma",
        "voice": "Aoede",
        "desc": "여성 · 밝고 가벼운 목소리"
       },
       {
        "name": "Ryan",
        "voice": "Charon",
        "desc": "남성 · 차분한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Emma",
        "en": "What time do you get up on weekdays?",
        "ko": "왓 타임 두 유 겟업 온 위크데이즈?",
        "mean": "평일에는 몇 시에 일어나?"
       },
       {
        "spk": "Ryan",
        "en": "I get up at six thirty and go for a run.",
        "ko": "아이 겟업 앳 식스 써리 앤 고 포 어 런.",
        "mean": "6시 반에 일어나서 달리기를 해."
       },
       {
        "spk": "Emma",
        "en": "Wow, every day? What do you eat for breakfast?",
        "ko": "와우, 에브리 데이? 왓 두 유 잇 펄 브렉퍼스트?",
        "mean": "와, 매일? 아침으로 뭐 먹어?"
       },
       {
        "spk": "Ryan",
        "en": "I usually have toast and coffee. I never skip breakfast.",
        "ko": "아이 유주얼리 해브 토스트 앤 커피. 아이 네버 스킵 브렉퍼스트.",
        "mean": "보통 토스트랑 커피를 먹어. 아침은 절대 거르지 않아."
       },
       {
        "spk": "Emma",
        "en": "That's healthy. How do you get to work?",
        "ko": "댓츠 헬씨. 하우 두 유 겟투 웍?",
        "mean": "건강하네. 회사에는 어떻게 가?"
       },
       {
        "spk": "Ryan",
        "en": "I take the subway. It takes about forty minutes.",
        "ko": "아이 테익 더 서브웨이. 잇 테익스 어바웃 포티 미닛츠.",
        "mean": "지하철을 타. 40분쯤 걸려."
       },
       {
        "spk": "Emma",
        "en": "I see. Do you work late every night?",
        "ko": "아이 시. 두 유 웍 레이트 에브리 나잇?",
        "mean": "그렇구나. 매일 밤 늦게까지 일해?"
       },
       {
        "spk": "Ryan",
        "en": "Not really. I usually leave the office at six.",
        "ko": "낫 리얼리. 아이 유주얼리 리브 디 오피스 앳 식스.",
        "mean": "그렇지는 않아. 보통 6시에 퇴근해."
       }
      ]
     },
     "chunks": [
      {
       "id": "f-d3-1",
       "chunk": "What time do you ~?",
       "chunkKo": "몇 시에 ~해요?",
       "example": "What time do you get up on weekdays?",
       "exampleKo": "왓 타임 두 유 겟업 온 위크데이즈?",
       "exampleMean": "평일에는 몇 시에 일어나요?",
       "tip": "get up은 '일어나다'. What time do you는 '왓 타임 두 유'로 또박또박.",
       "audio": "audio/chunk-f-d3-1.mp3"
      },
      {
       "id": "f-d3-2",
       "chunk": "I usually ~ at (time).",
       "chunkKo": "보통 ~시에 ~해요",
       "example": "I usually leave the office at six.",
       "exampleKo": "아이 유주얼리 리브 디 오피스 앳 식스.",
       "exampleMean": "보통 6시에 퇴근해요.",
       "tip": "시간 앞에는 at, 요일·날짜 앞에는 on. 'at six'를 통째로 외워 두세요.",
       "audio": "audio/chunk-f-d3-2.mp3"
      },
      {
       "id": "f-d3-3",
       "chunk": "It takes about ~.",
       "chunkKo": "~쯤 걸려요",
       "example": "It takes about forty minutes by subway.",
       "exampleKo": "잇 테익스 어바웃 포티 미닛츠 바이 서브웨이.",
       "exampleMean": "지하철로 40분쯤 걸려요.",
       "tip": "시간이 '걸린다'는 it takes. about을 넣으면 '대략'.",
       "audio": "audio/chunk-f-d3-3.mp3"
      },
      {
       "id": "f-d3-4",
       "chunk": "I never ~",
       "chunkKo": "절대 ~하지 않아요",
       "example": "I never skip breakfast.",
       "exampleKo": "아이 네버 스킵 브렉퍼스트.",
       "exampleMean": "아침은 절대 거르지 않아요.",
       "tip": "never는 not을 따로 쓰지 않아요. 'I don't never'가 아니라 'I never ~'.",
       "audio": "audio/chunk-f-d3-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-f-d3-1",
       "situation": "친구와 하루 일과 이야기하기",
       "q": "What time do you usually get up?",
       "qKo": "왓 타임 두 유 유주얼리 겟업?",
       "qMean": "보통 몇 시에 일어나?",
       "qAudio": "audio/rp-f-d3-1-q.mp3",
       "a": "I usually get up at seven. Then I have coffee and check my phone. I never skip breakfast.",
       "aKo": "아이 유주얼리 겟업 앳 세븐. 덴 아이 해브 커피 앤 체크 마이 폰. 아이 네버 스킵 브렉퍼스트.",
       "aMean": "보통 7시에 일어나. 그리고 커피 마시면서 폰을 확인해. 아침은 절대 거르지 않아.",
       "aAudio": "audio/rp-f-d3-1-a.mp3",
       "tip": "하루 일과는 시간 순서대로 'usually → then → after that'으로 이어 말하면 자연스러워요. 빠진 시간 표현도 꼭 넣어 보세요."
      }
     ],
     "quiz": [
      {
       "id": "qz-f-d3-1",
       "type": "blank",
       "prompt": "‘지하철로 40분쯤 걸려요.’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "It ___ about forty minutes by subway.",
       "options": [
        "takes",
        "take",
        "taking",
        "to take"
       ],
       "answer": "takes",
       "explain": "It takes about ~. ‘(시간이) ~쯤 걸려요’는 It을 주어로 쓰는 고정 표현이에요. 주어 It(3인칭 단수)에 맞춰 동사에 -s를 붙여 takes. 동사원형 take나 taking·to take는 It 뒤에 단독 동사로 올 수 없어요."
      },
      {
       "id": "qz-f-d3-2",
       "type": "order",
       "prompt": "‘보통 6시에 퇴근해요.’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "I",
        "usually",
        "leave",
        "the",
        "office",
        "at",
        "six."
       ],
       "explain": "I usually ~ at (time). 빈도부사 usually는 주어(I)와 동사(leave) 사이에 넣어요. ‘6시에’는 at six를 문장 끝에 두고, ‘퇴근하다’는 leave the office."
      }
     ]
    },
    {
     "day": 4,
     "title": "장보기·가격 묻기",
     "keywords": "가격 · 수량 · 할인 (How much · I'll take)",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 직접 영어로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — How much is/are ~?"
     ],
     "shadow": {
      "id": "shadow-foundation-d4",
      "title": "시장에서 사과 사기",
      "subtitle": "가게에서 가격 묻고 흥정하기 — how much · I'll take · a bit · on sale",
      "audio": "audio/shadow-foundation-d4.mp3",
      "speakers": [
       {
        "name": "Emma",
        "voice": "Aoede",
        "desc": "여성 · 밝고 가벼운 목소리"
       },
       {
        "name": "Ryan",
        "voice": "Charon",
        "desc": "남성 · 차분한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Emma",
        "en": "Excuse me, how much are these apples?",
        "ko": "엑스큐즈 미, 하우 머치 아 디즈 애플즈?",
        "mean": "실례합니다, 이 사과는 얼마예요?"
       },
       {
        "spk": "Ryan",
        "en": "They're three dollars each. They're on sale today.",
        "ko": "데어 써리 달러즈 이치. 데어 온 세일 투데이.",
        "mean": "개당 3달러예요. 오늘 할인이에요."
       },
       {
        "spk": "Emma",
        "en": "Oh, nice. I'll take four, please.",
        "ko": "오, 나이스. 아일 테익 포, 플리즈.",
        "mean": "오, 좋네요. 네 개 주세요."
       },
       {
        "spk": "Ryan",
        "en": "Sure. Anything else?",
        "ko": "슈어. 애니씽 엘스?",
        "mean": "네. 더 필요한 거 있으세요?"
       },
       {
        "spk": "Emma",
        "en": "Do you have any fresh milk?",
        "ko": "두 유 해브 애니 프레시 밀크?",
        "mean": "신선한 우유 있나요?"
       },
       {
        "spk": "Ryan",
        "en": "Yes, it's in the back. It's two fifty a bottle.",
        "ko": "예스, 잇츠 인 더 백. 잇츠 투 피프티 어 바틀.",
        "mean": "네, 안쪽에 있어요. 한 병에 2달러 50센트예요."
       },
       {
        "spk": "Emma",
        "en": "That's a bit expensive. Is there anything cheaper?",
        "ko": "댓츠 어 빗 익스펜시브. 이즈 데어 애니씽 치퍼?",
        "mean": "좀 비싸네요. 더 싼 거 있어요?"
       },
       {
        "spk": "Ryan",
        "en": "How about this one? It's on sale for two dollars.",
        "ko": "하우 어바웃 디스 원? 잇츠 온 세일 펄 투 달러즈.",
        "mean": "이건 어떠세요? 2달러로 세일 중이에요."
       }
      ]
     },
     "chunks": [
      {
       "id": "f-d4-1",
       "chunk": "How much is/are ~?",
       "chunkKo": "~은 얼마예요?",
       "example": "How much is this T-shirt?",
       "exampleKo": "하우 머치 이즈 디스 티셔츠?",
       "exampleMean": "이 티셔츠는 얼마예요?",
       "tip": "하나면 is, 둘 이상이면 are. 'How much is it?'만 알아도 어디서든 통해요.",
       "audio": "audio/chunk-f-d4-1.mp3"
      },
      {
       "id": "f-d4-2",
       "chunk": "I'll take ~.",
       "chunkKo": "~로 할게요",
       "example": "I'll take two, please.",
       "exampleKo": "아일 테익 투, 플리즈.",
       "exampleMean": "두 개로 할게요.",
       "tip": "가게에서 고른 물건을 살 때 'I'll take it.' 한마디면 충분해요.",
       "audio": "audio/chunk-f-d4-2.mp3"
      },
      {
       "id": "f-d4-3",
       "chunk": "Do you have any ~?",
       "chunkKo": "~ 있나요?",
       "example": "Do you have any fresh milk?",
       "exampleKo": "두 유 해브 애니 프레시 밀크?",
       "exampleMean": "신선한 우유 있나요?",
       "tip": "any는 질문에서 '혹시'의 느낌. 한 단어만 바꿔 넣으면 돼요.",
       "audio": "audio/chunk-f-d4-3.mp3"
      },
      {
       "id": "f-d4-4",
       "chunk": "That's a bit ~.",
       "chunkKo": "좀 ~하네요",
       "example": "That's a bit expensive.",
       "exampleKo": "댓츠 어 빗 익스펜시브.",
       "exampleMean": "좀 비싸네요.",
       "tip": "a bit은 '조금'. 가격·맛·거리 등 무엇에나 써요. 'a little'도 같아요.",
       "audio": "audio/chunk-f-d4-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-f-d4-1",
       "situation": "시장에서 과일 사기",
       "q": "Hi, what are you looking for today?",
       "qKo": "하이, 왓 아 유 루킹 펄 투데이?",
       "qMean": "안녕하세요, 오늘 뭘 찾으세요?",
       "qAudio": "audio/rp-f-d4-1-q.mp3",
       "a": "I'm looking for strawberries. How much are they? Okay, that's a bit expensive, but I'll take one box, please.",
       "aKo": "아임 루킹 펄 스트로베리즈. 하우 머치 아 데이? 오케이, 댓츠 어 빗 익스펜시브, 벗 아일 테익 원 박스, 플리즈.",
       "aMean": "딸기를 찾고 있어요. 얼마예요? 그렇군요, 좀 비싸지만 한 상자 주세요.",
       "aAudio": "audio/rp-f-d4-1-a.mp3",
       "tip": "값을 물을 땐 'How much are they?', 살 땐 'I'll take ~'. 'That's a bit expensive'를 부드럽게 덧붙이면 흥정하며 대화가 이어져요."
      }
     ],
     "quiz": [
      {
       "id": "qz-f-d4-1",
       "type": "blank",
       "prompt": "‘이 딸기는 얼마예요?’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "How much ___ these strawberries?",
       "options": [
        "does",
        "is",
        "do",
        "are"
       ],
       "answer": "are",
       "explain": "How much is/are ~? 가격을 물을 때는 대상의 수에 맞춰 be동사를 골라요. these strawberries는 복수라서 are를 쓰고, 단수(How much is this T-shirt?)일 때만 is를 써요."
      },
      {
       "id": "qz-f-d4-2",
       "type": "order",
       "prompt": "‘두 개로 할게요.’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "I'll",
        "take",
        "two,",
        "please."
       ],
       "explain": "I'll take ~. ‘~로 할게요(살게요)’라는 뜻이에요. I'll(=I will) 뒤에는 동사원형 take가 오고, 정중하게 끝에 please를 붙여요."
      }
     ]
    },
    {
     "day": 5,
     "title": "약속 정하기·시간 표현",
     "keywords": "약속 · 시간 · 장소 (Are you free · Let's meet)",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 직접 영어로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — Are you free on ~?"
     ],
     "shadow": {
      "id": "shadow-foundation-d5",
      "title": "금요일 저녁 약속 잡기",
      "subtitle": "친구에게 저녁 약속 제안하기 — free · would you like to · let's meet · later",
      "audio": "audio/shadow-foundation-d5.mp3",
      "speakers": [
       {
        "name": "Emma",
        "voice": "Aoede",
        "desc": "여성 · 밝고 가벼운 목소리"
       },
       {
        "name": "Ryan",
        "voice": "Charon",
        "desc": "남성 · 차분한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Emma",
        "en": "Are you free on Friday evening?",
        "ko": "아 유 프리 온 프라이데이 이브닝?",
        "mean": "금요일 저녁에 시간 있어?"
       },
       {
        "spk": "Ryan",
        "en": "I think so. What's up?",
        "ko": "아이 씽크 쏘. 왓츠 업?",
        "mean": "그런 것 같아. 왜?"
       },
       {
        "spk": "Emma",
        "en": "Some friends are meeting for dinner. Would you like to join us?",
        "ko": "썸 프렌즈 아 미팅 펄 디너. 우쥬 라이크 투 조인 어스?",
        "mean": "친구들끼리 저녁 먹기로 했어. 같이 할래?"
       },
       {
        "spk": "Ryan",
        "en": "I'd love to. What time and where?",
        "ko": "아드 러브 투. 왓 타임 앤 웨어?",
        "mean": "좋아! 몇 시에 어디서?"
       },
       {
        "spk": "Emma",
        "en": "Let's meet at seven in front of the station.",
        "ko": "레츠 밋 앳 세븐 인 프런터브 더 스테이션.",
        "mean": "7시에 역 앞에서 만나자."
       },
       {
        "spk": "Ryan",
        "en": "Okay. Who else is coming?",
        "ko": "오케이. 후 엘스 이즈 커밍?",
        "mean": "알았어. 누가 또 와?"
       },
       {
        "spk": "Emma",
        "en": "Kevin and his sister. I'll send you the address later.",
        "ko": "케빈 앤 히즈 씨스터. 아일 센 유 디 어드레스 레이터.",
        "mean": "케빈이랑 케빈 여동생. 주소는 이따 보내 줄게."
       },
       {
        "spk": "Ryan",
        "en": "Great. See you on Friday then.",
        "ko": "그레잇. 시 유 온 프라이데이 덴.",
        "mean": "좋아. 금요일에 봐."
       }
      ]
     },
     "chunks": [
      {
       "id": "f-d5-1",
       "chunk": "Are you free on ~?",
       "chunkKo": "~에 시간 있어요?",
       "example": "Are you free on Friday evening?",
       "exampleKo": "아 유 프리 온 프라이데이 이브닝?",
       "exampleMean": "금요일 저녁에 시간 있어요?",
       "tip": "요일·날짜 앞에는 on을 붙여요. 'Are you free?'만으로도 충분해요.",
       "audio": "audio/chunk-f-d5-1.mp3"
      },
      {
       "id": "f-d5-2",
       "chunk": "Would you like to ~?",
       "chunkKo": "~할래요?",
       "example": "Would you like to join us for dinner?",
       "exampleKo": "우쥬 라이크 투 조인 어스 펄 디너?",
       "exampleMean": "우리 저녁 같이 할래요?",
       "tip": "Would you like to는 '우쥬'처럼 이어져요. Do you want to보다 정중해요.",
       "audio": "audio/chunk-f-d5-2.mp3"
      },
      {
       "id": "f-d5-3",
       "chunk": "Let's meet at ~ in front of ~.",
       "chunkKo": "~ 앞에서 ~시에 만나요",
       "example": "Let's meet at seven in front of the station.",
       "exampleKo": "레츠 밋 앳 세븐 인 프런터브 더 스테이션.",
       "exampleMean": "7시에 역 앞에서 만나요.",
       "tip": "in front of는 '앞에서'. 장소를 말할 때 'at + 시각, in front of + 장소' 순서로.",
       "audio": "audio/chunk-f-d5-3.mp3"
      },
      {
       "id": "f-d5-4",
       "chunk": "I'll send you ~ later.",
       "chunkKo": "~은 이따 보내 줄게요",
       "example": "I'll send you the address later.",
       "exampleKo": "아일 센 유 디 어드레스 레이터.",
       "exampleMean": "주소는 이따 보내 줄게요.",
       "tip": "send you + 물건. 약속이 잡히면 '누가' 말할지 한마디 붙이면 좋아요.",
       "audio": "audio/chunk-f-d5-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-f-d5-1",
       "situation": "친구와 저녁 약속 잡기",
       "q": "Do you want to grab dinner on Saturday?",
       "qKo": "두 유 원투 그래브 디너 온 새터데이?",
       "qMean": "토요일에 저녁 먹을래?",
       "qAudio": "audio/rp-f-d5-1-q.mp3",
       "a": "Sure, I'd love to. How about six thirty? Let's meet at the subway station.",
       "aKo": "슈어, 아드 러브 투. 하우 어바웃 식스 써리? 레츠 밋 앳 더 서브웨이 스테이션.",
       "aMean": "응, 좋아. 6시 반 어때? 지하철역에서 만나자.",
       "aAudio": "audio/rp-f-d5-1-a.mp3",
       "tip": "'I'd love to.'로 기쁘게 수락한 뒤, 'How about + 시간?' 또는 'Let's meet at ~'으로 바로 구체적인 약속을 잡아요. 시각 앞 at을 잊지 마세요."
      }
     ],
     "quiz": [
      {
       "id": "qz-f-d5-1",
       "type": "blank",
       "prompt": "‘우리 저녁 같이 할래요?’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "Would you like to ___ us for dinner?",
       "options": [
        "joining",
        "join",
        "joined",
        "joins"
       ],
       "answer": "join",
       "explain": "Would you like to ~? ‘~할래요?’는 to 다음에 동사원형이 와요. joining(동명사)·joined(과거형)·joins(3인칭)가 아니라 join을 써야 해요."
      },
      {
       "id": "qz-f-d5-2",
       "type": "order",
       "prompt": "‘금요일 저녁에 시간 있어요?’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "Are",
        "you",
        "free",
        "on",
        "Friday",
        "evening?"
       ],
       "explain": "Are you free on ~? ‘(~에) 시간 있어요?’. 요일 앞에는 전치사 on을 써요. ‘금요일 저녁’은 Friday evening."
      }
     ]
    },
    {
     "day": 6,
     "title": "과거 이야기",
     "keywords": "과거 · 주말 · 경험 (I went · It was)",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 직접 영어로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — I went to ~ / How was ~?"
     ],
     "shadow": {
      "id": "shadow-foundation-d6",
      "title": "주말에 뭐 했어?",
      "subtitle": "친구와 지난 주말 나누기 — how was · went to · what did you · it was ~ but ~",
      "audio": "audio/shadow-foundation-d6.mp3",
      "speakers": [
       {
        "name": "Emma",
        "voice": "Aoede",
        "desc": "여성 · 밝고 가벼운 목소리"
       },
       {
        "name": "Ryan",
        "voice": "Charon",
        "desc": "남성 · 차분한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Emma",
        "en": "How was your weekend?",
        "ko": "하우 워즈 유어 위켄드?",
        "mean": "주말 어땠어?"
       },
       {
        "spk": "Ryan",
        "en": "It was great. I went to Busan with my family.",
        "ko": "잇 워즈 그레잇. 아이 웬투 부산 위드 마이 패밀리.",
        "mean": "정말 좋았어. 가족이랑 부산에 갔었어."
       },
       {
        "spk": "Emma",
        "en": "Nice! What did you do there?",
        "ko": "나이스! 왓 디쥬 두 데어?",
        "mean": "좋네! 거기서 뭐 했어?"
       },
       {
        "spk": "Ryan",
        "en": "We visited the beach and ate a lot of seafood.",
        "ko": "위 비지티드 더 비치 앤 에잇 어 랏터브 씨푸드.",
        "mean": "해변에 가 보고 해산물을 많이 먹었어."
       },
       {
        "spk": "Emma",
        "en": "Sounds fun. Was the weather good?",
        "ko": "사운즈 펀. 워즈 더 웨더 굿?",
        "mean": "재밌었겠다. 날씨는 좋았어?"
       },
       {
        "spk": "Ryan",
        "en": "Yes, it was sunny but a little windy.",
        "ko": "예스, 잇 워즈 써니 벗 어 리를 윈디.",
        "mean": "응, 맑았는데 좀 바람이 불었어."
       },
       {
        "spk": "Emma",
        "en": "Did you take many pictures?",
        "ko": "디쥬 테익 매니 픽처스?",
        "mean": "사진은 많이 찍었어?"
       },
       {
        "spk": "Ryan",
        "en": "I did. I'll show you later.",
        "ko": "아이 디드. 아일 쇼 유 레이터.",
        "mean": "응. 이따 보여 줄게."
       }
      ]
     },
     "chunks": [
      {
       "id": "f-d6-1",
       "chunk": "How was ~?",
       "chunkKo": "~는 어땠어요?",
       "example": "How was your weekend?",
       "exampleKo": "하우 워즈 유어 위켄드?",
       "exampleMean": "주말 어땠어요?",
       "tip": "was는 '워즈'. 과거의 느낌을 물을 때 가장 많이 쓰는 첫 문장.",
       "audio": "audio/chunk-f-d6-1.mp3"
      },
      {
       "id": "f-d6-2",
       "chunk": "I went to ~",
       "chunkKo": "~에 갔어요",
       "example": "I went to Busan with my family.",
       "exampleKo": "아이 웬투 부산 위드 마이 패밀리.",
       "exampleMean": "가족이랑 부산에 갔어요.",
       "tip": "go → went. went to는 '웬투'로 이어져요.",
       "audio": "audio/chunk-f-d6-2.mp3"
      },
      {
       "id": "f-d6-3",
       "chunk": "What did you do ~?",
       "chunkKo": "~에 뭐 했어요?",
       "example": "What did you do on Sunday?",
       "exampleKo": "왓 디쥬 두 온 선데이?",
       "exampleMean": "일요일에 뭐 했어요?",
       "tip": "did you는 '디쥬'로 들려요. 과거 질문은 did + 동사원형!",
       "audio": "audio/chunk-f-d6-3.mp3"
      },
      {
       "id": "f-d6-4",
       "chunk": "It was ~ but ~",
       "chunkKo": "~했는데 ~했어요",
       "example": "It was sunny but a little windy.",
       "exampleKo": "잇 워즈 써니 벗 어 리를 윈디.",
       "exampleMean": "맑았는데 좀 바람이 불었어요.",
       "tip": "but으로 두 가지 느낌을 이으면 과거 이야기가 풍부해져요.",
       "audio": "audio/chunk-f-d6-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-f-d6-1",
       "situation": "친구와 지난 주말 이야기",
       "q": "How was your weekend? What did you do?",
       "qKo": "하우 워즈 유어 위켄드? 왓 디쥬 두?",
       "qMean": "주말 어땠어? 뭐 했어?",
       "qAudio": "audio/rp-f-d6-1-q.mp3",
       "a": "It was great. I went to my friend's house and watched a movie. We also cooked dinner together.",
       "aKo": "잇 워즈 그레잇. 아이 웬투 마이 프렌즈 하우스 앤 워치드 어 무비. 위 올소 쿡트 디너 투게더.",
       "aMean": "좋았어. 친구 집에 가서 영화를 봤어. 같이 저녁도 만들었어.",
       "aAudio": "audio/rp-f-d6-1-a.mp3",
       "tip": "과거 이야기는 'It was great.'로 시작해서 'went → watched → cooked'처럼 동사를 과거형으로 이어 붙여요. 'We also ~'로 하나 더 얹으면 두세 문장이 술술 나와요."
      }
     ],
     "quiz": [
      {
       "id": "qz-f-d6-1",
       "type": "blank",
       "prompt": "‘일요일에 뭐 했어요?’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "What ___ you do on Sunday?",
       "options": [
        "were",
        "do",
        "did",
        "was"
       ],
       "answer": "did",
       "explain": "과거에 한 일을 묻는 표현은 What did you do ~? (의문사 + did + 주어 + 동사원형). did를 썼으니 동사 do는 원형 그대로 둬요. What do you do ~?라고 하면 ‘평소에(직업으로) 뭐 해요?’라는 뜻이 돼요."
      },
      {
       "id": "qz-f-d6-2",
       "type": "order",
       "prompt": "‘맑았는데 좀 바람이 불었어요.’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "It",
        "was",
        "sunny",
        "but",
        "a",
        "little",
        "windy."
       ],
       "explain": "It was ~ but ~ ‘~했는데 ~했어요’. 과거 날씨는 It was sunny, ‘좀 바람이 불었어요’는 a little windy. but 뒤에도 과거 시제 was가 이어져요(반복은 생략)."
      }
     ]
    },
    {
     "day": 7,
     "title": "미래 계획·바람 말하기",
     "keywords": "미래 계획 · 다짐 · 소원 (planning to · going to)",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 직접 영어로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — I'm planning to ~"
     ],
     "shadow": {
      "id": "shadow-foundation-d7",
      "title": "연휴 계획과 올해 소원",
      "subtitle": "친구와 미래 계획 나누기 — planning to · going to · want to · thinking about",
      "audio": "audio/shadow-foundation-d7.mp3",
      "speakers": [
       {
        "name": "Emma",
        "voice": "Aoede",
        "desc": "여성 · 밝고 가벼운 목소리"
       },
       {
        "name": "Ryan",
        "voice": "Charon",
        "desc": "남성 · 차분한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Emma",
        "en": "Do you have any plans for the holidays?",
        "ko": "두 유 해브 애니 플랜즈 펄 더 홀리데이즈?",
        "mean": "연휴에 계획 있어?"
       },
       {
        "spk": "Ryan",
        "en": "I'm planning to visit my grandparents in the countryside.",
        "ko": "아임 플래닝 투 비짓 마이 그랜드페어런츠 인 더 컨트리사이드.",
        "mean": "시골에 계신 조부모님 댁에 갈 계획이야."
       },
       {
        "spk": "Emma",
        "en": "That sounds nice. What are you going to do there?",
        "ko": "댓 사운즈 나이스. 왓 아 유 고나 두 데어?",
        "mean": "좋겠다. 거기서 뭐 할 거야?"
       },
       {
        "spk": "Ryan",
        "en": "I'm going to help my grandfather in his garden.",
        "ko": "아임 고나 헬프 마이 그랜드파더 인 히즈 가든.",
        "mean": "할아버지 정원 일을 도와드릴 거야."
       },
       {
        "spk": "Emma",
        "en": "Sweet. I want to learn how to surf this year.",
        "ko": "스윗. 아이 원투 런 하우 투 서프 디스 이어.",
        "mean": "멋지다. 난 올해 서핑을 배우고 싶어."
       },
       {
        "spk": "Ryan",
        "en": "Really? Where are you going to learn?",
        "ko": "리얼리? 웨어 아 유 고나 런?",
        "mean": "정말? 어디서 배울 거야?"
       },
       {
        "spk": "Emma",
        "en": "I'm thinking about taking lessons in Jeju.",
        "ko": "아임 씽킹 어바웃 테이킹 레슨즈 인 제주.",
        "mean": "제주에서 강습을 받을까 생각 중이야."
       },
       {
        "spk": "Ryan",
        "en": "Good for you! Let me know if you go.",
        "ko": "굿 펄 유! 렛 미 노 이프 유 고.",
        "mean": "좋은 생각이야! 가면 알려 줘."
       }
      ]
     },
     "chunks": [
      {
       "id": "f-d7-1",
       "chunk": "I'm planning to ~",
       "chunkKo": "~할 계획이에요",
       "example": "I'm planning to visit my grandparents.",
       "exampleKo": "아임 플래닝 투 비짓 마이 그랜드페어런츠.",
       "exampleMean": "조부모님 댁에 갈 계획이에요.",
       "tip": "planning to는 '플래닝 투'. 아직 안 정해졌지만 생각해 둔 계획에 써요.",
       "audio": "audio/chunk-f-d7-1.mp3"
      },
      {
       "id": "f-d7-2",
       "chunk": "be going to ~",
       "chunkKo": "~할 거예요",
       "example": "I'm going to help my grandfather in his garden.",
       "exampleKo": "아임 고나 헬프 마이 그랜드파더 인 히즈 가든.",
       "exampleMean": "할아버지 정원 일을 도와드릴 거예요.",
       "tip": "going to는 빠른 말에서 '고나'로 들려요. 이미 마음먹은 미래에 써요.",
       "audio": "audio/chunk-f-d7-2.mp3"
      },
      {
       "id": "f-d7-3",
       "chunk": "I want to learn ~",
       "chunkKo": "~을 배우고 싶어요",
       "example": "I want to learn how to surf this year.",
       "exampleKo": "아이 원투 런 하우 투 서프 디스 이어.",
       "exampleMean": "올해 서핑을 배우고 싶어요.",
       "tip": "want to는 '원투'. how to + 동사는 '~하는 법'이에요.",
       "audio": "audio/chunk-f-d7-3.mp3"
      },
      {
       "id": "f-d7-4",
       "chunk": "I'm thinking about ~",
       "chunkKo": "~을 생각 중이에요",
       "example": "I'm thinking about taking lessons in Jeju.",
       "exampleKo": "아임 씽킹 어바웃 테이킹 레슨즈 인 제주.",
       "exampleMean": "제주에서 강습을 받을까 생각 중이에요.",
       "tip": "about 다음에는 동사에 -ing를 붙여요. taking lessons = 강습 받기.",
       "audio": "audio/chunk-f-d7-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-f-d7-1",
       "situation": "친구와 올해 계획 이야기하기",
       "q": "Do you have any plans for this year?",
       "qKo": "두 유 해브 애니 플랜즈 펄 디스 이어?",
       "qMean": "올해 계획 있어?",
       "qAudio": "audio/rp-f-d7-1-q.mp3",
       "a": "Yes, I'm planning to learn Chinese. I want to travel to Beijing in spring, so I'm thinking about taking a class.",
       "aKo": "예스, 아임 플래닝 투 런 차이니즈. 아이 원투 트래블 투 베이징 인 스프링, 쏘 아임 씽킹 어바웃 테이킹 어 클래스.",
       "aMean": "응, 중국어를 배울 계획이야. 봄에 베이징에 가고 싶어서 수업을 들을까 생각 중이야.",
       "aAudio": "audio/rp-f-d7-1-a.mp3",
       "tip": "'I'm planning to ~'로 목표를 말하고 'so I'm thinking about ~'으로 이유와 방법을 붙이면, 한 문장이 아니라 세 문장짜리 답변이 돼요."
      }
     ],
     "quiz": [
      {
       "id": "qz-f-d7-1",
       "type": "blank",
       "prompt": "‘조부모님 댁에 갈 계획이에요.’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "I'm ___ to visit my grandparents.",
       "options": [
        "planning",
        "plan",
        "plans",
        "planned"
       ],
       "answer": "planning",
       "explain": "I'm planning to ~ ‘~할 계획이에요’. be동사(am) 뒤에는 -ing 형태인 planning이 와요. plan은 I plan to ~로 쓸 때만 맞고, I'm plan은 틀려요."
      },
      {
       "id": "qz-f-d7-2",
       "type": "order",
       "prompt": "‘제주에서 강습을 받을까 생각 중이에요.’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "I'm",
        "thinking",
        "about",
        "taking",
        "lessons",
        "in",
        "Jeju."
       ],
       "explain": "I'm thinking about ~ ‘~을 생각 중이에요’. about은 전치사라서 뒤에는 동명사(taking)가 와요. to take가 아니라 taking인 점이 핵심 포인트!"
      }
     ]
    }
   ]
  },
  {
   "id": "daily",
   "num": "02",
   "name": "일상",
   "en": "Daily Life",
   "tag": "약속 · 카페·식당 · 스몰토크 · 감정",
   "desc": "약속을 잡고, 카페에서 주문하고, 근황과 감정을 나누는 매일 쓰는 표현을 익혀요.",
   "days": [
    {
     "day": 1,
     "title": "주말 약속 잡기",
     "keywords": "약속 · 카페 · 근황 · 감정",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 6개 예문 소리 내어 읽기",
      "롤플레이 2개에 직접 영어로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — How have you been?"
     ],
     "shadow": {
      "id": "shadow-daily",
      "title": "주말 약속 잡기",
      "subtitle": "오랜만에 만난 친구와 수다 — 약속 · 카페 · 근황 · 감정",
      "audio": "audio/shadow-daily.mp3",
      "speakers": [
       {
        "name": "Mia",
        "voice": "Kore",
        "desc": "여성 · 단단하고 또렷한 목소리"
       },
       {
        "name": "Jake",
        "voice": "Achird",
        "desc": "남성 · 친근한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Mia",
        "en": "Hey Jake! It's been a while. How have you been?",
        "ko": "헤이 제이크! 잇스 빈 어 와일. 하우 해브 유 빈?",
        "mean": "어이 제이크! 오랜만이야. 그동안 어떻게 지냈어?"
       },
       {
        "spk": "Jake",
        "en": "Pretty good, thanks. I've been really busy with work lately.",
        "ko": "프리티 굿, 땡스. 아입 빈 리얼리 비지 위드 웍 레이틀리.",
        "mean": "꽤 괜찮아, 고마워. 요즘 일 때문에 정말 바빴어."
       },
       {
        "spk": "Mia",
        "en": "Same here. Do you want to grab a coffee this weekend?",
        "ko": "세임 히어. 두 유 원투 그래버 커피 디스 위켄드?",
        "mean": "나도 그래. 이번 주말에 커피 한잔할래?"
       },
       {
        "spk": "Jake",
        "en": "Sure! How about Saturday afternoon?",
        "ko": "슈어! 하우 어바웃 새터데이 애프터눈?",
        "mean": "좋지! 토요일 오후 어때?"
       },
       {
        "spk": "Mia",
        "en": "Saturday works for me. Where should we meet?",
        "ko": "새터데이 웍스 펄 미. 웨어 슈드 위 밋?",
        "mean": "토요일 좋아. 어디서 만날까?"
       },
       {
        "spk": "Jake",
        "en": "There's a nice cafe near the station. The latte is amazing.",
        "ko": "데어저 나이스 캐페 니어 더 스테이션. 더 라테이즈 어메이징.",
        "mean": "역 근처에 좋은 카페가 있어. 라테가 정말 맛있어."
       },
       {
        "spk": "Mia",
        "en": "Sounds great. By the way, how do you feel about your new job?",
        "ko": "사운즈 그레잇. 바이 더 웨이, 하우 두 유 필 어바웃 유어 뉴 잡?",
        "mean": "좋아. 그나저나 새 회사는 어떻게 느껴져?"
       },
       {
        "spk": "Jake",
        "en": "Honestly, I'm a little stressed, but I'm excited too.",
        "ko": "아너슬리, 아임 어 리를 스트레스드, 벗 아임 익사이티드 투.",
        "mean": "솔직히 좀 스트레스받지만, 설레기도 해."
       },
       {
        "spk": "Mia",
        "en": "I get that. Let's talk about it on Saturday. My treat!",
        "ko": "아이 겟 댓. 레츠 토카바우릿 온 새터데이. 마이 트릿!",
        "mean": "그럴 만해. 토요일에 이야기하자. 내가 살게!"
       },
       {
        "spk": "Jake",
        "en": "You're the best! See you then.",
        "ko": "유어 더 베스트! 시 유 덴.",
        "mean": "네가 최고야! 그때 봐."
       }
      ]
     },
     "chunks": [
      {
       "id": "d1",
       "chunk": "How have you been?",
       "chunkKo": "그동안 어떻게 지냈어요?",
       "example": "Hey, it's been a while. How have you been?",
       "exampleKo": "헤이, 잇스 빈 어 와일. 하우 해브 유 빈?",
       "exampleMean": "어이, 오랜만이야. 그동안 어떻게 지냈어?",
       "tip": "오랜만에 만난 사람에게 첫마디로 쓰는 인사말이에요.",
       "audio": "audio/chunk-d1.mp3"
      },
      {
       "id": "d2",
       "chunk": "Do you want to grab a coffee?",
       "chunkKo": "커피 한잔할래요?",
       "example": "Do you want to grab a coffee after work?",
       "exampleKo": "두 유 원투 그래버 커피 애프터 웍?",
       "exampleMean": "퇴근하고 커피 한잔할래요?",
       "tip": "want to는 '원투'. grab은 '빠르게 한잔하다'는 가벼운 느낌이에요.",
       "audio": "audio/chunk-d2.mp3"
      },
      {
       "id": "d3",
       "chunk": "How about Saturday afternoon?",
       "chunkKo": "토요일 오후 어때요?",
       "example": "I'm free this weekend. How about Saturday afternoon?",
       "exampleKo": "아임 프리 디스 위켄드. 하우 어바웃 새터데이 애프터눈?",
       "exampleMean": "이번 주말에 시간 돼. 토요일 오후 어때요?",
       "tip": "How about + 시간/장소?로 가볍게 제안해요.",
       "audio": "audio/chunk-d3.mp3"
      },
      {
       "id": "d4",
       "chunk": "It's on me.",
       "chunkKo": "내가 살게요.",
       "example": "Don't worry about the bill. It's on me.",
       "exampleKo": "돈트 워리 어바웃 더 빌. 잇츠 온 미.",
       "exampleMean": "계산 걱정 마. 내가 낼게.",
       "tip": "'My treat!'도 같은 뜻이에요. 가볍게 한턱 쏠 때 쓰는 표현.",
       "audio": "audio/chunk-d4.mp3"
      },
      {
       "id": "d5",
       "chunk": "I'm a little ~",
       "chunkKo": "나 좀 ~해",
       "example": "I'm a little nervous, but I'm excited.",
       "exampleKo": "아임 어 리를 너버스, 벗 아임 익사이티드.",
       "exampleMean": "좀 긴장되지만 설레요.",
       "tip": "감정을 부드럽게 말할 때 a little을 넣으면 자연스러워요.",
       "audio": "audio/chunk-d5.mp3"
      },
      {
       "id": "d6",
       "chunk": "I've been busy with ~",
       "chunkKo": "요즘 ~ 때문에 바빴어요",
       "example": "I've been really busy with work lately.",
       "exampleKo": "아입 빈 리얼리 비지 위드 웍 레이틀리.",
       "exampleMean": "요즘 일 때문에 정말 바빴어요.",
       "tip": "과거부터 지금까지 이어진 일은 have been + -ing/형용사로 말해요.",
       "audio": "audio/chunk-d6.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-d1",
       "situation": "친구와 주말 약속 잡기",
       "q": "Are you free this Saturday?",
       "qKo": "아 유 프리 디스 새터데이?",
       "qMean": "이번 토요일 시간 있어?",
       "qAudio": "audio/rp-d1-q.mp3",
       "a": "Yes, I'm free. How about meeting at two?",
       "aKo": "예스, 아임 프리. 하우 어바웃 미팅 앳 투?",
       "aMean": "응, 시간 있어. 2시에 만나는 거 어때?",
       "aAudio": "audio/rp-d1-a.mp3",
       "tip": "제안할 때는 'How about + -ing?'가 가장 부드러워요. 'Does two o'clock work for you?'를 덧붙이면 더 배려한 느낌이 들어요."
      },
      {
       "id": "rp-d2",
       "situation": "카페에서 주문하기",
       "q": "Hi, what can I get for you?",
       "qKo": "하이, 왓 캔 아이 겟 펄 유?",
       "qMean": "안녕하세요, 뭐 드릴까요?",
       "qAudio": "audio/rp-d2-q.mp3",
       "a": "I'll have an iced americano, please.",
       "aKo": "아일 해브 언 아이스더메리카노, 플리즈.",
       "aMean": "아이스 아메리카노 한 잔 주세요.",
       "aAudio": "audio/rp-d2-a.mp3",
       "tip": "주문은 'I'll have ~, please.' 또는 'Can I get ~?'가 정석이에요. 사이즈를 붙이면 'I'll have a large iced americano, please.'"
      }
     ],
     "quiz": [
      {
       "id": "qz-d-d1-1",
       "type": "blank",
       "prompt": "‘어이, 오랜만이야. 그동안 어떻게 지냈어?’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "Hey, it's been a while. How ___ you been?",
       "options": [
        "do",
        "has",
        "are",
        "have"
       ],
       "answer": "have",
       "explain": "How have you been? ‘그동안 어떻게 지냈어요?’는 현재완료(Have + p.p.) 표현이에요. 주어 you에는 have를 쓰고(has는 he/she/it용), ‘그동안 쭉’의 의미라 be동사 are가 아니라 have been이에요."
      },
      {
       "id": "qz-d-d1-2",
       "type": "order",
       "prompt": "‘계산 걱정 마. 내가 낼게.’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "Don't",
        "worry",
        "about",
        "the",
        "bill.",
        "It's",
        "on",
        "me."
       ],
       "explain": "Don't worry about ~ ‘~ 걱정 마’. ‘계산서’는 the bill이에요. It's on me.는 ‘(이번 건) 내가 낼게’라는 고정 표현이에요."
      }
     ]
    },
    {
     "day": 2,
     "title": "카페에서 주문·취향 말하기",
     "keywords": "카페 주문 · 사이즈 · 옵션 변경 (oat milk · to go)",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 직접 영어로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — 카페 주문·옵션 변경 표현"
     ],
     "shadow": {
      "id": "shadow-daily-d2",
      "title": "카페에서 라테 한 잔",
      "subtitle": "카운터에서 주문하기 — 사이즈 · 당도 · 오트 밀크 · 포장",
      "audio": "audio/shadow-daily-d2.mp3",
      "speakers": [
       {
        "name": "Mia",
        "voice": "Kore",
        "desc": "여성 · 단단하고 또렷한 목소리"
       },
       {
        "name": "Jake",
        "voice": "Achird",
        "desc": "남성 · 친근한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Mia",
        "en": "Hi, welcome! What can I get for you?",
        "ko": "하이, 웰컴! 왓 캔 아이 겟 펄 유?",
        "mean": "안녕하세요! 뭐 드릴까요?"
       },
       {
        "spk": "Jake",
        "en": "Can I get a large iced latte, please?",
        "ko": "캔 아이 겟 어 라지 아이스 라테, 플리즈?",
        "mean": "라지 사이즈 아이스 라테 한 잔 주세요."
       },
       {
        "spk": "Mia",
        "en": "Sure. Would you like it sweet?",
        "ko": "슈어. 우쥬 라이킷 스윗?",
        "mean": "네. 달게 드릴까요?"
       },
       {
        "spk": "Jake",
        "en": "A little sweet, please. Oh, can I change it to oat milk?",
        "ko": "어 리를 스윗, 플리즈. 오, 캔 아이 체인지 잇투 오트 밀크?",
        "mean": "조금 달게 해 주세요. 아, 오트 밀크로 바꿀 수 있나요?"
       },
       {
        "spk": "Mia",
        "en": "Of course. That's fifty cents extra. For here or to go?",
        "ko": "오브 코스. 댓츠 피프티 센츠 엑스트라. 펄 히어 오어 투 고?",
        "mean": "물론이죠. 50센트 추가예요. 드시고 가세요, 포장이세요?"
       },
       {
        "spk": "Jake",
        "en": "To go, please. How long will it take?",
        "ko": "투 고, 플리즈. 하우 롱 윌 잇 테익?",
        "mean": "포장이요. 얼마나 걸려요?"
       },
       {
        "spk": "Mia",
        "en": "About five minutes. Your name, please?",
        "ko": "어바웃 파이브 미닛츠. 유어 네임, 플리즈?",
        "mean": "5분쯤 걸려요. 성함이 어떻게 되세요?"
       },
       {
        "spk": "Jake",
        "en": "It's Jake. Thanks!",
        "ko": "잇츠 제이크. 땡스!",
        "mean": "제이크라고 합니다. 감사합니다!"
       }
      ]
     },
     "chunks": [
      {
       "id": "d-d2-1",
       "chunk": "Can I get ~?",
       "chunkKo": "~로 주세요",
       "example": "Can I get a large iced latte, please?",
       "exampleKo": "캔 아이 겟 어 라지 아이스 라테, 플리즈?",
       "exampleMean": "라지 아이스 라테 한 잔 주세요.",
       "tip": "카페 주문은 'Can I get ~?' 또는 'I'll have ~'. 사이즈는 large / medium / small을 앞에 붙여요.",
       "audio": "audio/chunk-d-d2-1.mp3"
      },
      {
       "id": "d-d2-2",
       "chunk": "Can I change it to ~?",
       "chunkKo": "~로 바꿀 수 있어요?",
       "example": "Can I change it to oat milk?",
       "exampleKo": "캔 아이 체인지 잇투 오트 밀크?",
       "exampleMean": "오트 밀크로 바꿀 수 있나요?",
       "tip": "change it to는 '체인지 잇투'. 우유·시럽·옵션을 바꿀 때 바로 쓰는 표현이에요.",
       "audio": "audio/chunk-d-d2-2.mp3"
      },
      {
       "id": "d-d2-3",
       "chunk": "For here or to go?",
       "chunkKo": "드시고 가세요, 포장이세요?",
       "example": "For here or to go? ... To go, please.",
       "exampleKo": "펄 히어 오어 투 고? ... 투 고, 플리즈.",
       "exampleMean": "드시고 가세요, 포장이세요? ... 포장이요.",
       "tip": "미국은 to go, 영국은 takeaway. 'To go, please.' 통째로 외워 두세요.",
       "audio": "audio/chunk-d-d2-3.mp3"
      },
      {
       "id": "d-d2-4",
       "chunk": "How long will it take?",
       "chunkKo": "얼마나 걸려요?",
       "example": "How long will it take? About five minutes.",
       "exampleKo": "하우 롱 윌 잇 테익? 어바웃 파이브 미닛츠.",
       "exampleMean": "얼마나 걸려요? 5분쯤요.",
       "tip": "how long은 '얼마나 오래/시간'. will it take는 '윌 잇 테익'으로 이어져요.",
       "audio": "audio/chunk-d-d2-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-d-d2-1",
       "situation": "카페에서 커스텀 주문하기",
       "q": "Hi, what can I get for you?",
       "qKo": "하이, 왓 캔 아이 겟 펄 유?",
       "qMean": "안녕하세요, 뭐 드릴까요?",
       "qAudio": "audio/rp-d-d2-1-q.mp3",
       "a": "I'll have a medium iced americano, please. Can I change it to decaf? And less ice, please.",
       "aKo": "아일 해브 어 미디엄 아이스 아메리카노, 플리즈. 캔 아이 체인지 잇투 디카프? 앤 레스 아이스, 플리즈.",
       "aMean": "미디엄 아이스 아메리카노 주세요. 디카페인으로 바꿀 수 있나요? 얼음은 적게 주세요.",
       "aAudio": "audio/rp-d-d2-1-a.mp3",
       "tip": "주문은 'I'll have ~, please.'로 시작해 'Can I change it to ~?', 'less ice, please'처럼 옵션을 하나씩 덧붙이면 돼요. decaf는 '디카프'로 발음해요."
      }
     ],
     "quiz": [
      {
       "id": "qz-d-d2-1",
       "type": "blank",
       "prompt": "‘오트 밀크로 바꿀 수 있나요?’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "Can I change it ___ oat milk?",
       "options": [
        "for",
        "to",
        "with",
        "in"
       ],
       "answer": "to",
       "explain": "Can I change it to ~? ‘~로 바꿀 수 있어요?’. 바뀐 결과를 말하니 전치사 to를 써요. for는 ‘~을 위해’, with는 ‘~와 함께’라서 여기엔 맞지 않아요."
      },
      {
       "id": "qz-d-d2-2",
       "type": "order",
       "prompt": "‘얼마나 걸려요?’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "How",
        "long",
        "will",
        "it",
        "take?"
       ],
       "explain": "How long will it take? ‘얼마나 걸려요?’. How long(얼마나 오래) + will + it + 동사원형 take 순서예요. ‘시간이 얼마나’는 How much time이 아니라 How long으로 물어요."
      }
     ]
    },
    {
     "day": 3,
     "title": "식당에서 예약·주문·계산",
     "keywords": "예약 · 추천 요청 · 주문 · 계산 (table for two)",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 직접 영어로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — 예약·주문 표현"
     ],
     "shadow": {
      "id": "shadow-daily-d3",
      "title": "식당에서 자리 잡고 주문하기",
      "subtitle": "예약 없이 방문해서 주문·계산까지 — table for two · recommend · I'll have · check",
      "audio": "audio/shadow-daily-d3.mp3",
      "speakers": [
       {
        "name": "Mia",
        "voice": "Kore",
        "desc": "여성 · 단단하고 또렷한 목소리"
       },
       {
        "name": "Jake",
        "voice": "Achird",
        "desc": "남성 · 친근한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Mia",
        "en": "Good evening. Do you have a reservation?",
        "ko": "굿 이브닝. 두 유 해버 레저베이션?",
        "mean": "안녕하세요. 예약하셨나요?"
       },
       {
        "spk": "Jake",
        "en": "No, we don't. Do you have a table for two?",
        "ko": "노, 위 돈트. 두 유 해버 테이블 펄 투?",
        "mean": "아니요. 두 명 자리 있나요?"
       },
       {
        "spk": "Mia",
        "en": "Yes, right this way. Here are your menus.",
        "ko": "예스, 라잇 디스 웨이. 히어 아 유어 메뉴즈.",
        "mean": "네, 이쪽으로 오세요. 메뉴판 여기 있습니다."
       },
       {
        "spk": "Jake",
        "en": "Thank you. What do you recommend?",
        "ko": "땡큐. 왓 두 유 레커멘드?",
        "mean": "감사합니다. 뭐가 맛있어요?"
       },
       {
        "spk": "Mia",
        "en": "Our grilled salmon is very popular.",
        "ko": "아워 그릴드 서먼 이즈 베리 파퓰러.",
        "mean": "저희 구운 연어가 인기가 많아요."
       },
       {
        "spk": "Jake",
        "en": "Sounds good. I'll have that, and a glass of white wine.",
        "ko": "사운즈 굿. 아일 해브 댓, 앤 어 글래스 어브 화이트 와인.",
        "mean": "좋네요. 그걸로 할게요, 그리고 화이트 와인 한 잔이요."
       },
       {
        "spk": "Mia",
        "en": "Great choice. Anything for dessert?",
        "ko": "그레잇 초이스. 애니씽 펄 디저트?",
        "mean": "좋은 선택이에요. 디저트도 드릴까요?"
       },
       {
        "spk": "Jake",
        "en": "Not now, maybe later. Could we get the check when we're done?",
        "ko": "낫 나우, 메이비 레이터. 쿠드 위 겟 더 체크 웬 위어 던?",
        "mean": "지금은 괜찮고 나중에요. 다 먹으면 계산서 주시겠어요?"
       }
      ]
     },
     "chunks": [
      {
       "id": "d-d3-1",
       "chunk": "Do you have a table for ~?",
       "chunkKo": "~명 자리 있나요?",
       "example": "Do you have a table for two?",
       "exampleKo": "두 유 해버 테이블 펄 투?",
       "exampleMean": "두 명 자리 있나요?",
       "tip": "웨이터에게 'Do you have a table for + 숫자?' 한 문장이면 자리를 잡아요.",
       "audio": "audio/chunk-d-d3-1.mp3"
      },
      {
       "id": "d-d3-2",
       "chunk": "What do you recommend?",
       "chunkKo": "뭐 추천해 주세요?",
       "example": "What do you recommend?",
       "exampleKo": "왓 두 유 레커멘드?",
       "exampleMean": "뭐가 맛있어요?",
       "tip": "메뉴를 못 고르겠을 땐 이 한 문장. recommend는 '레커멘드'로 또박또박.",
       "audio": "audio/chunk-d-d3-2.mp3"
      },
      {
       "id": "d-d3-3",
       "chunk": "I'll have ~, and ~.",
       "chunkKo": "~로 할게요, 그리고 ~",
       "example": "I'll have the grilled salmon, and a glass of white wine.",
       "exampleKo": "아일 해브 더 그릴드 서먼, 앤 어 글래스 어브 화이트 와인.",
       "exampleMean": "구운 연어로 할게요, 그리고 화이트 와인 한 잔이요.",
       "tip": "주문은 'I'll have ~'. a glass of는 '어 글래서브'로 이어져요.",
       "audio": "audio/chunk-d-d3-3.mp3"
      },
      {
       "id": "d-d3-4",
       "chunk": "Could we get the check ~?",
       "chunkKo": "~ 때 계산서 주시겠어요?",
       "example": "Could we get the check when we're done?",
       "exampleKo": "쿠드 위 겟 더 체크 웬 위어 던?",
       "exampleMean": "다 먹으면 계산서 주시겠어요?",
       "tip": "check(미국) = bill(영국). when we're done은 '다 먹으면'이에요.",
       "audio": "audio/chunk-d-d3-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-d-d3-1",
       "situation": "식당에 전화해 예약하기",
       "q": "Hello, thanks for calling Bella Kitchen. How can I help you?",
       "qKo": "헬로, 땡스 펄 콜링 벨라 키친. 하우 캔 아이 헬프 유?",
       "qMean": "안녕하세요, 벨라 키친입니다. 무엇을 도와드릴까요?",
       "qAudio": "audio/rp-d-d3-1-q.mp3",
       "a": "Hi, I'd like to make a reservation for four at seven on Friday. Do you have a table for four?",
       "aKo": "하이, 아드 라이크 투 메이크 어 레저베이션 펄 포 앳 세븐 온 프라이데이. 두 유 해버 테이블 펄 포?",
       "aMean": "금요일 7시에 4명 예약하고 싶은데요. 4명 자리 있나요?",
       "aAudio": "audio/rp-d-d3-1-a.mp3",
       "tip": "예약은 'I'd like to make a reservation for + 인원 + at + 시간 + on + 요일' 순서로 한 번에 말해요. 인원·시간·요일을 빠뜨리면 다시 물어보게 돼요."
      }
     ],
     "quiz": [
      {
       "id": "qz-d-d3-1",
       "type": "blank",
       "prompt": "‘네 명 자리 예약하고 싶어요.’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "Hello, I'd like to ___ a reservation for four.",
       "options": [
        "get",
        "do",
        "make",
        "take"
       ],
       "answer": "make",
       "explain": "예약하다는 make a reservation(예약을 잡다)이라는 굳어진 조합을 써요. do·get·take a reservation은 어색한 표현이에요. I'd like to ~는 ‘~하고 싶어요’의 정중한 요청."
      },
      {
       "id": "qz-d-d3-2",
       "type": "order",
       "prompt": "‘뭐가 맛있어요? (뭐 추천해 주세요?)’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "What",
        "do",
        "you",
        "recommend?"
       ],
       "explain": "What do you recommend? ‘뭐 추천해 주세요?’. recommend가 ‘~을 추천하다’라는 타동사라서 묻는 대상 What이 문장 맨 앞에 와요. recommend 뒤에 다시 ‘~을’을 붙이지 않아요."
      }
     ]
    },
    {
     "day": 4,
     "title": "이웃·동료와 가벼운 수다",
     "keywords": "날씨 · 스몰토크 · 주말 안부 (How about you?)",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 직접 영어로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — What a ~ day, isn't it?"
     ],
     "shadow": {
      "id": "shadow-daily-d4",
      "title": "월요일 아침, 사무실 스몰토크",
      "subtitle": "동료와 날씨·주말 이야기 — what a day · anything fun · how about you · by the way",
      "audio": "audio/shadow-daily-d4.mp3",
      "speakers": [
       {
        "name": "Mia",
        "voice": "Kore",
        "desc": "여성 · 단단하고 또렷한 목소리"
       },
       {
        "name": "Jake",
        "voice": "Achird",
        "desc": "남성 · 친근한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Mia",
        "en": "Morning, Jake! What a beautiful day, isn't it?",
        "ko": "모닝, 제이크! 와러 뷰티풀 데이, 이즈닛?",
        "mean": "좋은 아침, 제이크! 정말 좋은 날씨지?"
       },
       {
        "spk": "Jake",
        "en": "It really is. It was raining all week, so I'm happy to see the sun.",
        "ko": "잇 리얼리 이즈. 잇 워즈 레이닝 올 위크, 쏘 아임 해피 투 시 더 썬.",
        "mean": "정말 그래. 일주일 내내 비가 와서 해가 보여서 좋아."
       },
       {
        "spk": "Mia",
        "en": "Did you do anything fun last weekend?",
        "ko": "디쥬 두 애니씽 펀 래스 위켄드?",
        "mean": "지난 주말에 재밌는 일 있었어?"
       },
       {
        "spk": "Jake",
        "en": "Not really. I just stayed home and cleaned the house. How about you?",
        "ko": "낫 리얼리. 아이 저스트 스테이드 홈 앤 클린드 더 하우스. 하우 어바웃 유?",
        "mean": "별로. 그냥 집에 있으면서 청소했어. 너는?"
       },
       {
        "spk": "Mia",
        "en": "I went hiking with my sister. We had lunch at a small noodle place.",
        "ko": "아이 웬 하이킹 위드 마이 씨스터. 위 해드 런치 앳 어 스몰 누들 플레이스.",
        "mean": "언니랑 등산 갔어. 작은 국숫집에서 점심 먹었어."
       },
       {
        "spk": "Jake",
        "en": "That sounds lovely. By the way, is the meeting still at three?",
        "ko": "댓 사운즈 러블리. 바이 더 웨이, 이즈 더 미팅 스틸 앳 써리?",
        "mean": "좋았겠다. 그나저나 회의 아직 3시야?"
       },
       {
        "spk": "Mia",
        "en": "Yes, in the big room. Don't forget your laptop!",
        "ko": "예스, 인 더 빅 룸. 돈트 포겟 유어 랩탑!",
        "mean": "응, 큰 회의실에서. 노트북 잊지 마!"
       }
      ]
     },
     "chunks": [
      {
       "id": "d-d4-1",
       "chunk": "What a beautiful day, isn't it?",
       "chunkKo": "정말 좋은 날이지요?",
       "example": "What a beautiful day, isn't it?",
       "exampleKo": "와러 뷰티풀 데이, 이즈닛?",
       "exampleMean": "정말 좋은 날이지요?",
       "tip": "What a + 형용사 + 명사!는 감탄 표현. isn't it?은 가볍게 동의를 구하는 꼬리 질문이에요.",
       "audio": "audio/chunk-d-d4-1.mp3"
      },
      {
       "id": "d-d4-2",
       "chunk": "Did you do anything fun ~?",
       "chunkKo": "~에 재밌는 일 있었어요?",
       "example": "Did you do anything fun last weekend?",
       "exampleKo": "디쥬 두 애니씽 펀 래스 위켄드?",
       "exampleMean": "지난 주말에 재밌는 일 있었어요?",
       "tip": "스몰토크 첫 질문으로 최고. anything fun은 '애니씽 펀'으로 이어져요.",
       "audio": "audio/chunk-d-d4-2.mp3"
      },
      {
       "id": "d-d4-3",
       "chunk": "How about you?",
       "chunkKo": "당신은요?",
       "example": "I stayed home. How about you?",
       "exampleKo": "아이 스테이드 홈. 하우 어바웃 유?",
       "exampleMean": "집에 있었어. 너는?",
       "tip": "상대 답변 뒤에 'How about you?'를 붙이면 대화가 이어져요. 'What about you?'도 같아요.",
       "audio": "audio/chunk-d-d4-3.mp3"
      },
      {
       "id": "d-d4-4",
       "chunk": "By the way, ~",
       "chunkKo": "그나저나 ~",
       "example": "By the way, is the meeting still at three?",
       "exampleKo": "바이 더 웨이, 이즈 더 미팅 스틸 앳 써리?",
       "exampleMean": "그나저나 회의 아직 3시예요?",
       "tip": "화제를 바꿀 때 'By the way'. '바이 더 웨이'로 자연스럽게.",
       "audio": "audio/chunk-d-d4-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-d-d4-1",
       "situation": "동료와 엘리베이터에서 스몰토크",
       "q": "How was your weekend?",
       "qKo": "하우 워즈 유어 위켄드?",
       "qMean": "주말 어땠어요?",
       "qAudio": "audio/rp-d-d4-1-q.mp3",
       "a": "It was great, thanks. I went hiking with my sister and had lunch at a small noodle place. How about you?",
       "aKo": "잇 워즈 그레잇, 땡스. 아이 웬 하이킹 위드 마이 씨스터 앤 해드 런치 앳 어 스몰 누들 플레이스. 하우 어바웃 유?",
       "aMean": "좋았어요, 고마워요. 언니랑 등산 가서 작은 국숫집에서 점심을 먹었어요. 당신은요?",
       "aAudio": "audio/rp-d-d4-1-a.mp3",
       "tip": "스몰토크는 'It was great, thanks.' → 한 가지 구체적인 이야기 → 'How about you?' 세 박자면 충분해요. 상대 이야기까지 물어야 대화가 이어져요."
      }
     ],
     "quiz": [
      {
       "id": "qz-d-d4-1",
       "type": "blank",
       "prompt": "‘정말 좋은 날이지요?’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "What a beautiful day, ___ it?",
       "options": [
        "isn't",
        "is",
        "doesn't",
        "aren't"
       ],
       "answer": "isn't",
       "explain": "감탄문 뒤에 붙는 부가의문문은 앞 문장과 반대(긍정→부정), 같은 be동사를 써요. What a beautiful day, isn't it? 앞이 긍정이니 isn't it이고, it은 day(단수)를 받아요."
      },
      {
       "id": "qz-d-d4-2",
       "type": "order",
       "prompt": "‘그나저나 회의 아직 3시예요?’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "By",
        "the",
        "way,",
        "is",
        "the",
        "meeting",
        "still",
        "at",
        "three?"
       ],
       "explain": "By the way, ~ ‘그나저나 ~’는 화제를 바꿀 때 문장 맨 앞에 두고 쉼표를 찍어요. ‘아직 3시예요?’는 is the meeting still at three? 순서."
      }
     ]
    },
    {
     "day": 5,
     "title": "의견·감정 나누기",
     "keywords": "의견 · 동의·반대 · 감정 표현 (I see what you mean)",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 직접 영어로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — Honestly, ~ / I'm in the mood for ~"
     ],
     "shadow": {
      "id": "shadow-daily-d5",
      "title": "새로 생긴 커피숍 어때?",
      "subtitle": "친구와 솔직하게 의견 나누기 — honestly · too · I see what you mean · in the mood for",
      "audio": "audio/shadow-daily-d5.mp3",
      "speakers": [
       {
        "name": "Mia",
        "voice": "Kore",
        "desc": "여성 · 단단하고 또렷한 목소리"
       },
       {
        "name": "Jake",
        "voice": "Achird",
        "desc": "남성 · 친근한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Mia",
        "en": "Jake, have you seen the new coffee shop near the office?",
        "ko": "제이크, 해브 유 씬 더 뉴 커피숍 니어 디 오피스?",
        "mean": "제이크, 사무실 근처에 새로 생긴 커피숍 봤어?"
       },
       {
        "spk": "Jake",
        "en": "Yes, I went there yesterday. Honestly, I didn't like it very much.",
        "ko": "예스, 아이 웬 데어 예스터데이. 아너슬리, 아이 디든트 라이킷 베리 머치.",
        "mean": "응, 어제 가 봤어. 솔직히 별로 좋아하지 않았어."
       },
       {
        "spk": "Mia",
        "en": "Really? I thought the latte was pretty good.",
        "ko": "리얼리? 아이 쏘트 더 라테 워즈 프리티 굿.",
        "mean": "정말? 난 라테가 꽤 괜찮던데."
       },
       {
        "spk": "Jake",
        "en": "The coffee was fine, but it was too noisy and expensive.",
        "ko": "더 커피 워즈 파인, 벗 잇 워즈 투 노이지 앤 익스펜시브.",
        "mean": "커피는 괜찮았는데, 너무 시끄럽고 비쌌어."
       },
       {
        "spk": "Mia",
        "en": "I see what you mean. It was crowded when I went too.",
        "ko": "아이 시 왓 츄 민. 잇 워즈 크라우디드 웬 아이 웬 투.",
        "mean": "무슨 말인지 알겠어. 나도 갔을 때 사람이 많았어."
       },
       {
        "spk": "Jake",
        "en": "What about the bakery next door? I heard it's much better.",
        "ko": "와라바웃 더 베이커리 넥스트 도어? 아이 허드 잇츠 머치 베터.",
        "mean": "옆집 빵집은 어때? 훨씬 낫다고 들었어."
       },
       {
        "spk": "Mia",
        "en": "Good idea. I'm in the mood for something sweet after lunch.",
        "ko": "굿 아이디어. 아임 인 더 무드 펄 썸씽 스윗 애프터 런치.",
        "mean": "좋은 생각이야. 점심 먹고 달콤한 게 땡기네."
       },
       {
        "spk": "Jake",
        "en": "Great. My treat this time!",
        "ko": "그레잇. 마이 트릿 디스 타임!",
        "mean": "좋아. 이번엔 내가 살게!"
       }
      ]
     },
     "chunks": [
      {
       "id": "d-d5-1",
       "chunk": "Honestly, I didn't like it very much.",
       "chunkKo": "솔직히 별로 좋지 않았어요",
       "example": "Honestly, I didn't like it very much.",
       "exampleKo": "아너슬리, 아이 디든트 라이킷 베리 머치.",
       "exampleMean": "솔직히 별로 좋지 않았어요.",
       "tip": "강한 거절 대신 'not very much'로 부드럽게. Honestly는 '아너슬리'.",
       "audio": "audio/chunk-d-d5-1.mp3"
      },
      {
       "id": "d-d5-2",
       "chunk": "I see what you mean.",
       "chunkKo": "무슨 말인지 알겠어요",
       "example": "I see what you mean. It was crowded when I went too.",
       "exampleKo": "아이 시 왓 츄 민. 잇 워즈 크라우디드 웬 아이 웬 투.",
       "exampleMean": "무슨 말인지 알겠어요. 나도 갔을 때 사람이 많았어요.",
       "tip": "반대 의견을 말하기 전에 이 문장으로 상대를 인정해 주면 부드러워져요. what you는 '왓 츄'.",
       "audio": "audio/chunk-d-d5-2.mp3"
      },
      {
       "id": "d-d5-3",
       "chunk": "It was too ~.",
       "chunkKo": "너무 ~했어요",
       "example": "It was too noisy and expensive.",
       "exampleKo": "잇 워즈 투 노이지 앤 익스펜시브.",
       "exampleMean": "너무 시끄럽고 비쌌어요.",
       "tip": "too는 '너무(부정적)'. very(매우)와 헷갈리지 마세요.",
       "audio": "audio/chunk-d-d5-3.mp3"
      },
      {
       "id": "d-d5-4",
       "chunk": "I'm in the mood for ~.",
       "chunkKo": "~가 땡겨요",
       "example": "I'm in the mood for something sweet after lunch.",
       "exampleKo": "아임 인 더 무드 펄 썸씽 스윗 애프터 런치.",
       "exampleMean": "점심 먹고 달콤한 게 땡겨요.",
       "tip": "먹고 싶거나 하고 싶은 기분을 말할 때 'in the mood for + 명사'. 'I'm craving ~'도 같아요.",
       "audio": "audio/chunk-d-d5-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-d-d5-1",
       "situation": "친구와 어젯밤 본 영화 이야기",
       "q": "Did you like the movie we watched last night?",
       "qKo": "디쥬 라이크 더 무비 위 워치드 래스 나잇?",
       "qMean": "어젯밤에 같이 본 영화 좋았어?",
       "qAudio": "audio/rp-d-d5-1-q.mp3",
       "a": "Honestly, I didn't like it very much. It was too long and a bit boring. What about you? Did you like it?",
       "aKo": "아너슬리, 아이 디든트 라이킷 잇 베리 머치. 잇 워즈 투 롱 앤 어 빗 보링. 와라바웃 유? 디쥬 라이킷 잇?",
       "aMean": "솔직히 별로 좋아하지 않았어. 너무 길고 좀 지루했어. 너는? 좋았어?",
       "aAudio": "audio/rp-d-d5-1-a.mp3",
       "tip": "의견을 말할 땐 'Honestly, ...'로 시작하고, 'too + 형용사'로 이유를 붙여요. 마지막에 'What about you?'로 상대 의견을 물으면 대화가 이어져요."
      }
     ],
     "quiz": [
      {
       "id": "qz-d-d5-1",
       "type": "blank",
       "prompt": "‘솔직히 별로 좋지 않았어요.’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "Honestly, I didn't like it very ___.",
       "options": [
        "more",
        "many",
        "lot",
        "much"
       ],
       "answer": "much",
       "explain": "I didn't like it very much. ‘별로 좋지 않았어요’. not과 very much가 만나 ‘별로’를 만들고, 긍정문에서는 ‘매우’가 돼요. many는 셀 수 있는 명사 앞에, lot은 a lot of 형태로 써요."
      },
      {
       "id": "qz-d-d5-2",
       "type": "order",
       "prompt": "‘달콤한 게 땡겨요.’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "I'm",
        "in",
        "the",
        "mood",
        "for",
        "something",
        "sweet."
       ],
       "explain": "I'm in the mood for ~ ‘~가 땡겨요’. for 뒤에는 원하는 것을 붙여요. something을 꾸미는 형용사 sweet은 something 뒤에 와요(something sweet)."
      }
     ]
    },
    {
     "day": 6,
     "title": "쇼핑·교환·환불",
     "keywords": "옷 쇼핑 · 사이즈 · 교환·환불 (try on · return)",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 직접 영어로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — Can I try on ~?"
     ],
     "shadow": {
      "id": "shadow-daily-d6",
      "title": "옷가게에서 재킷 사기",
      "subtitle": "입어 보고 사이즈·가격·반품 확인까지 — try on · bigger size · how does it fit · return",
      "audio": "audio/shadow-daily-d6.mp3",
      "speakers": [
       {
        "name": "Mia",
        "voice": "Kore",
        "desc": "여성 · 단단하고 또렷한 목소리"
       },
       {
        "name": "Jake",
        "voice": "Achird",
        "desc": "남성 · 친근한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Mia",
        "en": "Excuse me, can I try on this jacket?",
        "ko": "엑스큐즈 미, 캔 아이 트라이 온 디스 재킷?",
        "mean": "실례합니다, 이 재킷 입어 봐도 돼요?"
       },
       {
        "spk": "Jake",
        "en": "Sure. The fitting rooms are over there.",
        "ko": "슈어. 더 피팅 룸즈 아 오버 데어.",
        "mean": "네. 탈의실은 저쪽이에요."
       },
       {
        "spk": "Mia",
        "en": "Thanks. Hmm, do you have this in a bigger size?",
        "ko": "땡스. 흠, 두 유 해브 디스 인 어 비거 사이즈?",
        "mean": "감사합니다. 흠, 이거 더 큰 사이즈 있나요?"
       },
       {
        "spk": "Jake",
        "en": "Let me check. Here's one size larger. How does it fit?",
        "ko": "렛 미 체크. 히어즈 원 사이즈 라저. 하우 더즈 잇 핏?",
        "mean": "확인해 볼게요. 한 치수 큰 거 여기 있어요. 잘 맞아요?"
       },
       {
        "spk": "Mia",
        "en": "It fits well. How much is it?",
        "ko": "잇 핏츠 웰. 하우 머치 이즈 잇?",
        "mean": "잘 맞네요. 얼마예요?"
       },
       {
        "spk": "Jake",
        "en": "It's forty-nine dollars. It's twenty percent off today.",
        "ko": "잇츠 포티나인 달러즈. 잇츠 트웨니 펄센트 오프 투데이.",
        "mean": "49달러예요. 오늘 20% 할인이에요."
       },
       {
        "spk": "Mia",
        "en": "Okay, I'll take it. Can I return it if it doesn't work?",
        "ko": "오케이, 아일 테익 잇. 캔 아이 리턴 잇 이프 잇 더즌트 웍?",
        "mean": "할게요. 안 맞으면 반품할 수 있나요?"
       },
       {
        "spk": "Jake",
        "en": "Yes, with the receipt within thirty days.",
        "ko": "예스, 위드 더 리시트 위씬 써리 데이즈.",
        "mean": "네, 영수증 지참하고 30일 이내에요."
       }
      ]
     },
     "chunks": [
      {
       "id": "d-d6-1",
       "chunk": "Can I try on ~?",
       "chunkKo": "~ 입어/써 봐도 돼요?",
       "example": "Can I try on this jacket?",
       "exampleKo": "캔 아이 트라이 온 디스 재킷?",
       "exampleMean": "이 재킷 입어 봐도 돼요?",
       "tip": "옷도 신발도 try on. 'Can I try it on?'이면 충분해요.",
       "audio": "audio/chunk-d-d6-1.mp3"
      },
      {
       "id": "d-d6-2",
       "chunk": "Do you have this in ~?",
       "chunkKo": "이거 ~로 있나요?",
       "example": "Do you have this in a bigger size?",
       "exampleKo": "두 유 해브 디스 인 어 비거 사이즈?",
       "exampleMean": "이거 더 큰 사이즈로 있나요?",
       "tip": "비교급 bigger / smaller를 써요. 'in blue'처럼 색을 넣어도 돼요.",
       "audio": "audio/chunk-d-d6-2.mp3"
      },
      {
       "id": "d-d6-3",
       "chunk": "How does it fit?",
       "chunkKo": "잘 맞아요?",
       "example": "How does it fit?",
       "exampleKo": "하우 더즈 잇 핏?",
       "exampleMean": "잘 맞아요?",
       "tip": "입어 본 소감은 'It fits well.' 또는 'It's too tight.'로 말해요.",
       "audio": "audio/chunk-d-d6-3.mp3"
      },
      {
       "id": "d-d6-4",
       "chunk": "Can I return it if ~?",
       "chunkKo": "~면 반품할 수 있나요?",
       "example": "Can I return it if it doesn't work?",
       "exampleKo": "캔 아이 리턴 잇 이프 잇 더즌트 웍?",
       "exampleMean": "안 맞으면 반품할 수 있나요?",
       "tip": "환불·교환 여부는 살 때 미리 확인하세요. exchange는 교환이에요.",
       "audio": "audio/chunk-d-d6-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-d-d6-1",
       "situation": "온라인 주문한 옷을 매장에서 교환하기",
       "q": "Hi, how can I help you?",
       "qKo": "하이, 하우 캔 아이 헬프 유?",
       "qMean": "안녕하세요, 무엇을 도와드릴까요?",
       "qAudio": "audio/rp-d-d6-1-q.mp3",
       "a": "Hi, I bought this shirt online, but it's too small. Can I exchange it for a bigger size?",
       "aKo": "하이, 아이 봇 디스 셔츠 온라인, 벗 잇츠 투 스몰. 캔 아이 익스체인지 잇 펄 어 비거 사이즈?",
       "aMean": "안녕하세요, 이 셔츠를 온라인으로 샀는데 너무 작아요. 더 큰 사이즈로 교환할 수 있나요?",
       "aAudio": "audio/rp-d-d6-1-a.mp3",
       "tip": "교환은 'exchange it for + 새 물건'. 'It's too small'처럼 이유를 한마디 붙이면 바로 처리돼요. 영수증이 있으면 'Here's my receipt.'도 준비하세요."
      }
     ],
     "quiz": [
      {
       "id": "qz-d-d6-1",
       "type": "blank",
       "prompt": "‘이거 더 큰 사이즈로 있나요?’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "Do you have this ___ a bigger size?",
       "options": [
        "on",
        "in",
        "at",
        "of"
       ],
       "answer": "in",
       "explain": "Do you have this in ~? ‘이거 ~로 있나요?’. 색·사이즈·재질을 말할 때는 전치사 in을 써요(in a bigger size, in black). on·at·of는 이 표현에 어울리지 않아요."
      },
      {
       "id": "qz-d-d6-2",
       "type": "order",
       "prompt": "‘이 재킷 입어 봐도 돼요?’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "Can",
        "I",
        "try",
        "on",
        "this",
        "jacket?"
       ],
       "explain": "Can I try on ~? ‘~ 입어/써 봐도 돼요?’. try on은 ‘입어 보다’라는 구동사로 붙여 쓰고, Can I 뒤에는 동사원형이 와요."
      }
     ]
    },
    {
     "day": 7,
     "title": "약속 변경·사과·괜찮아",
     "keywords": "약속 취소 · 사과 · 대안 날짜 (can't make it)",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 직접 영어로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — How about ~ instead?"
     ],
     "shadow": {
      "id": "shadow-daily-d7",
      "title": "오늘 약속 못 갈 때",
      "subtitle": "미안함을 전하고 대안 날짜 잡기 — can't make it · another time · instead · make it up",
      "audio": "audio/shadow-daily-d7.mp3",
      "speakers": [
       {
        "name": "Mia",
        "voice": "Kore",
        "desc": "여성 · 단단하고 또렷한 목소리"
       },
       {
        "name": "Jake",
        "voice": "Achird",
        "desc": "남성 · 친근한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Mia",
        "en": "Hey Jake, I'm so sorry, but I can't make it today.",
        "ko": "헤이 제이크, 아임 쏘 쏘리, 벗 아이 캔트 메이킷 투데이.",
        "mean": "제이크, 정말 미안한데 오늘 못 나가겠어."
       },
       {
        "spk": "Jake",
        "en": "Oh no, what happened? Are you okay?",
        "ko": "오 노, 왓 해프닝드? 아 유 오케이?",
        "mean": "어이쿠, 무슨 일이야? 괜찮아?"
       },
       {
        "spk": "Mia",
        "en": "I have to work late. My boss asked me to finish a report by tonight.",
        "ko": "아이 해브 투 웍 레이트. 마이 보스 애스크트 미 투 피니시 어 리포트 바이 투나잇.",
        "mean": "야근을 해야 해. 상사가 보고서를 오늘 밤까지 끝내라고 했어."
       },
       {
        "spk": "Jake",
        "en": "That's too bad, but don't worry about it. Let's do it another time.",
        "ko": "댓츠 투 배드, 벗 돈트 워리 어바웃 잇. 레츠 두 잇 어나더 타임.",
        "mean": "아쉽다, 하지만 걱정하지 마. 다음에 하자."
       },
       {
        "spk": "Mia",
        "en": "Thanks for understanding. How about this Saturday instead?",
        "ko": "땡스 펄 언더스탠딩. 하우 어바웃 디스 새터데이 인스테드?",
        "mean": "이해해 줘서 고마워. 대신 이번 토요일 어때?"
       },
       {
        "spk": "Jake",
        "en": "Saturday works for me. Just text me when you're done.",
        "ko": "새터데이 웍스 펄 미. 저스트 텍스트 미 웬 유어 던.",
        "mean": "토요일 좋아. 끝나면 문자해."
       },
       {
        "spk": "Mia",
        "en": "Will do. Again, I'm really sorry. I'll make it up to you.",
        "ko": "윌 두. 어겐, 아임 리얼리 쏘리. 아일 메이킷 업 투 유.",
        "mean": "그럴게. 다시 한번 정말 미안해. 다음에 꼭 갚을게."
       }
      ]
     },
     "chunks": [
      {
       "id": "d-d7-1",
       "chunk": "I'm so sorry, but I can't make it.",
       "chunkKo": "정말 미안한데 못 가겠어요",
       "example": "I'm so sorry, but I can't make it today.",
       "exampleKo": "아임 쏘 쏘리, 벗 아이 캔트 메이킷 투데이.",
       "exampleMean": "정말 미안한데 오늘 못 가겠어요.",
       "tip": "make it은 '약속에 가다/시간을 맞추다'. 약속 취소의 첫 문장이에요.",
       "audio": "audio/chunk-d-d7-1.mp3"
      },
      {
       "id": "d-d7-2",
       "chunk": "Let's do it another time.",
       "chunkKo": "다음에 하자",
       "example": "Don't worry. Let's do it another time.",
       "exampleKo": "돈트 워리. 레츠 두 잇 어나더 타임.",
       "exampleMean": "걱정 마. 다음에 하자.",
       "tip": "상대를 안심시킬 때 이 한마디. 'some other time'도 같아요.",
       "audio": "audio/chunk-d-d7-2.mp3"
      },
      {
       "id": "d-d7-3",
       "chunk": "How about ~ instead?",
       "chunkKo": "대신 ~ 어때요?",
       "example": "How about this Saturday instead?",
       "exampleKo": "하우 어바웃 디스 새터데이 인스테드?",
       "exampleMean": "대신 이번 토요일 어때요?",
       "tip": "취소만 하지 말고 instead로 대안 날짜를 붙이면 신뢰가 남아요.",
       "audio": "audio/chunk-d-d7-3.mp3"
      },
      {
       "id": "d-d7-4",
       "chunk": "I'll make it up to you.",
       "chunkKo": "다음에 꼭 갚을게요",
       "example": "I'm really sorry. I'll make it up to you.",
       "exampleKo": "아임 리얼리 쏘리. 아일 메이킷 업 투 유.",
       "exampleMean": "정말 미안해. 다음에 꼭 갚을게.",
       "tip": "약속을 깼을 때 미안함을 표현하는 말. make it up to는 '메이킷 업 투'로 이어져요.",
       "audio": "audio/chunk-d-d7-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-d-d7-1",
       "situation": "약속 당일에 친구에게 변경 연락하기",
       "q": "Hey, are you still coming at seven?",
       "qKo": "헤이, 아 유 스틸 커밍 앳 세븐?",
       "qMean": "어이, 아직 7시에 오는 거지?",
       "qAudio": "audio/rp-d-d7-1-q.mp3",
       "a": "I'm so sorry, but I can't make it today. Something came up at work. How about tomorrow instead? I'll make it up to you.",
       "aKo": "아임 쏘 쏘리, 벗 아이 캔트 메이킷 투데이. 썸씽 케임 업 앳 웍. 하우 어바웃 투마로우 인스테드? 아일 메이킷 업 투 유.",
       "aMean": "정말 미안한데 오늘 못 가겠어. 일이 생겼어. 대신 내일 어때? 다음에 꼭 갚을게.",
       "aAudio": "audio/rp-d-d7-1-a.mp3",
       "tip": "취소할 땐 '미안함 → 이유 한 줄 → 대안 → 보상 한마디' 순서로. 'Something came up.'은 '일이 생겼어'라는 가장 흔한 이유예요."
      }
     ],
     "quiz": [
      {
       "id": "qz-d-d7-1",
       "type": "blank",
       "prompt": "‘정말 미안한데 오늘 못 가겠어요.’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "I'm so sorry, but I can't ___ it today.",
       "options": [
        "take",
        "do",
        "make",
        "get"
       ],
       "answer": "make",
       "explain": "can't make it은 ‘(약속에) 못 가겠어요’라는 고정 표현이에요. do·take·get it은 이 뜻으로 쓰지 않아요. ‘오늘’은 문장 끝에 today."
      },
      {
       "id": "qz-d-d7-2",
       "type": "order",
       "prompt": "‘대신 이번 토요일 어때요?’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "How",
        "about",
        "this",
        "Saturday",
        "instead?"
       ],
       "explain": "How about ~? ‘~ 어때요?’에 instead(대신)를 끝에 붙여 ‘대신 이번 토요일 어때요?’가 돼요. How about 뒤에는 명사나 동명사가 와요."
      }
     ]
    }
   ]
  },
  {
   "id": "travel",
   "num": "03",
   "name": "여행",
   "en": "Travel",
   "tag": "공항·입국 · 호텔 · 식당 · 길 묻기",
   "desc": "공항에서 호텔, 식당, 길 찾기까지 여행지에서 바로 쓰는 문장을 익혀요.",
   "days": [
    {
     "day": 1,
     "title": "호텔 체크인, 그리고 길 묻기",
     "keywords": "호텔 체크인 · 요청 · 식당 추천 · 길 안내",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 6개 예문 소리 내어 읽기",
      "롤플레이 2개에 직접 영어로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — 호텔 체크인·길 묻기 표현"
     ],
     "shadow": {
      "id": "shadow-travel",
      "title": "호텔 체크인, 그리고 길 묻기",
      "subtitle": "호텔 프런트에서 — 체크인 · 요청 · 식당 추천 · 길 안내",
      "audio": "audio/shadow-travel.mp3",
      "speakers": [
       {
        "name": "Jenny",
        "voice": "Kore",
        "desc": "여성 · 단단하고 또렷한 목소리"
       },
       {
        "name": "Daniel",
        "voice": "Charon",
        "desc": "남성 · 차분한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Daniel",
        "en": "Good evening! Welcome to the Harbor Hotel. How can I help you?",
        "ko": "굿 이브닝! 웰컴 투 더 하버 호텔. 하우 캐나이 헬프 유?",
        "mean": "안녕하세요! 하버 호텔에 오신 걸 환영합니다. 무엇을 도와드릴까요?"
       },
       {
        "spk": "Jenny",
        "en": "Hi, I have a reservation under the name Kim. I'd like to check in.",
        "ko": "하이, 아이 해버 레저베이션 언더 더 네임 킴. 아드 라이크 투 체크 인.",
        "mean": "안녕하세요, 김이라는 이름으로 예약했어요. 체크인하고 싶습니다."
       },
       {
        "spk": "Daniel",
        "en": "Welcome, Ms. Kim. May I see your passport, please?",
        "ko": "웰컴, 미즈 킴. 메이 아이 시 유어 패스포트, 플리즈?",
        "mean": "환영합니다, 김 선생님. 여권 좀 보여 주시겠어요?"
       },
       {
        "spk": "Jenny",
        "en": "Here you are. Is breakfast included?",
        "ko": "히어 유 아. 이즈 브렉퍼스트 인클루디드?",
        "mean": "여기 있습니다. 조식도 포함인가요?"
       },
       {
        "spk": "Daniel",
        "en": "Yes, it's from seven to ten on the second floor. Here's your key card.",
        "ko": "예스, 잇스 프럼 세븐 투 텐 온 더 세컨드 플로어. 히어즈 유어 키 카드.",
        "mean": "네, 2층에서 7시부터 10시까지입니다. 여기 키 카드 있습니다."
       },
       {
        "spk": "Jenny",
        "en": "Great. Also, could you recommend a good restaurant nearby?",
        "ko": "그레잇. 올소, 쿠쥬 레커멘더 굿 레스토랑 니어바이?",
        "mean": "좋아요. 그리고 근처에 괜찮은 식당 좀 추천해 주시겠어요?"
       },
       {
        "spk": "Daniel",
        "en": "Sure. There's a great seafood place just around the corner.",
        "ko": "슈어. 데어저 그레잇 씨푸드 플레이스 저스트 어라운드 더 코너.",
        "mean": "물론이죠. 모퉁이만 돌면 훌륭한 해산물 집이 있어요."
       },
       {
        "spk": "Jenny",
        "en": "Perfect. And how do I get to the subway station from here?",
        "ko": "퍼펙트. 앤 하우 두 아이 겟투 더 서브웨이 스테이션 프럼 히어?",
        "mean": "완벽해요. 여기서 지하철역까지는 어떻게 가요?"
       },
       {
        "spk": "Daniel",
        "en": "Just go out the front door and turn left. It's about five minutes on foot.",
        "ko": "저스트 고 아웃 더 프런트 도어 앤 턴 레프트. 잇츠 어바웃 파이브 미닛슨 풋.",
        "mean": "정문으로 나가서 왼쪽으로 도세요. 걸어서 5분쯤 걸려요."
       },
       {
        "spk": "Jenny",
        "en": "Thank you so much. You've been very helpful.",
        "ko": "땡큐 쏘 머치. 유브 빈 베리 헬프풀.",
        "mean": "정말 감사합니다. 많은 도움이 됐어요."
       }
      ]
     },
     "chunks": [
      {
       "id": "t1",
       "chunk": "I have a reservation under ~",
       "chunkKo": "~ 이름으로 예약했어요",
       "example": "Hi, I have a reservation under the name Kim.",
       "exampleKo": "하이, 아이 해버 레저베이션 언더 더 네임 킴.",
       "exampleMean": "안녕하세요, 김이라는 이름으로 예약했어요.",
       "tip": "호텔·식당 체크인에서 이름만 바꿔 말하면 돼요.",
       "audio": "audio/chunk-t1.mp3"
      },
      {
       "id": "t2",
       "chunk": "Could you recommend a good ~?",
       "chunkKo": "괜찮은 ~ 추천해 주시겠어요?",
       "example": "Could you recommend a good local restaurant?",
       "exampleKo": "쿠쥬 레커멘더 굿 로컬 레스토랑?",
       "exampleMean": "현지에서 괜찮은 식당 좀 추천해 주시겠어요?",
       "tip": "recommend a는 '레커멘더'로 이어져 들려요.",
       "audio": "audio/chunk-t2.mp3"
      },
      {
       "id": "t3",
       "chunk": "How do I get to ~?",
       "chunkKo": "~에는 어떻게 가요?",
       "example": "Excuse me, how do I get to the airport?",
       "exampleKo": "엑스큐즈 미, 하우 두 아이 겟투 디 에어포트?",
       "exampleMean": "실례합니다, 공항에는 어떻게 가요?",
       "tip": "get to는 '겟투'. 길을 물을 때 첫 문장으로 좋아요.",
       "audio": "audio/chunk-t3.mp3"
      },
      {
       "id": "t4",
       "chunk": "Is ~ included?",
       "chunkKo": "~도 포함인가요?",
       "example": "Is breakfast included in the price?",
       "exampleKo": "이즈 브렉퍼스트 인클루디드 인 더 프라이스?",
       "exampleMean": "가격에 조식도 포함인가요?",
       "tip": "호텔·투어에서 추가 요금 여부를 확인할 때 써요.",
       "audio": "audio/chunk-t4.mp3"
      },
      {
       "id": "t5",
       "chunk": "Could I get the check, please?",
       "chunkKo": "계산서 주시겠어요?",
       "example": "Everything was delicious. Could I get the check, please?",
       "exampleKo": "에브리씽 워즈 딜리셔스. 쿠다이 겟 더 체크, 플리즈?",
       "exampleMean": "다 맛있었어요. 계산서 주시겠어요?",
       "tip": "미국은 check, 영국은 bill이에요. 'Can I pay by card?'도 함께 외워 두세요.",
       "audio": "audio/chunk-t5.mp3"
      },
      {
       "id": "t6",
       "chunk": "Where can I find ~?",
       "chunkKo": "~은 어디에 있나요?",
       "example": "Where can I find the baggage claim?",
       "exampleKo": "웨어 캔 아이 파인드 더 배기지 클레임?",
       "exampleMean": "수하물 찾는 곳은 어디에 있나요?",
       "tip": "공항·역에서 무엇이든 위치를 물을 때 바로 쓸 수 있어요.",
       "audio": "audio/chunk-t6.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-t1",
       "situation": "호텔 체크인 — 늦은 체크아웃 요청",
       "q": "How many nights are you staying?",
       "qKo": "하우 매니 나잇츠 아 유 스테잉?",
       "qMean": "며칠 묵으실 건가요?",
       "qAudio": "audio/rp-t1-q.mp3",
       "a": "Three nights. I'd like a late checkout on Sunday, if possible.",
       "aKo": "쓰리 나잇츠. 아드 라이크 어 레잇 체크아웃 온 선데이, 이프 파서블.",
       "aMean": "3박이에요. 가능하면 일요일에 늦게 체크아웃하고 싶어요.",
       "aAudio": "audio/rp-t1-a.mp3",
       "tip": "'I'd like + 명사, if possible.'는 호텔에서 어떤 요청이든 부드럽게 만들어 줘요. 'Is late checkout available?'도 좋아요."
      },
      {
       "id": "rp-t2",
       "situation": "식당에서 계산하기",
       "q": "Is everything okay with your meal?",
       "qKo": "이즈 에브리씽 오케이 위드 유어 밀?",
       "qMean": "음식은 괜찮으신가요?",
       "qAudio": "audio/rp-t2-q.mp3",
       "a": "Yes, it's delicious. Could I get the check, please? Can I pay by card?",
       "aKo": "예스, 잇츠 딜리셔스. 쿠다이 겟 더 체크, 플리즈? 캔 아이 페이 바이 카드?",
       "aMean": "네, 맛있어요. 계산서 주시겠어요? 카드로 계산할 수 있나요?",
       "aAudio": "audio/rp-t2-a.mp3",
       "tip": "칭찬 한마디('It's delicious.') 뒤에 계산 부탁을 붙이면 자연스러워요. check(미국) = bill(영국)."
      }
     ],
     "quiz": [
      {
       "id": "qz-t-d1-1",
       "type": "blank",
       "prompt": "‘김이라는 이름으로 예약했어요.’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "Hi, I have a reservation ___ the name Kim.",
       "options": [
        "under",
        "on",
        "in",
        "at"
       ],
       "answer": "under",
       "explain": "I have a reservation under ~ ‘~ 이름으로 예약했어요’. 예약자 이름을 댈 때는 전치사 under를 써요. on·in·at은 이름·예약 표현에 맞지 않아요."
      },
      {
       "id": "qz-t-d1-2",
       "type": "order",
       "prompt": "‘현지에서 괜찮은 식당 좀 추천해 주시겠어요?’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "Could",
        "you",
        "recommend",
        "a",
        "good",
        "local",
        "restaurant?"
       ],
       "explain": "Could you recommend a good ~? ‘괜찮은 ~ 추천해 주시겠어요?’. Could you 뒤에는 동사원형 recommend, good·local은 명사 restaurant 앞에 차례로 붙여요."
      }
     ]
    },
    {
     "day": 2,
     "title": "공항 체크인·수하물·탑승구",
     "keywords": "공항 체크인 · 수하물 · 탑승구 (window seat · to go)",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 직접 영어로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — I'd like a window seat"
     ],
     "shadow": {
      "id": "shadow-travel-d2",
      "title": "공항 카운터에서 체크인",
      "subtitle": "항공사 카운터에서 — 좌석 · 짐 부치기 · 탑승구 · 보안검색",
      "audio": "audio/shadow-travel-d2.mp3",
      "speakers": [
       {
        "name": "Jenny",
        "voice": "Kore",
        "desc": "여성 · 단단하고 또렷한 목소리"
       },
       {
        "name": "Daniel",
        "voice": "Charon",
        "desc": "남성 · 차분한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Daniel",
        "en": "Good morning. May I see your passport and ticket, please?",
        "ko": "굿 모닝. 메이 아이 시 유어 패스포트 앤 티켓, 플리즈?",
        "mean": "안녕하세요. 여권과 항공권 좀 보여 주시겠어요?"
       },
       {
        "spk": "Jenny",
        "en": "Here you are. I'd like a window seat, please.",
        "ko": "히어 유 아. 아드 라이크 어 윈도우 시트, 플리즈.",
        "mean": "여기 있습니다. 창가 좌석으로 부탁해요."
       },
       {
        "spk": "Daniel",
        "en": "Sure. Are you checking any bags today?",
        "ko": "슈어. 아 유 체킹 애니 백스 투데이?",
        "mean": "네. 부칠 짐이 있으신가요?"
       },
       {
        "spk": "Jenny",
        "en": "Yes, just this one. Is it under the weight limit?",
        "ko": "예스, 저스트 디스 원. 이즈 잇 언더 더 웨이트 리밋?",
        "mean": "네, 이거 하나요. 무게 제한 안 넘나요?"
       },
       {
        "spk": "Daniel",
        "en": "It's fine. Your boarding pass. Boarding starts at nine at gate B12.",
        "ko": "잇츠 파인. 유어 보딩 패스. 보딩 스타츠 앳 나인 앳 게이트 비 트웰브.",
        "mean": "괜찮습니다. 탑승권 여기요. 9시에 B12 게이트에서 탑승 시작합니다."
       },
       {
        "spk": "Jenny",
        "en": "Thank you. How long does the security check take?",
        "ko": "땡큐. 하우 롱 더즈 더 시큐리티 체크 테익?",
        "mean": "감사합니다. 보안검색은 얼마나 걸려요?"
       },
       {
        "spk": "Daniel",
        "en": "About fifteen minutes. Please go to security now.",
        "ko": "어바웃 피프틴 미닛츠. 플리즈 고 투 시큐리티 나우.",
        "mean": "15분쯤 걸려요. 지금 보안검색대로 가세요."
       },
       {
        "spk": "Jenny",
        "en": "Got it. Thank you for your help!",
        "ko": "갓 잇. 땡큐 펄 유어 헬프!",
        "mean": "알겠습니다. 도와주셔서 감사해요!"
       }
      ]
     },
     "chunks": [
      {
       "id": "t-d2-1",
       "chunk": "I'd like a ~ seat, please.",
       "chunkKo": "~ 좌석으로 부탁해요",
       "example": "I'd like a window seat, please.",
       "exampleKo": "아드 라이크 어 윈도우 시트, 플리즈.",
       "exampleMean": "창가 좌석으로 부탁해요.",
       "tip": "window seat / aisle seat(통로). aisle은 '아일'로 발음해요.",
       "audio": "audio/chunk-t-d2-1.mp3"
      },
      {
       "id": "t-d2-2",
       "chunk": "Are you checking any bags?",
       "chunkKo": "부칠 짐이 있으세요?",
       "example": "Are you checking any bags today?",
       "exampleKo": "아 유 체킹 애니 백스 투데이?",
       "exampleMean": "오늘 부칠 짐이 있으세요?",
       "tip": "짐을 부치다 = check a bag. carry-on은 '기내 반입'이에요.",
       "audio": "audio/chunk-t-d2-2.mp3"
      },
      {
       "id": "t-d2-3",
       "chunk": "Is it under the ~?",
       "chunkKo": "~ 안 넘나요?",
       "example": "Is it under the weight limit?",
       "exampleKo": "이즈 잇 언더 더 웨이트 리밋?",
       "exampleMean": "무게 제한 안 넘나요?",
       "tip": "under는 '이하'. weight limit은 '웨이트 리밋'으로 이어져요.",
       "audio": "audio/chunk-t-d2-3.mp3"
      },
      {
       "id": "t-d2-4",
       "chunk": "How long does ~ take?",
       "chunkKo": "~는 얼마나 걸려요?",
       "example": "How long does the security check take?",
       "exampleKo": "하우 롱 더즈 더 시큐리티 체크 테익?",
       "exampleMean": "보안검색은 얼마나 걸려요?",
       "tip": "항상 그런 일에는 does ~ take. boarding pass는 탑승권이에요.",
       "audio": "audio/chunk-t-d2-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-t-d2-1",
       "situation": "공항 카운터에서 초과 수하물 문의",
       "q": "Your bag is a little over the limit. Did you pack it yourself?",
       "qKo": "유어 백 이즈 어 리를 오버 더 리밋. 디쥬 팩 잇 유어셀프?",
       "qMean": "가방이 제한을 조금 넘었네요. 직접 짐을 싸셨나요?",
       "qAudio": "audio/rp-t-d2-1-q.mp3",
       "a": "Yes, I packed it myself. I'm sorry, how much is the extra fee? Can I move some things to my carry-on?",
       "aKo": "예스, 아이 팩트 잇 마이셀프. 아임 쏘리, 하우 머치 이즈 디 엑스트라 피? 캔 아이 무브 썸 씽스 투 마이 캐리온?",
       "aMean": "네, 제가 쌌어요. 죄송한데 초과 요금은 얼마예요? 일부를 기내 가방으로 옮길 수 있나요?",
       "aAudio": "audio/rp-t-d2-1-a.mp3",
       "tip": "보안 질문에는 'Yes, I packed it myself.'로 짧게 답하고, 곧바로 'How much is ~?'로 요금을, 'Can I ~?'로 해결책을 물어요."
      }
     ],
     "quiz": [
      {
       "id": "qz-t-d2-1",
       "type": "blank",
       "prompt": "‘창가 좌석으로 부탁해요.’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "I'd like a window ___, please.",
       "options": [
        "place",
        "room",
        "spot",
        "seat"
       ],
       "answer": "seat",
       "explain": "공항·기차 좌석은 seat(창가 좌석 window seat, 통로 좌석 aisle seat). room은 ‘방’, spot은 ‘자리/장소’, place는 ‘장소’라서 좌석 종류를 말할 때는 seat가 맞아요."
      },
      {
       "id": "qz-t-d2-2",
       "type": "order",
       "prompt": "‘보안검색은 얼마나 걸려요?’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "How",
        "long",
        "does",
        "the",
        "security",
        "check",
        "take?"
       ],
       "explain": "How long does ~ take? ‘~는 얼마나 걸려요?’. 주어 the security check가 3인칭 단수라서 does를 쓰고, 뒤의 동사 take는 원형 그대로 둬요(does took/takes 아님!)."
      }
     ]
    },
    {
     "day": 3,
     "title": "입국 심사·공항에서 시내로",
     "keywords": "입국 심사 · 목적·숙소 말하기 · 교통 (purpose of your visit)",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 직접 영어로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — 입국 심사 답변 표현"
     ],
     "shadow": {
      "id": "shadow-travel-d3",
      "title": "입국 심사대에서",
      "subtitle": "여행 목적·숙소·체류 기간 — purpose of your visit · staying · first time",
      "audio": "audio/shadow-travel-d3.mp3",
      "speakers": [
       {
        "name": "Jenny",
        "voice": "Kore",
        "desc": "여성 · 단단하고 또렷한 목소리"
       },
       {
        "name": "Daniel",
        "voice": "Charon",
        "desc": "남성 · 차분한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Daniel",
        "en": "Passport, please. What's the purpose of your visit?",
        "ko": "패스포트, 플리즈. 왓츠 더 퍼포즈 어브 유어 비짓?",
        "mean": "여권 주세요. 방문 목적이 무엇인가요?"
       },
       {
        "spk": "Jenny",
        "en": "I'm here on vacation. I'll stay for ten days.",
        "ko": "아임 히어 온 베이케이션. 아일 스테이 펄 텐 데이즈.",
        "mean": "휴가로 왔어요. 10일 묵을 거예요."
       },
       {
        "spk": "Daniel",
        "en": "Where will you be staying?",
        "ko": "웨어 윌 유 비 스테잉?",
        "mean": "어디에 머무르실 건가요?"
       },
       {
        "spk": "Jenny",
        "en": "At the Harbor Hotel in the city center. Here's my booking confirmation.",
        "ko": "앳 더 하버 호텔 인 더 시티 센터. 히어즈 마이 부킹 컌퍼메이션.",
        "mean": "시내 중심의 하버 호텔이요. 예약 확인서 여기 있습니다."
       },
       {
        "spk": "Daniel",
        "en": "Thank you. Is this your first time in the country?",
        "ko": "땡큐. 이즈 디스 유어 펄스트 타임 인 더 컨트리?",
        "mean": "감사합니다. 이 나라에 처음 오셨나요?"
       },
       {
        "spk": "Jenny",
        "en": "Yes, it's my first visit. I'm really excited.",
        "ko": "예스, 잇츠 마이 펄스트 비짓. 아임 리얼리 익사이티드.",
        "mean": "네, 첫 방문이에요. 정말 설레요."
       },
       {
        "spk": "Daniel",
        "en": "Enjoy your stay. Your luggage is at carousel three.",
        "ko": "엔조이 유어 스테이. 유어 러기지 이즈 앳 캐러셀 쓰리.",
        "mean": "즐거운 시간 보내세요. 짐은 3번 수하물 찾는 곳에 있습니다."
       },
       {
        "spk": "Jenny",
        "en": "Thank you very much!",
        "ko": "땡큐 베리 머치!",
        "mean": "정말 감사합니다!"
       }
      ]
     },
     "chunks": [
      {
       "id": "t-d3-1",
       "chunk": "What's the purpose of your visit?",
       "chunkKo": "방문 목적이 무엇인가요?",
       "example": "What's the purpose of your visit? ... I'm here on vacation.",
       "exampleKo": "왓츠 더 퍼포즈 어브 유어 비짓? ... 아임 히어 온 베이케이션.",
       "exampleMean": "방문 목적이 무엇인가요? ... 휴가로 왔어요.",
       "tip": "입국 심사 단골 질문. 'I'm here on vacation / on business / to study'로 답해요.",
       "audio": "audio/chunk-t-d3-1.mp3"
      },
      {
       "id": "t-d3-2",
       "chunk": "Where will you be staying?",
       "chunkKo": "어디에 머무르실 건가요?",
       "example": "Where will you be staying? ... At the Harbor Hotel.",
       "exampleKo": "웨어 윌 유 비 스테잉? ... 앳 더 하버 호텔.",
       "exampleMean": "어디에 머무르실 건가요? ... 하버 호텔이요.",
       "tip": "답은 'At + 호텔 이름' 또는 'With my friend'로 짧게. 예약 확인서를 같이 보여 주면 좋아요.",
       "audio": "audio/chunk-t-d3-2.mp3"
      },
      {
       "id": "t-d3-3",
       "chunk": "Is this your first time in ~?",
       "chunkKo": "~에 처음 오셨나요?",
       "example": "Is this your first time in the country?",
       "exampleKo": "이즈 디스 유어 펄스트 타임 인 더 컨트리?",
       "exampleMean": "이 나라에 처음 오셨나요?",
       "tip": "first time in은 '펄스타임 인'처럼 이어져요. 'Yes, it's my first visit.'로 답해요.",
       "audio": "audio/chunk-t-d3-3.mp3"
      },
      {
       "id": "t-d3-4",
       "chunk": "Your luggage is at ~",
       "chunkKo": "짐은 ~에 있어요",
       "example": "Your luggage is at carousel three.",
       "exampleKo": "유어 러기지 이즈 앳 캐러셀 쓰리.",
       "exampleMean": "짐은 3번 수하물 찾는 곳에 있어요.",
       "tip": "carousel은 짐 찾는 회전 벨트. baggage claim과 같은 곳이에요.",
       "audio": "audio/chunk-t-d3-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-t-d3-1",
       "situation": "공항에서 시내로 가는 방법 묻기",
       "q": "You look lost. Do you need help?",
       "qKo": "유 룩 로스트. 두 유 니드 헬프?",
       "qMean": "길을 잃으신 것 같네요. 도와드릴까요?",
       "qAudio": "audio/rp-t-d3-1-q.mp3",
       "a": "Yes, please. What's the best way to get to the city center? Should I take a taxi or the train?",
       "aKo": "예스, 플리즈. 왓츠 더 베스트 웨이 투 겟투 더 시티 센터? 슈드 아이 테익 어 택시 오어 더 트레인?",
       "aMean": "네, 도와주세요. 시내 중심까지 가는 가장 좋은 방법이 뭐예요? 택시를 타야 하나요, 기차를 타야 하나요?",
       "aAudio": "audio/rp-t-d3-1-a.mp3",
       "tip": "'What's the best way to get to ~?'로 길을 묻고 'Should I take A or B?'로 선택지를 비교하면 바로 원하는 답을 얻어요."
      }
     ],
     "quiz": [
      {
       "id": "qz-t-d3-1",
       "type": "blank",
       "prompt": "‘방문 목적이 무엇인가요?’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "What's the purpose ___ your visit?",
       "options": [
        "for",
        "of",
        "to",
        "in"
       ],
       "answer": "of",
       "explain": "What's the purpose of your visit? ‘방문 목적이 무엇인가요?’. purpose와 대상 명사(visit)를 이어 줄 때는 of를 써요. for·to·in은 이 고정 표현에 맞지 않아요."
      },
      {
       "id": "qz-t-d3-2",
       "type": "order",
       "prompt": "‘휴가로 왔어요.’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "I'm",
        "here",
        "on",
        "vacation."
       ],
       "explain": "I'm here on vacation. ‘휴가로 왔어요’(입국 심사 답변). ‘휴가/출장 중’은 on vacation / on business처럼 on 뒤에 관사 없이 활동명을 붙여요."
      }
     ]
    },
    {
     "day": 4,
     "title": "식당에서 주문·추천·알레르기",
     "keywords": "메뉴 추천 · 알레르기 · 맛 표현 (allergic to · without)",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 직접 영어로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — I'm allergic to ~ / without ~"
     ],
     "shadow": {
      "id": "shadow-travel-d4",
      "title": "현지 식당에서 저녁 식사",
      "subtitle": "오늘의 특선·알레르기·주문까지 — today's special · allergic to · without · extra",
      "audio": "audio/shadow-travel-d4.mp3",
      "speakers": [
       {
        "name": "Jenny",
        "voice": "Kore",
        "desc": "여성 · 단단하고 또렷한 목소리"
       },
       {
        "name": "Daniel",
        "voice": "Charon",
        "desc": "남성 · 차분한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Daniel",
        "en": "Good evening! Are you ready to order?",
        "ko": "굿 이브닝! 아 유 레디 투 오더?",
        "mean": "안녕하세요! 주문하시겠어요?"
       },
       {
        "spk": "Jenny",
        "en": "Could you give us a few more minutes? And what's today's special?",
        "ko": "쿠쥬 기브 어스 어 퓨 모어 미닛츠? 앤 왓츠 투데이즈 스페셜?",
        "mean": "몇 분만 더 주시겠어요? 그리고 오늘의 특선 메뉴가 뭐예요?"
       },
       {
        "spk": "Daniel",
        "en": "Today's special is seafood pasta with garlic bread.",
        "ko": "투데이즈 스페셜 이즈 씨푸드 파스타 위드 갈릭 브레드.",
        "mean": "오늘의 특선은 마늘빵이 곁들여진 해산물 파스타예요."
       },
       {
        "spk": "Jenny",
        "en": "That sounds delicious, but I'm allergic to shrimp.",
        "ko": "댓 사운즈 딜리셔스, 벗 아임 얼러직 투 슈림프.",
        "mean": "맛있겠네요, 그런데 저는 새우 알레르기가 있어요."
       },
       {
        "spk": "Daniel",
        "en": "No problem. We can make it without shrimp.",
        "ko": "노 프라블럼. 위 캔 메이킷 위다웃 슈림프.",
        "mean": "괜찮습니다. 새우를 빼고 만들어 드릴게요."
       },
       {
        "spk": "Jenny",
        "en": "Perfect. I'll have that, and a glass of sparkling water.",
        "ko": "퍼펙트. 아일 해브 댓, 앤 어 글래스 어브 스파클링 워터.",
        "mean": "완벽해요. 그걸로 할게요, 그리고 탄산수 한 잔이요."
       },
       {
        "spk": "Daniel",
        "en": "Would you like anything to start?",
        "ko": "우쥬 라이크 애니씽 투 스타트?",
        "mean": "앞메뉴로 뭐 드릴까요?"
       },
       {
        "spk": "Jenny",
        "en": "Just the bread, please. And could we get some extra napkins?",
        "ko": "저스트 더 브레드, 플리즈. 앤 쿠드 위 겟 썸 엑스트라 냅킨스?",
        "mean": "빵만 주세요. 그리고 냅킨 좀 더 주시겠어요?"
       }
      ]
     },
     "chunks": [
      {
       "id": "t-d4-1",
       "chunk": "What's today's special?",
       "chunkKo": "오늘의 특선 메뉴가 뭐예요?",
       "example": "What's today's special?",
       "exampleKo": "왓츠 투데이즈 스페셜?",
       "exampleMean": "오늘의 특선이 뭐예요?",
       "tip": "메뉴판에 없는 추천 메뉴를 물을 때 'What do you recommend?'와 함께 써요.",
       "audio": "audio/chunk-t-d4-1.mp3"
      },
      {
       "id": "t-d4-2",
       "chunk": "I'm allergic to ~.",
       "chunkKo": "~에 알레르기가 있어요",
       "example": "I'm allergic to shrimp.",
       "exampleKo": "아임 얼러직 투 슈림프.",
       "exampleMean": "새우 알레르기가 있어요.",
       "tip": "allergic to는 '얼러직 투'. 반드시 '~가 들어갔는지' 확인하는 습관을 들이세요.",
       "audio": "audio/chunk-t-d4-2.mp3"
      },
      {
       "id": "t-d4-3",
       "chunk": "We can make it without ~.",
       "chunkKo": "~ 빼고 만들 수 있어요",
       "example": "We can make it without shrimp.",
       "exampleKo": "위 캔 메이킷 위다웃 슈림프.",
       "exampleMean": "새우 빼고 만들어 드릴게요.",
       "tip": "without은 '~ 없이'. 'without cheese / without pork'처럼 재료만 바꾸면 돼요.",
       "audio": "audio/chunk-t-d4-3.mp3"
      },
      {
       "id": "t-d4-4",
       "chunk": "Could we get some extra ~?",
       "chunkKo": "~ 좀 더 주시겠어요?",
       "example": "Could we get some extra napkins?",
       "exampleKo": "쿠드 위 겟 썸 엑스트라 냅킨스?",
       "exampleMean": "냅킨 좀 더 주시겠어요?",
       "tip": "extra는 '더/추가로'. water, sauce, napkins… 무엇이든 붙이면 돼요.",
       "audio": "audio/chunk-t-d4-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-t-d4-1",
       "situation": "식당에서 추천 요청 & 주문",
       "q": "Hi, are you ready to order or do you have any questions?",
       "qKo": "하이, 아 유 레디 투 오더 오어 두 유 해브 애니 퀘스천스?",
       "qMean": "안녕하세요, 주문하시겠어요, 아니면 궁금한 점 있으세요?",
       "qAudio": "audio/rp-t-d4-1-q.mp3",
       "a": "Could you recommend a local dish? I don't eat pork, so something without pork would be great.",
       "aKo": "쿠쥬 레커멘드 어 로컬 디시? 아이 돈트 잇 포크, 쏘 썸씽 위다웃 포크 우드 비 그레잇.",
       "aMean": "현지 음식 좀 추천해 주시겠어요? 돼지고기를 안 먹어서 돼지고기 없는 게 좋아요.",
       "aAudio": "audio/rp-t-d4-1-a.mp3",
       "tip": "못 먹는 재료가 있으면 'I don't eat ~, so something without ~ would be great.'로 먼저 말해 두세요. 'so'로 이유를 이으면 훨씬 자연스러워요."
      }
     ],
     "quiz": [
      {
       "id": "qz-t-d4-1",
       "type": "blank",
       "prompt": "‘새우 알레르기가 있어요.’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "I'm allergic ___ shrimp.",
       "options": [
        "for",
        "of",
        "to",
        "with"
       ],
       "answer": "to",
       "explain": "be allergic to ~ ‘~에 알레르기가 있어요’. allergic 뒤에는 항상 전치사 to를 고정으로 붙여요."
      },
      {
       "id": "qz-t-d4-2",
       "type": "order",
       "prompt": "‘새우 빼고 만들어 드릴게요.’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "We",
        "can",
        "make",
        "it",
        "without",
        "shrimp."
       ],
       "explain": "We can make it without ~ ‘~ 빼고 만들 수 있어요’. without(~ 없이)은 전치사라서 뒤에 명사 shrimp가 그대로 와요. can 뒤에는 동사원형 make."
      }
     ]
    },
    {
     "day": 5,
     "title": "관광지 입장권·투어 예약",
     "keywords": "입장권 · 투어 예약 · 할인 (book a spot · discount)",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 직접 영어로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — Is there a discount for ~?"
     ],
     "shadow": {
      "id": "shadow-travel-d5",
      "title": "박물관 매표소와 시티 투어",
      "subtitle": "티켓 사고 투어 예약까지 — how many tickets · book a spot · discount · I'll book",
      "audio": "audio/shadow-travel-d5.mp3",
      "speakers": [
       {
        "name": "Jenny",
        "voice": "Kore",
        "desc": "여성 · 단단하고 또렷한 목소리"
       },
       {
        "name": "Daniel",
        "voice": "Charon",
        "desc": "남성 · 차분한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Daniel",
        "en": "Hello! Welcome to the City Museum. How many tickets would you like?",
        "ko": "헬로! 웰컴 투 더 씨티 뮤지엄. 하우 매니 티켓츠 우드 유 라이크?",
        "mean": "안녕하세요! 시티 뮤지엄에 오신 것을 환영합니다. 티켓 몇 장 드릴까요?"
       },
       {
        "spk": "Jenny",
        "en": "Two adults, please. Is there an audio guide in Korean?",
        "ko": "투 애덜츠, 플리즈. 이즈 데어 언 오디오 가이드 인 코리안?",
        "mean": "성인 두 장이요. 한국어 오디오 가이드도 있나요?"
       },
       {
        "spk": "Daniel",
        "en": "Yes, it's three dollars each. Are you visiting any other places?",
        "ko": "예스, 잇츠 쓰리 달러즈 이치. 아 유 비지팅 애니 아더 플레이시즈?",
        "mean": "네, 개당 3달러예요. 다른 곳도 방문하실 건가요?"
       },
       {
        "spk": "Jenny",
        "en": "We want to join the city tour tomorrow. Do we need to book a spot?",
        "ko": "위 원투 조인 더 씨티 투어 투마로우. 두 위 니드 투 북 어 스팟?",
        "mean": "내일 시티 투어에 참여하고 싶어요. 자리를 예약해야 하나요?"
       },
       {
        "spk": "Daniel",
        "en": "Yes, the morning tour is almost full. You should book online.",
        "ko": "예스, 더 모닝 투어 이즈 올모스트 풀. 유 슈드 북 온라인.",
        "mean": "네, 오전 투어는 거의 다 찼어요. 온라인으로 예약하세요."
       },
       {
        "spk": "Jenny",
        "en": "I see. Is there a discount for students?",
        "ko": "아이 시. 이즈 데어 어 디스카운트 펄 스튜던츠?",
        "mean": "그렇군요. 학생 할인도 있나요?"
       },
       {
        "spk": "Daniel",
        "en": "Yes, with a valid student ID it's ten percent off.",
        "ko": "예스, 위드 어 밸리드 스튜던트 아이디 잇츠 텐 펄센트 오프.",
        "mean": "네, 유효한 학생증이 있으면 10% 할인돼요."
       },
       {
        "spk": "Jenny",
        "en": "Great. I'll book two tickets for the morning tour now.",
        "ko": "그레잇. 아일 북 투 티켓츠 펄 더 모닝 투어 나우.",
        "mean": "좋아요. 지금 오전 투어 두 장 예약할게요."
       }
      ]
     },
     "chunks": [
      {
       "id": "t-d5-1",
       "chunk": "How many tickets would you like?",
       "chunkKo": "티켓 몇 장 드릴까요?",
       "example": "How many tickets would you like? ... Two adults, please.",
       "exampleKo": "하우 매니 티켓츠 우드 유 라이크? ... 투 애덜츠, 플리즈.",
       "exampleMean": "티켓 몇 장 드릴까요? ... 성인 두 장이요.",
       "tip": "인원은 adult / child / student. 'Two adults and one child, please.'로 한 번에 말해요.",
       "audio": "audio/chunk-t-d5-1.mp3"
      },
      {
       "id": "t-d5-2",
       "chunk": "Do we need to book ~?",
       "chunkKo": "~ 예약해야 하나요?",
       "example": "Do we need to book a spot?",
       "exampleKo": "두 위 니드 투 북 어 스팟?",
       "exampleMean": "자리를 예약해야 하나요?",
       "tip": "book은 '예약하다'. spot은 '자리'. 'Do I need to book in advance?'(미리 예약)도 좋아요.",
       "audio": "audio/chunk-t-d5-2.mp3"
      },
      {
       "id": "t-d5-3",
       "chunk": "Is there a discount for ~?",
       "chunkKo": "~ 할인 있나요?",
       "example": "Is there a discount for students?",
       "exampleKo": "이즈 데어 어 디스카운트 펄 스튜던츠?",
       "exampleMean": "학생 할인도 있나요?",
       "tip": "discount for + 대상. 'ten percent off'는 '10% 할인'이에요.",
       "audio": "audio/chunk-t-d5-3.mp3"
      },
      {
       "id": "t-d5-4",
       "chunk": "I'll book ~ for ~.",
       "chunkKo": "~을 ~로 예약할게요",
       "example": "I'll book two tickets for the morning tour.",
       "exampleKo": "아일 북 투 티켓츠 펄 더 모닝 투어.",
       "exampleMean": "오전 투어로 두 장 예약할게요.",
       "tip": "book + 무엇 + for + 어느 투어/시간. 예약 확정 문장이에요.",
       "audio": "audio/chunk-t-d5-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-t-d5-1",
       "situation": "투어 예약 시간 변경 문의",
       "q": "Thanks for calling Sunny Tours. What can I do for you?",
       "qKo": "땡스 펄 콜링 써니 투어스. 왓 캔 아이 두 펄 유?",
       "qMean": "써니 투어입니다. 무엇을 도와드릴까요?",
       "qAudio": "audio/rp-t-d5-1-q.mp3",
       "a": "Hi, I booked a city tour for tomorrow morning, but I'd like to change it to the afternoon. Is there a spot available?",
       "aKo": "하이, 아이 북트 어 씨티 투어 펄 투마로우 모닝, 벗 아드 라이크 투 체인지 잇투 디 애프터눈. 이즈 데어 어 스팟 어베일러블?",
       "aMean": "안녕하세요, 내일 오전 도시 투어를 예약했는데 오후로 바꾸고 싶어요. 자리 있나요?",
       "aAudio": "audio/rp-t-d5-1-a.mp3",
       "tip": "변경 요청은 'I booked ~, but I'd like to change it to ~.'로. 마지막에 'Is there a spot available?'로 가능 여부를 묻는 게 포인트예요."
      }
     ],
     "quiz": [
      {
       "id": "qz-t-d5-1",
       "type": "blank",
       "prompt": "‘학생 할인도 있나요?’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "Is there a discount ___ students?",
       "options": [
        "for",
        "to",
        "of",
        "on"
       ],
       "answer": "for",
       "explain": "Is there a discount for ~? ‘~ 할인 있나요?’. 할인을 받는 대상(사람)에는 for를 써요(for students, for kids)."
      },
      {
       "id": "qz-t-d5-2",
       "type": "order",
       "prompt": "‘자리를 예약해야 하나요?’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "Do",
        "we",
        "need",
        "to",
        "book",
        "a",
        "spot?"
       ],
       "explain": "Do we need to book ~? ‘~ 예약해야 하나요?’. need to 뒤에는 동사원형 book(예약하다)이 와요. ‘자리’는 spot이에요."
      }
     ]
    },
    {
     "day": 6,
     "title": "길 잃었을 때·도움 요청",
     "keywords": "길 잃음 · 약국·병원 · 증상 말하기 (I'm looking for)",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 직접 영어로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — I'm looking for ~"
     ],
     "shadow": {
      "id": "shadow-travel-d6",
      "title": "길을 잃고 약국을 찾다",
      "subtitle": "모르는 길에서 도움 요청 — I'm lost · looking for · what time · walking distance",
      "audio": "audio/shadow-travel-d6.mp3",
      "speakers": [
       {
        "name": "Jenny",
        "voice": "Kore",
        "desc": "여성 · 단단하고 또렷한 목소리"
       },
       {
        "name": "Daniel",
        "voice": "Charon",
        "desc": "남성 · 차분한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Jenny",
        "en": "Excuse me, I think I'm lost. Could you help me?",
        "ko": "엑스큐즈 미, 아이 씽크 아임 로스트. 쿠쥬 헬프 미?",
        "mean": "실례합니다, 길을 잃은 것 같아요. 도와주시겠어요?"
       },
       {
        "spk": "Daniel",
        "en": "Of course. Where are you trying to go?",
        "ko": "오브 코스. 웨어 아 유 트라잉 투 고?",
        "mean": "물론이죠. 어디로 가시려고요?"
       },
       {
        "spk": "Jenny",
        "en": "I'm looking for a pharmacy. I have a bad headache.",
        "ko": "아임 루킹 펄 어 파머시. 아이 해버 배드 헤드에익.",
        "mean": "약국을 찾고 있어요. 머리가 많이 아파서요."
       },
       {
        "spk": "Daniel",
        "en": "There's one right around the corner. Do you need a doctor too?",
        "ko": "데어즈 원 라잇 어라운드 더 코너. 두 유 니드 어 닥터 투?",
        "mean": "모퉁이만 돌면 하나 있어요. 의사도 필요하세요?"
       },
       {
        "spk": "Jenny",
        "en": "I hope not. Do you know what time it closes?",
        "ko": "아이 홉 낫. 두 유 노 왓 타임 잇 클로지즈?",
        "mean": "아니길 바라요. 몇 시에 문을 닫는지 아세요?"
       },
       {
        "spk": "Daniel",
        "en": "It closes at nine. It's next to the bank. You can't miss it.",
        "ko": "잇 클로지즈 앳 나인. 잇츠 넥스트 투 더 뱅크. 유 캔트 미스 잇.",
        "mean": "9시에 닫아요. 은행 옆에 있어요. 못 지나칠 수가 없어요."
       },
       {
        "spk": "Jenny",
        "en": "Thank you so much. Is it within walking distance?",
        "ko": "땡큐 쏘 머치. 이즈 잇 위씬 워킹 디스턴스?",
        "mean": "정말 감사합니다. 걸어갈 수 있는 거리인가요?"
       },
       {
        "spk": "Daniel",
        "en": "Yes, about three minutes. Feel better soon!",
        "ko": "예스, 어바웃 쓰리 미닛츠. 필 베터 순!",
        "mean": "네, 3분쯤이요. 빨리 나으세요!"
       }
      ]
     },
     "chunks": [
      {
       "id": "t-d6-1",
       "chunk": "I think I'm lost.",
       "chunkKo": "길을 잃은 것 같아요",
       "example": "Excuse me, I think I'm lost.",
       "exampleKo": "엑스큐즈 미, 아이 씽크 아임 로스트.",
       "exampleMean": "실례합니다, 길을 잃은 것 같아요.",
       "tip": "I think를 붙이면 훨씬 공손해져요. 이어서 'Could you help me?'를 붙이세요.",
       "audio": "audio/chunk-t-d6-1.mp3"
      },
      {
       "id": "t-d6-2",
       "chunk": "I'm looking for ~.",
       "chunkKo": "~를 찾고 있어요",
       "example": "I'm looking for a pharmacy.",
       "exampleKo": "아임 루킹 펄 어 파머시.",
       "exampleMean": "약국을 찾고 있어요.",
       "tip": "look for는 '찾다'. looking for는 '루킹 펄'로 이어져요.",
       "audio": "audio/chunk-t-d6-2.mp3"
      },
      {
       "id": "t-d6-3",
       "chunk": "Do you know what time ~?",
       "chunkKo": "~가 몇 시인지 아세요?",
       "example": "Do you know what time it closes?",
       "exampleKo": "두 유 노 왓 타임 잇 클로지즈?",
       "exampleMean": "몇 시에 문을 닫는지 아세요?",
       "tip": "what time 뒤에 평서문(it closes)을 그대로 넣어요.",
       "audio": "audio/chunk-t-d6-3.mp3"
      },
      {
       "id": "t-d6-4",
       "chunk": "It's within walking distance.",
       "chunkKo": "걸어갈 수 있는 거리예요",
       "example": "Is it within walking distance?",
       "exampleKo": "이즈 잇 위씬 워킹 디스턴스?",
       "exampleMean": "걸어갈 수 있는 거리인가요?",
       "tip": "대답은 'It's about ten minutes on foot.'으로 배워 두세요.",
       "audio": "audio/chunk-t-d6-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-t-d6-1",
       "situation": "여행 중 약국에서 증상 설명하기",
       "q": "Hi, how can I help you?",
       "qKo": "하이, 하우 캔 아이 헬프 유?",
       "qMean": "안녕하세요, 뭐 도와드릴까요?",
       "qAudio": "audio/rp-t-d6-1-q.mp3",
       "a": "I have a bad headache and a sore throat. Do you have something for that? I'm not allergic to anything.",
       "aKo": "아이 해버 배드 헤드에익 앤 어 소어 쓰로트. 두 유 해브 썸씽 펄 댓? 아임 낫 얼러직 투 애니씽.",
       "aMean": "머리가 많이 아프고 목이 따가워요. 그거에 먹는 약 있나요? 저는 알레르기가 없어요.",
       "aAudio": "audio/rp-t-d6-1-a.mp3",
       "tip": "증상은 'I have a + 증상'으로 말해요. headache(두통), sore throat(목 통증), fever(열). 'Do you have something for that?' 한마디로 약을 물어요."
      }
     ],
     "quiz": [
      {
       "id": "qz-t-d6-1",
       "type": "blank",
       "prompt": "‘실례합니다, 길을 잃은 것 같아요.’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "Excuse me, I think I ___ lost.",
       "options": [
        "do",
        "is",
        "are",
        "am"
       ],
       "answer": "am",
       "explain": "I think I'm lost. 주어가 I라서 be동사 am(I am = I'm)을 써요. is는 he/she/it, are는 you/we/they용이에요. lost는 ‘길을 잃은’ 상태를 나타내는 형용사예요."
      },
      {
       "id": "qz-t-d6-2",
       "type": "order",
       "prompt": "‘약국을 찾고 있어요.’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "I'm",
        "looking",
        "for",
        "a",
        "pharmacy."
       ],
       "explain": "I'm looking for ~ ‘~를 찾고 있어요’. 찾는 중이니 현재진행형(be + -ing) looking을 쓰고, 찾는 대상 앞에는 for를 붙여요."
      }
     ]
    },
    {
     "day": 7,
     "title": "체크아웃·면세·귀국",
     "keywords": "체크아웃 · 짐 보관 · 세금 환급 (hold my bags · leave for)",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 직접 영어로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — Could you hold my bags?"
     ],
     "shadow": {
      "id": "shadow-travel-d7",
      "title": "마지막 날, 호텔 체크아웃",
      "subtitle": "짐 보관·공항 출발 시간·세금 환급 — hold my bags · how early · refund · everything",
      "audio": "audio/shadow-travel-d7.mp3",
      "speakers": [
       {
        "name": "Jenny",
        "voice": "Kore",
        "desc": "여성 · 단단하고 또렷한 목소리"
       },
       {
        "name": "Daniel",
        "voice": "Charon",
        "desc": "남성 · 차분한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Daniel",
        "en": "Good morning! Checking out today?",
        "ko": "굿 모닝! 체킹 아웃 투데이?",
        "mean": "안녕하세요! 오늘 체크아웃하시나요?"
       },
       {
        "spk": "Jenny",
        "en": "Yes, I am. Could you hold my bags until this afternoon?",
        "ko": "예스, 아이 앰. 쿠쥬 홀드 마이 백스 언틸 디스 애프터눈?",
        "mean": "네. 오후까지 짐 좀 맡아 주시겠어요?"
       },
       {
        "spk": "Daniel",
        "en": "Sure, we can store them for free. What time is your flight?",
        "ko": "슈어, 위 캔 스토어 뎀 펄 프리. 왓 타임 이즈 유어 플라이트?",
        "mean": "네, 무료로 보관해 드려요. 비행기 몇 시예요?"
       },
       {
        "spk": "Jenny",
        "en": "At six thirty. How early should I leave for the airport?",
        "ko": "앳 식스 써리. 하우 얼리 슈드 아이 리브 펄 디 에어포트?",
        "mean": "6시 반이요. 공항으로 몇 시쯤 출발해야 하나요?"
       },
       {
        "spk": "Daniel",
        "en": "The traffic is heavy in the evening, so leave by four.",
        "ko": "더 트래픽 이즈 헤비 인 디 이브닝, 쏘 리브 바이 포.",
        "mean": "저녁에는 교통이 막혀서 4시까지는 출발하세요."
       },
       {
        "spk": "Jenny",
        "en": "Got it. Also, is tax refund available for tourists?",
        "ko": "갓 잇. 올소, 이즈 택스 리펀드 어베일러블 펄 투어리스트스?",
        "mean": "알겠습니다. 그리고 관광객 세금 환급도 되나요?"
       },
       {
        "spk": "Daniel",
        "en": "Yes, ask at the refund counter at the airport.",
        "ko": "예스, 애스크 앳 더 리펀드 카운터 앳 디 에어포트.",
        "mean": "네, 공항의 환급 창구에서 문의하세요."
       },
       {
        "spk": "Jenny",
        "en": "Thank you for everything. I had a wonderful stay!",
        "ko": "땡큐 펄 에브리씽. 아이 해드 어 원더풀 스테이!",
        "mean": "모든 것 감사했습니다. 정말 멋진 시간이었어요!"
       }
      ]
     },
     "chunks": [
      {
       "id": "t-d7-1",
       "chunk": "Could you hold my bags?",
       "chunkKo": "짐 좀 맡아 주시겠어요?",
       "example": "Could you hold my bags until this afternoon?",
       "exampleKo": "쿠쥬 홀드 마이 백스 언틸 디스 애프터눈?",
       "exampleMean": "오후까지 짐 좀 맡아 주시겠어요?",
       "tip": "hold는 '(짐을) 맡아 두다'. 'leave my bags'도 같은 뜻이에요.",
       "audio": "audio/chunk-t-d7-1.mp3"
      },
      {
       "id": "t-d7-2",
       "chunk": "How early should I leave for ~?",
       "chunkKo": "~로 몇 시쯤 출발해야 해요?",
       "example": "How early should I leave for the airport?",
       "exampleKo": "하우 얼리 슈드 아이 리브 펄 디 에어포트?",
       "exampleMean": "공항으로 몇 시쯤 출발해야 해요?",
       "tip": "leave for는 '~를 향해 출발하다'. 'leave by four'(4시까지 출발)와 구분해요.",
       "audio": "audio/chunk-t-d7-2.mp3"
      },
      {
       "id": "t-d7-3",
       "chunk": "Is ~ available for tourists?",
       "chunkKo": "관광객도 ~ 할 수 있나요?",
       "example": "Is tax refund available for tourists?",
       "exampleKo": "이즈 택스 리펀드 어베일러블 펄 투어리스트스?",
       "exampleMean": "관광객 세금 환급이 되나요?",
       "tip": "available은 '이용 가능한'. 'Is ~ available?'은 어디서나 통하는 만능 질문이에요.",
       "audio": "audio/chunk-t-d7-3.mp3"
      },
      {
       "id": "t-d7-4",
       "chunk": "Thank you for everything.",
       "chunkKo": "모든 것 감사합니다",
       "example": "Thank you for everything. I had a wonderful stay!",
       "exampleKo": "땡큐 펄 에브리씽. 아이 해드 어 원더풀 스테이!",
       "exampleMean": "모든 것 감사했습니다. 정말 멋진 시간이었어요!",
       "tip": "떠날 때 이 한마디면 호텔·식당 직원 모두 기뻐해요.",
       "audio": "audio/chunk-t-d7-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-t-d7-1",
       "situation": "호텔 체크아웃 & 공항 가는 택시 부탁",
       "q": "Good morning, how was your stay with us?",
       "qKo": "굿 모닝, 하우 워즈 유어 스테이 위드 어스?",
       "qMean": "안녕하세요, 저희와 함께하신 시간은 어떠셨나요?",
       "qAudio": "audio/rp-t-d7-1-q.mp3",
       "a": "It was wonderful, thank you. I'm checking out now. Could you call a taxi to the airport for me? My flight is at six thirty.",
       "aKo": "잇 워즈 원더풀, 땡큐. 아임 체킹 아웃 나우. 쿠쥬 콜 어 택시 투 디 에어포트 펄 미? 마이 플라이트 이즈 앳 식스 써리.",
       "aMean": "정말 좋았어요, 감사합니다. 지금 체크아웃할게요. 공항 가는 택시 좀 불러 주시겠어요? 비행기는 6시 반이에요.",
       "aAudio": "audio/rp-t-d7-1-a.mp3",
       "tip": "체크아웃은 'I'm checking out now.' → 부탁 'Could you ~?' → 핵심 정보 'My flight is at ~.' 순서로 말하면 훌륭해요. 'Could you call a taxi for me?'를 통째로 외워 두세요."
      }
     ],
     "quiz": [
      {
       "id": "qz-t-d7-1",
       "type": "blank",
       "prompt": "‘오후까지 짐 좀 맡아 주시겠어요?’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "Could you ___ my bags until this afternoon?",
       "options": [
        "make",
        "hold",
        "do",
        "give"
       ],
       "answer": "hold",
       "explain": "Could you hold my bags? ‘짐 좀 맡아 주시겠어요?’. 호텔에서 짐을 잠깐 맡아 달라고 할 때는 hold(~를 맡아 두다)를 써요. make·do·give는 ‘짐을 맡다’라는 뜻이 안 돼요."
      },
      {
       "id": "qz-t-d7-2",
       "type": "order",
       "prompt": "‘공항으로 몇 시쯤 출발해야 해요?’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "How",
        "early",
        "should",
        "I",
        "leave",
        "for",
        "the",
        "airport?"
       ],
       "explain": "How early should I leave for ~? ‘~로 몇 시쯤 출발해야 해요?’. How early(얼마나 일찍) + should I + 동사원형 leave, ‘~로 (출발)’은 leave for."
      }
     ]
    }
   ]
  },
  {
   "id": "business",
   "num": "04",
   "name": "비즈니스",
   "en": "Business",
   "tag": "일정 조율(CET/KST) · 회의록 · BLUF 보고",
   "desc": "타임존을 넘나드는 일정 조율부터 팔로업, 결론 먼저 보고(BLUF)까지 일잘러의 문장을 익혀요.",
   "days": [
    {
     "day": 1,
     "title": "마일스톤 일정 변경과 일정 조율",
     "keywords": "일정 변경 · CET·KST · 회의록 · 액션 아이템",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 6개 예문 소리 내어 읽기",
      "롤플레이 1개에 '결론 → 액션 → 대안' 3단 공식으로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — push back · reschedule"
     ],
     "shadow": {
      "id": "shadow-business",
      "title": "마일스톤 일정 변경",
      "subtitle": "PM–PO 통화 — 브뤼셀 고객사 마일스톤 리뷰 일정 변경",
      "audio": "audio/shadow-business.mp3",
      "speakers": [
       {
        "name": "PM",
        "voice": "프로젝트 매니저"
       },
       {
        "name": "PO",
        "voice": "프로젝트 오피서 · 정호"
       }
      ],
      "lines": [
       {
        "spk": "PM",
        "en": "Morning Jungho. Quick heads-up, the Brussels client wants to move the milestone review to Thursday.",
        "ko": "모닝 정호. 퀵 헤즈업, 더 브러셀즈 클라이언트 원츠 투 무브 더 마일스톤 리뷰 투 써스데이.",
        "mean": "좋은 아침이에요 정호님. 미리 말씀드리면, 브뤼셀 고객사가 마일스톤 리뷰를 목요일로 옮기고 싶어 해요."
       },
       {
        "spk": "PO",
        "en": "Got it. Let me check with the dev team first, and I'll confirm the new slot by noon.",
        "ko": "가릿. 렛미 첵 윋 더 데브 팀 펄스트, 앤 아일 컨펌 더 뉴 슬랏 바이 눈.",
        "mean": "알겠습니다. 개발팀에 먼저 확인해 보고, 정오까지 새 일정 확정해서 알려드릴게요."
       },
       {
        "spk": "PM",
        "en": "Thanks. Just flag early if anything looks tight on their side.",
        "ko": "땡스. 저스트 플래그 얼리 이프 애니띵 룩스 타이트 온 댈 사이드.",
        "mean": "고마워요. 개발팀 쪽에서 뭔가 빠듯해 보이면 미리 알려 주세요."
       },
       {
        "spk": "PO",
        "en": "Will do. Everything else is on track, so I'll keep you posted.",
        "ko": "윌 두. 에브리띵 엘스 이즈 온 트랙, 쏘 아일 키뷰 포스티드.",
        "mean": "그러겠습니다. 나머지는 다 일정대로 가고 있으니, 계속 상황 공유드릴게요."
       }
      ]
     },
     "chunks": [
      {
       "id": "p1",
       "cat": "schedule",
       "chunk": "push (something) back by 30 minutes",
       "chunkPron": "푸쉬 썸띵 백 바이 써리 미닛츠",
       "chunkKo": "일정을 30분 뒤로 미루다",
       "example": "Can we push the client call back by 30 minutes?",
       "exampleKo": "캔 위 푸쉬 더 클라이언트 콜 백 바이 써리 미닛츠?",
       "exampleMean": "고객사 통화를 30분 뒤로 미룰 수 있을까요?",
       "tip": "push + 대상 + back by + 시간. 일정을 뒤로 밀 때 가장 많이 쓰는 표현이에요. 전치사 by를 꼭 붙여요.",
       "audio": "audio/p1.mp3"
      },
      {
       "id": "p2",
       "cat": "schedule",
       "chunk": "reschedule it to ~",
       "chunkPron": "리스케줄 잇 투 ~ (리스케줄릿 투)",
       "chunkKo": "~로 일정을 다시 잡다",
       "example": "We need to reschedule it to 3 PM tomorrow.",
       "exampleKo": "위 니드 투 리스케줄릿 투 쓰리 피엠 투마로우.",
       "exampleMean": "내일 오후 3시로 일정을 다시 잡아야 해요.",
       "tip": "reschedule + it + to + 새 시간. 연음으로 '리스케줄릿 투'처럼 들려요.",
       "audio": "audio/p2.mp3"
      },
      {
       "id": "p3",
       "cat": "schedule",
       "chunk": "Does that work for you?",
       "chunkPron": "더즈 댓 워크 포 유? (더잿 워크 포유?)",
       "chunkKo": "그 시간 괜찮으신가요?",
       "example": "Let's meet at 2 PM CET. Does that work for you?",
       "exampleKo": "렛츠 미랫 투 피엠 씨이티. 더잿 워크 포유?",
       "exampleMean": "중부유럽시간 오후 2시에 뵙죠. 그 시간 괜찮으신가요?",
       "tip": "시간을 제안한 뒤 'Does that work for you?'로 상대의 확인을 받아요. work for + 사람.",
       "audio": "audio/p3.mp3"
      },
      {
       "id": "p4",
       "cat": "schedule",
       "chunk": "by + 마감 시간 (until 아님)",
       "chunkPron": "바이 + 마감 시간",
       "chunkKo": "~까지 (제출·완료 기한)",
       "example": "I'll send you the updated file by 3 PM today.",
       "exampleKo": "아일 센쥬 디 업데이티드 파일 바이 쓰리 피엠 투데이.",
       "exampleMean": "오늘 오후 3시까지 수정된 파일을 보내드릴게요.",
       "tip": "완료·제출 기한은 by, 계속 이어지는 동작은 until이에요. 'by 3 PM' = 늦어도 3시까지.",
       "audio": "audio/p4.mp3"
      },
      {
       "id": "p5",
       "cat": "meeting",
       "chunk": "meeting notes / minutes",
       "chunkPron": "미링 노츠 / 미닛츠",
       "chunkKo": "회의록",
       "example": "I'll share the meeting notes right after the call.",
       "exampleKo": "아일 쉐어 더 미링 노츠 라잇 애프터 더 콜.",
       "exampleMean": "통화 끝나자마자 회의록 바로 공유드릴게요.",
       "tip": "회의록은 meeting notes 또는 minutes. 통화 직후 바로 공유하는 게 일잘러의 기본이에요.",
       "audio": "audio/p5.mp3"
      },
      {
       "id": "p6",
       "cat": "meeting",
       "chunk": "action items",
       "chunkPron": "액션 아이럼즈",
       "chunkKo": "회의 후 각자 실행할 할 일",
       "example": "Let's quickly review today's action items.",
       "exampleKo": "렛츠 퀴클리 리뷰 투데이즈 액션 아이럼즈.",
       "exampleMean": "오늘 회의에서 나온 할 일들 빠르게 점검하죠.",
       "tip": "action items는 '누가 무엇을 언제까지'까지 정리한 실행 항목이에요. 회의록에 꼭 포함!",
       "audio": "audio/p6.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "r1",
       "day": 1,
       "situation": "오늘 고객사 콜 일정 조율 (CET ↔ KST)",
       "q": "Hey Jungho, good morning! Quick question — are we still good for the 2 PM CET client call today, or do we need to reschedule it?",
       "qKo": "헤이 정호, 굿 모닝! 퀵 퀘스천 — 아 위 스틸 굿 포 더 투 피엠 씨이티 클라이언트 콜 투데이, 오어 두 위 니드 투 리스케줄릿?",
       "qMean": "정호님 좋은 아침이에요! 잠깐만요 — 오늘 오후 2시(CET) 고객사 통화 예정대로 진행하나요, 아니면 일정을 다시 잡아야 할까요?",
       "qAudio": "audio/r1_q.mp3",
       "a": "Yes, we're all set for the 2 PM CET call, deck and link are ready. / We need to move it to 3 PM CET due to an urgent issue. I've checked the team's calendar, so does 3 PM CET work for you?",
       "aKo": "예스, 위어롤 셋 포 더 투 피엠 씨이티 콜, 덱 앤 링크 아 레디. / 위 니드 투 무빗 투 쓰리 피엠 씨이티 듀 투 언 어전트 이슈. 아이브 첵트 더 팀즈 캘린더, 소 더즈 쓰리 피엠 씨이티 워크 포 유?",
       "aMean": "네, 2시(CET) 통화 준비 다 됐습니다(자료와 링크 완료). / 급한 이슈가 생겨 3시(CET)로 옮겨야 합니다. 팀 캘린더는 이미 확인해 뒀는데, 3시(CET) 괜찮으실까요?",
       "aAudio": "audio/r1_a.mp3",
       "tip": "일정 조율은 '가능/불가 결론 → 새 시간 제안 → 확인 질문' 순서로. CET와 KST를 함께 적어 주면(겨울 기준 CET = KST − 8시간) 오해가 없어요.",
       "formula": [
        "결론 먼저(BLUF) — 'Yes, we're all set for the 2 PM CET call.' / 'We need to move it to 3 PM CET due to an urgent issue.'",
        "다음 액션·확인 — 'I've checked the team's calendar, so does 3 PM CET work for you?'",
        "대안·근거 — 'deck and link are ready'로 준비 완료를 알리고, CET 시각을 함께 병기"
       ]
      }
     ],
     "quiz": [
      {
       "id": "qz-b-d1-1",
       "type": "blank",
       "prompt": "‘고객사 통화를 30분 뒤로 미룰 수 있을까요?’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "Can we ___ the client call back by 30 minutes?",
       "options": [
        "push",
        "take",
        "bring",
        "hold"
       ],
       "answer": "push",
       "explain": "push (something) back by ~ ‘~을 ~ 뒤로 미루다’. 일정을 뒤로 밀 때는 push + 대상 + back을 써요. take·bring·hold는 뒤에 back이 와도 ‘미루다’라는 뜻이 되지 않아요."
      },
      {
       "id": "qz-b-d1-2",
       "type": "order",
       "prompt": "‘내일 오후 3시로 일정을 다시 잡아야 해요.’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "We",
        "need",
        "to",
        "reschedule",
        "it",
        "to",
        "3",
        "PM",
        "tomorrow."
       ],
       "explain": "We need to reschedule it to ~. ‘~로 일정을 다시 잡아야 해요’. reschedule + it + to + 새 시간 순서예요. 3 PM tomorrow = 내일 오후 3시."
      }
     ]
    },
    {
     "day": 2,
     "title": "지연·블로커 보고와 대안 제시",
     "keywords": "블로커 · 워크어라운드 · ETA · 회의록 팔로업",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 6개 예문 소리 내어 읽기",
      "롤플레이 1개에 '결론 → 액션 → 대안' 3단 공식으로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — on track · follow up"
     ],
     "shadow": {
      "id": "shadow-business-d2",
      "title": "지연·블로커 보고 및 대안 제시",
      "subtitle": "PM–PO 통화 — API 블로커와 워크어라운드·ETA 보고",
      "audio": "audio/shadow-business-d2.mp3",
      "speakers": [
       {
        "name": "PM",
        "voice": "프로젝트 매니저"
       },
       {
        "name": "PO",
        "voice": "프로젝트 오피서 · 정호"
       }
      ],
      "lines": [
       {
        "spk": "PM",
        "en": "Hi Jungho. Are we still on track for the Brussels client demo on Friday at 3 PM CET?",
        "ko": "하이 정호. 아 위 스틸 온 트랙 포 더 브러셀즈 클라이언트 데모 온 프라이데이 앳 쓰리 피엠 씨이티?",
        "mean": "안녕하세요 정호님. 금요일 오후 3시(CET · 중부유럽 표준시) 브뤼셀 고객사 데모, 아직 일정대로 진행되고 있나요?"
       },
       {
        "spk": "PO",
        "en": "Heads-up, we hit a minor blocker on the API integration, so it might slip by one day.",
        "ko": "헤즈업, 위 히러 마이너 블라커 온 디 에이피아이 인테그레이션, 소 잇 마잇 슬립 바이 원 데이.",
        "mean": "미리 말씀드리면, API(응용프로그램 연동) 작업에서 작은 장애물(블로커)이 생겨서 하루 정도 밀릴 수도 있어요."
       },
       {
        "spk": "PM",
        "en": "Okay, what's our workaround so we don't miss the client window?",
        "ko": "오케이, 왓츠 아워 워크어라운드 소 위 돈트 미스 더 클라이언트 윈도우?",
        "mean": "알겠어요. 고객사 데모 시간대를 놓치지 않으려면 우회 대안(워크어라운드)이 뭐가 있을까요?"
       },
       {
        "spk": "PO",
        "en": "I'm syncing with the dev lead now, and I'll send an updated ETA by 5 PM CET.",
        "ko": "아임 싱킹 윋 더 데브 리드 나우, 앤 아일 센던 업데이티드 이티에이 바이 파이브 피엠 씨이티.",
        "mean": "지금 개발팀 리드와 맞춰 보고 있고, 오후 5시(CET · 중부유럽 표준시)까지 수정된 예상 완료 시점(ETA)을 보내드릴게요."
       }
      ]
     },
     "chunks": [
      {
       "id": "p7",
       "cat": "meeting",
       "chunk": "follow up on ~",
       "chunkPron": "팔로 업 온 ~ (팔로워번)",
       "chunkKo": "~에 대해 후속 확인하다",
       "example": "I'll follow up on that request with the dev team.",
       "exampleKo": "아일 팔로워번 댓 리퀘스트 윋 더 데브 팀.",
       "exampleMean": "그 요청 건은 개발팀에 후속 확인해 볼게요.",
       "tip": "follow up on + 이슈/요청, follow up with + 사람. 뒤에 담당자와 마감 시간을 붙이면 더 명확해요.",
       "audio": "audio/p7.mp3"
      },
      {
       "id": "p8",
       "cat": "meeting",
       "chunk": "just to clarify",
       "chunkPron": "저스트 투 클래러파이 (저스투 클래러파이)",
       "chunkKo": "확실히 짚고 넘어가자면",
       "example": "Just to clarify, is the deadline this Friday?",
       "exampleKo": "저스투 클래러파이, 이즈 더 데드라인 디스 프라이데이?",
       "exampleMean": "확실히 짚고 넘어가자면, 마감이 이번 주 금요일 맞나요?",
       "tip": "Just to confirm(~인지 확인차)과 비슷하지만 clarify는 '헷갈리는 내용을 명확히 짚을 때' 써요.",
       "audio": "audio/p8.mp3"
      },
      {
       "id": "p9",
       "cat": "status",
       "chunk": "Everything is on track.",
       "chunkPron": "에브리띵 이즈 온 트랙 (에브리띵즈 온 트랙)",
       "chunkKo": "모든 게 일정대로 순조롭습니다.",
       "example": "No blockers so far — everything is on track.",
       "exampleKo": "노 블라커즈 소 파 — 에브리띵즈 온 트랙.",
       "exampleMean": "지금까지 막히는 건 없고, 모든 게 순조롭습니다.",
       "tip": "on track은 '일정대로 가는 중'. No blockers so far를 앞에 붙이면 진행 상태 보고가 깔끔해져요.",
       "audio": "audio/p9.mp3"
      },
      {
       "id": "p10",
       "cat": "status",
       "chunk": "We're all set.",
       "chunkPron": "위어 올 셋 (위어롤 셋)",
       "chunkKo": "준비 다 됐습니다.",
       "example": "Slides and links are ready. We're all set for the call.",
       "exampleKo": "슬라이즈 앤 링크스 아 레디. 위어롤 셋 포 더 콜.",
       "exampleMean": "발표 자료랑 링크 다 준비됐고, 통화 들어갈 준비 끝났습니다.",
       "tip": "all set은 '준비 완료'. We're all set for + 일정/이벤트로 쓰면 자연스러워요.",
       "audio": "audio/p10.mp3"
      },
      {
       "id": "p11",
       "cat": "status",
       "chunk": "Something urgent came up.",
       "chunkPron": "썸띵 어전트 케이멉",
       "chunkKo": "급한 일이 생겼어요.",
       "example": "Sorry for the late notice, something urgent came up.",
       "exampleKo": "쏘리 포 더 레잇 노티스, 썸띵 어전트 케이멉.",
       "exampleMean": "늦게 알려드려 죄송한데, 급한 일이 생겼어요.",
       "tip": "일정을 급히 바꿀 때는 사과 한마디(Sorry for the late notice)와 함께 이유를 짧게 말해요.",
       "audio": "audio/p11.mp3"
      },
      {
       "id": "p12",
       "cat": "status",
       "chunk": "keep you posted",
       "chunkPron": "킵 유 포스티드 (키뷰 포스티드)",
       "chunkKo": "계속 진행 상황 공유드릴게요",
       "example": "I'm checking with them now and will keep you posted.",
       "exampleKo": "아임 체킹 윋 뎀 나우 앤 윌 키뷰 포스티드.",
       "exampleMean": "지금 그쪽이랑 확인 중이고, 계속 상황 공유드릴게요.",
       "tip": "keep + 사람 + posted = 계속 알려 주다. 업데이트가 늦어질 때 마무리 문장으로 써요.",
       "audio": "audio/p12.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "r2",
       "day": 2,
       "situation": "회의록·액션 아이템 공유와 개발팀 팔로업 (CET)",
       "q": "Thanks everyone! Jungho, could you share the meeting notes and action items with the team today? Also, please follow up on the server request with the dev team.",
       "qKo": "땡스 에브리원! 정호, 쿠쥬 쉐어 더 미링 노츠 앤 액션 아이럼즈 윋 더 팀 투데이? 올소, 플리즈 팔로워번 더 서버 리퀘스트 윋 더 데브 팀.",
       "qMean": "다들 수고했어요! 정호님, 오늘 팀에 회의록이랑 할 일 목록 공유해 줄 수 있나요? 그리고 개발팀에 서버 요청 건도 후속 확인 부탁해요.",
       "qAudio": "audio/r2_q.mp3",
       "a": "Will do. I'll share the meeting notes and action items by noon CET, and I'm checking with the dev team on the server request right now — I'll update you by 9 AM CET tomorrow.",
       "aKo": "윌 두. 아일 쉐어 더 미링 노츠 앤 액션 아이럼즈 바이 눈 씨이티, 앤 아임 체킹 윋 더 데브 팀 온 더 서버 리퀘스트 라잇 나우 — 아일 업데잇 유 바이 나인 에이엠 씨이티 투마로우.",
       "aMean": "네 진행하겠습니다. 벨기에 정오(한국 밤 8시)까지 회의록과 할 일을 공유드리고, 서버 요청 건은 지금 바로 개발팀에 확인 중이니 내일 오전 9시(CET)까지 결과 업데이트드리겠습니다.",
       "aAudio": "audio/r2_a.mp3",
       "tip": "회의록·팔로업 요청에는 '무엇을 언제까지'를 둘 다 답하세요. 아직 미확정이면 지금 확인 중(now)과 다음 업데이트 마감(by 9 AM CET)을 약속하면 됩니다.",
       "formula": [
        "결론 먼저(BLUF) — 'Will do. I'll share the meeting notes and action items by noon CET.'",
        "다음 액션·담당 — 'I'm checking with the dev team on the server request right now.'",
        "후속 마감 — 'I'll update you by 9 AM CET tomorrow.'"
       ]
      }
     ],
     "quiz": [
      {
       "id": "qz-b-d2-1",
       "type": "blank",
       "prompt": "‘모든 게 일정대로 순조롭습니다.’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "Everything is ___ track.",
       "options": [
        "on",
        "in",
        "at",
        "by"
       ],
       "answer": "on",
       "explain": "Everything is on track. ‘모든 게 일정대로 순조롭습니다’. on track은 ‘일정대로 가는 중’이라는 뜻이에요. in·at·by는 track과 함께 이 뜻으로 쓰지 않아요."
      },
      {
       "id": "qz-b-d2-2",
       "type": "order",
       "prompt": "‘그 요청 건은 개발팀에 후속 확인해 볼게요.’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "I'll",
        "follow",
        "up",
        "on",
        "that",
        "request",
        "with",
        "the",
        "dev",
        "team."
       ],
       "explain": "I'll follow up on ~ with ~. ‘~을 ~에게 후속 확인하다’. follow up on + 이슈/요청, follow up with + 사람이에요."
      }
     ]
    },
    {
     "day": 3,
     "title": "주간 진행 보고",
     "keywords": "주간 보고 · 진행률 · QA 시간대 (on track · percent done)",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 '결론 → 액션 → 대안' 3단 공식으로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — We're on track for ~"
     ],
     "shadow": {
      "id": "shadow-business-d3",
      "title": "주간 스테이터스 업데이트",
      "subtitle": "베타 진행률 보고 — percent done · on track · QA window · by then",
      "audio": "audio/shadow-business-d3.mp3",
      "speakers": [
       {
        "name": "Claire",
        "voice": "Aoede",
        "desc": "여성 · 밝고 가벼운 목소리"
       },
       {
        "name": "Ben",
        "voice": "Achird",
        "desc": "남성 · 친근한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Claire",
        "en": "Ben, can you give me a quick status update on the beta?",
        "ko": "벤, 캔 유 기브 미 어 퀵 스테이터스 업데이트 온 더 베타?",
        "mean": "벤, 베타 진행 상황 짧게 공유해 줄 수 있어요?"
       },
       {
        "spk": "Ben",
        "en": "Sure. Bottom line, we're about eighty percent done and on track for Friday.",
        "ko": "슈어. 바텀 라인, 위어 어바웃 에이티 펄센트 던 앤 온 트랙 펄 프라이데이.",
        "mean": "네. 결론부터 말하면 80% 정도 끝났고 금요일 일정대로 가고 있어요."
       },
       {
        "spk": "Claire",
        "en": "Great. What's left?",
        "ko": "그레잇. 왓츠 레프트?",
        "mean": "좋아요. 뭐가 남았어요?"
       },
       {
        "spk": "Ben",
        "en": "The login flow and the payment test. I'll finish both by Thursday 6 p.m. CET.",
        "ko": "더 로그인 플로우 앤 더 페이먼트 테스트. 아일 피니시 봇 바이 써스데이 식스 피엠 씨이티.",
        "mean": "로그인 흐름과 결제 테스트요. 목요일 CET 오후 6시까지 둘 다 끝낼게요."
       },
       {
        "spk": "Claire",
        "en": "Thursday 6 p.m. CET is 2 a.m. Friday KST. That's late for my QA team.",
        "ko": "써스데이 식스 피엠 씨이티 이즈 투 에이엠 프라이데이 케이에스티. 댓츠 레이트 펄 마이 큐에이 팀.",
        "mean": "목요일 CET 오후 6시는 KST 금요일 새벽 2시예요. 우리 QA 팀에는 너무 늦어요."
       },
       {
        "spk": "Ben",
        "en": "Good point. Could we move the QA window to Friday 9 a.m. CET?",
        "ko": "굿 포인트. 쿠드 위 무브 더 큐에이 윈도우 투 프라이데이 나인 에이엠 씨이티?",
        "mean": "좋은 지적이에요. QA 시간을 금요일 CET 오전 9시로 옮길 수 있을까요?"
       },
       {
        "spk": "Claire",
        "en": "Friday 9 a.m. CET is 5 p.m. KST, which works for us.",
        "ko": "프라이데이 나인 에이엠 씨이티 이즈 파이브 피엠 케이에스티, 위치 웍스 펄 어스.",
        "mean": "금요일 CET 오전 9시는 KST 오후 5시라 저희는 괜찮아요."
       },
       {
        "spk": "Ben",
        "en": "Good. I'll send the test build by then, and if it slips, we'll launch with the core features first.",
        "ko": "굿. 아일 센 더 테스트 빌드 바이 덴, 앤 이프 잇 슬립스, 위윌 론치 위드 더 코어 피처스 펄스트.",
        "mean": "좋아요. 그때까지 테스트 빌드를 보낼게요. 늦어지면 핵심 기능만 먼저 출시하죠."
       }
      ]
     },
     "chunks": [
      {
       "id": "b-d3-1",
       "chunk": "We're about ~ percent done.",
       "chunkKo": "약 ~% 끝났어요",
       "example": "We're about eighty percent done.",
       "exampleKo": "위어 어바웃 에이티 펄센트 던.",
       "exampleMean": "약 80% 끝났어요.",
       "tip": "진행 보고에서 가장 많이 쓰는 틀. eighty percent는 '에이티 펄센트'.",
       "audio": "audio/chunk-b-d3-1.mp3"
      },
      {
       "id": "b-d3-2",
       "chunk": "We're on track for ~.",
       "chunkKo": "~ 일정대로 가고 있어요",
       "example": "We're on track for Friday.",
       "exampleKo": "위어 온 트랙 펄 프라이데이.",
       "exampleMean": "금요일 일정대로 가고 있어요.",
       "tip": "on track for + 날짜/목표. 'We're behind schedule'(일정 지연)의 반대말이에요.",
       "audio": "audio/chunk-b-d3-2.mp3"
      },
      {
       "id": "b-d3-3",
       "chunk": "Could we move the ~ to ~?",
       "chunkKo": "~을 ~로 옮길 수 있을까요?",
       "example": "Could we move the QA window to Friday 9 a.m. CET?",
       "exampleKo": "쿠드 위 무브 더 큐에이 윈도우 투 프라이데이 나인 에이엠 씨이티?",
       "exampleMean": "QA 시간을 금요일 CET 오전 9시로 옮길 수 있을까요?",
       "tip": "move + 일정 + to + 새 시간. 'QA window'는 '테스트 가능한 시간대'예요.",
       "audio": "audio/chunk-b-d3-3.mp3"
      },
      {
       "id": "b-d3-4",
       "chunk": "I'll send ~ by then.",
       "chunkKo": "그때까지 ~을 보낼게요",
       "example": "I'll send the test build by then.",
       "exampleKo": "아일 센 더 테스트 빌드 바이 덴.",
       "exampleMean": "그때까지 테스트 빌드를 보낼게요.",
       "tip": "by then은 '그때까지'. 마감 시각이 정해지면 'by + 시각'을 꼭 붙이세요.",
       "audio": "audio/chunk-b-d3-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-b-d3-1",
       "situation": "주간 보고 — 팀장에게 진행 상황 보고 (베를린-서울)",
       "q": "Where do we stand on the beta this week?",
       "qKo": "웨어 두 위 스탠드 온 더 베타 디스 위크?",
       "qMean": "이번 주 베타는 어디까지 진행됐나요?",
       "qAudio": "audio/rp-b-d3-1-q.mp3",
       "a": "Bottom line, we're 80 percent done and on track for Friday. I'll finish the login flow by Thursday 6 p.m. CET, which is 2 a.m. Friday KST. If that's too late for QA, we could move the QA window to Friday 9 a.m. CET, which is 5 p.m. KST.",
       "aKo": "바텀 라인, 위어 에이티 펄센트 던 앤 온 트랙 펄 프라이데이. 아일 피니시 더 로그인 플로우 바이 써스데이 식스 피엠 씨이티, 위치 이즈 투 에이엠 프라이데이 케이에스티. 이프 댓츠 투 레이트 펄 큐에이, 위 쿠드 무브 더 큐에이 윈도우 투 프라이데이 나인 에이엠 씨이티, 위치 이즈 파이브 피엠 케이에스티.",
       "aMean": "결론부터 말하면 80% 끝났고 금요일 일정대로 가고 있습니다. 로그인 흐름을 목요일 CET 오후 6시, 즉 KST 금요일 새벽 2시까지 끝내겠습니다. QA에 너무 늦다면 QA 시간을 금요일 CET 오전 9시, 즉 KST 오후 5시로 옮길 수 있습니다.",
       "aAudio": "audio/rp-b-d3-1-a.mp3",
       "tip": "보고는 '80% done'처럼 숫자와 'on track'으로 결론을 먼저 말하고, 액션마다 'CET = KST 몇 시'를 꼭 붙여요. 리스크가 보이면 바로 대안 시간을 제시하세요.",
       "formula": [
        "결론 먼저 — 'Bottom line, we're 80 percent done and on track for Friday.'",
        "다음 액션·마감 — 'I'll finish the login flow by Thursday 6 p.m. CET (2 a.m. Friday KST).'",
        "대안 제시 — 'If that's too late for QA, we could move the QA window to Friday 9 a.m. CET (5 p.m. KST).'"
       ]
      }
     ],
     "quiz": [
      {
       "id": "qz-b-d3-1",
       "type": "blank",
       "prompt": "‘약 80% 끝났어요.’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "We're about eighty percent ___.",
       "options": [
        "doing",
        "do",
        "did",
        "done"
       ],
       "answer": "done",
       "explain": "We're about ~ percent done. ‘약 ~% 끝났어요’. be동사(are) 뒤에 ‘완료된’이라는 뜻의 done이 와요. do·did·doing은 이 완료율 표현에 맞지 않아요."
      },
      {
       "id": "qz-b-d3-2",
       "type": "order",
       "prompt": "‘금요일 일정대로 가고 있어요.’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "We're",
        "on",
        "track",
        "for",
        "Friday."
       ],
       "explain": "be on track for ~ ‘~ 일정대로 가고 있어요’. ‘궤도 위에 있다’에서 온 고정 표현이라 on track을 붙여 써요. for 뒤에는 목표(일정·날짜)가 와요."
      }
     ]
    },
    {
     "day": 4,
     "title": "일정 지연·리스크 보고",
     "keywords": "지연 보고 · 리스크 플래그 · 플랜 B (behind · flag a risk)",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 '결론 → 액션 → 대안' 3단 공식으로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — If we do nothing, ~"
     ],
     "shadow": {
      "id": "shadow-business-d4",
      "title": "공급사 데이터가 이틀 늦어진다",
      "subtitle": "리스크를 먼저 알리고 플랜 B 제안 — flag a risk · if we do nothing · affect · plan B",
      "audio": "audio/shadow-business-d4.mp3",
      "speakers": [
       {
        "name": "Claire",
        "voice": "Aoede",
        "desc": "여성 · 밝고 가벼운 목소리"
       },
       {
        "name": "Ben",
        "voice": "Achird",
        "desc": "남성 · 친근한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Claire",
        "en": "Ben, do you have a minute? I need to flag a risk on the vendor side.",
        "ko": "벤, 두 유 해버 어 미닛? 아이 니드 투 플래그 어 리스크 온 더 벤더 사이드.",
        "mean": "벤, 잠깐 시간 돼요? 공급사 쪽 리스크를 알려 드려야 해서요."
       },
       {
        "spk": "Ben",
        "en": "Sure. What's going on?",
        "ko": "슈어. 왓츠 고잉 온?",
        "mean": "그럼요. 무슨 일인데요?"
       },
       {
        "spk": "Claire",
        "en": "Bottom line, the vendor can't deliver the data until Monday, two days late.",
        "ko": "바텀 라인, 더 벤더 캔트 딜리버 더 데이터 언틸 먼데이, 투 데이즈 레이트.",
        "mean": "결론부터 말하면, 공급사가 데이터를 월요일까지밖에 못 준대요. 이틀 늦어요."
       },
       {
        "spk": "Ben",
        "en": "That's a problem. How does that affect the launch?",
        "ko": "댓츠 어 프라블럼. 하우 더즈 댓 어펙트 더 론치?",
        "mean": "문제네요. 출시에는 어떻게 영향이 있죠?"
       },
       {
        "spk": "Claire",
        "en": "If we do nothing, the launch moves by three days. By Friday 4 p.m. CET I'll know if we can fix it.",
        "ko": "이프 위 두 낫씽, 더 론치 무브즈 바이 쓰리 데이즈. 바이 프라이데이 포 피엠 씨이티 아일 노 이프 위 캔 픽싯.",
        "mean": "아무것도 안 하면 출시가 3일 밀려요. 금요일 CET 오후 4시까지 해결 가능한지 알게 돼요."
       },
       {
        "spk": "Ben",
        "en": "We can't slip the launch. What's our backup?",
        "ko": "위 캔트 슬립 더 론치. 왓츠 아워 백업?",
        "mean": "출시를 밀 수는 없어요. 대안이 뭐죠?"
       },
       {
        "spk": "Claire",
        "en": "We could use last month's data for the demo, and swap in the new data later.",
        "ko": "위 쿠드 유즈 래스 먼스 데이터 펄 더 데모, 앤 스왑 인 더 뉴 데이터 레이터.",
        "mean": "데모에는 지난달 데이터를 쓰고, 새 데이터는 나중에 갈아끼울 수 있어요."
       },
       {
        "spk": "Ben",
        "en": "Good. Let's go with that plan B, and please update me by Thursday 9 a.m. CET.",
        "ko": "굿. 레츠 고 위드 댓 플랜 비, 앤 플리즈 업데이트 미 바이 써스데이 나인 에이엠 씨이티.",
        "mean": "좋아요. 그 플랜 B로 가죠. 목요일 CET 오전 9시까지 상황을 알려 주세요."
       }
      ]
     },
     "chunks": [
      {
       "id": "b-d4-1",
       "chunk": "I need to flag a risk on ~",
       "chunkKo": "~의 리스크를 알려 드려야 해요",
       "example": "I need to flag a risk on the vendor side.",
       "exampleKo": "아이 니드 투 플래그 어 리스크 온 더 벤더 사이드.",
       "exampleMean": "공급사 쪽 리스크를 알려 드려야 해요.",
       "tip": "flag는 '미리 알리다'. 문제가 커지기 전에 먼저 꺼내는 게 일잘러의 기본이에요.",
       "audio": "audio/chunk-b-d4-1.mp3"
      },
      {
       "id": "b-d4-2",
       "chunk": "If we do nothing, ~",
       "chunkKo": "아무것도 안 하면 ~",
       "example": "If we do nothing, the launch moves by three days.",
       "exampleKo": "이프 위 두 낫씽, 더 론치 무브즈 바이 쓰리 데이즈.",
       "exampleMean": "아무것도 안 하면 출시가 3일 밀려요.",
       "tip": "리스크의 크기를 숫자로 말하는 표현. by three days = 3일 차이.",
       "audio": "audio/chunk-b-d4-2.mp3"
      },
      {
       "id": "b-d4-3",
       "chunk": "How does that affect ~?",
       "chunkKo": "그게 ~에 어떻게 영향이 있죠?",
       "example": "How does that affect the launch?",
       "exampleKo": "하우 더즈 댓 어펙트 더 론치?",
       "exampleMean": "그게 출시에 어떻게 영향이 있죠?",
       "tip": "affect는 동사(영향을 주다). 명사는 effect예요. 헷갈리지 마세요.",
       "audio": "audio/chunk-b-d4-3.mp3"
      },
      {
       "id": "b-d4-4",
       "chunk": "Let's go with ~",
       "chunkKo": "~로 가죠",
       "example": "Let's go with that plan B.",
       "exampleKo": "레츠 고 위드 댓 플랜 비.",
       "exampleMean": "그 플랜 B로 가죠.",
       "tip": "결정을 내릴 때 가장 짧고 자연스러운 표현. 'I'll go with ~'도 같아요.",
       "audio": "audio/chunk-b-d4-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-b-d4-1",
       "situation": "일정 지연 보고 및 대안 제안 (CET/KST)",
       "q": "The client is asking about the delay. What's our status?",
       "qKo": "더 클라이언트 이즈 애스킹 어바웃 더 딜레이. 왓츠 아워 스테이터스?",
       "qMean": "고객사에서 지연 건으로 묻고 있습니다. 현황이 어떻게 되죠?",
       "qAudio": "audio/rp-b-d4-1-q.mp3",
       "a": "Bottom line, we're two days behind because the vendor data arrives on Monday. I'll confirm the fix by Friday 4 p.m. CET, which is midnight KST. If we can't fix it, we'll use last month's data for the demo and swap in the new data later.",
       "aKo": "바텀 라인, 위어 투 데이즈 비하인드 비코즈 더 벤더 데이터 어라이브즈 온 먼데이. 아일 컌펌 더 픽스 바이 프라이데이 포 피엠 씨이티, 위치 이즈 미드나잇 케이에스티. 이프 위 캔트 픽싯 잇, 위윌 유즈 래스 먼스 데이터 펄 더 데모 앤 스왑 인 더 뉴 데이터 레이터.",
       "aMean": "결론부터 말하면 공급사 데이터가 월요일에 와서 이틀 지연됐습니다. 금요일 CET 오후 4시, 즉 KST 자정까지 해결 여부를 확인하겠습니다. 해결이 안 되면 데모에는 지난달 데이터를 쓰고 새 데이터는 나중에 갈아끼우겠습니다.",
       "aAudio": "audio/rp-b-d4-1-a.mp3",
       "tip": "지연 보고는 숨기지 않고 '얼마나(이틀)' '언제 알 수 있는지(CET·KST)' '대안'을 한 번에 말해요. 'We're two days behind'처럼 숫자로 시작하면 신뢰가 올라가요.",
       "formula": [
        "결론 먼저 — 'Bottom line, we're two days behind because the vendor data arrives on Monday.'",
        "다음 액션·마감 — 'I'll confirm the fix by Friday 4 p.m. CET (midnight KST).'",
        "대안 제시 — 'If we can't fix it, we'll use last month's data for the demo and swap in the new data later.'"
       ]
      }
     ],
     "quiz": [
      {
       "id": "qz-b-d4-1",
       "type": "blank",
       "prompt": "‘공급사 쪽 리스크를 알려 드려야 해요.’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "I need to ___ a risk on the vendor side.",
       "options": [
        "make",
        "flag",
        "take",
        "give"
       ],
       "answer": "flag",
       "explain": "I need to flag a risk on ~ ‘~의 리스크를 알려 드려야 해요’. flag는 ‘(주목할 문제를) 표시해 알리다’라는 뜻으로 리스크·이슈를 말할 때 자주 써요. make·take·give a risk는 어색한 조합이에요."
      },
      {
       "id": "qz-b-d4-2",
       "type": "order",
       "prompt": "‘아무것도 안 하면 출시가 3일 밀려요.’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "If",
        "we",
        "do",
        "nothing,",
        "the",
        "launch",
        "moves",
        "by",
        "three",
        "days."
       ],
       "explain": "If we do nothing, ~ ‘아무것도 안 하면 ~’. if 조건 뒤에 결과(the launch moves by three days)가 와요. ‘~만큼(차이)’ 밀린다는 by three days."
      }
     ]
    },
    {
     "day": 5,
     "title": "견적·예산 협의",
     "keywords": "견적 · 예산 · 범위 조정 (over budget · fit · approve)",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 '결론 → 액션 → 대안' 3단 공식으로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — It's ~ percent over our budget"
     ],
     "shadow": {
      "id": "shadow-business-d5",
      "title": "견적서가 예산보다 20% 높을 때",
      "subtitle": "범위를 줄여 가격 낮추기 — over budget · cut the scope · fit · approve",
      "audio": "audio/shadow-business-d5.mp3",
      "speakers": [
       {
        "name": "Claire",
        "voice": "Aoede",
        "desc": "여성 · 밝고 가벼운 목소리"
       },
       {
        "name": "Ben",
        "voice": "Achird",
        "desc": "남성 · 친근한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Claire",
        "en": "Ben, I reviewed the vendor quote. It's twenty percent over our budget.",
        "ko": "벤, 아이 리뷰드 더 벤더 쿼트. 잇츠 트웬티 펄센트 오버 아워 버짓.",
        "mean": "벤, 공급사 견적서를 검토했어요. 예산보다 20% 많아요."
       },
       {
        "spk": "Ben",
        "en": "Okay. Can we ask them to cut the scope or lower the price?",
        "ko": "오케이. 캔 위 애스크 뎀 투 컷 더 스코프 오어 로우어 더 프라이스?",
        "mean": "알겠어요. 범위를 줄이거나 가격을 낮춰 달라고 할 수 있을까요?"
       },
       {
        "spk": "Claire",
        "en": "I already asked. Bottom line, they can do it for ten percent less if we drop the extra training.",
        "ko": "아이 올레디 애스크트. 바텀 라인, 데이 캔 두 잇 펄 텐 펄센트 레스 이프 위 드랍 디 엑스트라 트레이닝.",
        "mean": "이미 물어봤어요. 결론부터 말하면 추가 교육을 빼면 10% 낮춰 줄 수 있대요."
       },
       {
        "spk": "Ben",
        "en": "Good. Does that fit our budget?",
        "ko": "굿. 더즈 댓 핏 아워 버짓?",
        "mean": "좋아요. 그럼 우리 예산에 맞나요?"
       },
       {
        "spk": "Claire",
        "en": "Almost. We still need a little more. Could we approve it by Thursday 2 p.m. CET?",
        "ko": "올모스트. 위 스틸 니드 어 리를 모어. 쿠드 위 어프루브 잇 바이 써스데이 투 피엠 씨이티?",
        "mean": "거의요. 아직 조금 더 필요해요. 목요일 CET 오후 2시까지 승인해 주실 수 있나요?"
       },
       {
        "spk": "Ben",
        "en": "Thursday 2 p.m. CET is 10 p.m. KST. I'll try to get approval by Thursday noon CET, which is 8 p.m. KST.",
        "ko": "써스데이 투 피엠 씨이티 이즈 텐 피엠 케이에스티. 아일 트라이 투 겟 어프루벌 바이 써스데이 눈 씨이티, 위치 이즈 에잇 피엠 케이에스티.",
        "mean": "목요일 CET 오후 2시는 KST 오후 10시네요. 목요일 CET 정오, KST 오후 8시까지 승인을 받아 볼게요."
       },
       {
        "spk": "Claire",
        "en": "Thank you. And if the budget isn't approved, should we keep the training as an option?",
        "ko": "땡큐. 앤 이프 더 버짓 이즌트 어프루브드, 슈드 위 킵 더 트레이닝 애즈 언 옵션?",
        "mean": "감사합니다. 예산이 승인되지 않으면 교육을 선택 사항으로 남겨 둘까요?"
       },
       {
        "spk": "Ben",
        "en": "Yes, let's make it optional so we have a backup.",
        "ko": "예스, 레츠 메이킷 옵셔널 쏘 위 해버 어 백업.",
        "mean": "네, 선택 사항으로 만들어서 대안을 남겨 두죠."
       }
      ]
     },
     "chunks": [
      {
       "id": "b-d5-1",
       "chunk": "It's ~ percent over our budget.",
       "chunkKo": "예산보다 ~% 많아요",
       "example": "It's twenty percent over our budget.",
       "exampleKo": "잇츠 트웬티 펄센트 오버 아워 버짓.",
       "exampleMean": "예산보다 20% 많아요.",
       "tip": "over/under + budget. 숫자를 정확히 말하면 협상이 빨라져요.",
       "audio": "audio/chunk-b-d5-1.mp3"
      },
      {
       "id": "b-d5-2",
       "chunk": "Could we ask them to ~?",
       "chunkKo": "~해 달라고 할 수 있을까요?",
       "example": "Could we ask them to lower the price?",
       "exampleKo": "쿠드 위 애스크 뎀 투 로우어 더 프라이스?",
       "exampleMean": "가격을 낮춰 달라고 할 수 있을까요?",
       "tip": "ask + 사람 + to + 동사. 'cut the scope'(범위를 줄이다)도 함께 외워 두세요.",
       "audio": "audio/chunk-b-d5-2.mp3"
      },
      {
       "id": "b-d5-3",
       "chunk": "Does that fit our budget?",
       "chunkKo": "그거 예산에 맞나요?",
       "example": "Does that fit our budget?",
       "exampleKo": "더즈 댓 핏 아워 버짓?",
       "exampleMean": "그거 우리 예산에 맞아요?",
       "tip": "fit은 '맞다'. 'It's within budget.'(예산 안)이라고 답해요.",
       "audio": "audio/chunk-b-d5-3.mp3"
      },
      {
       "id": "b-d5-4",
       "chunk": "Could we approve it by ~?",
       "chunkKo": "~까지 승인해 주실 수 있나요?",
       "example": "Could we approve it by Thursday 2 p.m. CET?",
       "exampleKo": "쿠드 위 어프루브 잇 바이 써스데이 투 피엠 씨이티?",
       "exampleMean": "목요일 CET 오후 2시까지 승인해 주실 수 있나요?",
       "tip": "approve는 '승인하다'. by + 마감 시각. CET 오후 2시는 KST 오후 10시예요.",
       "audio": "audio/chunk-b-d5-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-b-d5-1",
       "situation": "공급사 견적 협의 결과 보고 (예산 초과)",
       "q": "Did the vendor agree to lower the price?",
       "qKo": "디드 더 벤더 어그리 투 로우어 더 프라이스?",
       "qMean": "공급사가 가격을 낮추는 데 동의했나요?",
       "qAudio": "audio/rp-b-d5-1-q.mp3",
       "a": "Bottom line, they agreed to a 10 percent discount if we drop the extra training. That brings us within budget. I'll get final approval by Thursday noon CET, which is 8 p.m. KST. If the budget isn't approved, we'll keep the training as an optional add-on next quarter.",
       "aKo": "바텀 라인, 데이 어그리드 투 어 텐 펄센트 디스카운트 이프 위 드랍 디 엑스트라 트레이닝. 댓 브링즈 어스 위씬 버짓. 아일 겟 파이널 어프루벌 바이 써스데이 눈 씨이티, 위치 이즈 에잇 피엠 케이에스티. 이프 더 버짓 이즌트 어프루브드, 위윌 킵 더 트레이닝 애즈 언 옵셔널 애드온 넥스트 쿼터.",
       "aMean": "결론부터 말하면 추가 교육을 빼는 조건으로 10% 할인에 동의했습니다. 그러면 예산 안에 들어옵니다. 목요일 CET 정오, 즉 KST 오후 8시까지 최종 승인을 받겠습니다. 예산이 승인되지 않으면 교육은 다음 분기 선택 옵션으로 남기겠습니다.",
       "aAudio": "audio/rp-b-d5-1-a.mp3",
       "tip": "협상 결과는 '얼마나 아꼈는지(10%)' '조건이 무엇인지(교육 제외)' '언제까지 승인인지(CET·KST)'를 숫자로 말해요. 마지막에 예산이 안 될 경우의 대안까지 붙이면 완벽해요.",
       "formula": [
        "결론 먼저 — 'Bottom line, they agreed to a 10 percent discount if we drop the extra training.'",
        "다음 액션·마감 — 'I'll get final approval by Thursday noon CET (8 p.m. KST).'",
        "대안 제시 — 'If the budget isn't approved, we'll keep the training as an optional add-on next quarter.'"
       ]
      }
     ],
     "quiz": [
      {
       "id": "qz-b-d5-1",
       "type": "blank",
       "prompt": "‘예산보다 20% 많아요.’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "It's twenty percent ___ our budget.",
       "options": [
        "under",
        "on",
        "over",
        "with"
       ],
       "answer": "over",
       "explain": "It's ~ percent over our budget. ‘예산보다 ~% 많아요’. 기준을 넘었다는 뜻이니 over를 써요(under를 쓰면 ‘아래’가 돼 반대 뜻!). on·with는 금액 초과 표현에 맞지 않아요."
      },
      {
       "id": "qz-b-d5-2",
       "type": "order",
       "prompt": "‘가격을 낮춰 달라고 할 수 있을까요?’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "Could",
        "we",
        "ask",
        "them",
        "to",
        "lower",
        "the",
        "price?"
       ],
       "explain": "Could we ask them to ~? ‘~해 달라고 할 수 있을까요?’. ask someone to + 동사원형 구조라서 ask them to lower. ‘가격을 낮추다’는 lower the price."
      }
     ]
    },
    {
     "day": 6,
     "title": "고객·파트너에게 제안하기",
     "keywords": "미팅 요청 · 데모 제안 · 설득 (Would ~ be enough · follow up)",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 '결론 → 액션 → 대안' 3단 공식으로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — Would ~ be enough?"
     ],
     "shadow": {
      "id": "shadow-business-d6",
      "title": "새 고객사 미팅을 준비하며",
      "subtitle": "피치 구성과 팔로업 — start with · would ~ be enough · follow up · say no to",
      "audio": "audio/shadow-business-d6.mp3",
      "speakers": [
       {
        "name": "Claire",
        "voice": "Aoede",
        "desc": "여성 · 밝고 가벼운 목소리"
       },
       {
        "name": "Ben",
        "voice": "Achird",
        "desc": "남성 · 친근한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Ben",
        "en": "Claire, I'm meeting a new client next week. How should I open the pitch?",
        "ko": "클레어, 아임 미팅 어 뉴 클라이언트 넥스트 위크. 하우 슈드 아이 오픈 더 피치?",
        "mean": "클레어, 다음 주에 새 고객사를 만나요. 제안을 어떻게 시작할까요?"
       },
       {
        "spk": "Claire",
        "en": "Start with the problem and the result. Bottom line first: what they gain and by when.",
        "ko": "스타트 위드 더 프라블럼 앤 더 리절트. 바텀 라인 펄스트: 왓 데이 게인 앤 바이 웬.",
        "mean": "문제와 결과부터 시작하세요. 결론 먼저, 무엇을 언제까지 얻는지요."
       },
       {
        "spk": "Ben",
        "en": "Got it. Then I can show a short demo. Would fifteen minutes be enough?",
        "ko": "갓 잇. 덴 아이 캔 쇼 어 쇼트 데모. 우드 피프틴 미닛츠 비 이너프?",
        "mean": "알겠어요. 그다음 짧은 데모를 보여 줄 수 있어요. 15분이면 충분할까요?"
       },
       {
        "spk": "Claire",
        "en": "Yes. And offer them two options: a pilot in January or a full launch in March.",
        "ko": "예스. 앤 오퍼 뎀 투 옵션스: 어 파일럿 인 재뉴어리 오어 어 풀 론치 인 마치.",
        "mean": "네. 그리고 두 가지 선택지를 주세요. 1월 파일럿 또는 3월 전체 출시요."
       },
       {
        "spk": "Ben",
        "en": "Good idea. When should I follow up after the meeting?",
        "ko": "굿 아이디어. 웬 슈드 아이 팔로 업 애프터 더 미팅?",
        "mean": "좋은 생각이에요. 미팅 후에 언제 팔로업할까요?"
       },
       {
        "spk": "Claire",
        "en": "Within twenty-four hours. Send the recap by the next morning 9 a.m. CET, which is 5 p.m. KST.",
        "ko": "위씬 트웬티포 아워즈. 센 더 리캡 바이 더 넥스트 모닝 나인 에이엠 씨이티, 위치 이즈 파이브 피엠 케이에스티.",
        "mean": "24시간 안에요. 다음 날 아침 CET 9시, 즉 KST 오후 5시까지 요약을 보내세요."
       },
       {
        "spk": "Ben",
        "en": "Perfect. And if they say no to the full launch?",
        "ko": "퍼펙트. 앤 이프 데이 세이 노 투 더 풀 론치?",
        "mean": "좋아요. 그런데 전체 출시를 거절하면요?"
       },
       {
        "spk": "Claire",
        "en": "Then we offer the pilot as a low-risk first step.",
        "ko": "덴 위 오퍼 더 파일럿 애즈 어 로우리스크 펄스트 스텝.",
        "mean": "그러면 리스크가 적은 첫 단계로 파일럿을 제안하세요."
       }
      ]
     },
     "chunks": [
      {
       "id": "b-d6-1",
       "chunk": "Start with ~",
       "chunkKo": "~부터 시작하세요",
       "example": "Start with the problem and the result.",
       "exampleKo": "스타트 위드 더 프라블럼 앤 더 리절트.",
       "exampleMean": "문제와 결과부터 시작하세요.",
       "tip": "제안·발표 첫 문장에 쓰는 조언 표현. with는 '위드'.",
       "audio": "audio/chunk-b-d6-1.mp3"
      },
      {
       "id": "b-d6-2",
       "chunk": "Would ~ be enough?",
       "chunkKo": "~이면 충분할까요?",
       "example": "Would fifteen minutes be enough?",
       "exampleKo": "우드 피프틴 미닛츠 비 이너프?",
       "exampleMean": "15분이면 충분할까요?",
       "tip": "시간·예산·인원이 충분한지 물을 때 'Would ~ be enough?'. 비즈니스에서 아주 많이 써요.",
       "audio": "audio/chunk-b-d6-2.mp3"
      },
      {
       "id": "b-d6-3",
       "chunk": "When should I follow up?",
       "chunkKo": "언제 팔로업하면 좋을까요?",
       "example": "When should I follow up after the meeting?",
       "exampleKo": "웬 슈드 아이 팔로 업 애프터 더 미팅?",
       "exampleMean": "미팅 후에 언제 팔로업할까요?",
       "tip": "follow up은 '후속 연락'. 'by the next morning'을 붙여 마감을 정해요.",
       "audio": "audio/chunk-b-d6-3.mp3"
      },
      {
       "id": "b-d6-4",
       "chunk": "If they say no to ~, we offer ~",
       "chunkKo": "~을 거절하면 ~을 제안해요",
       "example": "If they say no to the full launch, we offer the pilot.",
       "exampleKo": "이프 데이 세이 노 투 더 풀 론치, 위 오퍼 더 파일럿.",
       "exampleMean": "전체 출시를 거절하면 파일럿을 제안해요.",
       "tip": "say no to + 명사. 조건부 대안을 말할 때 if절을 앞에 두면 설득력이 생겨요.",
       "audio": "audio/chunk-b-d6-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-b-d6-1",
       "situation": "고객사에 데모 미팅 제안하기 (CET/KST)",
       "q": "Thanks for reaching out. Why should we meet next week?",
       "qKo": "땡스 펄 리칭 아웃. 와이 슈드 위 밋 넥스트 위크?",
       "qMean": "연락 감사합니다. 왜 다음 주에 만나야 하죠?",
       "qAudio": "audio/rp-b-d6-1-q.mp3",
       "a": "Bottom line, we can cut your reporting time in half. I'd like to show you a 15-minute demo on Tuesday at 10 a.m. CET, which is 6 p.m. KST. If Tuesday doesn't work, I can offer two other slots this week.",
       "aKo": "바텀 라인, 위 캔 컷 유어 리포트팅 타임 인 해프. 아드 라이크 투 쇼 유 어 피프틴 미닛 데모 온 튜즈데이 앳 텐 에이엠 씨이티, 위치 이즈 식스 피엠 케이에스티. 이프 튜즈데이 더즌트 웍, 아이 캔 오퍼 투 아더 슬랏스 디스 위크.",
       "aMean": "결론부터 말씀드리면 보고서 작성 시간을 절반으로 줄일 수 있습니다. 화요일 CET 오전 10시, 즉 KST 오후 6시에 15분 데모를 보여 드리고 싶습니다. 화요일이 어려우시면 이번 주에 다른 시간대 두 개를 제안해 드릴 수 있습니다.",
       "aAudio": "audio/rp-b-d6-1-a.mp3",
       "tip": "제안 통화는 '결론(무엇을 얻는지) → 액션(데모 길이·시간, CET와 KST) → 대안(다른 시간대)' 순서. 'cut ~ in half'는 '절반으로 줄이다'예요.",
       "formula": [
        "결론 먼저 — 'Bottom line, we can cut your reporting time in half.'",
        "다음 액션·마감 — 'I'd like to show you a 15-minute demo on Tuesday at 10 a.m. CET (6 p.m. KST).'",
        "대안 제시 — 'If Tuesday doesn't work, I can offer two other slots this week.'"
       ]
      }
     ],
     "quiz": [
      {
       "id": "qz-b-d6-1",
       "type": "blank",
       "prompt": "‘15분이면 충분할까요?’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "Would fifteen minutes ___ enough?",
       "options": [
        "be",
        "is",
        "are",
        "been"
       ],
       "answer": "be",
       "explain": "Would ~ be enough? ‘~이면 충분할까요?’. 조동사 Would 뒤에는 항상 동사원형이 와서 be를 써요. is·are는 조동사 뒤에 바로 못 오고, been은 과거분사예요."
      },
      {
       "id": "qz-b-d6-2",
       "type": "order",
       "prompt": "‘미팅 후에 언제 팔로업할까요?’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "When",
        "should",
        "I",
        "follow",
        "up",
        "after",
        "the",
        "meeting?"
       ],
       "explain": "When should I follow up? ‘언제 팔로업하면 좋을까요?’. follow up은 ‘후속 연락하다’라는 구동사로 붙여 써요. should I + 동사원형 순서예요."
      }
     ]
    },
    {
     "day": 7,
     "title": "피드백·다음 단계 확정",
     "keywords": "랩업 · 결정 사항 · 넥스트 스텝 (next steps · by when)",
     "quota": [
      "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
      "핵심 청크 4개 예문 소리 내어 읽기",
      "롤플레이에 '결론 → 액션 → 대안' 3단 공식으로 답 써 보기",
      "오늘의 패턴 퀴즈 2문제 모두 맞히기 — Who sends ~, and by when?"
     ],
     "shadow": {
      "id": "shadow-business-d7",
      "title": "랩업: 계약서와 킥오프 날짜 정하기",
      "subtitle": "승인 후 다음 단계 — next steps · who sends · propose · within the hour",
      "audio": "audio/shadow-business-d7.mp3",
      "speakers": [
       {
        "name": "Claire",
        "voice": "Aoede",
        "desc": "여성 · 밝고 가벼운 목소리"
       },
       {
        "name": "Ben",
        "voice": "Achird",
        "desc": "남성 · 친근한 목소리"
       }
      ],
      "lines": [
       {
        "spk": "Ben",
        "en": "Claire, thanks for the feedback session. What are the next steps?",
        "ko": "클레어, 땡스 펄 더 피드백 세션. 왓 아 더 넥스트 스텝스?",
        "mean": "클레어, 피드백 세션 감사했어요. 다음 단계가 뭐죠?"
       },
       {
        "spk": "Claire",
        "en": "Bottom line, the client approved the pilot. Next steps are the contract and the kickoff.",
        "ko": "바텀 라인, 더 클라이언트 어프루브드 더 파일럿. 넥스트 스텝스 아 더 컨트랙트 앤 더 킥오프.",
        "mean": "결론부터 말하면 고객사가 파일럿을 승인했어요. 다음 단계는 계약과 킥오프예요."
       },
       {
        "spk": "Ben",
        "en": "Great news. Who sends the contract, and by when?",
        "ko": "그레잇 뉴스. 후 센즈 더 컨트랙트, 앤 바이 웬?",
        "mean": "좋은 소식이네요. 계약서는 누가 언제까지 보내죠?"
       },
       {
        "spk": "Claire",
        "en": "I'll send the draft by Tuesday 11 a.m. CET, which is 7 p.m. KST.",
        "ko": "아일 센 더 드래프트 바이 튜즈데이 일레븐 에이엠 씨이티, 위치 이즈 세븐 피엠 케이에스티.",
        "mean": "제가 화요일 CET 오전 11시, 즉 KST 오후 7시까지 초안을 보낼게요."
       },
       {
        "spk": "Ben",
        "en": "Thanks. Can we schedule the kickoff for the week after?",
        "ko": "땡스. 캔 위 스케줄 더 킥오프 펄 더 위크 애프터?",
        "mean": "감사합니다. 킥오프는 그다음 주로 잡을 수 있을까요?"
       },
       {
        "spk": "Claire",
        "en": "Yes. Let's propose Thursday at 4 p.m. CET, which is midnight KST.",
        "ko": "예스. 레츠 프로포즈 써스데이 앳 포 피엠 씨이티, 위치 이즈 미드나잇 케이에스티.",
        "mean": "네. 목요일 CET 오후 4시, 즉 KST 자정을 제안하죠."
       },
       {
        "spk": "Ben",
        "en": "That's too late for Seoul. How about 10 a.m. CET, which is 6 p.m. KST?",
        "ko": "댓츠 투 레이트 펄 서울. 하우 어바웃 텐 에이엠 씨이티, 위치 이즈 식스 피엠 케이에스티?",
        "mean": "서울에는 너무 늦어요. CET 오전 10시, KST 오후 6시는 어때요?"
       },
       {
        "spk": "Claire",
        "en": "That works. I'll send the invite and the recap within the hour.",
        "ko": "댓 웍스. 아일 센 디 인바이트 앤 더 리캡 위씬 디 아워.",
        "mean": "좋아요. 한 시간 안에 초대와 요약을 보낼게요."
       }
      ]
     },
     "chunks": [
      {
       "id": "b-d7-1",
       "chunk": "What are the next steps?",
       "chunkKo": "다음 단계가 뭐예요?",
       "example": "What are the next steps?",
       "exampleKo": "왓 아 더 넥스트 스텝스?",
       "exampleMean": "다음 단계가 뭐예요?",
       "tip": "회의 마지막에 이 한마디는 필수. 대답은 'The next steps are ~.'",
       "audio": "audio/chunk-b-d7-1.mp3"
      },
      {
       "id": "b-d7-2",
       "chunk": "Who sends ~, and by when?",
       "chunkKo": "누가 ~을 언제까지 보내나요?",
       "example": "Who sends the contract, and by when?",
       "exampleKo": "후 센즈 더 컨트랙트, 앤 바이 웬?",
       "exampleMean": "계약서는 누가 언제까지 보내나요?",
       "tip": "who + 동사, by when(언제까지). 담당자와 마감을 한 번에 확인해요.",
       "audio": "audio/chunk-b-d7-2.mp3"
      },
      {
       "id": "b-d7-3",
       "chunk": "Let's propose ~",
       "chunkKo": "~을 제안하죠",
       "example": "Let's propose Thursday at 4 p.m. CET.",
       "exampleKo": "레츠 프로포즈 써스데이 앳 포 피엠 씨이티.",
       "exampleMean": "목요일 CET 오후 4시를 제안하죠.",
       "tip": "propose + 시간. 상대에게 보낼 제안 시간을 정할 때 써요.",
       "audio": "audio/chunk-b-d7-3.mp3"
      },
      {
       "id": "b-d7-4",
       "chunk": "I'll send the invite within the hour.",
       "chunkKo": "한 시간 안에 초대를 보낼게요",
       "example": "I'll send the invite within the hour.",
       "exampleKo": "아일 센 디 인바이트 위씬 디 아워.",
       "exampleMean": "한 시간 안에 초대를 보낼게요.",
       "tip": "within은 '~ 안에(이내)'. in an hour(한 시간 후)와 구분하세요.",
       "audio": "audio/chunk-b-d7-4.mp3"
      }
     ],
     "roleplays": [
      {
       "id": "rp-b-d7-1",
       "situation": "랩업 미팅 후 다음 단계 확정 (베를린-서울)",
       "q": "Great meeting. Can you summarize the next steps for me?",
       "qKo": "그레잇 미팅. 캔 유 썸머라이즈 더 넥스트 스텝스 펄 미?",
       "qMean": "좋은 회의였습니다. 다음 단계를 요약해 주시겠어요?",
       "qAudio": "audio/rp-b-d7-1-q.mp3",
       "a": "Bottom line, the pilot is approved. I'll send the contract draft by Tuesday 11 a.m. CET, which is 7 p.m. KST. The kickoff will be Thursday at 10 a.m. CET, which is 6 p.m. KST. If that time doesn't work, we'll send a recording and a written recap within the hour.",
       "aKo": "바텀 라인, 더 파일럿 이즈 어프루브드. 아일 센 더 컨트랙트 드래프트 바이 튜즈데이 일레븐 에이엠 씨이티, 위치 이즈 세븐 피엠 케이에스티. 더 킥오프 윌 비 써스데이 앳 텐 에이엠 씨이티, 위치 이즈 식스 피엠 케이에스티. 이프 댓 타임 더즌트 웍, 위윌 센 어 레코딩 앤 어 리튼 리캡 위씬 디 아워.",
       "aMean": "결론부터 말하면 파일럿이 승인됐습니다. 화요일 CET 오전 11시, 즉 KST 오후 7시까지 계약서 초안을 보내겠습니다. 킥오프는 목요일 CET 오전 10시, 즉 KST 오후 6시에 진행합니다. 그 시간이 안 되면 한 시간 안에 녹화본과 서면 요약을 보내겠습니다.",
       "aAudio": "audio/rp-b-d7-1-a.mp3",
       "tip": "회의 마무리는 '결론 → 누가 무엇을 언제까지(CET·KST) → 대안'로. 'within the hour'(한 시간 안에)와 'by + 시각'을 정확히 구분해서 써 보세요.",
       "formula": [
        "결론 먼저 — 'Bottom line, the pilot is approved.'",
        "다음 액션·마감 — 'I'll send the contract draft by Tuesday 11 a.m. CET (7 p.m. KST).'",
        "대안 제시 — 'If that time doesn't work, we'll send a recording and a written recap within the hour.'"
       ]
      }
     ],
     "quiz": [
      {
       "id": "qz-b-d7-1",
       "type": "blank",
       "prompt": "‘한 시간 안에 초대를 보낼게요.’ — 빈칸에 알맞은 말을 고르세요.",
       "sentence": "I'll send the invite ___ the hour.",
       "options": [
        "at",
        "in",
        "during",
        "within"
       ],
       "answer": "within",
       "explain": "I'll send the invite within the hour. ‘한 시간 안에 초대를 보낼게요’. within은 ‘~ 이내에(그 시간이 끝나기 전에)’라는 뜻이에요. in an hour(1시간 후에)와 구분하세요."
      },
      {
       "id": "qz-b-d7-2",
       "type": "order",
       "prompt": "‘계약서는 누가 언제까지 보내나요?’가 되도록 단어를 순서대로 누르세요.",
       "words": [
        "Who",
        "sends",
        "the",
        "contract,",
        "and",
        "by",
        "when?"
       ],
       "explain": "Who sends ~, and by when? ‘누가 ~을 언제까지 보내나요?’. 주어 Who가 3인칭 단수라서 sends(-s)를 쓰고, ‘언제까지’는 by when을 문장 끝에 둬요."
      }
     ]
    }
   ],
   "acronyms": [
    {
     "abbr": "PO",
     "full": "Project Officer",
     "ko": "프로젝트 오피서",
     "desc": "PM 옆에서 회의록·일정·문서·팀 간 조율을 챙기는 핵심 실무 역할"
    },
    {
     "abbr": "PM",
     "full": "Project Manager",
     "ko": "프로젝트 매니저",
     "desc": "하나의 프로젝트 전체 일정·예산·품질을 책임지는 관리자"
    },
    {
     "abbr": "PMO",
     "full": "Project Management Office",
     "ko": "프로젝트 관리 조직",
     "desc": "여러 프로젝트의 진행 표준과 관리를 총괄하는 부서"
    },
    {
     "abbr": "CET",
     "full": "Central European Time",
     "ko": "중부유럽 표준시",
     "desc": "벨기에 본사 겨울 기준 시간 (한국보다 8시간 느림 · 서머타임은 CEST, 7시간 느림)"
    },
    {
     "abbr": "CEST",
     "full": "Central European Summer Time",
     "ko": "중부유럽 서머타임",
     "desc": "여름철에 CET 대신 쓰는 시간 (한국보다 7시간 느림)"
    },
    {
     "abbr": "KST",
     "full": "Korea Standard Time",
     "ko": "한국 표준시",
     "desc": "한국 시간 기준 (예: 오후 8시 KST = 정오 12시 CET)"
    },
    {
     "abbr": "CR",
     "full": "Change Request",
     "ko": "변경 요청",
     "desc": "진행 중이던 프로젝트의 기능·일정·범위를 수정해 달라는 공식 요청"
    },
    {
     "abbr": "BLUF",
     "full": "Bottom Line Up Front",
     "ko": "두괄식 보고",
     "desc": "배경 설명보다 결론과 핵심 답을 맨 첫 줄에 먼저 말하는 외국계 보고 방식"
    },
    {
     "abbr": "ETA",
     "full": "Estimated Time of Arrival",
     "ko": "예상 완료 시점",
     "desc": "작업·전달이 끝날 것으로 예상되는 시점 (예: ETA 5 PM CET)"
    },
    {
     "abbr": "EOD",
     "full": "End of Day",
     "ko": "오늘 업무 종료 시까지",
     "desc": "오늘 업무가 끝나는 시간까지, 즉 '오늘 안에' (예: by EOD)"
    },
    {
     "abbr": "ASAP",
     "full": "As Soon As Possible",
     "ko": "가능한 한 빨리",
     "desc": "다급할 때 쓰지만 구체적인 시각을 함께 주는 게 좋아요"
    },
    {
     "abbr": "FYI",
     "full": "For Your Information",
     "ko": "참고로 공유",
     "desc": "결정이나 요청 없이 그냥 참고하라고 공유할 때"
    },
    {
     "abbr": "TBD",
     "full": "To Be Determined",
     "ko": "추후 결정",
     "desc": "아직 정해지지 않은 일정·담당자를 표시할 때"
    },
    {
     "abbr": "API",
     "full": "Application Programming Interface",
     "ko": "응용프로그램 연동 규격",
     "desc": "프로그램끼리 데이터를 주고받는 창구 (예: API integration)"
    },
    {
     "abbr": "QA",
     "full": "Quality Assurance",
     "ko": "품질 검증",
     "desc": "출시 전에 오류와 품질을 점검하는 과정"
    },
    {
     "abbr": "WIP",
     "full": "Work In Progress",
     "ko": "진행 중",
     "desc": "아직 완료되지 않고 진행 중인 작업"
    },
    {
     "abbr": "OOO",
     "full": "Out Of Office",
     "ko": "부재중",
     "desc": "자리를 비웠거나 휴가 중인 상태 (예: I'm OOO tomorrow)"
    },
    {
     "abbr": "RSVP",
     "full": "Répondez s'il vous plaît",
     "ko": "회신 부탁드립니다",
     "desc": "초대·회의에 참석 여부를 회신해 달라는 표시"
    }
   ]
  }
 ]
};
