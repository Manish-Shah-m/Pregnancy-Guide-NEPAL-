// Week-by-week pregnancy content (weeks counted as completed gestational weeks since LMP).
// Sizes/weights are population averages from standard fetal growth tables; healthy babies vary.
// Sources: WHO antenatal care recommendations (2016), Nepal Safe Motherhood programme, ACOG/NHS patient information.

export type WeekRow = {
  week: number; size: string; lengthCm: number | null; weightG: number | null;
  development: string; mother: string; milestone?: string; medical?: string; organs: string;
};

const LEN: Record<number, number> = { 6: 0.6, 7: 1, 8: 1.6, 9: 2.3, 10: 3.1, 11: 4.1, 12: 5.4, 13: 7.4, 14: 8.7, 15: 10.1, 16: 11.6, 17: 13, 18: 14.2, 19: 15.3, 20: 25.6, 21: 26.7, 22: 27.8, 23: 28.9, 24: 30, 25: 34.6, 26: 35.6, 27: 36.6, 28: 37.6, 29: 38.6, 30: 39.9, 31: 41.1, 32: 42.4, 33: 43.7, 34: 45, 35: 46.2, 36: 47.4, 37: 48.6, 38: 49.8, 39: 50.7, 40: 51.2 };
const WT: Record<number, number> = { 8: 1, 9: 2, 10: 4, 11: 7, 12: 14, 13: 23, 14: 43, 15: 70, 16: 100, 17: 140, 18: 190, 19: 240, 20: 300, 21: 360, 22: 430, 23: 501, 24: 600, 25: 660, 26: 760, 27: 875, 28: 1005, 29: 1153, 30: 1319, 31: 1502, 32: 1702, 33: 1918, 34: 2146, 35: 2383, 36: 2622, 37: 2859, 38: 3083, 39: 3288, 40: 3462 };

// [size comparison, organs in focus, baby development, mother's body, milestone?, medical note?]
const RAW: [string, string, string, string, string?, string?][] = [
  ["Not yet visible", "Reproductive system (egg and uterine lining)", "Your menstrual period counts as week 1. Pregnancy is dated from the first day of your last period, so conception has not happened yet.", "Your body is shedding the uterine lining and preparing a new egg for release.", "Pregnancy is counted from your LMP"],
  ["Not yet visible", "Egg maturing in the ovary", "An egg is maturing and ovulation is approaching. Conception usually happens around the end of this week.", "You may notice clearer cervical mucus and mild one-sided cramps around ovulation."],
  ["A cluster of cells", "Fertilised egg dividing", "The fertilised egg divides repeatedly as it travels down the fallopian tube towards the uterus.", "You usually feel nothing yet. Some women notice light spotting when the embryo implants.", "Fertilisation and early cell division"],
  ["Poppy seed", "Placenta and amniotic sac beginning", "The ball of cells implants in the uterine wall. Cells that become the placenta and the baby begin to separate.", "A missed period is often the first sign. A home pregnancy test can now be positive.", "Implantation"],
  ["Sesame seed", "Neural tube, heart tissue", "The neural tube, which becomes the brain and spinal cord, is forming, and the first heart tissue appears.", "Tiredness, tender breasts and mild nausea may begin.", "Neural tube forming", "Folic acid supports neural tube development. Ask your health worker about iron and folic acid supplies available to you."],
  ["Lentil (musuro)", "Heart, brain, spinal cord", "The tiny heart begins to beat and the brain divides into early regions. Small buds that become arms and legs appear.", "Morning sickness, frequent urination and mood swings are common.", "Heartbeat begins"],
  ["Blueberry", "Face, ears, eyelids", "Facial features take shape: nostrils, eye lenses and ear openings. The heart now beats in a regular rhythm.", "Smells may bother you more. Small, frequent meals can ease nausea.", "Face forming"],
  ["Kidney bean (rajma)", "Fingers, toes, limbs", "Fingers and toes begin to form and the arms bend at the elbows. The brain is growing rapidly.", "Your uterus is the size of a large orange. Bloating and constipation can appear.", "Fingers and toes appear", "Early antenatal contact: Nepal's safe motherhood protocol recommends a first check-up as early as possible and WHO recommends at least eight contacts. Ask your health post when to start."],
  ["Grape", "Heart valves, tooth buds, muscles", "The embryo is now called a fetus. The heart has four chambers and tiny tooth buds form beneath the gums.", "Nausea may peak. Your waist may feel thicker and your breasts heavier.", "Embryo becomes a fetus"],
  ["Strawberry", "Kidneys, intestines, bones", "The intestines move into the abdomen as they develop. Bones and cartilage begin to form.", "Headaches and dizziness can occur; rise slowly from sitting or lying."],
  ["Fig", "Diaphragm, nails, genitals", "The diaphragm forms and nails start to grow. The baby makes small movements, though you cannot feel them yet.", "Pregnancy hormones may cause mood swings and vivid dreams."],
  ["Lime", "Reflexes, kidneys producing urine", "Reflexes develop: the fingers can curl and the mouth can open. The kidneys begin producing urine.", "The risk of miscarriage falls noticeably after this point. Many women feel their energy returning.", "End of first-trimester risk window approaching", "An early-pregnancy ultrasound and blood tests are often offered around now. Discuss which tests are available at your facility."],
  ["Lemon", "Vocal cords, intestines", "The baby's vocal cords form and the intestines settle in the abdomen. Fingerprints begin to develop.", "Nausea often eases. Your uterus rises above the pelvic bone."],
  ["Peach", "Muscles, skin, facial expressions", "The baby can frown, squint and suck a thumb. Skin is thin and translucent.", "The second trimester begins. Appetite usually returns.", "Second trimester begins"],
  ["Apple", "Skeleton, hair follicles", "The skeleton hardens and fine hair (lanugo) covers the body. The baby may practise breathing movements.", "You may notice a visible bump. Round ligament aches on the sides of the belly are common.", undefined, "Government programmes in Nepal commonly provide iron-folic acid tablets and deworming in the second trimester. Ask your health worker what applies to you."],
  ["Avocado", "Ears, eyes, muscle control", "The baby can make a range of facial expressions and the eyes sense light even though they are closed.", "Some mothers feel the first gentle flutters (quickening), often like bubbles.", "Possible first movements"],
  ["Pomegranate", "Bones, hearing, fat stores beginning", "Hearing develops, so your voice may be heard. A protective coating called vernix begins to form on the skin.", "Backache and leg cramps are common. Sleep on your side with a pillow between the knees."],
  ["Bell pepper (bhede khursani)", "Nervous system, myelin", "Myelin starts coating nerves and the baby yawns and hiccups. Unique fingerprints are complete.", "You may feel dizzy when standing quickly. Drink water through the day."],
  ["Mango (aanp)", "Senses: sight, smell, taste, hearing", "Senses are sharpening. The baby moves actively and may respond to loud sounds.", "Movements may feel clearer, particularly if this is not your first pregnancy.", "Movements usually felt by now"],
  ["Banana (kera)", "Brain regions, skin, gender organs", "You are halfway. The baby swallows amniotic fluid, which trains the digestive system.", "The top of the uterus is near your navel. Skin changes such as the linea nigra may appear.", "Halfway point", "A detailed anatomy ultrasound is commonly offered between about 18 and 22 weeks. Ask where one is available near you."],
  ["Carrot (gajar)", "Digestive system, taste buds", "The baby swallows more and produces first stools (meconium). Eyebrows and eyelashes are present.", "Heartburn, swollen ankles and shortness of breath may begin."],
  ["Papaya (mewa)", "Lungs, pancreas, sense of touch", "The lungs are developing the airway branches. Touch is developing, so the baby may grasp the umbilical cord.", "Stretch marks and itchy skin are common. Moisturise gently."],
  ["Grapefruit / orange", "Hearing, balance", "The inner ear is developed and the baby may respond to sound and movement patterns, with recognisable sleep and awake periods.", "Swollen feet at the end of the day are common; rest with feet raised."],
  ["Corn cob (makai)", "Lungs begin to produce surfactant", "The lungs are forming air sacs. The baby weighs about half a kilogram and has a regular rhythm of movement.", "Your doctor may discuss testing for gestational diabetes in the coming weeks.", "Viability milestone for many hospitals"],
  ["Cauliflower", "Spine, lungs, skin", "The spine is strengthening and the baby's skin is wrinkled but starting to fill out.", "You may notice backache and occasional Braxton Hicks tightenings.", undefined, "Screening for gestational diabetes and anaemia is usually discussed between 24 and 28 weeks."],
  ["Cabbage (banda)", "Eyes open, breathing practise", "The baby's eyes begin to open and the lungs practise breathing movements.", "Leg cramps and trouble sleeping are common. Gentle stretches before bed can help."],
  ["Cabbage head", "Brain, retina", "Brain activity is increasing rapidly and the baby responds to your voice and touch.", "You may feel regular hiccups from the baby as small rhythmic taps."],
  ["Brinjal (bhanta)", "Brain, fat layers, eyes", "The baby can open and close the eyes and blink. Fat is accumulating under the skin.", "The third trimester begins. Count movements as advised by your health worker and report any big change.", "Third trimester begins", "A third-trimester check-up is important. Nepal's protocol includes visits around the 8th and 9th months."],
  ["Pumpkin slice (farsi)", "Bones, muscles", "Bones are fully formed though soft. The baby can kick strongly and respond to light.", "Fatigue and back pain increase. Eat small meals to ease heartburn."],
  ["Large cabbage", "Brain growing folds", "The brain develops folds and grooves, and the baby can control body temperature better.", "Shortness of breath can occur as the uterus presses on the diaphragm."],
  ["Coconut (nariwal)", "Immune system, lungs", "The baby's immune system develops and eyes track light. Sleep cycles become regular.", "Your belly may feel tight. Pelvic pressure and frequent bathroom visits increase."],
  ["Squash (iskus)", "Bones, brain growth", "The baby is putting on weight quickly. Fingernails reach the fingertips.", "Swelling is common, but sudden swelling of the face or hands needs urgent attention.", undefined, "Sudden swelling of face/hands, severe headache or vision changes can signal pre-eclampsia. Seek care immediately."],
  ["Pineapple (bhogate)", "Lungs maturing, senses", "The baby is practising breathing and the head may begin to turn downward.", "Sleeping can be uncomfortable. Use pillows and sleep on your side."],
  ["Muskmelon (kharbuja)", "Immune system, bones", "The baby has a fully developed sense of hearing and the central nervous system keeps maturing.", "You may notice stronger Braxton Hicks contractions."],
  ["Honeydew melon", "Lungs, liver, kidneys", "The baby's lungs are almost mature. Most babies settle head-down from now on.", "Weight gain is steady. Fatigue returns. Prepare your birth plan.", undefined, "Make a birth preparedness plan now: where to deliver, how to travel, who will accompany you, and emergency funds."],
  ["Romaine lettuce", "Lungs, digestive system", "The baby is considered early term soon. Lungs and brain are still developing.", "The baby may drop lower into the pelvis (lightening), easing breathing but increasing bladder pressure.", "Baby may engage in the pelvis"],
  ["Swiss chard (palak)", "Digestive system, immune system", "The baby is gaining fat and can grip firmly. The digestive system is ready for milk.", "Pelvic discomfort and tiredness increase. Weekly check-ups may be suggested by your doctor."],
  ["Leek / winter melon", "Nervous system, lungs", "Early term. The baby's organs are functional and the lungs keep producing surfactant.", "Watch for signs of labour: regular contractions, water breaking, or a bloody show.", "Early term", "Know the labour signs and go to your chosen facility early. Seek help at once for bleeding, fluid leakage or reduced movements."],
  ["Small watermelon (tarbuja)", "Brain and lungs continue developing", "Full term. The baby practises sucking and grips tightly. The brain is still growing.", "There is less room for big movements, but you should still feel your baby move regularly. Rest as much as you can.", "Full term begins"],
  ["Pumpkin", "All organs functional", "The baby is ready to be born. Average birth weight is about 3 kg, with a wide healthy range.", "Labour may begin any day. Only about 5% of babies arrive on the due date.", "Estimated due date", "Contact your health facility if labour begins, your waters break, you have bleeding, or the baby moves less than usual."],
];

export const WEEKS: WeekRow[] = RAW.map(([size, organs, development, mother, milestone, medical], i) => ({
  week: i + 1, size, organs, development, mother, milestone, medical,
  lengthCm: LEN[i + 1] ?? null, weightG: WT[i + 1] ?? null,
}));

export const TRIMESTERS = [
  { n: 1, weeks: "Weeks 1–13", range: [1, 13], title: "Foundations", blurb: "The embryo implants and every major organ system begins to form. You may feel tired and nauseous long before you look pregnant." },
  { n: 2, weeks: "Weeks 14–27", range: [14, 27], title: "Growing steadily", blurb: "Energy often returns. You will probably feel your baby move for the first time and see a visible bump." },
  { n: 3, weeks: "Weeks 28–40", range: [28, 40], title: "Getting ready", blurb: "The baby gains weight and the lungs mature. You prepare for birth, rest more and plan your journey to the facility." },
] as const;

const SYMPTOMS = {
  1: ["Nausea or vomiting (often called morning sickness)", "Tiredness", "Tender, heavier breasts", "Frequent urination", "Food cravings or aversions", "Mood changes"],
  2: ["Back or round-ligament aches", "Leg cramps", "Heartburn and indigestion", "Mild swelling of feet", "Skin changes and stretch marks", "Nosebleeds or stuffy nose"],
  3: ["Shortness of breath", "Braxton Hicks tightenings", "Swollen ankles", "Trouble sleeping", "Pelvic pressure", "Frequent urination again"],
} as const;

const NUTRITION = {
  1: ["Eat small, frequent meals if you feel nauseous: dry roti, rice, plain dal or curd can be easier to tolerate.", "Include leafy greens (saag), lentils and citrus for folate and vitamin C.", "Use iodised salt and drink water often."],
  2: ["Add iron-rich foods: green leafy vegetables, dal, beans, eggs, and meat or fish if you eat them; pair them with a vitamin C food such as lemon or amala.", "Include milk, curd or other calcium sources every day.", "Protein at each meal: dal, eggs, soybean (bhatmas), fish, chicken or paneer."],
  3: ["Eat smaller meals more often if heartburn troubles you.", "Keep up with calcium, iron and protein; add whole grains such as kodo (millet) roti.", "Drink enough fluid and add fibre (vegetables, fruits) to avoid constipation."],
} as const;

const SELFCARE = {
  1: ["Rest when you can; take short walks.", "Avoid tobacco, alcohol and smoke from cooking fires; improve ventilation where you can.", "Wash hands often and cook food thoroughly."],
  2: ["Walk daily if your health worker agrees.", "Sleep on your side with a pillow between your knees.", "Wear comfortable footwear; raise your feet when swollen."],
  3: ["Rest in short intervals and avoid heavy lifting.", "Pack your hospital bag and keep your ANC card with you.", "Learn the labour warning signs and arrange transport."],
} as const;

const QUESTIONS = {
  1: ["When should my first antenatal visit be?", "Which tests do I need and where can I get them?", "Are the medicines I currently take safe in pregnancy?", "Which foods and activities should I avoid?"],
  2: ["Are my blood pressure, weight and haemoglobin on track?", "When is my anatomy scan and where can I have it?", "What vaccinations (such as Td) do I need?", "Which iron/folic acid and calcium supplies are available to me?"],
  3: ["Where should I deliver and what is the transport plan?", "What are the signs that I should come to the facility straight away?", "How should I count and report my baby's movements?", "What support will I have for breastfeeding right after birth?"],
} as const;

export type WeekFull = WeekRow & {
  trimester: 1 | 2 | 3; symptoms: readonly string[]; nutrition: readonly string[]; selfCare: readonly string[]; questions: readonly string[]; sizeNote: string;
};

export function trimesterOf(week: number): 1 | 2 | 3 { return week < 14 ? 1 : week < 28 ? 2 : 3; }

export function getWeek(n: number, override?: Partial<Pick<WeekRow, "development" | "mother" | "milestone">> | null): WeekFull {
  const w = WEEKS[Math.min(40, Math.max(1, n)) - 1];
  const t = trimesterOf(w.week);
  return {
    ...w, ...(override ? Object.fromEntries(Object.entries(override).filter(([, v]) => v)) : {}),
    trimester: t, symptoms: SYMPTOMS[t], nutrition: NUTRITION[t], selfCare: SELFCARE[t], questions: QUESTIONS[t],
    sizeNote: w.week <= 19 ? "Length is crown to rump." : "Length is head to heel.",
  };
}
