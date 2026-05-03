import {
  ELECTION_DATA,
  ELECTION_TIMELINE,
  ELECTION_TYPES,
  FAQ_DATA,
  GLOSSARY_TERMS,
  QUIZ_QUESTIONS,
  VOTING_STEPS,
} from '@/lib/constants';

/** All UI strings keyed for translation / Gemini batching */
export function buildFlatEnglish(): Record<string, string> {
  const f: Record<string, string> = {
    'nav.home': 'Home',
    'nav.register': 'Register',
    'nav.avr': 'AVR idea',
    'nav.elections': 'Elections',
    'nav.timeline': 'Timeline',
    'nav.quiz': 'Quiz',
    'nav.faq': 'FAQ',
    'nav.glossary': 'Glossary',
    'nav.menuToggle': 'Toggle menu',

    'footer.brand': 'Loktantra',
    'footer.blurb':
      "A nonpartisan educational resource about India's democratic process. This guide does not endorse any political party or candidate.",
    'footer.linksHeading': 'Links',
    'footer.register': 'Register to Vote',
    'footer.avr': 'AVR proposal (concept)',
    'footer.elections': 'Elections in India',
    'footer.timeline': 'Election Timeline',
    'footer.quiz': 'Quiz',
    'footer.faq': 'FAQ',
    'footer.glossary': 'Glossary',
    'footer.disclaimer1': 'Educational resource — not affiliated with the Election Commission of India',
    'footer.disclaimer2': 'Data based on publicly available ECI records',

    'lang.pickerTitle': 'Choose language',
    'lang.pickerHint':
      'Full site text switches to the language you pick. Hindi is built in; other languages are prepared with AI translation (cached on this device).',
    'lang.pickerAria': 'Choose site language',
    'lang.translating': 'Translating interface…',

    'home.kicker': 'लोकतंत्र की शिक्षा · शांत, स्पष्ट, गैर-राजनीतिक',
    'home.h1a': "Know India's elections,",
    'home.h1b': 'one calm page at a time',
    'home.intro':
      'Registration, polling, and results — explained like notes on good paper, without party colours or noise.',
    'home.ctaRegister': 'Start with registration',
    'home.ctaElections': 'How elections work',
    'home.statVotersLabel': 'Registered voters',
    'home.statSeatsLabel': 'Lok Sabha seats',
    'home.statPollingLabel': 'Polling stations',
    'home.statStatesLabel': 'States & UTs',
    'home.exploreKicker': 'अध्ययन',
    'home.exploreTitle': 'Explore',
    'home.exploreIntro': 'Each topic has its own page — read what you need, leave the rest.',
    'home.continue': 'Continue',
    'home.readyKicker': 'आधिकारिक कदम',
    'home.readyTitle': 'When you are ready',
    'home.readyIntro':
      "Use the Election Commission's own portal to register and to confirm your polling station.",
    'home.nvsp': 'NVSP portal',
    'home.readFaq': 'Read FAQs',

    'dest.voterRegistration.title': 'Register to vote',
    'dest.voterRegistration.blurb': 'Eligibility, Form 6, EPIC, and the official NVSP portal.',
    'dest.elections.title': 'Elections in India',
    'dest.elections.blurb': 'Lok Sabha, Vidhan Sabha, local bodies, and recent results.',
    'dest.timeline.title': 'Timeline',
    'dest.timeline.blurb': 'Milestones in India’s electoral journey since independence.',
    'dest.quiz.title': 'Quiz',
    'dest.quiz.blurb': 'Quick checks on voting age, EVM, NOTA, and the Constitution.',
    'dest.faq.title': 'FAQ',
    'dest.faq.blurb': 'Plain-language answers on registration and polling day.',
    'dest.glossary.title': 'Glossary',
    'dest.glossary.blurb': 'EPIC, VVPAT, NOTA, and other terms defined simply.',

    'vote.heroBig': 'Register to vote',
    'vote.heroSmall': 'मतदाता के रूप में पंजीकरण',
    'vote.heroDesc':
      'Your vote is your voice. Here is a clear path from eligibility to EPIC — then you are ready for election day.',
    'vote.needTitle': 'What You Need',
    'vote.needCitizenTitle': 'Indian Citizen',
    'vote.needCitizenBody': 'Must be a citizen of India',
    'vote.needAgeTitle': '18+ Years Old',
    'vote.needAgeBody': 'Must be 18 years or older',
    'vote.needAddressTitle': 'Address Proof',
    'vote.needAddressBody': 'Valid proof of residence',
    'vote.avrKicker': 'Concept for discussion',
    'vote.avrTitle': 'Automatic voter registration (Future Force)',
    'vote.avrBody':
      'Some student and policy teams sketch alternatives to purely opt-in registration — for example using existing ID databases to pre-qualify citizens and reduce paperwork. Loktantra hosts a plain-language summary of one such proposal; it is not current ECI practice.',
    'vote.avrLink': 'Read the Future Force AVR outline',
    'vote.ctaTitle': 'Ready to register?',
    'vote.ctaIntro': 'Visit the official National Voters Services Portal to register online.',
    'vote.ctaButton': 'Register on NVSP Portal',

    'elections.heroBig': 'Elections in India',
    'elections.heroSmall': 'भारतीय निर्वाचन प्रणाली',
    'elections.heroDesc':
      'Three tiers of government, one ballot at a time — how national, state, and local elections fit together, with recent Lok Sabha numbers for context.',
    'elections.levelsTitle': 'Three levels of government',
    'elections.levelsIntro':
      'India elects representatives at the centre, in each state, and in rural and urban local bodies.',
    'elections.tableTitle': 'Lok Sabha at a glance',
    'elections.tableIntro':
      'Turnout, alliance trends, and seat outcomes from recent general elections (public ECI summaries).',
    'elections.thYear': 'Year',
    'elections.thSeats': 'Seats',
    'elections.thTurnout': 'Turnout',
    'elections.thAlliance': 'Leading alliance',
    'elections.thWon': 'Seats won',

    'timeline.heroBig': 'Timeline of Indian elections',
    'timeline.heroSmall': 'भारतीय लोकतंत्र की यात्रा',
    'timeline.heroDesc':
      'Key milestones in India’s democratic journey from independence to today — filtered by era below.',
    'timeline.eraAll': 'All',
    'timeline.era1950s': '1950s',
    'timeline.era6070': '1960s-70s',
    'timeline.era8090': '1980s-90s',
    'timeline.era2000s': '2000s',
    'timeline.era2010': '2010s-24',

    'faq.heroBig': 'Frequently asked questions',
    'faq.heroSmall': 'अक्सर पूछे जाने वाले प्रश्न',
    'faq.heroDesc':
      'Clear, nonpartisan answers on registration, what to bring to the booth, NOTA, and when national elections are held.',
    'faq.filterAll': 'All',

    'glossary.heroBig': 'Election glossary',
    'glossary.heroSmall': 'चुनावी शब्दावली',
    'glossary.heroDesc':
      'EPIC, VVPAT, NOTA, and other words you will see in the news — defined in plain English for quick reference.',
    'glossary.searchPlaceholder': 'Search terms…',
    'glossary.countLabel': '{n} terms found',
    'glossary.empty': 'No terms found for this search:',

    'quiz.heroBig': 'Test your knowledge',
    'quiz.heroSmall': 'अपनी जानकारी जाँचें',
    'quiz.heroDesc':
      'Short questions on voting age, the Lok Sabha, EVMs, the Election Commission, and NOTA — with explanations after each answer.',
    'quiz.labelQuestion': 'Question',
    'quiz.progress': '{cur} / {tot}',
    'quiz.labelScore': 'Score',
    'quiz.explanation': 'Explanation',
    'quiz.next': 'Next Question',
    'quiz.results': 'See Results',
    'quiz.doneTitle': 'Quiz Complete!',
    'quiz.outOf': 'out of',
    'quiz.correct': 'correct',
    'quiz.scoreLine': '{score} out of {total} correct',
    'quiz.feedbackHigh': 'Excellent! You really know your Indian elections!',
    'quiz.feedbackMid': 'Good job! Keep learning about the electoral process.',
    'quiz.feedbackLow': 'Keep exploring! Use our guides to learn more.',
    'quiz.tryAgain': 'Try Again',
    'quiz.home': 'Back to Home',

    'ff.heroBig': 'Future Force: automatic voter registration',
    'ff.heroSmall': 'भविष्य की ओर — एक अवधारणा',
    'ff.heroDesc':
      'A conceptual design for state-based automatic voter registration (AVR) that uses existing government databases to lower barriers to enrolment. This page summarises the proposal for learning and discussion — it is not how Indian registration works today.',
    'ff.disclaimer':
      "Educational context. India's current process is application-based: eligible citizens typically register through Form 6 (online via NVSP or through election officials). Aadhaar is widely used for identity in daily life, but voter registration and voting follow their own legal rules; any real AVR system would need statute, ECI procedures, privacy safeguards, and public consent frameworks. The text below describes a team proposal (“Future Force”), not an official government programme.",
    'ff.whatTitle': 'What the proposal is',
    'ff.whatBody':
      'The Future Force concept is a state-based automatic voter registration (AVR) model. It would leverage existing government databases — with Aadhaar as a central spine in the narrative — so that eligible citizens could be identified and added to the electoral roll without each person having to take the first step themselves. The intent is to reduce administrative friction, widen coverage, and support democratic participation by making enrolment closer to “by default” once eligibility is confirmed.',
    'ff.featuresTitle': 'Key features',
    'ff.techTitle': 'Proposed tech stack',
    'ff.standoutTitle': 'What makes the idea distinctive',
    'ff.scopeTitle': 'Future scope (as argued in the proposal)',
    'ff.ctaIntro': 'For how registration works today in India, start with the step-by-step guide and the official portal.',
    'ff.ctaGuide': 'Register to vote (guide)',
    'ff.ctaNvsp': 'NVSP (official)',

    'assistant.title': 'Election assistant',
    'assistant.subtitle': 'Google Gemini · Nonpartisan guidance · Not official ECI advice',
    'assistant.close': 'Close assistant',
    'assistant.noBody': 'No response body from assistant.',
    'assistant.welcome':
      "Namaste. Ask anything about India's election process — registration, voting day, ECI, or terms used on this site. Replies stream in real time from Gemini.",
    'assistant.thinking': 'Thinking',
    'assistant.placeholder': 'Ask about elections…',
    'assistant.send': 'Send message',
    'assistant.open': 'Open election assistant',
    'assistant.closeFab': 'Close election assistant',

    'ff.f0.title': 'Eligibility verification',
    'ff.f0.body':
      'Quarterly checks against the Aadhaar database to find citizens who are 18 or older and not yet on the electoral roll.',
    'ff.f1.title': 'Supplementary documentation',
    'ff.f1.body':
      'Uses additional records such as PAN or a driver’s licence linked to the same Aadhaar number to strengthen identity and address verification.',
    'ff.f2.title': 'Image extraction and verification',
    'ff.f2.body':
      'Optical Character Recognition (OCR) extracts structured data from document images so details can be validated against authoritative sources.',
    'ff.f3.title': 'Parental verification',
    'ff.f3.body':
      'Where useful, attempts to corroborate the applicant’s identity using linked Aadhaar data associated with a parent or guardian.',
    'ff.f4.title': 'Issuance of voter identity',
    'ff.f4.body':
      'On successful completion of checks, issues a voter ID (EPIC) so the citizen is ready to vote when elections are held in their constituency.',

    'ff.t0.title': 'Machine learning',
    'ff.t0.body': 'Supports eligibility detection and helps flag or correct inconsistencies in matched records.',
    'ff.t1.title': 'Database matching',
    'ff.t1.body':
      'Cross-references Aadhaar with other government datasets (for example PAN and motor-vehicle registers) to improve accuracy.',
    'ff.t2.title': 'OCR',
    'ff.t2.body': 'Digitises paper and image-based documents so verification can be automated and audited.',
    'ff.t3.title': 'Web application',
    'ff.t3.body':
      'Gives citizens a single place to review their status, correct details, and complete any steps the law still requires.',

    'ff.s0':
      'Automatic registration reduces reliance on every citizen remembering to file Form 6 before each milestone birthday.',
    'ff.s1': 'Lower procedural friction can expand the share of eligible adults who appear on the roll.',
    'ff.s2': 'Fewer manual paper steps can shorten processing time and reduce data-entry mistakes.',
    'ff.s3': 'Stronger matching logic can shrink duplicate entries and keep rolls closer to ground truth.',
    'ff.s4':
      'Digital workflows can lower recurring costs compared with paper-heavy, postal-heavy campaigns.',

    'ff.u0':
      'Nationwide rollout after pilots, covering all states and union territories with consistent standards.',
    'ff.u1': 'Broader integration with additional authoritative registers as policy allows.',
    'ff.u2': 'Continuous improvement from operational feedback and safer model updates.',
    'ff.u3':
      'Potential contribution to turnout if registration gaps close — turnout still depends on mobilisation and trust.',
    'ff.u4':
      'If proven, similar architectures could inform debates in other countries that still rely heavily on opt-in registration.',

    'assistant.s0': 'How do I register to vote in India?',
    'assistant.s1': 'What should I bring to the polling station?',
    'assistant.s2': 'What is VVPAT and why does it matter?',
    'assistant.s3': 'What is the role of the Election Commission?',
  };

  FAQ_DATA.forEach((cat, ci) => {
    f[`faq.cat.${ci}`] = cat.category;
    cat.questions.forEach((q, qi) => {
      f[`faq.${ci}.${qi}.q`] = q.q;
      f[`faq.${ci}.${qi}.a`] = q.a;
    });
  });

  GLOSSARY_TERMS.forEach((g, i) => {
    f[`glossary.${i}.term`] = g.term;
    f[`glossary.${i}.def`] = g.definition;
  });

  QUIZ_QUESTIONS.forEach((q, i) => {
    f[`quiz.${i}.q`] = q.question;
    f[`quiz.${i}.exp`] = q.explanation;
    q.options.forEach((opt, j) => {
      f[`quiz.${i}.opt.${j}`] = opt;
    });
  });

  ELECTION_TIMELINE.forEach((row, i) => {
    f[`tl.${i}.year`] = String(row.year);
    f[`tl.${i}.event`] = row.event;
    f[`tl.${i}.desc`] = row.description;
  });

  ELECTION_TYPES.forEach((t, i) => {
    f[`et.${i}.title`] = t.title;
    f[`et.${i}.line`] = t.titleHi;
    f[`et.${i}.desc`] = t.description;
    f[`et.${i}.meta1`] = t.meta1;
    f[`et.${i}.meta2`] = t.meta2;
  });

  VOTING_STEPS.forEach((s, i) => {
    f[`vs.${i}.title`] = s.title;
    f[`vs.${i}.desc`] = s.description;
  });

  ELECTION_DATA.forEach((e, i) => {
    f[`ed.${i}.year`] = String(e.year);
    f[`ed.${i}.seats`] = String(e.seats);
    f[`ed.${i}.turnout`] = String(e.turnout);
    f[`ed.${i}.winner`] = e.winner;
    f[`ed.${i}.margin`] = e.margin;
  });

  return f;
}

export function buildFlatHindi(): Record<string, string> {
  const h = { ...buildFlatEnglish() };

  FAQ_DATA.forEach((cat, ci) => {
    cat.questions.forEach((q, qi) => {
      h[`faq.${ci}.${qi}.q`] = q.qHi;
      h[`faq.${ci}.${qi}.a`] = q.aHi;
    });
  });

  GLOSSARY_TERMS.forEach((g, i) => {
    h[`glossary.${i}.def`] = g.definitionHi;
  });

  QUIZ_QUESTIONS.forEach((q, i) => {
    h[`quiz.${i}.q`] = q.questionHi;
    h[`quiz.${i}.exp`] = q.explanationHi;
  });

  ELECTION_TYPES.forEach((t, i) => {
    h[`et.${i}.title`] = t.titleHi;
    h[`et.${i}.line`] = t.title;
    h[`et.${i}.desc`] = t.descriptionHi;
  });

  VOTING_STEPS.forEach((s, i) => {
    h[`vs.${i}.title`] = s.titleHi;
    h[`vs.${i}.desc`] = s.descriptionHi;
  });

  const swap = (bigKey: string, smallKey: string) => {
    const big = h[bigKey];
    const small = h[smallKey];
    h[bigKey] = small;
    h[smallKey] = big;
  };
  swap('vote.heroBig', 'vote.heroSmall');
  swap('elections.heroBig', 'elections.heroSmall');
  swap('timeline.heroBig', 'timeline.heroSmall');
  swap('faq.heroBig', 'faq.heroSmall');
  swap('glossary.heroBig', 'glossary.heroSmall');
  swap('quiz.heroBig', 'quiz.heroSmall');
  swap('ff.heroBig', 'ff.heroSmall');

  h['faq.cat.0'] = 'मतदाता पंजीकरण';
  h['faq.cat.1'] = 'मतदान की प्रक्रिया';
  h['faq.cat.2'] = 'चुनाव कार्यक्रम';
  h['faq.filterAll'] = 'सभी';

  h['vote.heroDesc'] =
    'आपका वोट आपकी आवाज़ है। पात्रता से EPIC तक का स्पष्ट रास्ता — फिर आप चुनाव के दिन के लिए तैयार हैं।';
  h['elections.heroDesc'] =
    'तीन स्तर की सरकार, एक समय में एक मतपत्र — राष्ट्रीय, राज्य और स्थानीय चुनाव कैसे जुड़ते हैं, हाल के लोक सभा आँकड़ों के साथ।';
  h['timeline.heroDesc'] =
    'स्वतंत्रता से आज तक भारत की लोकतंत्र यात्रा के प्रमुख पड़ाव — नीचे युग के अनुसार छाँटें।';
  h['faq.heroDesc'] =
    'पंजीकरण, मतदान केंद्र पर क्या लाना है, NOTA, और राष्ट्रीय चुनाव कब होते हैं — स्पष्ट, गैर-राजनीतिक उत्तर।';
  h['glossary.heroDesc'] =
    'समाचारों में दिखने वाले EPIC, VVPAT, NOTA आदि शब्द — सरल भाषा में परिभाषा।';
  h['quiz.heroDesc'] =
    'मतदान की उम्र, लोक सभा, EVM, चुनाव आयोग और NOTA पर संक्षिप्त प्रश्न — हर उत्तर के बाद स्पष्टीकरण।';
  h['ff.heroDesc'] =
    'राज्य-स्तरीय स्वचालित मतदाता पंजीकरण (AVR) की एक अवधारणा जो मौजूदा सरकारी डेटाबेस से बाधाएँ कम करती है। यह पृष्ठ चर्चा के लिए है — आज भारत में पंजीकरण इस तरह नहीं होता।';

  h['assistant.s0'] = 'मैं भारत में मतदाता के रूप में कैसे पंजीकरण करूँ?';
  h['assistant.s1'] = 'मतदान केंद्र पर क्या ले जाना चाहिए?';
  h['assistant.s2'] = 'VVPAT क्या है और यह क्यों महत्वपूर्ण है?';
  h['assistant.s3'] = 'चुनाव आयोग की भूमिका क्या है?';

  h['nav.home'] = 'होम';
  h['nav.register'] = 'पंजीकरण';
  h['nav.avr'] = 'AVR विचार';
  h['nav.elections'] = 'चुनाव';
  h['nav.timeline'] = 'समयरेखा';
  h['nav.quiz'] = 'प्रश्नोत्तरी';
  h['nav.faq'] = 'सामान्य प्रश्न';
  h['nav.glossary'] = 'शब्दावली';
  h['nav.menuToggle'] = 'मेनू खोलें / बंद करें';

  h['footer.blurb'] =
    'भारतीय लोकतंत्र की एक शैक्षिक, गैर-राजनीतिक जानकारी। यह किसी दल या उम्मीदवार का समर्थन नहीं करता।';
  h['footer.linksHeading'] = 'लिंक';
  h['footer.register'] = 'मतदाता पंजीकरण';
  h['footer.avr'] = 'AVR प्रस्ताव (अवधारणा)';
  h['footer.elections'] = 'भारत में चुनाव';
  h['footer.timeline'] = 'चुनाव समयरेखा';
  h['footer.quiz'] = 'प्रश्नोत्तरी';
  h['footer.faq'] = 'सामान्य प्रश्न';
  h['footer.glossary'] = 'शब्दावली';
  h['footer.disclaimer1'] =
    'शैक्षिक सामग्री — भारत के चुनाव आयोग से संबद्ध नहीं';
  h['footer.disclaimer2'] = 'सार्वजनिक ECI रिकॉर्ड पर आधारित आँकड़े';

  h['lang.pickerTitle'] = 'भाषा चुनें';
  h['lang.pickerHint'] =
    'पूरा पाठ आपकी भाषा में दिखेगा। हिंदी अंतर्निहित है; अन्य भाषाओं के लिए AI अनुवाद (Gemini) उपयोग होता है और यहाँ डिवाइस पर संग्रहीत होता है।';
  h['lang.pickerAria'] = 'साइट भाषा चुनें';
  h['lang.translating'] = 'अनुवाद हो रहा है…';

  h['home.intro'] =
    'पंजीकरण, मतदान और परिणाम — बिना दलबाज़ी के शांत, स्पष्ट नोट्स की तरह।';
  h['home.ctaRegister'] = 'पंजीकरण से शुरू करें';
  h['home.ctaElections'] = 'चुनाव कैसे होते हैं';
  h['home.statVotersLabel'] = 'पंजीकृत मतदाता';
  h['home.statSeatsLabel'] = 'लोक सभा सीटें';
  h['home.statPollingLabel'] = 'मतदान केंद्र';
  h['home.statStatesLabel'] = 'राज्य व केंद्रशासित प्रदेश';
  h['home.exploreTitle'] = 'अन्वेषण';
  h['home.exploreIntro'] =
    'हर विषय का अपना पृष्ठ है — जो चाहें पढ़ें, बाकी छोड़ दें।';
  h['home.continue'] = 'आगे';
  h['home.readyTitle'] = 'जब आप तैयार हों';
  h['home.readyIntro'] =
    'पंजीकरण और मतदान केंद्र की पुष्टि के लिए चुनाव आयोग के NVSP पोर्टल का उपयोग करें।';
  h['home.nvsp'] = 'NVSP पोर्टल';
  h['home.readFaq'] = 'अक्सर पूछे जाने वाले प्रश्न पढ़ें';

  h['vote.needTitle'] = 'आपको क्या चाहिए';
  h['vote.needCitizenTitle'] = 'भारतीय नागरिक';
  h['vote.needCitizenBody'] = 'भारत का नागरिक होना आवश्यक';
  h['vote.needAgeTitle'] = '18+ वर्ष';
  h['vote.needAgeBody'] = '18 वर्ष या अधिक आयु';
  h['vote.needAddressTitle'] = 'पते का प्रमाण';
  h['vote.needAddressBody'] = 'वैध निवास प्रमाण';
  h['vote.avrKicker'] = 'चर्चा के लिए अवधारणा';
  h['vote.avrTitle'] = 'स्वचालित मतदाता पंजीकरण (Future Force)';
  h['vote.avrBody'] =
    'कुछ छात्र व नीति समूह वैकल्पिक मॉडल सोचते हैं — जैसे ID डेटाबेस से पात्रता पहचानकर कागजी कार्य कम करना। Loktantra एक ऐसे प्रस्ताव का सरल सार देता है; यह वर्तमान ECI प्रक्रिया नहीं है।';
  h['vote.avrLink'] = 'Future Force AVR रूपरेखा पढ़ें';
  h['vote.ctaTitle'] = 'पंजीकरण के लिए तैयार?';
  h['vote.ctaIntro'] =
    'ऑनलाइन पंजीकरण के लिए आधिकारिक राष्ट्रीय मतदाता सेवा पोर्टल देखें।';
  h['vote.ctaButton'] = 'NVSP पर पंजीकरण करें';

  h['elections.levelsTitle'] = 'सरकार के तीन स्तर';
  h['elections.levelsIntro'] =
    'भारत केंद्र, प्रत्येक राज्य, और ग्रामीण व शहरी स्थानीय निकायों में प्रतिनिधि चुनता है।';
  h['elections.tableTitle'] = 'लोक सभा एक नज़र में';
  h['elections.tableIntro'] =
    'हाल के आम चुनावों में मतदान, गठबंधन रुझान और सीट परिणाम (सार्वजनिक ECI सार)।';
  h['elections.thYear'] = 'वर्ष';
  h['elections.thSeats'] = 'सीटें';
  h['elections.thTurnout'] = 'मतदान %';
  h['elections.thAlliance'] = 'अग्रणी गठबंधन';
  h['elections.thWon'] = 'जीती सीटें';

  h['timeline.eraAll'] = 'सभी';
  h['timeline.era1950s'] = '1950 के दशक';
  h['timeline.era6070'] = '1960–70';
  h['timeline.era8090'] = '1980–90';
  h['timeline.era2000s'] = '2000 के दशक';
  h['timeline.era2010'] = '2010–24';

  h['glossary.searchPlaceholder'] = 'शब्द खोजें…';
  h['glossary.countLabel'] = '{n} शब्द मिले';
  h['glossary.empty'] = 'इस खोज से कोई शब्द नहीं मिला';

  h['quiz.labelQuestion'] = 'प्रश्न';
  h['quiz.progress'] = '{cur} / {tot}';
  h['quiz.labelScore'] = 'अंक';
  h['quiz.explanation'] = 'स्पष्टीकरण';
  h['quiz.next'] = 'अगला प्रश्न';
  h['quiz.results'] = 'परिणाम देखें';
  h['quiz.doneTitle'] = 'प्रश्नोत्तरी पूर्ण!';
  h['quiz.outOf'] = 'में से';
  h['quiz.correct'] = 'सही';
  h['quiz.scoreLine'] = '{score} में से {total} सही';
  h['quiz.feedbackHigh'] = 'बहुत बढ़िया! आप भारतीय चुनावों को अच्छी तरह जानते हैं।';
  h['quiz.feedbackMid'] = 'अच्छा! चुनावी प्रक्रिया सीखते रहें।';
  h['quiz.feedbackLow'] = 'जारी रखें! हमारे गाइड से और पढ़ें।';
  h['quiz.tryAgain'] = 'फिर कोशिश करें';
  h['quiz.home'] = 'होम पर जाएँ';

  h['ff.featuresTitle'] = 'मुख्य विशेषताएँ';
  h['ff.techTitle'] = 'प्रस्तावित तकनीकी ढाँचा';
  h['ff.standoutTitle'] = 'यह विचार क्या अलग करता है';
  h['ff.scopeTitle'] = 'भविष्य की संभावनाएँ (प्रस्ताव के अनुसार)';
  h['ff.ctaIntro'] =
    'आज भारत में पंजीकरण कैसे होता है, इसके लिए चरणबद्ध गाइड और आधिकारिक पोर्टल देखें।';
  h['ff.ctaGuide'] = 'पंजीकरण गाइड';
  h['ff.ctaNvsp'] = 'NVSP (आधिकारिक)';

  h['assistant.title'] = 'चुनाव सहायक';
  h['assistant.subtitle'] =
    'Google Gemini · गैर-राजनीतिक मार्गदर्शन · आधिकारिक ECI सलाह नहीं';
  h['assistant.welcome'] =
    'नमस्ते। भारत के चुनावी प्रक्रिया — पंजीकरण, मतदान दिवस, चुनाव आयोग, या इस साइट के शब्दों — के बारे में पूछें। उत्तर Gemini से स्ट्रीम होते हैं।';
  h['assistant.thinking'] = 'सोच रहा है…';
  h['assistant.placeholder'] = 'चुनावों के बारे में पूछें…';
  h['assistant.send'] = 'संदेश भेजें';
  h['assistant.open'] = 'चुनाव सहायक खोलें';
  h['assistant.closeFab'] = 'चुनाव सहायक बंद करें';
  h['assistant.close'] = 'सहायक बंद करें';
  h['assistant.noBody'] = 'सहायक से कोई प्रतिक्रिया नहीं मिली।';

  const quizOptsHi: string[][] = [
    ['16 वर्ष', '18 वर्ष', '21 वर्ष', '25 वर्ष'],
    ['545', '543', '550', '542'],
    [
      'इलेक्ट्रॉनिक वोटिंग मशीन',
      'इलेक्शन वोट मॉनिटर',
      'इलेक्ट्रॉनिक वोटर प्रबंधन',
      'आपात वोटिंग विधि',
    ],
    ['प्रधानमंत्री', 'राष्ट्रपति', 'संसद', 'सर्वोच्च न्यायालय'],
    ['4 वर्ष', '5 वर्ष', '6 वर्ष', '3 वर्ष'],
    [
      'नया ऑनलाइन तकनीकी आवेदन',
      'ऊपर में से कोई नहीं',
      'कार्रवाई का राष्ट्रीय आदेश',
      'मनोनीत कार्यालय तकनीकी सहायक',
    ],
  ];
  quizOptsHi.forEach((opts, i) => {
    opts.forEach((o, j) => {
      h[`quiz.${i}.opt.${j}`] = o;
    });
  });

  h['dest.voterRegistration.title'] = 'मतदाता पंजीकरण';
  h['dest.voterRegistration.blurb'] =
    'पात्रता, फॉर्म 6, EPIC और आधिकारिक NVSP पोर्टल।';
  h['dest.elections.title'] = 'भारत में चुनाव';
  h['dest.elections.blurb'] =
    'लोक सभा, विधान सभा, स्थानीय निकाय और हाल के परिणाम।';
  h['dest.timeline.title'] = 'समयरेखा';
  h['dest.timeline.blurb'] =
    'स्वतंत्रता के बाद भारत की चुनावी यात्रा के प्रमुख पड़ाव।';
  h['dest.quiz.title'] = 'प्रश्नोत्तरी';
  h['dest.quiz.blurb'] =
    'मतदान की उम्र, EVM, NOTA और संविधान पर त्वरित प्रश्न।';
  h['dest.faq.title'] = 'सामान्य प्रश्न';
  h['dest.faq.blurb'] =
    'पंजीकरण और मतदान दिवस पर सरल उत्तर।';
  h['dest.glossary.title'] = 'शब्दावली';
  h['dest.glossary.blurb'] =
    'EPIC, VVPAT, NOTA आदि शब्दों की सरल परिभाषा।';

  h['ff.f0.title'] = 'पात्रता सत्यापन';
  h['ff.f0.body'] =
    'आधार डेटाबेस से त्रैमासिक जाँच: 18+ और अभी तक मतदाता सूची में नहीं।';
  h['ff.f1.title'] = 'पूरक दस्तावेज़';
  h['ff.f1.body'] =
    'PAN या ड्राइविंग लाइसेंस जैसे आधार से जुड़े अतिरिक्त रिकॉर्ड से पहचान व पता मजबूत करें।';
  h['ff.f2.title'] = 'छवि निष्कर्षण व सत्यापन';
  h['ff.f2.body'] =
    'OCR दस्तावेज़ों से डेटा निकालकर प्रामाणिक स्रोतों से मिलाता है।';
  h['ff.f3.title'] = 'अभिभावक सत्यापन';
  h['ff.f3.body'] =
    'जहाँ उपयोगी हो, माता-पिता से जुड़े आधार डेटा से पहचान पुष्ट करें।';
  h['ff.f4.title'] = 'मतदाता पहचान जारी करना';
  h['ff.f4.body'] =
    'सभी जाँच पूरी होने पर EPIC जारी, निर्वाचन क्षेत्र में मतदान के लिए तैयार।';

  h['ff.t0.title'] = 'मशीन लर्निंग';
  h['ff.t0.body'] =
    'पात्रता पहचान में मदद और मिलान रिकॉर्ड में त्रुटि संकेत।';
  h['ff.t1.title'] = 'डेटाबेस मिलान';
  h['ff.t1.body'] =
    'PAN व RTO आदि सरकारी डेटासेट के साथ आधार का क्रॉस-रेफरेंस।';
  h['ff.t2.title'] = 'OCR';
  h['ff.t2.body'] =
    'कागज़ी/छवि दस्तावेज़ों का डिजिटलीकरण ताकि सत्यापन स्वचालित हो।';
  h['ff.t3.title'] = 'वेब एप्लिकेशन';
  h['ff.t3.body'] =
    'नागरिकों को स्थिति देखने, विवरण सुधारने और कानूनी बचे चरण पूरे करने का एक स्थान।';

  h['ff.s0'] =
    'स्वचालित पंजीकरण हर नागरिक पर निर्भरता कम करता है कि वह हर 18वें जन्मदिन से पहले फॉर्म 6 भरे।';
  h['ff.s1'] =
    'कम प्रशासनिक घर्षण से अधिक वयस्क मतदाता सूची में आ सकते हैं।';
  h['ff.s2'] =
    'कम कागजी चरणों से समय बचता है और डेटा प्रवेश की गलतियाँ कम होती हैं।';
  h['ff.s3'] =
    'बेहतर मिलान से डुप्लिकेट कम और सूची सटीक रहती है।';
  h['ff.s4'] =
    'डिजिटल प्रवाह डाक-भारी पारंपरिक तरीकों की तुलना में लागत कम कर सकते हैं।';

  h['ff.u0'] =
    'पायलट के बाद राष्ट्रव्यापी रोलआउट, सभी राज्यों व केंद्रशासित प्रदेशों में एक जैसे मानक।';
  h['ff.u1'] =
    'नीति अनुमति दे तो अधिक प्रामाणिक रजिस्टरों के साथ एकीकरण।';
  h['ff.u2'] =
    'प्रचालन प्रतिक्रिया और सुरक्षित मॉडल अपडेट से निरंतर सुधार।';
  h['ff.u3'] =
    'पंजीकरण अंतराल बंद होने पर मतदान में योगदान संभव — फिर भी जागरूकता व विश्वास जरूरी।';
  h['ff.u4'] =
    'सफल होने पर ऐसा मॉडल अन्य देशों में ऑप्ट-इन पंजीकरण की चर्चा के लिए संदर्भ बन सकता है।';

  h['ff.whatTitle'] = 'यह प्रस्ताव क्या है';
  h['ff.whatBody'] =
    'Future Force एक राज्य-स्तरीय स्वचालित मतदाता पंजीकरण (AVR) मॉडल है। यह मौजूदा सरकारी डेटाबेस (कथा में आधार केंद्र) से पात्र नागरिकों को बिना उनके पहले कदम के मतदाता सूची में जोड़ सकता है। उद्देश्य प्रशासनिक घर्षण घटाना, कवरेज बढ़ाना और पात्रता पुष्ट होने पर नामांकन को लगभग “डिफ़ॉल्ट” के करीब लाना है।';

  h['ff.disclaimer'] =
    'शैक्षिक संदर्भ। भारत की वर्तमान प्रक्रिया आवेदन-आधारित है: पात्र नागरिक आमतौर पर फॉर्म 6 (NVSP ऑनलाइन या चुनाव अधिकारियों के माध्यम से) से पंजीकरण करते हैं। आधार दैनिक पहचान में व्यापक है, पर मतदाता पंजीकरण व मतदान अपने कानूनी नियमों से चलते हैं; कोई वास्तविक AVR को कानून, ECI प्रक्रियाएँ, गोपनीयता व सहमति ढाँचे चाहिए। नीचे का पाठ “Future Force” नामक टीम प्रस्ताव है, आधिकारिक कार्यक्रम नहीं।';

  return h;
}

export const I18N_CACHE_VERSION = '4';

export function chunkRecord(
  obj: Record<string, string>,
  chunkSize: number
): Record<string, string>[] {
  const pairs = Object.entries(obj);
  const out: Record<string, string>[] = [];
  for (let i = 0; i < pairs.length; i += chunkSize) {
    out.push(Object.fromEntries(pairs.slice(i, i + chunkSize)));
  }
  return out;
}
