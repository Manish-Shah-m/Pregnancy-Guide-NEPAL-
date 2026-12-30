// Baby-care content. Vaccination data reflects Nepal's National Immunization Programme (MoHP/DoHS).
export type Block = { title: string; body: string; points?: string[] };

export const BREASTFEEDING: Block[] = [
  { title: "Why breast milk matters", body: "Breast milk gives the right nutrition and antibodies. WHO recommends starting within the first hour after birth, exclusive breastfeeding for the first six months, and continuing alongside suitable foods up to two years or beyond.", points: ["Helps protect against diarrhoea and chest infections", "Supports bonding and helps the uterus contract", "Free, safe and always at the right temperature"] },
  { title: "Colostrum: the first milk", body: "The thick, yellowish milk in the first days is small in volume but rich in antibodies. Do not discard it. Your baby's tummy is tiny, so small amounts are enough.", points: ["Feed on demand, at least 8–12 times in 24 hours", "No water, honey, ghee or other foods before six months", "Skin-to-skin contact helps milk come in"] },
  { title: "A good latch", body: "A deep latch protects your nipples and helps your baby get more milk.", points: ["Baby's tummy faces your tummy, head and body in a straight line", "Nose opposite the nipple; wait for a wide-open mouth", "More of the areola is visible above the lip than below", "Chin touches the breast, lips flanged outwards", "It should feel like pulling, not pinching. Break the suction with a clean finger and try again if it hurts"] },
  { title: "Comfortable positions", body: "Try different positions and use pillows or a folded shawl for support.", points: ["Cradle hold", "Cross-cradle hold (good for new babies)", "Football (clutch) hold, helpful after a caesarean", "Side-lying, for night feeds and rest"] },
  { title: "Signs that feeding is going well", body: "Look at your baby rather than the clock.", points: ["Swallowing sounds and rhythmic sucking", "6 or more wet nappies a day after day 5", "Yellow, soft stools", "Baby is content after feeds and regains birth weight by about 2 weeks", "Breasts soften after feeding"] },
  { title: "Common difficulties", body: "Most can be fixed with positioning and support.", points: ["Sore nipples: usually a latch problem; ask a health worker or counsellor to check", "Engorgement: feed often, warm compress before and cool after; hand-express a little to soften", "Blocked duct: keep feeding, gentle massage towards the nipple", "Breast red, hot, painful with fever: see a health worker the same day (possible mastitis)", "Worry about low milk: frequent feeding builds supply; seek help to check feeding"] },
  { title: "Hygiene", body: "Wash hands with soap before feeding or expressing. Wash the breast with plain water once a day; no need to scrub before each feed. Wash and dry any pump parts or cups carefully." },
  { title: "Expressing and storing milk", body: "Hand expression works well and needs no equipment. Store milk in clean, lidded containers.", points: ["Room temperature (up to about 25 °C): up to 4 hours", "Refrigerator (about 4 °C): up to 4 days", "Freezer: up to 6 months, thaw in the fridge", "Feed using a clean cup or spoon; do not microwave", "Discard milk that has been warmed and left over from a feed"] },
  { title: "When to seek professional help", body: "Contact your health worker if baby has fewer than 6 wet nappies after day 5, yellow skin or eyes spreading, is very sleepy and not waking to feed, or if you have severe pain, a lump with fever, or feel low and overwhelmed." },
];

export const NEWBORN: Block[] = [
  { title: "Bathing", body: "WHO advises delaying the first bath until at least 24 hours after birth. After that, a warm sponge bath in a warm room is enough in the early days.", points: ["Keep the room draught-free", "Wash face, neck, folds, nappy area; dry gently, especially skin folds", "Wrap and dress your baby quickly, including a cap"] },
  { title: "Cord care", body: "Keep the stump clean and dry. Fold the nappy below it. Do not apply home remedies. Follow your health worker's instructions; in some programmes in Nepal, chlorhexidine is applied.", points: ["Wash your hands before touching it", "It usually falls off in 1–2 weeks", "Seek care for redness spreading on the skin, pus, bad smell or fever"] },
  { title: "Nappy changing", body: "Change when wet or soiled. Clean the genitals from front to back with warm water and dry fully. Wash your hands afterwards.", points: ["Let the skin air-dry when possible", "Zinc-based barrier cream if the skin looks red (ask your health worker)", "Wash cloth nappies in hot water and dry in sunlight"] },
  { title: "Skin and eyes", body: "Newborn skin is delicate. Mild, unscented products only if needed. Peeling in the first weeks is normal. Wipe the eyes with a clean cloth soaked in boiled, cooled water." },
  { title: "Oral care", body: "Wipe gums with a clean damp cloth after feeds. Do not put honey, ghee or anything else in the mouth. Start brushing with a soft brush when the first tooth appears." },
  { title: "Safe sleep", body: "Safe sleep reduces the risk of sudden infant death.", points: ["Place baby on the back on a firm, flat surface", "Keep the sleep area clear of pillows, heavy blankets and soft toys", "Do not smoke around the baby", "Keep baby warm but not overheated; share the room, not the bed, when you can", "Be extra careful when sleeping after feeds if you are very tired"] },
  { title: "Clothing and warmth", body: "Dress your baby in one more layer than you are wearing and cover the head and feet. Check warmth by feeling the chest or back of the neck, not the hands. Skin-to-skin contact (kangaroo care) is especially helpful for small babies." },
  { title: "Preventing infection", body: "Wash hands before handling the baby, keep visitors who are unwell away, use boiled-and-cooled water for any prepared items, and keep the baby's cloths clean and dry." },
];

export const POSTPARTUM: Block[] = [
  { title: "Physical recovery", body: "Bleeding (lochia) can last up to several weeks and gradually lightens. Rest, keep stitches clean and dry, and ask for help with chores. After a caesarean, avoid heavy lifting and follow wound care instructions.", points: ["Wash the perineum with clean water after using the toilet", "Walk gently each day", "Use warm sitz baths if advised"] },
  { title: "Eating after birth", body: "Eat regular meals with dal, vegetables, milk or curd, eggs, fish or meat if you eat them, and plenty of fluids, especially while breastfeeding. Traditional foods are fine when they are nutritious; ask your health worker if you are unsure." },
  { title: "Rest and sleep", body: "Sleep when your baby sleeps. Share night duties where you can. Accept offers of help with cooking and older children." },
  { title: "Emotional changes", body: "Mood swings and tearfulness are common in the first two weeks. If low mood or anxiety lasts, or you have thoughts of harming yourself or your baby, tell someone and seek help straight away." },
  { title: "Postnatal check-ups", body: "WHO recommends postnatal contacts within 24 hours of birth, then on about day 3, between days 7–14, and at about six weeks. Ask your facility about the schedule available to you; discuss contraception and breastfeeding at these visits." },
];

export type DevStage = { id: string; label: string; physical: string[]; cognitive: string[]; communication: string[]; social: string[]; activities: string[]; seek: string[] };
export const DEVELOPMENT: DevStage[] = [
  { id: "newborn", label: "Newborn", physical: ["Strong reflexes: sucking, grasping, startle", "Lifts head briefly when on tummy", "Sleeps 14–17 hours in short stretches"], cognitive: ["Prefers faces and high-contrast patterns", "Looks at objects 20–30 cm away"], communication: ["Cries to tell you what they need", "Turns toward familiar voices"], social: ["Calms with skin-to-skin contact and your voice"], activities: ["Skin-to-skin cuddles", "Talk and sing during care", "Supervised tummy time on your chest"], seek: ["Does not feed well", "Does not startle at loud sounds", "Very floppy or stiff"] },
  { id: "1-3", label: "1–3 months", physical: ["Holds head up briefly during tummy time", "Opens and closes hands", "Begins to push up on arms"], cognitive: ["Follows moving objects with the eyes", "Starts to recognise parents' faces"], communication: ["Coos and makes gurgling sounds", "Smiles at people"], social: ["Social smile, enjoys play", "Settles with familiar caregivers"], activities: ["Face-to-face talking", "Short supervised tummy time", "Show bright toys and move slowly side to side"], seek: ["Does not smile at people by about 3 months", "Does not follow moving objects", "Does not respond to loud sounds"] },
  { id: "4-6", label: "4–6 months", physical: ["Rolls over", "Brings hands to mouth, reaches for toys", "Sits with support"], cognitive: ["Explores with hands and mouth", "Looks for a dropped object"], communication: ["Babbles, laughs, makes 'ba' and 'ma'", "Responds to own name"], social: ["Enjoys play with others", "Shows excitement and displeasure"], activities: ["Floor play, rattles, safe textured toys", "Read picture books and sing", "Start complementary foods at 6 months alongside breastfeeding"], seek: ["Does not reach for objects", "Does not roll by 6 months", "Seems very stiff or very floppy", "No babbling or laughing"] },
  { id: "7-9", label: "7–9 months", physical: ["Sits without support", "Crawls or scoots", "Passes objects hand to hand"], cognitive: ["Looks for hidden things; object permanence begins", "Explores by banging, shaking, dropping"], communication: ["Babbles with consonant sounds ('dada', 'mama')", "Understands 'no'"], social: ["May be anxious around strangers", "Plays peek-a-boo"], activities: ["Peek-a-boo", "Safe floor space to crawl", "Offer soft finger foods under supervision"], seek: ["Does not sit with help by 9 months", "No back-and-forth babbling", "No response to name"] },
  { id: "10-12", label: "10–12 months", physical: ["Pulls to stand, cruises along furniture", "May take first steps", "Uses pincer grasp"], cognitive: ["Copies gestures", "Puts things in and out of containers"], communication: ["Waves bye-bye, says 'mama'/'dada' with meaning", "Follows simple requests"], social: ["Shows preference for caregivers", "Offers toys, plays simple games"], activities: ["Name objects in daily life", "Stacking cups, containers", "Sing action songs together"], seek: ["Does not crawl or bear weight on legs", "Does not use gestures such as waving or pointing", "Loses skills they once had"] },
];

// ---- Vaccination (Nepal NIP) ----
export const VACCINE_SOURCES = [
  { label: "Ministry of Health and Population — National Immunization Programme", url: "https://mohp.gov.np" },
  { label: "Department of Health Services — Child Health Division", url: "https://dohs.gov.np" },
  { label: "UNICEF Nepal — Immunization", url: "https://www.unicef.org/nepal" },
  { label: "WHO Immunization data — Nepal", url: "https://immunizationdata.who.int/" },
];
export const VACCINE_VERIFIED_ON = "2026-12-24";

// Weeks after birth. Month-based doses use 4.345 weeks per month.
export type Vaccine = { key: string; name: string; protects: string; dose: string; route: string; dueWeeks: number; ageLabel: string };
const M = (m: number) => Math.round(m * 4.345);
export const VACCINES: Vaccine[] = [
  { key: "bcg", name: "BCG", protects: "Tuberculosis", dose: "1 dose", route: "Injection into the skin (right upper arm)", dueWeeks: 0, ageLabel: "At birth" },
  { key: "penta-1", name: "Pentavalent (DPT-HepB-Hib) 1", protects: "Diphtheria, pertussis, tetanus, hepatitis B, Hib", dose: "Dose 1 of 3", route: "Injection (thigh)", dueWeeks: 6, ageLabel: "6 weeks" },
  { key: "opv-1", name: "OPV 1", protects: "Polio", dose: "Dose 1 of 3", route: "Oral drops", dueWeeks: 6, ageLabel: "6 weeks" },
  { key: "pcv-1", name: "PCV 1", protects: "Pneumococcal pneumonia and meningitis", dose: "Dose 1 of 3", route: "Injection (thigh)", dueWeeks: 6, ageLabel: "6 weeks" },
  { key: "rota-1", name: "Rotavirus 1", protects: "Severe rotavirus diarrhoea", dose: "Dose 1 of 2", route: "Oral", dueWeeks: 6, ageLabel: "6 weeks" },
  { key: "penta-2", name: "Pentavalent 2", protects: "Diphtheria, pertussis, tetanus, hepatitis B, Hib", dose: "Dose 2 of 3", route: "Injection (thigh)", dueWeeks: 10, ageLabel: "10 weeks" },
  { key: "opv-2", name: "OPV 2", protects: "Polio", dose: "Dose 2 of 3", route: "Oral drops", dueWeeks: 10, ageLabel: "10 weeks" },
  { key: "pcv-2", name: "PCV 2", protects: "Pneumococcal disease", dose: "Dose 2 of 3", route: "Injection (thigh)", dueWeeks: 10, ageLabel: "10 weeks" },
  { key: "rota-2", name: "Rotavirus 2", protects: "Severe rotavirus diarrhoea", dose: "Dose 2 of 2", route: "Oral", dueWeeks: 10, ageLabel: "10 weeks" },
  { key: "penta-3", name: "Pentavalent 3", protects: "Diphtheria, pertussis, tetanus, hepatitis B, Hib", dose: "Dose 3 of 3", route: "Injection (thigh)", dueWeeks: 14, ageLabel: "14 weeks" },
  { key: "opv-3", name: "OPV 3", protects: "Polio", dose: "Dose 3 of 3", route: "Oral drops", dueWeeks: 14, ageLabel: "14 weeks" },
  { key: "fipv-1", name: "fIPV 1 (fractional injectable polio)", protects: "Polio", dose: "Dose 1 of 2", route: "Injection into the skin (upper arm)", dueWeeks: 14, ageLabel: "14 weeks" },
  { key: "mr-1", name: "Measles-Rubella (MR) 1", protects: "Measles and rubella", dose: "Dose 1 of 2", route: "Injection under the skin", dueWeeks: M(9), ageLabel: "9 months" },
  { key: "pcv-3", name: "PCV 3", protects: "Pneumococcal disease", dose: "Dose 3 of 3", route: "Injection (thigh)", dueWeeks: M(9), ageLabel: "9 months" },
  { key: "fipv-2", name: "fIPV 2", protects: "Polio", dose: "Dose 2 of 2", route: "Injection into the skin (upper arm)", dueWeeks: M(9), ageLabel: "9 months" },
  { key: "je", name: "Japanese Encephalitis (JE)", protects: "Japanese encephalitis", dose: "1 dose", route: "Injection under the skin", dueWeeks: M(12), ageLabel: "12 months" },
  { key: "mr-2", name: "Measles-Rubella (MR) 2", protects: "Measles and rubella", dose: "Dose 2 of 2", route: "Injection under the skin", dueWeeks: M(15), ageLabel: "15 months" },
  { key: "tcv", name: "Typhoid conjugate vaccine", protects: "Typhoid fever", dose: "1 dose", route: "Injection (thigh)", dueWeeks: M(15), ageLabel: "15 months" },
];

export const MOTHER_VACCINES = [
  { name: "Td (Tetanus-Diphtheria)", when: "In pregnancy: 2 doses one month apart in a first pregnancy; 1 dose in later pregnancies", protects: "Mother and newborn against tetanus and diphtheria" },
  { name: "HPV (for girls)", when: "Girls in grades 6–10 and out-of-school girls aged 10, at schools and health facilities", protects: "Cervical cancer. Confirm dose numbers with your school or health post" },
];

export const MISSED_GUIDANCE = [
  "Do not restart the series. A missed dose is usually given at the next visit.",
  "Bring your child's immunisation card to any government health post, PHC or hospital.",
  "Catch-up rules depend on the vaccine and the child's age (for example, rotavirus is not given after the age limit). The health worker will decide what is right.",
  "Mild fever or a cold is often not a reason to postpone; ask your health worker.",
];
