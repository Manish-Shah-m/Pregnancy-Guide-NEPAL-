// Nepal's 7 provinces and 77 districts (federal structure, 2015 constitution).
export const PROVINCES: Record<string, { ne: string; districts: string[] }> = {
  "Koshi": { ne: "कोशी प्रदेश", districts: ["Bhojpur", "Dhankuta", "Ilam", "Jhapa", "Khotang", "Morang", "Okhaldhunga", "Panchthar", "Sankhuwasabha", "Solukhumbu", "Sunsari", "Taplejung", "Terhathum", "Udayapur"] },
  "Madhesh": { ne: "मधेश प्रदेश", districts: ["Bara", "Dhanusha", "Mahottari", "Parsa", "Rautahat", "Saptari", "Sarlahi", "Siraha"] },
  "Bagmati": { ne: "बागमती प्रदेश", districts: ["Bhaktapur", "Chitwan", "Dhading", "Dolakha", "Kathmandu", "Kavrepalanchok", "Lalitpur", "Makwanpur", "Nuwakot", "Ramechhap", "Rasuwa", "Sindhuli", "Sindhupalchok"] },
  "Gandaki": { ne: "गण्डकी प्रदेश", districts: ["Baglung", "Gorkha", "Kaski", "Lamjung", "Manang", "Mustang", "Myagdi", "Nawalpur", "Parbat", "Syangja", "Tanahun"] },
  "Lumbini": { ne: "लुम्बिनी प्रदेश", districts: ["Arghakhanchi", "Banke", "Bardiya", "Dang", "Eastern Rukum", "Gulmi", "Kapilvastu", "Parasi", "Palpa", "Pyuthan", "Rolpa", "Rupandehi"] },
  "Karnali": { ne: "कर्णाली प्रदेश", districts: ["Dailekh", "Dolpa", "Humla", "Jajarkot", "Jumla", "Kalikot", "Mugu", "Salyan", "Surkhet", "Western Rukum"] },
  "Sudurpashchim": { ne: "सुदूरपश्चिम प्रदेश", districts: ["Achham", "Baitadi", "Bajhang", "Bajura", "Dadeldhura", "Darchula", "Doti", "Kailali", "Kanchanpur"] },
};

export const PROVINCE_NAMES = Object.keys(PROVINCES);
export const provinceOf = (district: string) => PROVINCE_NAMES.find((p) => PROVINCES[p].districts.includes(district));

export const FACILITY_TYPES: Record<string, { en: string; ne: string }> = {
  maternity_hospital: { en: "Maternity hospital", ne: "प्रसूति अस्पताल" },
  hospital: { en: "General hospital", ne: "सामान्य अस्पताल" },
  gyn_clinic: { en: "Gynaecology & obstetrics clinic", ne: "स्त्रीरोग तथा प्रसूति क्लिनिक" },
  birthing_center: { en: "Birthing centre", ne: "सुरक्षित प्रसूति केन्द्र" },
  laboratory: { en: "Diagnostic laboratory", ne: "निदान प्रयोगशाला" },
  maternal_service: { en: "Maternal healthcare service", ne: "मातृ स्वास्थ्य सेवा" },
};

export const FACILITY_SERVICES = ["Antenatal care", "Delivery services", "Caesarean section", "Ultrasound", "Laboratory tests", "Vaccination", "Postnatal care", "Newborn care", "Family planning", "Emergency obstetric care"];

// Short numbers cross-checked against Ncell's published emergency list and UNFPA Nepal (see README).
export const EMERGENCY_CONTACTS = [
  { label: "Ambulance", number: "102" },
  { label: "Nepal Police", number: "100" },
  { label: "Women helpline", number: "1145" },
  { label: "Child helpline", number: "1098" },
];
export const MENTAL_CONTACTS = [
  { label: "Patan Mental Hospital crisis line (24 hours)", number: "1166" },
  { label: "TPO Nepal counselling (toll-free, daytime)", number: "16600102005" },
];
export const CONTACTS_VERIFIED_ON = "2026-12-24";
