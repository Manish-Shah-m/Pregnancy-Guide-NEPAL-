// Photography from Pexels (free licence). Credits are shown on the About page.
const px = (id: number, w = 1400) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const IMG = {
  heroMother: { src: px(4882629, 1800), alt: "A Nepali mother cradling her baby in Syapru Besi", credit: "Frank Barning / Pexels" },
  expecting: { src: px(37153685, 1200), alt: "An expecting mother in a purple saree resting her hands on her belly", credit: "Golden Ratio Captures / Pexels" },
  expecting2: { src: px(7544593, 1200), alt: "A pregnant woman in white standing outdoors", credit: "Vatsal Bhatt / Pexels" },
  motherDoor: { src: px(11511471, 1400), alt: "A smiling mother holding her baby at the doorway of her home", credit: "Mehmet Turgut Kirkgoz / Pexels" },
  newbornSleep: { src: px(4101057, 1400), alt: "A newborn sleeping on her mother's arm, wrapped in cloth", credit: "Pragyan Bezbaruah / Pexels" },
  feeding: { src: px(11444457, 1400), alt: "A mother breastfeeding her baby", credit: "Mehmet Turgut Kirkgoz / Pexels" },
  feeding2: { src: px(14224688, 1400), alt: "A mother breastfeeding outdoors", credit: "Mehmet Turgut Kirkgoz / Pexels" },
  thali: { src: px(32797056, 1400), alt: "A vegetarian thali with rice, dal, vegetables and flatbread", credit: "Gaurav Budhiraja / Pexels" },
  thali2: { src: px(35008222, 1400), alt: "A thali with chapati, rice, dal, vegetables and yogurt", credit: "Rajani33 / Pexels" },
  ultrasound: { src: px(29941469, 1400), alt: "Healthcare professionals performing an ultrasound examination", credit: "Joseph Oti Nyametease / Pexels" },
  vaccine: { src: px(3993211, 1400), alt: "A nurse giving a vaccination", credit: "CDC / Pexels" },
  nurses: { src: px(11540408, 1400), alt: "Two women healthcare workers smiling in a hospital corridor", credit: "Mehmet Turgut Kirkgoz / Pexels" },
};
