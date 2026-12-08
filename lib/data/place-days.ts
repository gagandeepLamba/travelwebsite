/**
 * Second, third… days at a place, for itineraries that stay longer than one
 * day. The itinerary builder uses these in order before it falls back to a
 * free day (or, in the mountains, a weather buffer day).
 */
export interface ExtraDay {
  title: string;
  day: string;
}

export const moreDays: Record<string, ExtraDay[]> = {
  Delhi: [
    { title: "Delhi's other side", day: "The Lodhi Garden tombs in the morning, Hauz Khas village and its 14th-century madrasa, and Dilli Haat for crafts from every state under one roof." },
  ],
  Agra: [
    { title: "Fatehpur Sikri", day: "Akbar's abandoned red-sandstone capital at Fatehpur Sikri, 40 km out — the Buland Darwaza and the white-marble tomb of Salim Chishti, where people still tie threads to make a wish." },
  ],
  Jaipur: [
    { title: "Jaipur beyond the forts", day: "A block-printing workshop in Sanganer, the Albert Hall Museum, and sunset from Nahargarh Fort with the whole city laid out below." },
  ],
  Udaipur: [
    { title: "Around Udaipur", day: "Saheliyon ki Bari's fountains, the vintage car collection, and Monsoon Palace on its hilltop for the sunset. Bagore ki Haveli's Rajasthani dance show runs every evening." },
  ],
  Jaisalmer: [
    { title: "Kuldhara & the desert", day: "Kuldhara, the village abandoned overnight 200 years ago, then Bada Bagh's royal cenotaphs at golden hour." },
  ],
  Jodhpur: [
    { title: "Jodhpur villages", day: "A jeep into the Bishnoi villages outside Jodhpur, where blackbuck graze freely and potters and weavers work from home, then Umaid Bhawan Palace's museum." },
  ],
  Haridwar: [
    { title: "Rishikesh day trip", day: "A half-hour drive to Rishikesh for Lakshman Jhula, the riverside ashrams and the Beatles Ashram, back in time for aarti." },
  ],
  Rishikesh: [
    { title: "Rishikesh on the river", day: "Rafting on the Ganga from Shivpuri (seasonal), or a gentler morning at the Beatles Ashram and the Vashishta cave upstream." },
    { title: "Neelkanth Mahadev", day: "A drive into the forested hills to the Neelkanth Mahadev temple, then back to Rishikesh for a quiet evening by the river." },
    { title: "A slow Rishikesh day", day: "A drop-in yoga class, a walk along the ghats to Triveni Ghat for the evening aarti, and dinner at one of the cafés overlooking the river." },
  ],
  Mussoorie: [
    { title: "Landour & Dhanaulti", day: "The quiet ridge walk around Landour's Char Dukan, then a drive to Dhanaulti's deodar forests." },
  ],
  Nainital: [
    { title: "The lakes around Nainital", day: "Bhimtal, Sattal and Naukuchiatal — smaller, quieter lakes with boating and birdwatching, within an hour of town." },
  ],
  Badrinath: [
    { title: "Mana village", day: "Mana, the last Indian village before the Tibet border — Vyas Gufa, Bhim Pul over the Saraswati, and tea at the 'last shop in India'." },
  ],
  Manali: [
    { title: "Solang & the Atal Tunnel", day: "Solang Valley for paragliding or the ropeway, then through the Atal Tunnel to Sissu in Lahaul for a different, starker landscape." },
    { title: "Naggar & the Kullu valley", day: "Naggar Castle and the Roerich art gallery, with a stop at a trout farm on the way back." },
    { title: "Rohtang Pass", day: "A permit-only trip to Rohtang Pass for snow well into summer. Permits are limited daily, so we apply in advance." },
  ],
  Kullu: [
    { title: "Manikaran", day: "The hot springs and gurudwara at Manikaran in the Parvati valley, and a stop at Kasol on the way." },
  ],
  Kasol: [
    { title: "Kheerganga or Tosh", day: "A day hike: Tosh village at the head of the valley, or the trail towards Kheerganga's hot spring for the fit." },
  ],
  Shimla: [
    { title: "Kufri & Mashobra", day: "Kufri's viewpoints and snow in winter, then the apple orchards and forest walks of Mashobra." },
  ],
  "McLeod Ganj": [
    { title: "Triund or Naddi", day: "The trek up to Triund ridge for the Dhauladhar close-up — or, for an easier day, Naddi viewpoint and the Dal Lake of Dharamshala." },
    { title: "Tibetan culture", day: "A morning at the Tibet Museum and Library of Tibetan Works, a cooking class for momos and thukpa, and an evening kora around the Dalai Lama's temple." },
  ],
  Dharamshala: [
    { title: "Kangra valley", day: "Kangra Fort and the rock-cut Masroor temples, an hour into the valley." },
  ],
  "Spiti Valley": [
    { title: "Chandratal", day: "Chandratal, the 'moon lake', at 4,300 m — a long day by road from Kaza, best June to September." },
  ],
  Srinagar: [
    { title: "Old Srinagar", day: "A morning floating market on Dal Lake by shikara, then Jamia Masjid, the Hazratbal shrine, and the craftsmen of the old city who make papier-mâché and walnut-wood carving." },
  ],
  Gulmarg: [
    { title: "Gulmarg at leisure", day: "A walk to the Maharani temple and St Mary's church, or skiing lessons in winter. Gulmarg is at its best when you're not in a hurry." },
  ],
  Pahalgam: [
    { title: "Aru & Chandanwari", day: "Aru valley's meadows and the snow bridges at Chandanwari, both reached by local Pahalgam taxi." },
  ],
  Leh: [
    { title: "Indus valley monasteries", day: "Thiksey monastery for morning prayers, Hemis — Ladakh's largest — and Shey Palace on the way back." },
  ],
  Gangtok: [
    { title: "Tsomgo Lake & Baba Mandir", day: "Tsomgo Lake at 3,750 m and the Baba Harbhajan Singh memorial, with a permit we arrange." },
  ],
  Pelling: [
    { title: "Khecheopalri & Rimbi", day: "Khecheopalri, the 'wishing lake' sacred to Buddhists, then Kanchenjunga Falls and Rimbi on the way back." },
  ],
  Ravangla: [
    { title: "Tea and monasteries", day: "The Temi tea garden, Sikkim's only one, and Ralang monastery." },
  ],
  "Port Blair": [
    { title: "Ross & North Bay", day: "A boat to Ross Island's British ruins, then North Bay for glass-bottom boats and snorkelling." },
  ],
  "Havelock Island": [
    { title: "Diving at Havelock", day: "A try-dive or certified dive with a PADI centre — no experience needed for the try-dive — or a lazy day at Kalapathar beach." },
  ],
  "Neil Island": [
    { title: "Neil at your pace", day: "Snorkelling at Bharatpur, cycling between the island's villages, and sunset at Laxmanpur beach. Neil is small enough to see everything slowly." },
  ],
  Bangaram: [
    { title: "Bangaram lagoon", day: "Kayaking across the lagoon, snorkelling over the reef, and a walk around the whole island — it takes less than an hour." },
  ],
  Goa: [
    { title: "South Goa", day: "Colva and Benaulim beaches and Palolem's crescent bay — quieter, with better seafood than the north." },
  ],
  "North Goa": [
    { title: "Old Goa & Panjim", day: "The Basilica of Bom Jesus and Se Cathedral in Old Goa, then Fontainhas, Panjim's Latin Quarter, and a sunset cruise on the Mandovi." },
  ],
  "South Goa": [
    { title: "Cabo de Rama & Butterfly Beach", day: "The cliff-top Cabo de Rama fort, and a boat from Palolem to Butterfly Beach to look for dolphins." },
    { title: "Spice farms & Old Goa", day: "A spice plantation near Ponda with a banana-leaf lunch, and the churches of Old Goa on the way back." },
  ],
  Kochi: [
    { title: "Kochi backwaters", day: "A village backwater cruise by country boat through the canals of Kochi, watching coir-making and toddy tapping." },
  ],
  Munnar: [
    { title: "Top Station", day: "The drive to Top Station on the Tamil Nadu border, with views over the Western Ghats, and Kundala Lake on the way." },
  ],
  Kovalam: [
    { title: "Kovalam to Poovar", day: "A boat through the Poovar estuary to the golden beach where the river meets the sea." },
    { title: "Trivandrum day", day: "Padmanabhaswamy temple, the Napier Museum and the Kuthiramalika Palace in Trivandrum, half an hour away." },
    { title: "Ayurveda day", day: "An Ayurvedic consultation and a traditional massage — Abhyanga or Shirodhara — then nothing at all for the rest of the day." },
  ],
  Mysore: [
    { title: "Srirangapatna", day: "Tipu Sultan's island fortress at Srirangapatna, and the Brindavan Gardens' musical fountain in the evening." },
  ],
  Rameswaram: [
    { title: "Dhanushkodi", day: "Dhanushkodi, the town destroyed by the 1964 cyclone, at the very tip of India — Sri Lanka is just 30 km away." },
  ],
  Grishneshwar: [
    { title: "Ajanta caves", day: "A full day to the Ajanta caves — 2,000-year-old Buddhist murals in a horseshoe gorge. Closed Mondays." },
    { title: "Aurangabad", day: "Daulatabad Fort, Bibi ka Maqbara (the 'Taj of the Deccan'), and Aurangabad's Himroo weavers." },
  ],
  Varanasi: [
    { title: "Sarnath", day: "Sarnath, where the Buddha gave his first sermon — the Dhamek stupa, the Ashokan pillar and the museum's lion capital." },
    { title: "Varanasi's lanes", day: "A walk through the old city's lanes — the silk weavers of Madanpura, lassi at Blue Lassi, and the Banaras Hindu University's temple." },
    { title: "Ramnagar Fort", day: "Ramnagar Fort across the river, home of the Maharaja of Benaras, and a quiet evening on Assi Ghat." },
  ],
  "Bodh Gaya": [
    { title: "Meditation in Bodh Gaya", day: "Morning meditation under the Bodhi tree, the 80-foot Great Buddha statue, and the Sujata village where the Buddha broke his fast." },
  ],
  Kushinagar: [
    { title: "Kushinagar monasteries", day: "The Wat Thai temple, the Chinese and Japanese monasteries, and time for quiet reflection at the Mahaparinirvana stupa." },
  ],
  Lumbini: [
    { title: "Lumbini's monastic zone", day: "A cycle-rickshaw through the monastic zone — temples built by Thailand, Myanmar, China, Germany and Vietnam along a two-kilometre canal." },
    { title: "Kapilavastu", day: "Tilaurakot, the ruins of the palace where the Buddha grew up as Prince Siddhartha, 27 km from Lumbini." },
  ],
  Kathmandu: [
    { title: "Patan", day: "Patan Durbar Square, the Golden Temple, and Patan Museum — the best museum in Nepal." },
    { title: "Bhaktapur", day: "Bhaktapur's medieval squares and potters' square, and a cup of juju dhau, the 'king of curds'." },
  ],
  Pokhara: [
    { title: "Sarangkot sunrise", day: "Sunrise over Annapurna and Machhapuchhre from Sarangkot, then the World Peace Pagoda across Phewa Lake." },
    { title: "Pokhara at leisure", day: "Paragliding from Sarangkot, the International Mountain Museum, or a quiet day by the lake." },
  ],
  Chitwan: [
    { title: "Chitwan jungle walk", day: "A guided jungle walk and birdwatching at dawn, then a visit to the elephant breeding centre." },
  ],
  Muktinath: [
    { title: "Kagbeni", day: "Kagbeni, the gateway to Upper Mustang, with its mud-brick monastery — an easy walk down from Muktinath." },
  ],
};

/**
 * Retreat days for yoga and wellness packages: the same place, a different
 * day shape — practice, rest, a little sightseeing.
 */
export const retreatDays: Record<string, ExtraDay[]> = {
  Rishikesh: [
    { title: "Settling into practice", day: "Morning hatha practice at 6:30, a sattvic breakfast, then an introduction to pranayama. Evening Ganga Aarti at Parmarth Niketan." },
    { title: "Yoga & meditation", day: "Two sessions — vinyasa in the morning, restorative yoga before dinner — with a guided meditation by the river in between." },
    { title: "Philosophy & the ashrams", day: "A talk on the Yoga Sutras after morning practice, then a walk to the Beatles Ashram and Vashishta cave in the afternoon." },
    { title: "A day of silence", day: "Morning practice, then optional mauna (silence) until dinner: journalling, walking, sitting by the Ganga." },
    { title: "Pranayama & kriya", day: "Breathwork and cleansing kriyas like jala neti in the morning; a gentle yin class before sunset." },
    { title: "Neelkanth & nature", day: "Morning practice, then a drive into the hills to Neelkanth Mahadev temple and a forest walk." },
    { title: "Closing practice", day: "A final long practice and a closing circle, with time to talk through how to keep the routine going at home." },
  ],
  "North Goa": [
    { title: "Beach practice", day: "Sunrise yoga on the sand, a fruit breakfast, and a free afternoon. Evening yin class as the sun sets over the sea." },
    { title: "Flow & rest", day: "Morning vinyasa, an Ayurvedic massage after lunch, and sound-bath meditation in the evening." },
    { title: "Breath & balance", day: "Pranayama and balance work in the morning, then a quiet afternoon on Ashwem or Mandrem beach." },
    { title: "Goa at your pace", day: "Morning practice, then an afternoon in Old Goa or the Anjuna market — or simply in a hammock." },
    { title: "Closing session", day: "A final sunrise practice and closing circle on the beach." },
  ],
  Kovalam: [
    { title: "Ayurvedic consultation", day: "A consultation with the resident Ayurvedic doctor, who designs your treatment plan and diet for the stay. Gentle evening yoga." },
    { title: "Treatment & practice", day: "Morning yoga, then your daily treatment — Abhyanga oil massage, Shirodhara or herbal steam — and a sattvic lunch." },
    { title: "Rest & recovery", day: "Treatments in the morning and nothing planned after: Ayurveda works best when you rest between sessions." },
    { title: "Pranayama by the sea", day: "Breathwork at sunrise on the beach, treatments, and a talk on Ayurvedic daily routine (dinacharya)." },
    { title: "Kovalam & Poovar", day: "Morning practice, then an afternoon boat through the Poovar backwaters." },
    { title: "Closing consultation", day: "A final consultation with your doctor, with a diet and routine to take home." },
  ],
  Mysore: [
    { title: "Mysore-style Ashtanga", day: "Self-practice in the traditional Mysore style at a Gokulam shala, with the teacher giving hands-on adjustments. Afternoons free." },
    { title: "Practice & Sanskrit", day: "Morning Mysore practice, then a Sanskrit chanting class and a coconut stand stop, as every Gokulam student does." },
    { title: "Mysore city", day: "Morning practice, then the Mysore Palace and the Devaraja market for flowers, incense and sandalwood." },
    { title: "Philosophy", day: "Morning practice, then a philosophy class on the eight limbs of Ashtanga." },
    { title: "Chamundi Hill", day: "Rest day by Ashtanga tradition (Saturdays and moon days) — climb the 1,000 steps to Chamundi Hill if you're restless." },
  ],
  "McLeod Ganj": [
    { title: "Buddhist meditation", day: "Morning meditation in the Tibetan tradition, a teaching at Tushita or the Library of Tibetan Works, and a kora around the Dalai Lama's temple." },
    { title: "Yoga in the mountains", day: "Hatha practice with the Dhauladhar range behind you, then a walk to Bhagsu waterfall." },
    { title: "Silence and reflection", day: "A day of silent practice and walking meditation in the forest above Dharamkot." },
  ],
  Dharamshala: [
    { title: "Practice in the hills", day: "Morning yoga and meditation, then the Norbulingka Institute in the afternoon to see Tibetan arts kept alive." },
  ],
};
