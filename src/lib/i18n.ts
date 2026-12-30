export type Lang = "en" | "ne";
export const LANG_COOKIE = "pgn_lang";

type Dict = Record<string, string>;

const en: Dict = {
  "nav.home": "Home", "nav.pregnancy": "My Pregnancy", "nav.health": "Health & Wellness", "nav.baby": "Baby Care", "nav.discover": "Discover",
  "tab.home": "Home", "tab.pregnancy": "Pregnancy", "tab.health": "Health", "tab.baby": "Baby", "tab.discover": "Discover",
  "nav.signIn": "Sign in", "nav.signUp": "Create account", "nav.account": "Account", "nav.signOut": "Sign out", "nav.admin": "Admin", "nav.skip": "Skip to content", "nav.menu": "Menu", "nav.close": "Close",
  "hero.kicker": "Maternal health, made for Nepal",
  "hero.title": "Every mother deserves the right guidance at every stage.",
  "hero.lead": "Follow your pregnancy week by week, eat well with food you already know, find care close to you, and keep a private diary for the days that feel heavy or full of joy.",
  "cta.start": "Start your pregnancy journey", "cta.explore": "Explore health resources",
  "home.journey": "A companion from the first week to the first birthday",
  "home.explore": "Know where you are, this week",
  "home.maternal": "Maternal health, without the noise",
  "home.mind": "A diary that belongs only to you",
  "home.baby": "After the birth: feeding, sleep, vaccines, growth",
  "home.find": "Care near you, across all seven provinces",
  "home.read": "Read, save and share trusted guides",
  "home.trust": "Trust is built in the details",
  "dash.week": "Week", "dash.day": "Day", "dash.trimester": "Trimester", "dash.due": "Estimated due date", "dash.daysLeft": "days to go",
  "dash.upcoming": "Upcoming appointments", "dash.reminders": "Today's reminders", "dash.nutrition": "Eating well this trimester", "dash.saved": "Saved articles", "dash.estimate": "These dates are estimates. Please confirm them with a qualified health professional.",
  "dash.noAppt": "No appointments yet.", "dash.setup": "Set up your pregnancy", "dash.baby": "Your baby this week", "dash.welcome": "Namaste",
  "common.save": "Save", "common.cancel": "Cancel", "common.delete": "Delete", "common.edit": "Edit", "common.search": "Search", "common.loading": "Loading…", "common.back": "Back", "common.readMore": "Read more", "common.minRead": "min read", "common.verified": "Verified", "common.unverified": "Unverified",
  "safety.title": "Pregnancy warning signs", "safety.emergency": "In an emergency, go to the nearest hospital now. Do not wait for an online answer.",
  "mood.happy": "Happy", "mood.calm": "Calm", "mood.excited": "Excited", "mood.grateful": "Grateful", "mood.neutral": "Neutral", "mood.tired": "Tired", "mood.stressed": "Stressed", "mood.anxious": "Anxious", "mood.sad": "Sad", "mood.overwhelmed": "Overwhelmed",
  "foot.disclaimer": "Pregnancy Guide Nepal offers educational information. It does not replace advice from a doctor, nurse or midwife.",
  "foot.emergency": "Emergency", "foot.privacy": "Privacy", "foot.terms": "Terms & medical disclaimer", "foot.about": "About & medical review", "foot.guidelines": "Community guidelines", "foot.language": "Language",
  "offline": "You are offline. Previously visited public pages remain available.", "online": "Back online.",
};

const ne: Dict = {
  "nav.home": "गृहपृष्ठ", "nav.pregnancy": "मेरो गर्भावस्था", "nav.health": "स्वास्थ्य र कल्याण", "nav.baby": "शिशु स्याहार", "nav.discover": "खोज्नुहोस्",
  "tab.home": "गृह", "tab.pregnancy": "गर्भ", "tab.health": "स्वास्थ्य", "tab.baby": "शिशु", "tab.discover": "खोज",
  "nav.signIn": "लगइन", "nav.signUp": "खाता खोल्नुहोस्", "nav.account": "खाता", "nav.signOut": "लगआउट", "nav.admin": "प्रशासन", "nav.skip": "सामग्रीमा जानुहोस्", "nav.menu": "मेनु", "nav.close": "बन्द गर्नुहोस्",
  "hero.kicker": "नेपालका लागि बनेको मातृ स्वास्थ्य मार्गदर्शन",
  "hero.title": "हरेक आमाले हरेक चरणमा सही मार्गदर्शन पाउनुपर्छ।",
  "hero.lead": "हप्ता–हप्ता गर्भावस्थाको अनुगमन गर्नुहोस्, चिनेजानेकै खानेकुराबाट पोषण लिनुहोस्, नजिकको स्वास्थ्य सेवा खोज्नुहोस्, र खुसी वा भारी लाग्ने दिनहरूका लागि आफ्नै निजी डायरी राख्नुहोस्।",
  "cta.start": "गर्भावस्थाको यात्रा सुरु गर्नुहोस्", "cta.explore": "स्वास्थ्य सामग्री हेर्नुहोस्",
  "home.journey": "पहिलो हप्तादेखि बच्चाको पहिलो जन्मदिनसम्मको साथी",
  "home.explore": "यो हप्ता तपाईं कहाँ हुनुहुन्छ, जान्नुहोस्",
  "home.maternal": "मातृ स्वास्थ्य, स्पष्ट र सरल",
  "home.mind": "केवल तपाईंको आफ्नै डायरी",
  "home.baby": "जन्मपछि: स्तनपान, निद्रा, खोप, वृद्धि",
  "home.find": "सातै प्रदेशमा तपाईंको नजिकको स्वास्थ्य सेवा",
  "home.read": "भरपर्दा गाइड पढ्नुहोस्, सुरक्षित राख्नुहोस्, साझा गर्नुहोस्",
  "home.trust": "विश्वास साना–साना कुरामा बन्छ",
  "dash.week": "हप्ता", "dash.day": "दिन", "dash.trimester": "त्रैमासिक", "dash.due": "अनुमानित प्रसूति मिति", "dash.daysLeft": "दिन बाँकी",
  "dash.upcoming": "आगामी जाँचहरू", "dash.reminders": "आजका सम्झनाहरू", "dash.nutrition": "यो त्रैमासिकमा राम्ररी खाऔं", "dash.saved": "सुरक्षित गरिएका लेखहरू", "dash.estimate": "यी मितिहरू अनुमान मात्र हुन्। कृपया योग्य स्वास्थ्यकर्मीसँग पुष्टि गर्नुहोस्।",
  "dash.noAppt": "अहिलेसम्म कुनै जाँच तालिका छैन।", "dash.setup": "आफ्नो गर्भावस्था सेटअप गर्नुहोस्", "dash.baby": "यो हप्ता तपाईंको शिशु", "dash.welcome": "नमस्ते",
  "common.save": "सुरक्षित गर्नुहोस्", "common.cancel": "रद्द गर्नुहोस्", "common.delete": "मेट्नुहोस्", "common.edit": "सम्पादन", "common.search": "खोज्नुहोस्", "common.loading": "लोड हुँदैछ…", "common.back": "पछाडि", "common.readMore": "थप पढ्नुहोस्", "common.minRead": "मिनेट पढाइ", "common.verified": "प्रमाणित", "common.unverified": "अप्रमाणित",
  "safety.title": "गर्भावस्थाका खतराका संकेतहरू", "safety.emergency": "आपतकालीन अवस्थामा तुरुन्तै नजिकको अस्पताल जानुहोस्। अनलाइन जवाफको प्रतीक्षा नगर्नुहोस्।",
  "mood.happy": "खुसी", "mood.calm": "शान्त", "mood.excited": "उत्साहित", "mood.grateful": "कृतज्ञ", "mood.neutral": "सामान्य", "mood.tired": "थकित", "mood.stressed": "तनावग्रस्त", "mood.anxious": "चिन्तित", "mood.sad": "दुःखी", "mood.overwhelmed": "अत्तालिएको",
  "foot.disclaimer": "प्रेग्नेन्सी गाइड नेपालले शैक्षिक जानकारी दिन्छ। यसले डाक्टर, नर्स वा सुँडेनीको सल्लाहको विकल्प हुँदैन।",
  "foot.emergency": "आपतकालीन", "foot.privacy": "गोपनीयता", "foot.terms": "सर्त तथा चिकित्सकीय अस्वीकरण", "foot.about": "हाम्रो बारे र चिकित्सकीय समीक्षा", "foot.guidelines": "समुदाय नियम", "foot.language": "भाषा",
  "offline": "तपाईं अफलाइन हुनुहुन्छ। पहिले हेरिएका सार्वजनिक पृष्ठहरू उपलब्ध छन्।", "online": "फेरि अनलाइन भयो।",
};

export const dictionaries: Record<Lang, Dict> = { en, ne };
export const translate = (lang: Lang, key: string) => dictionaries[lang][key] ?? en[key] ?? key;
export const isLang = (v: unknown): v is Lang => v === "en" || v === "ne";
