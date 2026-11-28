(function (root) {
  'use strict';

  // 8 iconic dating & attachment archetypes (bilingual EN / KO)
  const ARCHETYPES = [
    {
      id: 'velvet_strategist',
      code: 'VS',
      accent: '#e8c488',
      secondary: '#c084fc',
      en: {
        name: 'Velvet Strategist',
        tagline: 'Calm aura, razor-sharp intuition, slow to open — unforgettable once you do.',
        vibe: 'Quiet luxury & controlled gravity',
        superpower: 'You read subtext in seconds and never chase what diminishes your standards.',
        redFlag: 'Testing people silently instead of stating what you actually need.',
        greenFlag: 'Fiercely loyal once trust is earned; turns chaos into calm.',
        idealMatch: 'Golden Devotee or Slow-Burn Architect',
        forecast2027: 'Q1–Q2 rewards lowering the armor 15% faster with someone who proves consistency early.',
        dateVibe: 'Dimly lit jazz bar, bookstore walk, or late-night rooftop coffee.'
      },
      ko: {
        name: '벨벳 전략가',
        tagline: '차분한 아우라와 예리한 직감, 쉽게 마음을 열지 않지만 한번 빠지면 대체 불가.',
        vibe: '조용한 고급감과 절제된 흡입력',
        superpower: '상대의 행간을 몇 초 만에 읽고, 자존감을 깎는 관계는 절대 붙잡지 않음.',
        redFlag: '원하는 걸 말로 하기보다 속으로 조용히 테스트하다 혼자 결론 내리는 습관.',
        greenFlag: '신뢰가 쌓이면 끝까지 책임지는 깊은 의리와 안정감.',
        idealMatch: '골든 헌신가 또는 슬로우번 설계자',
        forecast2027: '2027년 상반기, 일관된 태도를 보여주는 사람에게는 방어막을 15%만 더 빨리 내려도 큰 전환점이 옵니다.',
        dateVibe: '조용한 재즈바, 심야 서점 산책, 루프탑 커피.'
      }
    },
    {
      id: 'midnight_magnet',
      code: 'MM',
      accent: '#f43f5e',
      secondary: '#fb923c',
      en: {
        name: 'Midnight Magnet',
        tagline: 'High chemistry, electric banter, allergic to boring small talk.',
        vibe: 'Main-character tension & cinematic timing',
        superpower: 'You turn ordinary Tuesday texts into unforgettable core memories.',
        redFlag: 'Confusing emotional rollercoaster adrenaline with real compatibility.',
        greenFlag: 'Makes partners feel deeply seen, desired, and alive.',
        idealMatch: 'Quiet Anchor or Velvet Strategist',
        forecast2027: 'Your 2027 plot twist: the person who feels peaceful AND electric wins by autumn.',
        dateVibe: 'Spontaneous night drive, hidden cocktail speakeasy, live indie gig.'
      },
      ko: {
        name: '미드나잇 마그넷',
        tagline: '강렬한 케미와 쫀득한 티키타카, 지루한 스몰톡은 본능적으로 거부.',
        vibe: '영화 같은 텐션과 주인공 아우라',
        superpower: '평범한 화요일 밤 카톡도 평생 기억에 남는 장면으로 바꾸는 매력.',
        redFlag: '감정 기복에서 오는 아드레날린을 진짜 운명적 끌림으로 착각하는 경향.',
        greenFlag: '상대가 세상에서 가장 특별하고 사랑받는다고 느끼게 해주는 몰입감.',
        idealMatch: '고요한 닻 또는 벨벳 전략가',
        forecast2027: '2027년 반전 포인트: 불안하지 않으면서도 설레는 사람이 가을 전 결정적 인연으로 다가옵니다.',
        dateVibe: '즉흥 야간 드라이브, 숨은 칵테일 바, 인디 공연.'
      }
    },
    {
      id: 'golden_devotee',
      code: 'GD',
      accent: '#fbbf24',
      secondary: '#fb7185',
      en: {
        name: 'Golden Devotee',
        tagline: 'Warm, expressive, all-in lover who remembers the tiny details.',
        vibe: 'Sunlight energy & effortless devotion',
        superpower: 'You make love feel safe, abundant, and unmistakably real.',
        redFlag: 'Over-investing in someone’s potential before they match your effort.',
        greenFlag: 'Shows up consistently, celebrates wins loudly, repairs fights fast.',
        idealMatch: 'Slow-Burn Architect or Velvet Strategist',
        forecast2027: '2027 shifts from "proving your worth" to receiving reciprocal effort without asking twice.',
        dateVibe: 'Weekend bakery crawl, cooking together, sunset picnic.'
      },
      ko: {
        name: '골든 헌신가',
        tagline: '따뜻하고 표현이 풍부하며, 상대의 사소한 취향까지 기억하는 직진 로맨티스트.',
        vibe: '햇살 같은 온기와 아낌없는 애정',
        superpower: '사랑이 안전하고 풍요롭다는 걸 행동으로 증명하는 따뜻한 에너지.',
        redFlag: '상대가 같은 노력을 보여주기도 전에 가능성만 보고 먼저 과투자하는 습관.',
        greenFlag: '한결같은 연락, 진심 어린 응원, 갈등을 빠르게 풀어내는 회복력.',
        idealMatch: '슬로우번 설계자 또는 벨벳 전략가',
        forecast2027: '2027년은 "내 진심을 증명하는 해"가 아니라 두 번 말하지 않아도 보답받는 관계로 재편됩니다.',
        dateVibe: '주말 베이커리 투어, 함께 요리하기, 노을 피크닉.'
      }
    },
    {
      id: 'slowburn_architect',
      code: 'SA',
      accent: '#38bdf8',
      secondary: '#818cf8',
      en: {
        name: 'Slow-Burn Architect',
        tagline: 'Grounded, intentional, builds love that compounds year after year.',
        vibe: 'Long-term clarity & quiet reliability',
        superpower: 'Your actions match your words 99% of the time — rare gold in modern dating.',
        redFlag: 'Moving so cautiously that high-spark matches wonder if you’re even into them.',
        greenFlag: 'Zero games, rock-solid boundaries, partnership-ready mindset.',
        idealMatch: 'Golden Devotee or Spark Chaser',
        forecast2027: 'Adding 10% more verbal reassurance unlocks the deepest relationship chapter you’ve had in years.',
        dateVibe: 'Art museum afternoon, long dinner conversation, scenic hike.'
      },
      ko: {
        name: '슬로우번 설계자',
        tagline: '단단하고 진중하며, 시간이 지날수록 복리로 깊어지는 사랑을 짓는 타입.',
        vibe: '흔들리지 않는 신뢰와 장기적 안목',
        superpower: '말과 행동의 일치율 99% — 요즘 연애 시장에서 가장 희귀한 진짜 어른 매력.',
        redFlag: '너무 신중해서 호감 표현이 늦어지면 상대가 관심 없다고 오해할 수 있음.',
        greenFlag: '밀당 제로, 건강한 경계선, 진짜 파트너십을 만들 줄 아는 안정감.',
        idealMatch: '골든 헌신가 또는 스파크 체이서',
        forecast2027: '말로 하는 애정 표현을 10%만 늘려도 최근 몇 년 중 가장 깊은 관계가 열립니다.',
        dateVibe: '미술관 전시, 긴 대화의 디너, 경치 좋은 산책.'
      }
    },
    {
      id: 'spark_chaser',
      code: 'SC',
      accent: '#f472b6',
      secondary: '#facc15',
      en: {
        name: 'Spark Chaser',
        tagline: 'Playful, curious, witty — falls hard for minds that keep up.',
        vibe: 'Playful chaos & bright curiosity',
        superpower: 'You keep relationships fresh, funny, and full of shared adventures.',
        redFlag: 'Losing interest the moment routine sets in, or ghosting when emotions get heavy.',
        greenFlag: 'Brings lightness, laughter, and genuine curiosity to every conversation.',
        idealMatch: 'Slow-Burn Architect or Quiet Anchor',
        forecast2027: 'The match that survives past month 3 in 2027 is the one who laughs AND holds ground.',
        dateVibe: 'Arcade + street food, spontaneous road trip, trivia or comedy night.'
      },
      ko: {
        name: '스파크 체이서',
        tagline: '재치 있고 호기심 넘치며, 대화의 결이 맞는 사람에게 순식간에 빠져드는 타입.',
        vibe: '유쾌한 설렘과 반짝이는 호기심',
        superpower: '오래 만나도 연애를 늘 새롭고 웃음 가득한 모험으로 만드는 능력.',
        redFlag: '일상이 반복되거나 감정이 무거워지는 순간 갑자기 흥미가 식거나 회피하는 경향.',
        greenFlag: '대화를 살리는 센스, 가벼운 분위기 메이킹, 진심 어린 호기심.',
        idealMatch: '슬로우번 설계자 또는 고요한 닻',
        forecast2027: '2027년 3개월 고비를 넘기는 인연은 웃음 코드와 중심축을 동시에 가진 사람입니다.',
        dateVibe: '오락실+야시장, 즉흥 근교 드라이브, 스탠드업 코미디.'
      }
    },
    {
      id: 'mirror_empath',
      code: 'ME',
      accent: '#a78bfa',
      secondary: '#f472b6',
      en: {
        name: 'Mirror Empath',
        tagline: 'Deeply attuned, soulful, feels the shift in someone’s tone before they do.',
        vibe: 'Intimate depth & poetic intuition',
        superpower: 'People confess things to you on date two that they’ve never told anyone.',
        redFlag: 'Absorbing your partner’s moods as your fault or shrinking your own needs.',
        greenFlag: 'Unmatched emotional intelligence and healing presence.',
        idealMatch: 'Quiet Anchor or Slow-Burn Architect',
        forecast2027: 'Protecting your emotional bandwidth attracts a partner who pours back into YOU.',
        dateVibe: 'Rainy cafe vinyl listening, botanical garden, deep late-night talks.'
      },
      ko: {
        name: '미러 공감자',
        tagline: '섬세하고 깊은 감수성, 상대의 말투 변화만으로 마음의 온도를 먼저 알아채는 타입.',
        vibe: '깊은 친밀감과 시적인 직관',
        superpower: '두 번째 만남 만에 상대가 누구에게도 못한 속마음을 털어놓게 만드는 힘.',
        redFlag: '상대의 기분 저하를 내 탓으로 돌리거나 내 욕구를 뒤로 미루는 습관.',
        greenFlag: '압도적인 감정 지능과 상대를 치유하는 따뜻한 존재감.',
        idealMatch: '고요한 닻 또는 슬로우번 설계자',
        forecast2027: '감정 에너지를 지키는 기준을 세울수록, 먼저 나를 채워주는 파트너가 들어옵니다.',
        dateVibe: '비 오는 날 LP 카페, 식물원 산책, 새벽 깊은 대화.'
      }
    },
    {
      id: 'wildcard_romantic',
      code: 'WR',
      accent: '#fb7185',
      secondary: '#38bdf8',
      en: {
        name: 'Wildcard Romantic',
        tagline: 'Independent spirit with a secret hopeless-romantic core.',
        vibe: 'Fierce freedom meets unexpected tenderness',
        superpower: 'You refuse performative dating and only show up when it’s 100% authentic.',
        redFlag: 'Pulling away right after a super close weekend to "reclaim space."',
        greenFlag: 'Electric honesty, zero clinginess, fiercely protective of true intimacy.',
        idealMatch: 'Velvet Strategist or Midnight Magnet',
        forecast2027: 'Learning to say "I need a recharge day, not distance from you" changes everything.',
        dateVibe: 'Vintage flea market, rooftop stargazing, unplanned weekend getaway.'
      },
      ko: {
        name: '와일드카드 로맨티스트',
        tagline: '겉은 쿨한 자유영혼이지만 속에는 누구보다 뜨거운 낭만을 숨긴 반전 타입.',
        vibe: '자유로움 속 예상치 못한 다정함',
        superpower: '형식적인 연애를 거부하고 진심이 움직일 때만 100% 몰입하는 솔직함.',
        redFlag: '아주 가까워진 주말 직후 혼자만의 시간을 찾느라 갑자기 거리를 두는 패턴.',
        greenFlag: '집착 없는 쿨함, 꾸밈없는 진정성, 내 사람 앞에서의 반전 다정함.',
        idealMatch: '벨벳 전략가 또는 미드나잇 마그넷',
        forecast2027: '"멀어지려는 게 아니라 충전 하루가 필요해"라는 한마디가 2027년 연애를 바꿉니다.',
        dateVibe: '빈티지 마켓, 별 보는 드라이브, 무계획 주말 여행.'
      }
    },
    {
      id: 'quiet_anchor',
      code: 'QA',
      accent: '#34d399',
      secondary: '#38bdf8',
      en: {
        name: 'Quiet Anchor',
        tagline: 'Steady heartbeat, emotionally fluent, makes chaos feel instantly safe.',
        vibe: 'Effortless calm & rare emotional maturity',
        superpower: 'You stay grounded during conflict and turn misunderstandings into closeness.',
        redFlag: 'Playing therapist for emotionally unavailable people for way too long.',
        greenFlag: 'Consistent presence, calm communication, zero drama.',
        idealMatch: 'Midnight Magnet or Mirror Empath',
        forecast2027: '2027 is your reward year — stop rescuing projects and pick an equal partner.',
        dateVibe: 'Home-cooked wine night, coastal walk, cozy bookstore cafe.'
      },
      ko: {
        name: '고요한 닻',
        tagline: '흔들리지 않는 심박수와 성숙한 감정 언어, 곁에 있으면 불안이 사라지는 타입.',
        vibe: '여유로운 평온함과 드문 감정적 성숙',
        superpower: '갈등 속에서도 중심을 잃지 않고 오해를 더 깊은 신뢰로 바꾸는 힘.',
        redFlag: '감정적으로 준비 안 된 상대의 상담사 역할을 너무 오래 떠맡는 습관.',
        greenFlag: '변함없는 태도, 차분한 소통, 감정 소모 없는 편안함.',
        idealMatch: '미드나잇 마그넷 또는 미러 공감자',
        forecast2027: '2027년은 보상의 해 — 고쳐 써야 할 사람 대신 이미 준비된 동등한 파트너를 고르세요.',
        dateVibe: '홈쿠킹 와인, 해변 산책, 조용한 북카페.'
      }
    }
  ];

  // 8 razor-sharp dating psychology questions
  // Each option adds to 4 axes: sec (Secure), anx (Anxious/Devotion), avo (Avoidant/Space), mag (Magnetism/Spark)
  const QUESTIONS = [
    {
      id: 'q1',
      en: {
        prompt: 'They leave your flirty text on read for 6 hours. Your honest first instinct?',
        options: [
          { label: 'Assume they’re busy and get on with my day — reply warmly later.', w: { sec: 3, anx: 0, avo: 1, mag: 1 } },
          { label: 'Re-read my last text twice and wonder if I said something weird.', w: { sec: 0, anx: 3, avo: 0, mag: 1 } },
          { label: 'Mentally detach 20% and match their exact reply delay.', w: { sec: 0, anx: 1, avo: 3, mag: 1 } },
          { label: 'Drop a playful meme or witty follow-up when I feel like it — no ego.', w: { sec: 1, anx: 1, avo: 0, mag: 3 } }
        ]
      },
      ko: {
        prompt: '설레는 톡을 보냈는데 6시간째 읽씹(또는 안읽씹). 솔직한 첫 반응은?',
        options: [
          { label: '바쁜가 보다 하고 내 할 일 집중 — 나중에 답 오면 편하게 이어감.', w: { sec: 3, anx: 0, avo: 1, mag: 1 } },
          { label: '내가 보낸 마지막 톡을 두 번 다시 읽으며 말실수했나 체크함.', w: { sec: 0, anx: 3, avo: 0, mag: 1 } },
          { label: '마음을 20% 접고, 나도 똑같이 6시간 뒤에 답장할 준비를 함.', w: { sec: 0, anx: 1, avo: 3, mag: 1 } },
          { label: '눈치 안 보고 재밌는 밈이나 센스 있는 한마디로 분위기 다시 띄움.', w: { sec: 1, anx: 1, avo: 0, mag: 3 } }
        ]
      }
    },
    {
      id: 'q2',
      en: {
        prompt: 'What creates instant, undeniable attraction for you on a first date?',
        options: [
          { label: 'Sharp banter, eye contact, and effortless tension.', w: { sec: 0, anx: 0, avo: 1, mag: 3 } },
          { label: 'Warmth, thoughtful listening, and feeling genuinely prioritized.', w: { sec: 1, anx: 3, avo: 0, mag: 1 } },
          { label: 'Calm confidence, zero bragging, and consistent follow-through.', w: { sec: 3, anx: 0, avo: 1, mag: 0 } },
          { label: 'A little mystery and someone who clearly has their own rich life.', w: { sec: 1, anx: 0, avo: 3, mag: 2 } }
        ]
      },
      ko: {
        prompt: '첫 데이트에서 "어, 이 사람 좀 끌린다" 확 오는 결정적 포인트는?',
        options: [
          { label: '쫀득한 티키타카, 눈빛, 묘하게 흐르는 긴장감.', w: { sec: 0, anx: 0, avo: 1, mag: 3 } },
          { label: '따뜻한 경청, 세심한 배려, 나를 진심으로 챙겨주는 느낌.', w: { sec: 1, anx: 3, avo: 0, mag: 1 } },
          { label: '과시 없는 차분한 자신감과 말·행동의 일관성.', w: { sec: 3, anx: 0, avo: 1, mag: 0 } },
          { label: '약간의 신비감과 자기만의 세계가 탄탄해 보이는 독립성.', w: { sec: 1, anx: 0, avo: 3, mag: 2 } }
        ]
      }
    },
    {
      id: 'q3',
      en: {
        prompt: 'A real disagreement pops up. What is your signature conflict move?',
        options: [
          { label: 'Pause, name the core issue calmly, and solve it as a team.', w: { sec: 3, anx: 0, avo: 0, mag: 1 } },
          { label: 'Want to talk it out IMMEDIATELY — silence hurts more than arguing.', w: { sec: 0, anx: 3, avo: 0, mag: 1 } },
          { label: 'Need solo cooldown time first; talking heatedly makes me shut down.', w: { sec: 1, anx: 0, avo: 3, mag: 0 } },
          { label: 'Get honest and passionate fast, then break the ice with humor.', w: { sec: 0, anx: 1, avo: 0, mag: 3 } }
        ]
      },
      ko: {
        prompt: '연인과 진짜 의견 충돌이 생겼을 때, 나의 시그니처 대응은?',
        options: [
          { label: '잠깐 숨 고르고 핵심만 차분하게 정리해서 팀처럼 해결함.', w: { sec: 3, anx: 0, avo: 0, mag: 1 } },
          { label: '지금 바로 풀어야 직성이 풀림 — 침묵이 다툼보다 더 힘듦.', w: { sec: 0, anx: 3, avo: 0, mag: 1 } },
          { label: '혼자 생각 정리할 시간이 먼저 필요함. 감정 격해지면 입이 닫힘.', w: { sec: 1, anx: 0, avo: 3, mag: 0 } },
          { label: '솔직하게 할 말 다 털고, 유머로 어색함 깨면서 빠르게 화해함.', w: { sec: 0, anx: 1, avo: 0, mag: 3 } }
        ]
      }
    },
    {
      id: 'q4',
      en: {
        prompt: 'After an amazing, super-close 48-hour weekend together, Monday feels like...',
        options: [
          { label: 'I already miss them and send a sweet morning recap text.', w: { sec: 1, anx: 3, avo: 0, mag: 1 } },
          { label: 'Happy and grounded — excited for our next plan mid-week.', w: { sec: 3, anx: 1, avo: 0, mag: 1 } },
          { label: 'Loved it, AND I deeply crave a quiet solo night to reset my brain.', w: { sec: 1, anx: 0, avo: 3, mag: 0 } },
          { label: 'Buzzing with energy — already scheming an even better next date.', w: { sec: 1, anx: 0, avo: 0, mag: 3 } }
        ]
      },
      ko: {
        prompt: '완벽하고 초밀착이었던 48시간 주말 데이트 직후, 월요일 아침 내 기분은?',
        options: [
          { label: '벌써 보고 싶어서 다정한 아침 후기 톡부터 보냄.', w: { sec: 1, anx: 3, avo: 0, mag: 1 } },
          { label: '든든하고 기분 좋음 — 주중에 만날 다음 약속이 자연스럽게 기대됨.', w: { sec: 3, anx: 1, avo: 0, mag: 1 } },
          { label: '너무 좋았지만, 오늘은 꼭 혼자 조용히 충전하는 밤이 필요함.', w: { sec: 1, anx: 0, avo: 3, mag: 0 } },
          { label: '도파민 풀충전 — 다음엔 더 재밌는 데이트 코스를 벌써 구상 중.', w: { sec: 1, anx: 0, avo: 0, mag: 3 } }
        ]
      }
    },
    {
      id: 'q5',
      en: {
        prompt: 'Which dating red flag makes you walk away the fastest?',
        options: [
          { label: 'Hot-and-cold inconsistency or broken promises.', w: { sec: 3, anx: 1, avo: 0, mag: 0 } },
          { label: 'Emotional coldness — making me feel like I’m "too much" for caring.', w: { sec: 0, anx: 3, avo: 0, mag: 1 } },
          { label: 'Clinginess, guilt-tripping, or zero respect for my personal space.', w: { sec: 0, anx: 0, avo: 3, mag: 1 } },
          { label: 'Zero curiosity, predictable routine, or lifeless conversations.', w: { sec: 0, anx: 0, avo: 1, mag: 3 } }
        ]
      },
      ko: {
        prompt: '상대에게서 보이면 가장 빠르게 정이 식는 레드플래그는?',
        options: [
          { label: '왔다 갔다 하는 태도와 사소한 약속을 어기는 일관성 부족.', w: { sec: 3, anx: 1, avo: 0, mag: 0 } },
          { label: '감정적 냉담함 — 진심으로 챙기는 나를 부담스럽게 취급할 때.', w: { sec: 0, anx: 3, avo: 0, mag: 1 } },
          { label: '과도한 집착, 죄책감 유발, 내 개인 시간을 존중하지 않을 때.', w: { sec: 0, anx: 0, avo: 3, mag: 1 } },
          { label: '호기심 제로, 뻔한 패턴, 영혼 없는 단답 대화.', w: { sec: 0, anx: 0, avo: 1, mag: 3 } }
        ]
      }
    },
    {
      id: 'q6',
      en: {
        prompt: 'How do you usually realize you’ve actually fallen for someone?',
        options: [
          { label: 'I start picturing how our real lives, goals, and routines fit together.', w: { sec: 3, anx: 0, avo: 1, mag: 0 } },
          { label: 'I notice tiny details about them and constantly want to brighten their day.', w: { sec: 1, anx: 3, avo: 0, mag: 1 } },
          { label: 'I catch myself letting them into parts of my world I hide from everyone else.', w: { sec: 0, anx: 1, avo: 3, mag: 1 } },
          { label: 'Every song, joke, and random thought suddenly reminds me of them.', w: { sec: 0, anx: 1, avo: 0, mag: 3 } }
        ]
      },
      ko: {
        prompt: '"아, 나 이 사람 진짜 좋아하네" 깨닫는 순간은?',
        options: [
          { label: '서로의 일상, 가치관, 앞으로의 삶이 어떻게 맞물릴지 자연스럽게 그려질 때.', w: { sec: 3, anx: 0, avo: 1, mag: 0 } },
          { label: '상대의 작은 취향이 다 기억나고 하루를 기분 좋게 만들어주고 싶을 때.', w: { sec: 1, anx: 3, avo: 0, mag: 1 } },
          { label: '다른 사람에겐 절대 안 보여주던 내 속마음과 공간을 허용하고 있을 때.', w: { sec: 0, anx: 1, avo: 3, mag: 1 } },
          { label: '듣는 노래, 웃긴 짤, 사소한 생각마다 전부 그 사람이 떠오를 때.', w: { sec: 0, anx: 1, avo: 0, mag: 3 } }
        ]
      }
    },
    {
      id: 'q7',
      en: {
        prompt: 'It’s 2027. What is your #1 non-negotiable goal in love?',
        options: [
          { label: 'A calm, rock-solid partner who builds a real future with me.', w: { sec: 3, anx: 1, avo: 0, mag: 0 } },
          { label: 'Reciprocal devotion — someone who chooses me loudly and clearly.', w: { sec: 1, anx: 3, avo: 0, mag: 1 } },
          { label: 'Deep respect and freedom — two whole people thriving side by side.', w: { sec: 1, anx: 0, avo: 3, mag: 1 } },
          { label: 'Unforgettable chemistry with someone who feels like my favorite adventure.', w: { sec: 0, anx: 0, avo: 0, mag: 3 } }
        ]
      },
      ko: {
        prompt: '2027년 연애에서 절대 양보할 수 없는 단 하나의 기준은?',
        options: [
          { label: '흔들림 없이 미래를 함께 설계할 수 있는 단단한 파트너십.', w: { sec: 3, anx: 1, avo: 0, mag: 0 } },
          { label: '확실한 상호 애정 — 망설임 없이 나를 선택하고 표현해 주는 사람.', w: { sec: 1, anx: 3, avo: 0, mag: 1 } },
          { label: '깊은 존중과 자유 — 각자 빛나면서 나란히 성장하는 관계.', w: { sec: 1, anx: 0, avo: 3, mag: 1 } },
          { label: '평생 질리지 않을 케미와 함께할수록 재밌는 모험 같은 사랑.', w: { sec: 0, anx: 0, avo: 0, mag: 3 } }
        ]
      }
    },
    {
      id: 'q8',
      en: {
        prompt: 'Your best friend describes your dating reputation in one brutally honest line:',
        options: [
          { label: '"High standards, impossible to fool, secretly softer than anyone knows."', w: { sec: 1, anx: 0, avo: 3, mag: 2 } },
          { label: '"Heart of gold — just please stop giving 10/10 effort to 5/10 texters."', w: { sec: 0, anx: 3, avo: 0, mag: 1 } },
          { label: '"Insane chemistry magnet — every crush turns into a Netflix plot."', w: { sec: 0, anx: 1, avo: 0, mag: 3 } },
          { label: '"The most emotionally mature person in the group chat."', w: { sec: 3, anx: 0, avo: 1, mag: 0 } }
        ]
      },
      ko: {
        prompt: '절친이 내 연애 스타일을 뼈 때리게 한 줄 요약한다면?',
        options: [
          { label: '"눈 높고 속이기 불가, 근데 알고 보면 누구보다 여린 겉바속촉."', w: { sec: 1, anx: 0, avo: 3, mag: 2 } },
          { label: '"진심은 100점 — 제발 성의 없는 사람한테까지 100% 주지 좀 마."', w: { sec: 0, anx: 3, avo: 0, mag: 1 } },
          { label: '"미친 케미 제조기 — 썸만 타도 넷플릭스 한 시즌 분량 뽑음."', w: { sec: 0, anx: 1, avo: 0, mag: 3 } },
          { label: '"단톡방에서 연애 상담 제일 잘해주는 유일한 정상인."', w: { sec: 3, anx: 0, avo: 1, mag: 0 } }
        ]
      }
    }
  ];

  // Symmetric 8x8 compatibility matrix (chemistry, stability)
  // Order: VS, MM, GD, SA, SC, ME, WR, QA
  const PAIR_SCORES = {
    '0-0': [81, 84], '0-1': [94, 73], '0-2': [87, 89], '0-3': [84, 93],
    '0-4': [82, 71], '0-5': [86, 82], '0-6': [91, 78], '0-7': [85, 92],
    '1-1': [96, 61], '1-2': [91, 76], '1-3': [83, 85], '1-4': [95, 68],
    '1-5': [92, 74], '1-6': [93, 70], '1-7': [89, 91],
    '2-2': [86, 88], '2-3': [90, 96], '2-4': [88, 79], '2-5': [91, 84],
    '2-6': [85, 72], '2-7': [88, 94],
    '3-3': [80, 95], '3-4': [87, 86], '3-5': [89, 92], '3-6': [82, 81], '3-7': [86, 97],
    '4-4': [93, 66], '4-5': [84, 77], '4-6': [92, 74], '4-7': [88, 89],
    '5-5': [89, 80], '5-6': [86, 73], '5-7': [93, 95],
    '6-6': [88, 71], '6-7': [85, 86],
    '7-7': [84, 96]
  };

  function clamp(n, lo, hi) {
    return Math.max(lo, Math.min(hi, n));
  }

  function scoreAnswers(answers) {
    if (!Array.isArray(answers) || answers.length !== QUESTIONS.length) {
      throw new Error('Expected ' + QUESTIONS.length + ' answers');
    }
    const raw = { sec: 0, anx: 0, avo: 0, mag: 0 };
    for (let i = 0; i < QUESTIONS.length; i++) {
      const idx = Number(answers[i]);
      if (!Number.isInteger(idx) || idx < 0 || idx > 3) {
        throw new Error('Invalid answer at index ' + i);
      }
      const w = QUESTIONS[i].en.options[idx].w;
      raw.sec += w.sec;
      raw.anx += w.anx;
      raw.avo += w.avo;
      raw.mag += w.mag;
    }

    // Normalize each axis to 15..98 for readable radar/bar percentages
    const maxPossible = { sec: 22, anx: 22, avo: 22, mag: 22 };
    const axes = {
      sec: clamp(Math.round(18 + (raw.sec / maxPossible.sec) * 80), 15, 98),
      anx: clamp(Math.round(18 + (raw.anx / maxPossible.anx) * 80), 15, 98),
      avo: clamp(Math.round(18 + (raw.avo / maxPossible.avo) * 80), 15, 98),
      mag: clamp(Math.round(18 + (raw.mag / maxPossible.mag) * 80), 15, 98)
    };

    // Deterministic mapping to all 8 archetypes using dominant + secondary axis
    const ranked = [
      ['sec', raw.sec],
      ['anx', raw.anx],
      ['avo', raw.avo],
      ['mag', raw.mag]
    ].sort((a, b) => b[1] - a[1]);

    const top = ranked[0][0];
    const second = ranked[1][0];
    let archIdx = 0;

    if (top === 'avo') {
      archIdx = (second === 'mag' && raw.mag >= raw.sec) ? 6 : 0; // Wildcard Romantic vs Velvet Strategist
    } else if (top === 'mag') {
      archIdx = (second === 'sec' || raw.sec >= raw.anx + 2) ? 4 : 1; // Spark Chaser vs Midnight Magnet
    } else if (top === 'anx') {
      archIdx = (second === 'avo' || raw.avo >= raw.sec + 1) ? 5 : 2; // Mirror Empath vs Golden Devotee
    } else {
      // top === 'sec'
      archIdx = (second === 'anx' || raw.anx >= raw.avo + 1) ? 7 : 3; // Quiet Anchor vs Slow-Burn Architect
    }

    const archetype = ARCHETYPES[archIdx];
    const shareCode = encodeShareCode(archIdx, axes);

    // Compute rarity percentile (deterministic 7%..19%)
    const rarity = 7 + ((raw.sec * 3 + raw.mag * 5 + archIdx * 7) % 13);

    return {
      archIdx,
      archetype,
      axes,
      raw,
      rarity,
      shareCode
    };
  }

  // Compact 8-char code: LC-<2-letter arch><2 hex/base36 digits for sec/anx/avo/mag bucket>
  // Format: VS4865 (2 letters + 4 digits 0-9 representing quantized axes)
  function encodeShareCode(archIdx, axes) {
    const code = ARCHETYPES[archIdx].code;
    const d1 = clamp(Math.floor(axes.sec / 10), 1, 9);
    const d2 = clamp(Math.floor(axes.anx / 10), 1, 9);
    const d3 = clamp(Math.floor(axes.avo / 10), 1, 9);
    const d4 = clamp(Math.floor(axes.mag / 10), 1, 9);
    return code + '' + d1 + d2 + d3 + d4;
  }

  function decodeShareCode(input) {
    if (!input || typeof input !== 'string') return null;
    const cleaned = input.trim().toUpperCase().replace(/^LC-/, '').replace(/[^A-Z0-9]/g, '');
    if (cleaned.length !== 6) return null;
    const prefix = cleaned.slice(0, 2);
    const archIdx = ARCHETYPES.findIndex((a) => a.code === prefix);
    if (archIdx === -1) return null;
    const digits = cleaned.slice(2);
    if (!/^[1-9]{4}$/.test(digits)) return null;
    const axes = {
      sec: Number(digits[0]) * 10 + 5,
      anx: Number(digits[1]) * 10 + 5,
      avo: Number(digits[2]) * 10 + 5,
      mag: Number(digits[3]) * 10 + 5
    };
    return {
      archIdx,
      archetype: ARCHETYPES[archIdx],
      axes,
      shareCode: cleaned
    };
  }

  function compareProfiles(a, b) {
    const i = Math.min(a.archIdx, b.archIdx);
    const j = Math.max(a.archIdx, b.archIdx);
    const base = PAIR_SCORES[i + '-' + j] || [85, 82];

    // Axis synergy fine-tuning (symmetric!)
    const secAvg = (a.axes.sec + b.axes.sec) / 2;
    const magAvg = (a.axes.mag + b.axes.mag) / 2;
    const pushPull = Math.abs(a.axes.anx - b.axes.avo) + Math.abs(b.axes.anx - a.axes.avo);

    const chemistry = clamp(Math.round(base[0] + (magAvg - 55) * 0.12), 62, 99);
    const stability = clamp(Math.round(base[1] + (secAvg - 55) * 0.16 - (pushPull > 95 ? 4 : 0)), 52, 99);
    const overall = Math.round(chemistry * 0.52 + stability * 0.48);

    const whoTextsFirstScore = clamp(
      Math.round(50 + (a.axes.anx + a.axes.mag - b.axes.anx - b.axes.mag) * 0.35),
      15,
      85
    );

    const tierEn = overall >= 90 ? 'Magnetic Soulmate Tier' : overall >= 83 ? 'High-Voltage Power Pair' : overall >= 76 ? 'Growth & Tension Arc' : 'Plot-Twist Chemistry';
    const tierKo = overall >= 90 ? '운명급 시너지 조합' : overall >= 83 ? '고전압 파워 커플' : overall >= 76 ? '성장과 텐션의 조합' : '반전 케미 조합';

    const triggerEn = (a.axes.anx + b.axes.avo > 130 || b.axes.anx + a.axes.avo > 130)
      ? 'Pursue–withdraw loop: one craves instant reassurance while the other needs 2 hours of quiet cooldown.'
      : (a.axes.mag + b.axes.mag > 135)
        ? 'Two main characters competing for pacing — thrilling highs, but schedule calm check-ins.'
        : 'Subtle mind-reading: both assume the other knows what they want without saying it out loud.';

    const triggerKo = (a.axes.anx + b.axes.avo > 130 || b.axes.anx + a.axes.avo > 130)
      ? '추격-회피 루프: 한쪽은 즉각적인 확신을 원하고, 다른 한쪽은 2시간의 혼자 정리 시간이 필요할 때 어긋남.'
      : (a.axes.mag + b.axes.mag > 135)
        ? '두 명의 주인공 텐션: 설렘은 폭발하지만 가끔은 속도 조절과 차분한 체크인이 필수.'
        : '눈치 게임 함정: 말 안 해도 알 거라고 생각하다가 사소한 서운함이 쌓이는 패턴.';

    const ritualEn = stability >= 86
      ? 'Monthly "no-phone novelty night" keeps your rock-solid bond feeling electric.'
      : 'Use the 20-minute rule: state "I love us, I need 20 mins to reset, then I’m back" before any fight escalates.';

    const ritualKo = stability >= 86
      ? '한 달에 한 번 "폰 끄고 새로운 데이트"를 넣으면 안정감에 설렘까지 완벽해집니다.'
      : '갈등 전 "우리 사이 중요해서 20분만 정리하고 다시 얘기하자" 룰을 쓰면 다툼의 80%가 사라집니다.';

    return {
      chemistry,
      stability,
      overall,
      whoTextsFirstScore,
      tier: { en: tierEn, ko: tierKo },
      trigger: { en: triggerEn, ko: triggerKo },
      ritual: { en: ritualEn, ko: ritualKo }
    };
  }

  const LoveCodeEngine = {
    ARCHETYPES,
    QUESTIONS,
    scoreAnswers,
    encodeShareCode,
    decodeShareCode,
    compareProfiles
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = LoveCodeEngine;
  }
  if (root) {
    root.LoveCodeEngine = LoveCodeEngine;
  }
})(typeof window !== 'undefined' ? window : globalThis);
