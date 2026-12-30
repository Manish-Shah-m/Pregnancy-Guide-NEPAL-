export const MOODS = [
  { key: "happy", color: "#f2c14e", ink: "#5a4300", ne: "खुसी" },
  { key: "calm", color: "#9fc3d9", ink: "#17394d", ne: "शान्त" },
  { key: "excited", color: "#f08a6c", ink: "#5a1f10", ne: "उत्साहित" },
  { key: "grateful", color: "#d9a7b0", ink: "#5a2230", ne: "कृतज्ञ" },
  { key: "neutral", color: "#cfc7bb", ink: "#3d372e", ne: "सामान्य" },
  { key: "tired", color: "#aab4cf", ink: "#262f54", ne: "थकित" },
  { key: "stressed", color: "#c9a07d", ink: "#4d2f14", ne: "तनावग्रस्त" },
  { key: "anxious", color: "#b7aadb", ink: "#2f2562", ne: "चिन्तित" },
  { key: "sad", color: "#7f93b8", ink: "#fff", ne: "दुःखी" },
  { key: "overwhelmed", color: "#8c7aa8", ink: "#fff", ne: "अत्तालिएको" },
] as const;
export type MoodKey = (typeof MOODS)[number]["key"];
export const MOOD_KEYS = MOODS.map((m) => m.key) as string[];
export const moodMeta = (k?: string | null) => MOODS.find((m) => m.key === k);

export const FACTORS = ["Sleep", "Body changes", "Work", "Family", "Money", "Health worries", "Baby movements", "Food", "Weather", "Support from others", "Time alone", "Birth preparation"];

export const PROMPTS = [
  "What made you happy today?",
  "How are you feeling physically?",
  "What are you looking forward to?",
  "Is something worrying you?",
  "What are you grateful for today?",
];

export const EDUCATION = [
  { id: "changes", title: "Emotional changes in pregnancy", body: ["Hormones, tiredness, body changes and big life questions can make feelings swing from joy to worry within a day. This is very common.", "Naming what you feel — in a diary, to a friend, or to your health worker — often softens it.", "Sharing your worries with someone you trust is a strength, not a burden."] },
  { id: "stress", title: "Easing everyday stress", body: ["Choose one small thing: a short walk, a warm drink, five slow breaths.", "Ask family for specific help: cooking, carrying, watching other children.", "Sleep matters. Rest when you can, even if you cannot sleep.", "It is fine to say no to extra tasks and visitors."] },
  { id: "anxiety", title: "When worry keeps coming back", body: ["Some worry about birth, money, or the baby is normal. If worry stays most of the day, stops you sleeping or eating, or makes you feel panicky, tell your health worker. Help is available and it is common to need it.", "This journal cannot tell you whether you have a mental health condition. Only a trained professional can."] },
  { id: "postpartum", title: "After the baby arrives", body: ["Up to 8 in 10 new mothers feel weepy or irritable in the first two weeks (often called the 'baby blues'). It usually passes.", "If low mood, hopelessness, intense anxiety, or not bonding with the baby lasts more than two weeks or gets worse, please speak with a health professional. Postpartum depression is common and treatable.", "Partners and family can also feel low; support each other."] },
  { id: "help", title: "Professional support", body: ["Your antenatal or postnatal health worker, a doctor or a counsellor can listen without judgement.", "Mental health services are available at many district hospitals and at specialised centres. Ask at your health post for the nearest one."] },
];

export const BREATHING = [
  { name: "Slow belly breathing", inhale: 4, hold: 0, exhale: 6, cycles: 6, tip: "Rest one hand on your belly. Breathe in through your nose and out slowly through your mouth." },
  { name: "Box breathing", inhale: 4, hold: 4, exhale: 4, cycles: 5, tip: "Sit supported. Skip the hold if it makes you uneasy." },
  { name: "Calming 4-7-8", inhale: 4, hold: 7, exhale: 8, cycles: 4, tip: "Stop and breathe normally if you feel lightheaded." },
];

export const RELAXATION = [
  "Body scan: lie on your left side and relax each part of the body slowly from toes to head.",
  "Five senses: name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste.",
  "Gentle prenatal stretching or a slow walk, if your health worker says it is fine for you.",
  "Listen to bhajans, lok geet or music that calms you. Sing or hum to your baby.",
];
