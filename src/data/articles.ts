export const CATEGORIES = ["Pregnancy", "Nutrition", "Maternal Health", "Mental Wellness", "Baby Development", "Breastfeeding", "Newborn Care", "Vaccination", "Postpartum Recovery", "Medical Awareness"] as const;

export type Ref = { title: string; org: string; url: string };
export type SeedArticle = {
  slug: string; title: string; description: string; category: string; tags: string[]; body: string; image?: string; references: Ref[];
};

const WHO_ANC: Ref = { title: "WHO recommendations on antenatal care for a positive pregnancy experience (2016)", org: "World Health Organization", url: "https://www.who.int/publications/i/item/9789241549912" };
const WHO_PNC: Ref = { title: "WHO recommendations on maternal and newborn care for a positive postnatal experience (2022)", org: "World Health Organization", url: "https://www.who.int/publications/i/item/9789240045989" };
const WHO_IYCF: Ref = { title: "Infant and young child feeding — fact sheet", org: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/infant-and-young-child-feeding" };
const WHO_DIET: Ref = { title: "Healthy diet — fact sheet", org: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" };
const WHO_MENTAL: Ref = { title: "Maternal mental health", org: "World Health Organization", url: "https://www.who.int/teams/mental-health-and-substance-use/promotion-prevention/maternal-mental-health" };
const WHO_MAT: Ref = { title: "Maternal health — health topic", org: "World Health Organization", url: "https://www.who.int/health-topics/maternal-health" };
const DOHS: Ref = { title: "Department of Health Services, Nepal — Family Welfare Division (Safe Motherhood)", org: "Government of Nepal", url: "https://dohs.gov.np" };
const MOHP: Ref = { title: "Ministry of Health and Population, Nepal", org: "Government of Nepal", url: "https://mohp.gov.np" };
const UNICEF: Ref = { title: "UNICEF Nepal — Health and immunization", org: "UNICEF", url: "https://www.unicef.org/nepal" };

export const SEED_ARTICLES: SeedArticle[] = [
  {
    slug: "antenatal-care-visits-in-nepal", title: "Antenatal check-ups in Nepal: when to go and what to expect", category: "Maternal Health", tags: ["antenatal", "ANC", "safe motherhood"],
    description: "Nepal's safe motherhood protocol and WHO guidance on regular check-ups, and what usually happens at each visit.",
    image: "ultrasound", references: [WHO_ANC, DOHS, MOHP],
    body: `## Why regular check-ups matter
Antenatal care (ANC) lets a health worker check your blood pressure, weight, the baby's growth and your blood count, and gives you a chance to ask questions. Many problems, such as high blood pressure and anaemia, can be found and managed early.

## How many visits?
Nepal's safe motherhood protocol recommends at least four antenatal visits, typically in the 4th, 6th, 8th and 9th months of pregnancy. WHO now recommends a minimum of eight contacts with a health professional. Your health worker may suggest a different number depending on your needs, so ask what is right for you.

## What usually happens
- Your blood pressure, weight and belly measurement are checked.
- You may have urine and blood tests, including haemoglobin.
- You may be offered an ultrasound where available.
- Your health worker discusses nutrition, rest, warning signs, vaccination (such as Td) and iron and folic acid supplies available to you.
- You make a birth plan together.

## Prepare for each visit
Write down questions, bring your ANC card, and bring someone who can support you. If you notice any warning sign, do not wait for your next scheduled visit.

## Free and low-cost services
Government health facilities in Nepal offer antenatal services at little or no cost, and government programmes support facility delivery. Policies change, so ask your local health post which services and incentives currently apply.`,
  },
  {
    slug: "first-trimester-what-to-expect", title: "The first trimester: what is happening and how to feel better", category: "Pregnancy", tags: ["first trimester", "nausea", "early pregnancy"],
    description: "Weeks 1–13: how your baby develops, common symptoms and simple ways to feel better.", image: "expecting", references: [WHO_ANC, WHO_MAT],
    body: `## A quick-moving trimester
In the first 13 weeks, the fertilised egg implants, the placenta forms, and the heart, brain, spine and limbs begin to develop. You may not look pregnant, but your body is working very hard.

## Common experiences
- **Nausea and vomiting:** eat small amounts often, try dry roti or rice, sip fluids, and avoid strong smells.
- **Tiredness:** rest as much as you can.
- **Frequent urination, tender breasts and mood changes** are very common.

## Looking after yourself
- Tell a health worker as soon as you know you are pregnant and start antenatal care.
- Eat varied foods, including leafy greens, lentils and fruit.
- Avoid tobacco, alcohol and smoke from indoor cooking fires where you can.
- Do not take medicines, including traditional remedies, without asking a health professional.

## When to seek help
Contact a health professional if you have heavy bleeding, severe belly pain, fever, or cannot keep any fluids down for a day.`,
  },
  {
    slug: "eating-well-in-pregnancy-nepal", title: "Eating well in pregnancy with everyday Nepali food", category: "Nutrition", tags: ["nutrition", "dal bhat", "diet"],
    description: "How dal, bhat, tarkari, saag, milk and eggs can cover most of what you and your baby need.", image: "thali", references: [WHO_DIET, WHO_ANC, DOHS],
    body: `## Your plate, adapted
You do not need an expensive diet. A varied Nepali meal of rice or roti, dal or beans, vegetables, saag and some milk, curd or eggs covers many of your needs.

## Key nutrients and where to find them
- **Iron:** saag, dal, beans, bhatmas, jaggery, eggs, and meat or fish if you eat them. A squeeze of lemon helps absorption.
- **Calcium:** milk, curd, paneer, sesame and small fish eaten with bones.
- **Protein:** dal, beans, eggs, fish, chicken, milk and nuts.
- **Iodine:** use iodised salt.
- **Folate:** leafy greens, lentils, beans and citrus.

## Foods to be careful with
Avoid raw or undercooked meat, fish and eggs; unpasteurised milk; unripe papaya; alcohol and tobacco. Keep tea and coffee modest.

## Hydration and food safety
Drink safe water through the day. Wash your hands, vegetables and fruit; cook food thoroughly.

## A word about supplements
Iron and folic acid tablets are provided through Nepal's health system. Ask your health worker how and when to take them; do not self-prescribe doses.`,
  },
  {
    slug: "iron-and-anaemia-in-pregnancy", title: "Anaemia in pregnancy: signs, food and support", category: "Maternal Health", tags: ["anaemia", "iron", "haemoglobin"],
    description: "Why anaemia is common, how it is found and what mothers and families can do.", references: [WHO_ANC, DOHS, WHO_MAT],
    body: `## What is anaemia?
Anaemia means you have fewer healthy red blood cells or less haemoglobin than you need. In pregnancy your blood volume increases, so you need more iron.

## Signs
Feeling very tired or weak, dizziness, pale skin or inner eyelids, breathlessness, or a racing heart. Some women have no symptoms, which is why a blood test at antenatal visits matters.

## What can help
- Eat iron-rich foods daily and pair them with vitamin C.
- Avoid drinking tea or coffee with meals as it can reduce iron absorption.
- Take iron and folic acid tablets exactly as your health worker advises; mild stomach upset is common, and your health worker can suggest ways to manage it.
- Deworming, malaria prevention where relevant and treating infections also help.

## When to seek urgent care
Seek care at once if you have severe breathlessness, chest pain, fainting, or a very fast heartbeat.`,
  },
  {
    slug: "pregnancy-danger-signs-act-fast", title: "Pregnancy danger signs: know them, act fast", category: "Medical Awareness", tags: ["danger signs", "emergency", "pre-eclampsia"],
    description: "The warning signs that mean you should go to a health facility without waiting.", image: "nurses", references: [WHO_ANC, WHO_MAT, DOHS],
    body: `## Go to a hospital now if you have
- Vaginal bleeding
- Severe belly pain
- Severe headache, blurred vision or flashing lights
- Seizures or loss of consciousness
- Difficulty breathing or chest pain
- Leaking or gushing fluid
- Reduced or no movement of the baby once movements have been established
- Fever with severe weakness

## Same-day care
High fever, sudden swelling of face or hands, severe vomiting, or burning when passing urine need to be assessed the same day.

## Plan ahead
Know the nearest facility that provides emergency obstetric care, keep emergency numbers and transport options ready, and tell your family members the warning signs. In Nepal, the national ambulance number is 102.

This guide cannot tell you what is wrong. It is meant to help you recognise when not to wait.`,
  },
  {
    slug: "feelings-during-pregnancy", title: "Emotional changes during pregnancy", category: "Mental Wellness", tags: ["mood", "anxiety", "stress"],
    description: "Why feelings can swing, what helps and when to ask for professional support.", image: "newbornSleep", references: [WHO_MENTAL, WHO_ANC],
    body: `## Mixed feelings are normal
Hormones, tiredness, physical change and the big life transition can bring joy, worry and everything in between, sometimes in one day.

## Things that often help
- Talk with someone you trust.
- Write down how you feel in a journal.
- Rest, eat regularly and move gently.
- Ask for practical help.
- Try a few slow breaths when you feel overwhelmed.

## When to reach out
If you feel sad, hopeless or anxious most days for more than two weeks, cannot sleep or eat, or have thoughts of harming yourself, please tell a health worker or call a helpline. In Nepal, the Patan Mental Hospital line **1166** is free and available around the clock. If you are in immediate danger, call 102 or 100.

Using a mood tracker is for self-reflection. It cannot diagnose anything.`,
  },
  {
    slug: "postpartum-depression-awareness", title: "Postpartum emotional health and depression", category: "Mental Wellness", tags: ["postpartum", "depression", "baby blues"],
    description: "The difference between the baby blues and postpartum depression, and where to get help.", references: [WHO_MENTAL, WHO_PNC],
    body: `## Baby blues
Many mothers feel tearful, irritable or overwhelmed in the first two weeks after birth. This usually settles on its own with rest and support.

## Postpartum depression
Postpartum depression is common and treatable. It may start soon after birth or months later. Signs can include persistent sadness, loss of interest, extreme tiredness, anxiety, difficulty bonding with the baby, or feeling worthless.

## What helps
Share your feelings, accept help, rest where possible, eat regularly and tell a health professional early. Partners and family play a big role.

## Get help urgently if
You have thoughts of harming yourself or your baby, or see or hear things others do not. Tell someone now, call **1166** (Patan Mental Hospital, free), or go to the nearest hospital.`,
  },
  {
    slug: "breastfeeding-first-hour-and-first-six-months", title: "Breastfeeding: the first hour and the first six months", category: "Breastfeeding", tags: ["colostrum", "latch", "exclusive breastfeeding"],
    description: "WHO guidance on early breastfeeding, colostrum, exclusive feeding and where to find support.", image: "feeding", references: [WHO_IYCF, WHO_PNC, UNICEF],
    body: `## Start within the first hour
Skin-to-skin contact and the first feed within an hour of birth help your baby feed well and help your womb contract.

## Colostrum is precious
The first thick milk is rich in antibodies. Give your baby nothing else unless a health worker advises it.

## Exclusive for six months
For the first six months, breast milk alone is enough: no water, honey, ghee or other milk. At six months, start safe, nutritious complementary foods and keep breastfeeding up to two years or beyond.

## Feeding often
Newborns feed 8–12 times a day, including at night. Feed when your baby shows early hunger signs such as rooting or hand-to-mouth movements.

## Support
A good latch prevents most problems. Ask a nurse, midwife or female community health volunteer to watch a feed. Contact a health worker if you have a painful hard red breast with fever.`,
  },
  {
    slug: "newborn-cord-care-and-first-bath", title: "Newborn cord care and the first bath", category: "Newborn Care", tags: ["umbilical cord", "bathing", "hygiene"],
    description: "Keep the cord clean and dry, delay the first bath and watch for infection.", image: "motherDoor", references: [WHO_PNC, UNICEF],
    body: `## The first bath
WHO recommends waiting at least 24 hours before the first bath. Keep your baby skin-to-skin and warm instead.

## Cord care
- Wash your hands before touching the cord.
- Keep it clean and dry and fold the nappy below it.
- Do not put oil, ash, cow dung or powder on it.
- Follow your health worker's advice about any antiseptic they provide.

## Warning signs
Redness spreading on the belly, pus, bad smell, fever or a baby who is feeding poorly or very sleepy all mean you should go to a health facility immediately.

## Keep baby warm
Cover the head and feet and keep the room draught-free. Skin-to-skin contact is an excellent way to keep a newborn warm.`,
  },
  {
    slug: "childhood-vaccines-in-nepal-first-year", title: "Childhood vaccines in Nepal: the first 15 months", category: "Vaccination", tags: ["immunization", "NIP", "vaccination schedule"],
    description: "What Nepal's National Immunization Programme offers and why every dose counts.", image: "vaccine", references: [MOHP, UNICEF, DOHS],
    body: `## Why vaccinate on time
Vaccines protect your baby from serious diseases such as tuberculosis, polio, pneumonia, measles and severe diarrhoea. They are free at government health facilities.

## The schedule at a glance
- **At birth:** BCG
- **6, 10 and 14 weeks:** Pentavalent and OPV; PCV and rotavirus at 6 and 10 weeks; fIPV at 14 weeks
- **9 months:** Measles-Rubella, PCV and fIPV
- **12 months:** Japanese Encephalitis
- **15 months:** Measles-Rubella (second dose) and typhoid

Schedules can be updated by the Ministry of Health and Population, so always check the latest on our Vaccination page and with your health worker.

## Keep the card
Keep the immunisation card safe and bring it to every visit.

## Missed a dose?
Do not restart; visit a health facility and the health worker will plan catch-up.`,
  },
  {
    slug: "recovering-after-birth", title: "Recovering after birth: the first six weeks", category: "Postpartum Recovery", tags: ["postpartum", "recovery", "postnatal"],
    description: "Rest, nutrition, bleeding, stitches and the warning signs after delivery.", image: "feeding2", references: [WHO_PNC, WHO_MAT],
    body: `## Your body after birth
It takes time to heal, whether you had a vaginal birth or a caesarean. Bleeding can last for several weeks and lighten over time.

## What helps recovery
- Rest and accept help with chores.
- Eat nourishing meals and drink plenty of fluids.
- Keep stitches or wounds clean and dry.
- Walk gently every day.

## Postnatal check-ups
WHO recommends postnatal contacts in the first 24 hours, around day 3, days 7–14 and at about six weeks for mother and baby.

## Go to the hospital if
You have very heavy bleeding, fever, foul-smelling discharge, severe headache, chest pain or breathlessness, a painful swollen leg, or thoughts of harming yourself.`,
  },
  {
    slug: "baby-development-first-year", title: "Your baby's first year: development at a glance", category: "Baby Development", tags: ["milestones", "development", "infant"],
    description: "Typical milestones from newborn to 12 months, and why they are guides, not deadlines.", image: "newbornSleep", references: [UNICEF, WHO_IYCF],
    body: `## Every baby is different
Milestones show a typical range. Many healthy babies reach them earlier or later.

## What you may see
- **Newborn:** feeds, sleeps, looks at faces.
- **1–3 months:** smiles, coos, lifts head.
- **4–6 months:** rolls, reaches, babbles.
- **7–9 months:** sits, crawls, responds to name.
- **10–12 months:** pulls up, waves, says first words.

## What supports development
Talk, sing, play, cuddle and respond to your baby. Breastfeed and offer safe complementary foods from six months.

## When to ask for an assessment
If your baby loses skills they had, does not respond to sounds or faces, or seems very stiff or floppy, speak to a health worker. Early help makes a difference.`,
  },
  {
    slug: "birth-preparedness-plan", title: "A simple birth preparedness plan", category: "Maternal Health", tags: ["birth plan", "delivery", "preparedness"],
    description: "Choose a facility, plan transport, pack a bag and know the warning signs.", image: "expecting2", references: [WHO_ANC, DOHS],
    body: `## Decide early
- Where will you deliver, and who is your skilled birth attendant?
- How will you get there at any hour, and what is the backup plan?
- Who will care for your other children and the home?

## Money and documents
Government programmes in Nepal support safe delivery, but benefits change over time. Ask your health post which incentives and free services currently apply, and keep your ANC card and citizenship documents together.

## Pack a bag
Clean clothes and cloths for you and the baby, a blanket, sanitary pads, toiletries, snacks, water, your ANC card and phone charger.

## Know when to go
Regular strengthening contractions, your waters breaking, bleeding or reduced baby movements all mean it is time to go.`,
  },
];
