export const LANGUAGES = [
  { code: 'en', native: 'English', en: 'English', region: 'Pan-India' },
  { code: 'hi', native: 'हिन्दी', en: 'Hindi', region: 'North India' },
  { code: 'bn', native: 'বাংলা', en: 'Bengali', region: 'West Bengal, Tripura' },
  { code: 'te', native: 'తెలుగు', en: 'Telugu', region: 'Telangana, AP' },
  { code: 'mr', native: 'मराठी', en: 'Marathi', region: 'Maharashtra' },
  { code: 'ta', native: 'தமிழ்', en: 'Tamil', region: 'Tamil Nadu' },
  { code: 'gu', native: 'ગુજરાતી', en: 'Gujarati', region: 'Gujarat' },
  { code: 'ur', native: 'اردو', en: 'Urdu', region: 'J&K, UP, Bihar' },
  { code: 'kn', native: 'ಕನ್ನಡ', en: 'Kannada', region: 'Karnataka' },
  { code: 'or', native: 'ଓଡ଼ିଆ', en: 'Odia', region: 'Odisha' },
  { code: 'ml', native: 'മലയാളം', en: 'Malayalam', region: 'Kerala' },
  { code: 'pa', native: 'ਪੰਜਾਬੀ', en: 'Punjabi', region: 'Punjab' },
];

export const ELECTION_TYPES = [
  {
    id: 'lok-sabha',
    title: 'Lok Sabha Elections',
    titleHi: 'लोक सभा चुनाव',
    description: 'General elections to choose 543 Members of Parliament for the lower house. The party/coalition with a majority forms the Central Government.',
    descriptionHi: 'निचले सदन के लिए 543 सांसदों को चुनने के लिए आम चुनाव। बहुमत वाली पार्टी/गठबंधन केंद्र सरकार बनाती है।',
    meta1: '543 Constituencies',
    meta2: 'Every 5 Years',
    color: 'saffron',
    icon: 'building',
  },
  {
    id: 'vidhan-sabha',
    title: 'Vidhan Sabha Elections',
    titleHi: 'विधान सभा चुनाव',
    description: 'State Assembly elections to choose MLAs. The winning party/coalition forms the State Government led by the Chief Minister.',
    descriptionHi: 'विधायकों को चुनने के लिए राज्य विधानसभा चुनाव। जीतने वाली पार्टी/गठबंधन मुख्यमंत्री के नेतृत्व में राज्य सरकार बनाती है।',
    meta1: '28 States + UTs',
    meta2: 'Independent Cycles',
    color: 'navy',
    icon: 'users',
  },
  {
    id: 'local',
    title: 'Local Body Elections',
    titleHi: 'स्थानीय निकाय चुनाव',
    description: 'Elections for Panchayats (rural) and Municipal bodies (urban). These elect leaders closest to the people.',
    descriptionHi: 'पंचायतों (ग्रामीण) और नगरपालिका निकायों (शहरी) के लिए चुनाव। ये लोगों के निकटतम नेताओं को चुनते हैं।',
    meta1: '2.5L+ Panchayats',
    meta2: 'State-Managed',
    color: 'green',
    icon: 'home',
  },
];

export const VOTING_STEPS = [
  {
    id: 1,
    title: 'Check Eligibility',
    titleHi: 'पात्रता जांचें',
    description: 'Verify you are an Indian citizen aged 18 or above with valid address proof.',
    descriptionHi: 'सत्यापित करें कि आप 18 वर्ष या उससे अधिक आयु के भारतीय नागरिक हैं और वैध पते का प्रमाण है।',
    icon: 'check-circle',
  },
  {
    id: 2,
    title: 'Register to Vote',
    titleHi: 'मतदाता के रूप में पंजीकरण करें',
    description: 'Fill Form 6 on NVSP portal or visit your local BLO office.',
    descriptionHi: 'NVSP पोर्टल पर फॉर्म 6 भरें या अपने स्थानीय BLO कार्यालय जाएं।',
    icon: 'clipboard',
  },
  {
    id: 3,
    title: 'Get EPIC',
    titleHi: 'EPIC प्राप्त करें',
    description: 'After verification, receive your Electoral Photo Identity Card (EPIC).',
    descriptionHi: 'सत्यापन के बाद, अपना मतदाता फोटो पहचान पत्र (EPIC) प्राप्त करें।',
    icon: 'id-card',
  },
  {
    id: 4,
    title: 'Find Polling Station',
    titleHi: 'मतदान केंद्र खोजें',
    description: 'Check your voter ID or use the electoral search portal to find your polling station.',
    descriptionHi: 'अपने मतदाता पहचान पत्र का उपयोग करें या अपना मतदान केंद्र खोजने के लिए चुनाव खोज पोर्टल का उपयोग करें।',
    icon: 'map-pin',
  },
  {
    id: 5,
    title: 'Cast Your Vote',
    titleHi: 'अपना वोट डालें',
    description: 'On election day, go to your polling station, verify your identity, and cast your vote on the EVM.',
    descriptionHi: 'चुनाव के दिन, अपने मतदान केंद्र जाएं, अपनी पहचान सत्यापित करें, और EVM पर अपना वोट डालें।',
    icon: 'vote',
  },
];

export const GLOSSARY_TERMS = [
  { term: 'EPIC', definition: 'Electoral Photo Identity Card - the official voter ID card in India.', definitionHi: 'इलेक्टोरल फोटो आइडेंटिटी कार्ड - भारत में आधिकारिक मतदाता पहचान पत्र।' },
  { term: 'EVM', definition: 'Electronic Voting Machine - device used to record votes in Indian elections.', definitionHi: 'इलेक्ट्रॉनिक वोटिंग मशीन - भारतीय चुनावों में वोट रिकॉर्ड करने के लिए उपयोग किए जाने वाले उपकरण।' },
  { term: 'VVPAT', definition: 'Voter Verifiable Paper Audit Trail - prints a slip showing the vote for verification.', definitionHi: 'मतदाता सत्यापनीय पेपर ऑडिट ट्रेल - सत्यापन के लिए वोट दिखाने वाला प्रिंट करता है।' },
  { term: 'BLO', definition: 'Booth Level Officer - responsible for voter registration in a specific area.', definitionHi: 'बूथ स्तरीय अधिकारी - किसी विशेष क्षेत्र में मतदाता पंजीकरण के लिए जिम्मेदार।' },
  { term: 'NOTA', definition: 'None of the Above - option to reject all candidates if unsatisfied.', definitionHi: 'ऊपर में से कोई नहीं - सभी उम्मीदवारों को अस्वीकार करने का विकल्प।' },
  { term: 'Model Code of Conduct', definition: 'Guidelines that political parties must follow during elections.', definitionHi: 'दिशानिर्देश जिनका चुनाव के दौरान राजनीतिक दलों को पालन करना होता है।' },
  { term: 'Census', definition: 'Official count of the population conducted every 10 years.', definitionHi: 'प्रत्येक 10 वर्ष में किया जाने वाला जनसंख्या की आधिकारिक गणना।' },
  { term: 'Constituency', definition: 'A geographic area represented by an elected member (MP or MLA).', definitionHi: 'एक चुने हुए सदस्य (सांसद या विधायक) द्वारा प्रतिनिधित्व किया जाने वाला एक भौगोलिक क्षेत्र।' },
  { term: 'Synonym', definition: 'A word that means the same as another word in the same language.', definitionHi: 'एक शब्द जो एक ही भाषा में दूसरे शब्द के समान अर्थ रखता है।' },
  { term: 'Crossover', definition: 'When a voter switches from one political party to another.', definitionHi: 'जब कोई मतदाता एक राजनीतिक दल से दूसरे दल में स्विच करता है।' },
];

export const FAQ_DATA = [
  {
    category: 'Voter Registration',
    questions: [
      {
        q: 'Who is eligible to vote in India?',
        qHi: 'भारत में कौन मतदान के लिए पात्र है?',
        a: 'Any Indian citizen who is 18 years or above on the qualifying date (January 1 of the year) and has a valid address proof is eligible to register as a voter.',
        aHi: '1 जनवरी को योग्यता तिथि के रूप में 18 वर्ष या उससे अधिक आयु का कोई भी भारतीय नागरिक जिसके पास वैध पते का प्रमाण है, मतदाता के रूप में पंजीकरण करने के लिए पात्र है।'
      },
      {
        q: 'How do I register to vote?',
        qHi: 'मैं मतदाता के रूप में कैसे पंजीकरण करूं?',
        a: 'You can register online through the NVSP portal (nvsp.in) by filling Form 6, or visit your local Booth Level Officer (BLO) or Electoral Registration Officer.',
        aHi: 'आप फॉर्म 6 भरकर NVSP पोर्टल (nvsp.in) के माध्यम से ऑनलाइन पंजीकरण कर सकते हैं, या अपने स्थानीय बूथ स्तरीय अधिकारी (BLO) या निर्वाचक रजिस्ट्रीकरण अधिकारी से मिल सकते हैं।'
      },
    ]
  },
  {
    category: 'Voting Process',
    questions: [
      {
        q: 'What should I bring to the polling station?',
        qHi: 'मतदान केंद्र में क्या ले जाना चाहिए?',
        a: 'Bring your EPIC (Voter ID) or any valid photo ID proof like Aadhaar, Passport, Driving License, etc.',
        aHi: 'अपना EPIC (मतदाता पहचान पत्र) या आधार, पासपोर्ट, ड्राइविंग लाइसेंस जैसा कोई भी वैध फोटो पहचान प्रमाण लाएं।'
      },
      {
        q: 'What is NOTA?',
        qHi: 'NOTA क्या है?',
        a: 'NOTA (None of the Above) is an option that allows voters to reject all candidates if they do not wish to vote for any of them.',
        aHi: 'NOTA (ऊपर में से कोई नहीं) एक विकल्प है जो मतदाताओ को यदि वे किसी भी उम्मीदवार के लिए वोट नहीं देना चाहते तो सभी उम्मीदवारों को अस्वीकार करने की अनुमति देता है।'
      },
    ]
  },
  {
    category: 'Election Schedule',
    questions: [
      {
        q: 'When are Lok Sabha elections held?',
        qHi: 'लोक सभा चुनाव कब होते हैं?',
        a: 'Lok Sabha elections are held every 5 years. The Election Commission of India announces the schedule before each election.',
        aHi: 'लोक सभा चुनाव हर 5 साल में होते हैं। भारत का चुनाव आयोग हर चुनाव से पहले कार्यक्रम की घोषणा करता है।'
      },
    ]
  },
];

export const ELECTION_TIMELINE = [
  { year: 1952, event: 'First General Elections', description: 'The first Lok Sabha elections were held. Over 17 crore voters participated.' },
  { year: 1952, event: 'State Assembly Elections', description: 'First Vidhan Sabha elections held simultaneously.' },
  { year: 1962, event: 'Fourth General Elections', description: 'Over 10 crore voters participated in the fourth Lok Sabha elections.' },
  { year: 1971, event: 'Landmark Elections', description: 'Indira Gandhi led Congress to a historic victory with 352 seats.' },
  { year: 1975, event: 'Emergency Declared', description: 'State of Emergency declared, elections postponed.' },
  { year: 1977, event: 'Janata Party Victory', description: 'First non-Congress government formed at the center.' },
  { year: 1984, event: 'Rajiv Gandhi Era', description: 'Congress returned with massive mandate after Rajiv Gandhi became PM.' },
  { year: 1996, event: 'Coalition Era Begins', description: 'Start of era of coalition governments at center.' },
  { year: 2014, event: 'Modi Era Begins', description: 'BJP-led NDA forms majority government with Narendra Modi as PM.' },
  { year: 2019, event: 'Second Modi Term', description: 'BJP re-elected with even larger majority. Voter turnout reached record 67%.' },
  { year: 2024, event: '2024 General Elections', description: 'Largest ever election with 97 crore registered voters across 7 phases.' },
];

export const ELECTION_DATA = [
  { year: 2019, seats: 543, turnout: 67.4, winner: 'NDA', margin: '303' },
  { year: 2014, seats: 543, turnout: 66.4, winner: 'NDA', margin: '282' },
  { year: 2009, seats: 543, turnout: 58.2, winner: 'UPA', margin: '262' },
  { year: 2004, seats: 543, turnout: 58.0, winner: 'UPA', margin: '217' },
  { year: 1999, seats: 543, turnout: 60.5, winner: 'NDA', margin: '179' },
  { year: 1998, seats: 543, turnout: 61.97, winner: 'NDA', margin: '182' },
  { year: 1996, seats: 543, turnout: 57.9, winner: 'United Front', margin: '165' },
  { year: 1991, seats: 543, turnout: 55.95, winner: 'Congress', margin: '244' },
];

export const QUIZ_QUESTIONS = [
  {
    question: 'What is the minimum age to vote in India?',
    questionHi: 'भारत में वोट करने की न्यूनतम आयु क्या है?',
    options: ['16 years', '18 years', '21 years', '25 years'],
    correct: 1,
    explanation: 'The minimum voting age in India is 18 years, lowered from 21 in 1988 by the 61st Constitutional Amendment.',
    explanationHi: 'भारत में न्यूनतम मतदान आयु 18 वर्ष है, जिसे 1988 में 61वें संवैधानिक संशोधन द्वारा 21 से घटाकर 18 किया गया।'
  },
  {
    question: 'How many members are elected to Lok Sabha?',
    questionHi: 'लोक सभा में कितने सदस्य चुने जाते हैं?',
    options: ['545', '543', '550', '542'],
    correct: 1,
    explanation: '543 members are directly elected from Parliamentary constituencies. 2 are nominated from the Anglo-Indian community.',
    explanationHi: '543 सदस्य संसदीय निर्वाचन क्षेत्रों से सीधे चुने जाते हैं। 2 एंग्लो-इंडियन समुदाय से मनोनीत होते हैं।'
  },
  {
    question: 'What does EVM stand for?',
    questionHi: 'EVM का क्या अर्थ है?',
    options: ['Electronic Voting Machine', 'Election Vote Monitor', 'Electronic Voter Management', 'Emergency Voting Method'],
    correct: 0,
    explanation: 'EVM stands for Electronic Voting Machine, used in Indian elections since 1982.',
    explanationHi: 'EVM का अर्थ इलेक्ट्रॉनिक वोटिंग मशीन है, जो 1982 से भारतीय चुनावों में उपयोग होती है।'
  },
  {
    question: 'Who appoints the Election Commissioners?',
    questionHi: 'चुनाव आयुक्तों की नियुक्ति कौन करता है?',
    options: ['Prime Minister', 'President', 'Parliament', 'Supreme Court'],
    correct: 1,
    explanation: 'The President of India appoints the Chief Election Commissioner and Election Commissioners.',
    explanationHi: 'भारत के राष्ट्रपति मुख्य चुनाव आयुक्त और चुनाव आयुक्तों की नियुक्ति करते हैं।'
  },
  {
    question: 'What is the term of Lok Sabha?',
    questionHi: 'लोक सभा का कार्यकाल क्या है?',
    options: ['4 years', '5 years', '6 years', '3 years'],
    correct: 1,
    explanation: 'The Lok Sabha has a term of 5 years unless dissolved earlier. It can be dissolved before completion if no party has a majority.',
    explanationHi: 'लोक सभा का कार्यकाल 5 वर्ष है जब तक पहले भंग न किया जाए। यदि किसी पार्टी के पास बहुमत न हो तो समाप्ति से पहले भंग किया जा सकता है।'
  },
  {
    question: 'What is NOTA?',
    questionHi: 'NOTA क्या है?',
    options: ['New Online Technical Application', 'None of the Above', 'National Order to Take Action', 'Nominated Office Technical Assistant'],
    correct: 1,
    explanation: 'NOTA stands for None of the Above. Introduced in 2013, it allows voters to reject all candidates.',
    explanationHi: 'NOTA का अर्थ है ऊपर में से कोई नहीं। 2013 में शुरू किया गया, यह मतदाताओं को सभी उम्मीदवारों को अस्वीकार करने की अनुमति देता है।'
  },
];

export const STATS = {
  voters: '97+ Crore',
  constituencies: 543,
  pollingStations: '10.5+ Lakh',
  statesUTs: '28 + 8',
};