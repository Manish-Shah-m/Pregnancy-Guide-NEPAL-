// Warning signs in pregnancy. This is awareness material, never a diagnostic tool.
export type Sign = { id: string; en: string; ne: string; may: string; why: string; action: string; immediate: boolean };

export const SIGNS: Sign[] = [
  { id: "bleeding", en: "Vaginal bleeding", ne: "योनीबाट रगत बग्नु", may: "Can be linked to problems with the pregnancy, the placenta, or in late pregnancy to the start of labour.", why: "Heavy bleeding can quickly endanger both mother and baby.", action: "Go to the nearest hospital now. Lie down on your side while arranging transport, and do not insert anything into the vagina.", immediate: true },
  { id: "pain", en: "Severe abdominal pain", ne: "पेटमा असह्य दुखाइ", may: "Can be related to several pregnancy-related or other problems that only a health professional can sort out.", why: "Severe or constant pain is not a normal part of pregnancy.", action: "Seek urgent medical care. Do not take pain medicine to wait it out.", immediate: true },
  { id: "headache", en: "Severe or persistent headache", ne: "ज्यादै कडा वा लगातार टाउको दुखाइ", may: "Together with swelling or vision changes it can be a sign of high blood pressure disorders such as pre-eclampsia.", why: "Pre-eclampsia can progress to seizures if not treated.", action: "Go to a health facility the same day and have your blood pressure checked. Go immediately if there are vision changes or swelling.", immediate: true },
  { id: "vision", en: "Blurred vision, flashing lights or spots", ne: "धमिलो देखिनु, चमक वा थोप्लाहरू देखिनु", may: "Can accompany high blood pressure disorders.", why: "It may signal that blood pressure is dangerously high.", action: "Go to the nearest hospital immediately.", immediate: true },
  { id: "breathing", en: "Difficulty breathing or chest pain", ne: "सास फेर्न गाह्रो वा छातीमा दुखाइ", may: "Mild breathlessness is common late in pregnancy, but sudden or severe breathlessness is not.", why: "It can point to heart, lung or blood-clot problems or severe anaemia.", action: "Seek emergency care now. Sit upright while you wait for help.", immediate: true },
  { id: "fever", en: "High fever (38 °C / 100.4 °F or above)", ne: "उच्च ज्वरो (३८ °C वा बढी)", may: "May indicate infection, including urinary tract infection, malaria or other infections.", why: "Infection in pregnancy can affect the baby and cause early labour.", action: "See a health professional the same day. Drink fluids and go straight away if you have chills, severe weakness, or a stiff neck.", immediate: false },
  { id: "swelling", en: "Sudden swelling of the face or hands", ne: "अनुहार वा हातमा अचानक सुनिनु", may: "Can be a sign of pre-eclampsia, particularly with headache or vision changes.", why: "It may signal raised blood pressure that needs monitoring.", action: "Get your blood pressure checked at a facility today; go immediately if you also have headache, vision changes or belly pain.", immediate: false },
  { id: "fluid", en: "Leaking or gush of fluid", ne: "योनीबाट पानी चुहिनु वा बग्नु", may: "Could be your waters breaking.", why: "Once the membranes break, infection and cord problems become possible, especially before 37 weeks.", action: "Go to your facility straight away. Note the time and colour. If the fluid is green or brown, or you feel the cord, go immediately.", immediate: true },
  { id: "movement", en: "Reduced baby movement", ne: "शिशुको चाल कम हुनु", may: "A noticeable drop in your baby's usual movements can be a sign that the baby needs checking.", why: "Changes in movement should always be assessed rather than waiting.", action: "Once your baby's movements are established (usually after about 20–24 weeks), contact your facility the same day if movements reduce or stop. Do not wait until tomorrow.", immediate: true },
  { id: "seizures", en: "Seizures (fits) or loss of consciousness", ne: "झट्का (फिट्स) वा बेहोस हुनु", may: "Seizures in pregnancy can be eclampsia, an emergency.", why: "Eclampsia is life-threatening for mother and baby.", action: "Call 102 or get to the hospital immediately. Lay the woman on her left side, protect her from injury and put nothing in her mouth.", immediate: true },
];

export const POSTPARTUM_SIGNS = [
  "Heavy bleeding (soaking a pad in an hour) or large clots",
  "Fever, chills or foul-smelling vaginal discharge",
  "Severe headache, vision changes, or seizures",
  "Chest pain, difficulty breathing, or a swollen, painful, warm leg",
  "Wound that is red, swollen, opening or leaking pus",
  "Breast that is hot, red and painful with fever",
  "Thoughts of harming yourself or your baby",
];

export const NEWBORN_DANGER = [
  "Not feeding well or refuses to feed",
  "Fits or convulsions",
  "Fast breathing (60 or more breaths per minute), chest in-drawing or grunting",
  "Fever (38 °C or above) or feeling cold (below 35.5 °C)",
  "Very sleepy, limp or hard to wake",
  "Yellow skin (jaundice) in the first 24 hours or yellow palms and soles",
  "Red, swollen or pus-draining umbilical cord, or redness spreading onto the belly",
  "Blood in stool, repeated vomiting or a swollen belly",
];
