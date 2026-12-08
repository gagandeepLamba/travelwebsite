/**
 * Place guide used to write itinerary days.
 *
 * Every entry is written the way a planner would brief a traveller: what the
 * day actually looks like, how you really get there (no "scenic drive" to a
 * shrine you can only reach on foot), and where you fly or catch a train out.
 *
 * Fields:
 *  - day:   what the day there involves (1–2 sentences, specific).
 *  - reach: replaces the generic "drive from X to Y" line when getting there
 *           is the story (treks, flights, ferries, permits, high passes).
 *  - title: day heading when the place is the day's main event.
 *  - exit:  how departures from here work (nearest airport / railhead).
 *  - arrive: first-evening note for trips that start here.
 *  - afterDrive: replaces `day` on travel days when `day` needs a morning.
 */
export interface PlaceGuide {
  day: string;
  /** What to do on a day you arrive by road, when `day` assumes a morning start. */
  afterDrive?: string;
  /** Mountain stops: an unscheduled day here is a weather/landslide buffer. */
  mountain?: boolean;
  /** A pass or roadside sight crossed on the way, never an overnight stop. */
  passThrough?: boolean;
  reach?: string;
  title?: string;
  exit?: string;
  arrive?: string;
}

export const places: Record<string, PlaceGuide> = {
  // ── Delhi, Agra & Rajasthan ──────────────────────────────────────────
  Delhi: {
    arrive:
      "We meet you at Delhi airport or railway station and take you to your hotel. If you land early, an evening walk around Connaught Place or India Gate is an easy way to shake off the journey.",
    day: "Old Delhi in the morning — Jama Masjid, a cycle-rickshaw through Chandni Chowk's spice lanes — then Humayun's Tomb and Qutub Minar in New Delhi after lunch.",
    exit: "Drop at Delhi's IGI Airport or New Delhi railway station in time for your onward journey.",
  },
  Agra: {
    title: "Agra & the Taj Mahal",
    day: "Agra Fort and the Baby Taj (Itmad-ud-Daulah) through the day, then Mehtab Bagh across the river at sunset for the Taj view most visitors never see. The Taj itself is closed on Fridays, so we plan around it.",
    exit: "Transfer to Agra Cantt station, or drive back to Delhi airport (about 3.5 hours on the Yamuna Expressway).",
  },
  Jaipur: {
    title: "Jaipur, the Pink City",
    day: "Amber Fort early, before the heat and the queues, then City Palace, Jantar Mantar and a photo stop at Hawa Mahal. Evenings are for Johari and Bapu Bazaar — the city's best block-printed textiles and silver are here, not at the fort shops.",
    afterDrive: "Check in and head out to Hawa Mahal and the bazaars of the old city; Amber Fort is best saved for an early start.",
    arrive:
      "Arrive in Jaipur and check in. If there's light left, Nahargarh Fort is the spot to watch the sun set over the old city.",
    exit: "Drop at Jaipur airport or railway station, or a 5-hour drive back to Delhi.",
  },
  Jodhpur: {
    title: "Jodhpur, the Blue City",
    day: "Mehrangarh Fort — one of the best-run museums in India, so allow three hours — then Jaswant Thada and a walk down through the blue lanes of Brahmpuri to the clock tower market.",
    exit: "Transfer to Jodhpur airport or railway station.",
  },
  Udaipur: {
    title: "Udaipur, city of lakes",
    day: "City Palace in the morning, Jagdish Temple and the old-city lanes after, and a boat on Lake Pichola late in the afternoon when the light turns gold over the Lake Palace.",
    afterDrive: "Check in, then take a late-afternoon boat on Lake Pichola as the light turns gold over the Lake Palace. The City Palace is on the list for the morning.",
    exit: "Transfer to Udaipur's Maharana Pratap airport or the city railway station.",
  },
  Jaisalmer: {
    title: "Jaisalmer & the Thar dunes",
    day: "Jaisalmer Fort is still lived in — wander its lanes and the carved Patwon ki Haveli in the morning, then drive out to the Sam sand dunes for a camel ride at sunset and a night at a desert camp with folk music.",
    afterDrive: "Drive out to the Sam sand dunes for a camel ride at sunset and a night at a desert camp with folk music. Jaisalmer Fort, still lived in, is for the morning.",
    exit: "Transfer to Jaisalmer railway station or airport (seasonal flights), or drive on to Jodhpur.",
  },
  Pushkar: {
    day: "One of India's few Brahma temples, the 52 ghats around Pushkar Lake, and an unhurried evening at the ghats for aarti. Pushkar is a dry, vegetarian town — it's quieter than anywhere else on a Rajasthan route.",
    exit: "Transfer to Ajmer station (30 minutes) or Jaipur airport (about 3 hours).",
  },
  Ajmer: {
    day: "A visit to the Ajmer Sharif Dargah of Khwaja Moinuddin Chishti, one of South Asia's most revered Sufi shrines — cover your head and expect crowds and qawwali on Thursday evenings.",
    exit: "Transfer to Ajmer station, or Jaipur airport (about 2.5 hours).",
  },
  Ranthambore: {
    title: "Ranthambore tiger safaris",
    day: "Morning and afternoon jeep or canter safaris in Ranthambore National Park, with time between drives to climb up to the 10th-century fort inside the reserve. Sightings are never guaranteed, but this is one of India's best chances to see a tiger.",
    exit: "Transfer to Sawai Madhopur station, or drive to Jaipur airport (about 3.5 hours).",
  },
  Bikaner: {
    day: "Junagarh Fort, which was never conquered, and the Karni Mata temple at Deshnoke — famous, and slightly unnerving, for its thousands of resident rats. Bikaner's bhujia and sweets are worth the stop alone.",
  },
  "Mount Abu": {
    day: "Rajasthan's only hill station: the Dilwara Jain temples, whose marble carving is finer than anything at the Taj, and an evening at Nakki Lake and Sunset Point.",
    exit: "Drive down to Abu Road station, or to Udaipur airport (about 3.5 hours).",
  },
  Ranakpur: {
    day: "The Ranakpur Jain temple, with 1,444 carved marble pillars and no two alike — it sits in a quiet Aravalli valley, a good break on the drive between Jodhpur and Udaipur.",
  },
  Mandawa: {
    day: "Mandawa's painted havelis — merchant mansions covered floor to ceiling in frescoes of gods, trains and early motor cars, in Rajasthan's Shekhawati region.",
  },
  Chittorgarh: {
    title: "Chittorgarh Fort",
    day: "Chittorgarh, India's largest fort, spread across a 180 m high plateau — the Tower of Victory, Rani Padmini's palace and the Meera temple.",
  },
  Deoghar: {
    title: "Baidyanath Jyotirlinga",
    day: "Baba Baidyanath Dham at Deoghar, one of the twelve Jyotirlingas, which draws millions of kanwariyas carrying Ganga water during Shravan.",
  },
  Lucknow: {
    day: "Bara Imambara and its labyrinth, the Rumi Darwaza and an evening in Aminabad or Chowk for galouti kebabs and Awadhi biryani.",
    exit: "Transfer to Lucknow airport or Charbagh station.",
  },

  // ── Uttarakhand & the Char Dham ──────────────────────────────────────
  Haridwar: {
    arrive:
      "Arrive in Haridwar (Dehradun airport is an hour away) and check in. In the evening, we take you to Har Ki Pauri for the Ganga Aarti — get there 45 minutes early to find a spot on the steps.",
    day: "Har Ki Pauri in the morning, a ropeway up to Mansa Devi temple, and the evening Ganga Aarti on the ghats.",
    afterDrive: "Check in, then walk down to Har Ki Pauri for the evening Ganga Aarti — get there 45 minutes early to find a spot on the steps.",
    exit: "Drop at Haridwar railway station or Dehradun's Jolly Grant airport (about an hour) for your journey home.",
  },
  Rishikesh: {
    arrive: "Arrive at Dehradun's Jolly Grant airport (about 40 minutes away) or Haridwar station and check in by the river. The evening Ganga Aarti at Parmarth Niketan is the place to start.",
    day: "Lakshman Jhula and Ram Jhula, the ashrams along the river, and the evening aarti at Parmarth Niketan. If you're up for it, rafting on the Ganga runs from September to June.",
    exit: "Transfer to Dehradun's Jolly Grant airport (about 40 minutes) or Haridwar station.",
  },
  Dehradun: {
    arrive: "Arrive at Dehradun's Jolly Grant airport or railway station and transfer to your hotel to rest before the mountains.",
    day: "Robber's Cave, the Forest Research Institute's colonial campus and the Tapkeshwar cave temple.",
    exit: "Drop at Jolly Grant airport or Dehradun railway station.",
  },
  Mussoorie: {
    arrive: "Arrive at Dehradun airport or station and drive up to Mussoorie (about 1.5 hours). Evening on the Mall Road.",
    day: "A morning walk along the Mall Road and up to Gun Hill by cable car, then Kempty Falls and the quieter lanes of Landour, where Ruskin Bond still lives.",
    afterDrive: "Check in and stroll the Mall Road in the evening; Gun Hill and the lanes of Landour are an easy morning tomorrow.",
    exit: "Drive down to Dehradun's Jolly Grant airport or railway station, about 1.5 hours.",
  },
  Dhanaulti: {
    day: "Deodar forests, the Eco Park and a short drive to Surkanda Devi temple, with Himalayan views on a clear morning.",
    exit: "Drive down to Dehradun's Jolly Grant airport, about two hours.",
  },
  Barkot: {
    mountain: true,
    day: "Barkot is the overnight base for Yamunotri — a quiet evening by the Yamuna, an early dinner and an early night before the trek.",
  },
  Yamunotri: {
    mountain: true,
    title: "Yamunotri darshan",
    reach:
      "Drive to Janki Chatti, then the 6 km uphill trek to Yamunotri temple — on foot, by pony, or by palki (doli).",
    day: "Bathe at the Surya Kund hot spring, offer prayers at the shrine of Goddess Yamuna, and walk back down to Janki Chatti in the afternoon.",
  },
  Uttarkashi: {
    mountain: true,
    day: "A riverside town on the Bhagirathi, with the Kashi Vishwanath temple worth an evening visit before Gangotri.",
  },
  Gangotri: {
    mountain: true,
    title: "Gangotri darshan",
    day: "Drive up through the Harsil valley's apple orchards to Gangotri temple, the source shrine of the Ganga, and return to Uttarkashi by evening.",
  },
  Guptkashi: {
    mountain: true,
    day: "Guptkashi is the base for Kedarnath — visit the Ardhanarishwar temple and settle in early. We confirm helicopter slots or the trek plan with you here.",
  },
  Kedarnath: {
    mountain: true,
    title: "Kedarnath darshan",
    reach:
      "There's no road to Kedarnath. You'll either trek about 16 km from Gaurikund (6–8 hours, ponies and palkis available) or take a helicopter from Phata or Guptkashi, weather permitting.",
    day: "Darshan at the Kedarnath temple, 3,583 m up in the Garhwal Himalaya, and the Adi Shankaracharya Samadhi behind it.",
    exit: "Trek or fly down to Gaurikund/Phata, then drive to Haridwar or Rishikesh for your onward journey.",
  },
  Badrinath: {
    mountain: true,
    title: "Badrinath darshan",
    day: "Take a dip in the Tapt Kund hot spring before darshan at Badrinath temple, then the evening aarti. Brahma Kapal on the river is where families perform pind daan.",
    exit: "Drive down to Rishikesh or Haridwar — a full day on hill roads — for Dehradun airport or Haridwar station.",
  },
  Mana: {
    mountain: true,
    day: "Mana, the last Indian village before the Tibet border — Vyas Gufa, Bhim Pul over the roaring Saraswati and a cup of tea at the 'last shop in India'.",
  },
  Joshimath: {
    mountain: true,
    day: "Joshimath is the winter seat of Lord Badrinath. Visit the Narsingh temple and Adi Shankaracharya's Jyotirmath before an early night.",
  },
  Rudraprayag: {
    mountain: true,
    day: "Rudraprayag sits at the confluence of the Alaknanda and the Mandakini — a natural halfway stop on the hill roads.",
  },
  Devprayag: {
    mountain: true,
    day: "At Devprayag, the Alaknanda and the Bhagirathi meet to become the Ganga — walk down to the sangam and visit the Raghunath temple above it.",
  },
  Karnaprayag: {
    mountain: true,
    day: "A riverside stop at the confluence of the Alaknanda and Pindar, on the road towards Badrinath.",
  },
  "Triyugi Narayan": {
    mountain: true,
    day: "Triyugi Narayan temple, where tradition says Shiva and Parvati married beside a fire that has burned ever since.",
    exit: "Drive down to Haridwar or Rishikesh — a full day — for Dehradun airport or Haridwar station.",
  },
  Govindghat: {
    mountain: true,
    day: "Govindghat is the roadhead for both Hemkund Sahib and the Valley of Flowers — check in and get ready for tomorrow's trek.",
  },
  Ghangaria: {
    mountain: true,
    reach: "Trek about 10 km from Govindghat (part of it can be covered by shared taxi) up the Lakshman Ganga valley to Ghangaria.",
    day: "Ghangaria is the last settlement before the Valley of Flowers and Hemkund Sahib — a simple village of guesthouses, and an early night.",
  },
  "Valley of Flowers": {
    mountain: true,
    title: "Valley of Flowers",
    day: "Trek into the Valley of Flowers National Park, a UNESCO site of alpine meadows that blooms from roughly July to September. Entry is day-only, so you'll walk back to Ghangaria by evening.",
  },
  "Hemkund Sahib": {
    mountain: true,
    title: "Hemkund Sahib",
    day: "A steep 6 km climb from Ghangaria to Hemkund Sahib, the Sikh shrine beside a glacial lake at about 4,300 m. Start early — the gurudwara asks visitors to head down by early afternoon.",
  },
  Auli: {
    mountain: true,
    day: "Ride the Auli ropeway from Joshimath, one of Asia's longest, for wide views of Nanda Devi. In winter, this is one of India's few proper ski slopes.",
    exit: "Drive down to Rishikesh or Haridwar — a full day on the hill roads — for Dehradun airport or Haridwar station.",
  },
  Chopta: {
    mountain: true,
    day: "Chopta is a meadow camp surrounded by rhododendron forest — often called the 'mini Switzerland' of Uttarakhand. Evenings are quiet and cold.",
    exit: "Drive down to Rishikesh or Haridwar for Dehradun airport or Haridwar station — a full day on mountain roads.",
  },
  Tungnath: {
    mountain: true,
    title: "Tungnath trek",
    day: "A 3.5 km trek from Chopta to Tungnath, the highest Shiva temple in the world at about 3,680 m.",
  },
  Chandrashila: {
    mountain: true,
    day: "Push on 1.5 km beyond Tungnath to Chandrashila summit for a 360° view of Nanda Devi, Trishul and Chaukhamba — best at sunrise.",
    exit: "Drive down from Chopta to Rishikesh or Haridwar for your onward journey.",
  },
  Nainital: {
    arrive: "Arrive at Kathgodam station or Pantnagar airport and drive up to Nainital (about 1.5 hours). Evening on the Mall Road by the lake.",
    day: "A boat ride on Naini Lake, the cable car to Snow View Point, and an evening on the Mall Road. Bhimtal and Sattal are an easy half-day out.",
    exit: "Transfer to Kathgodam railway station (about 1.5 hours) or Pantnagar airport.",
  },
  "Jim Corbett": {
    arrive: "Arrive at Ramnagar station or drive from Delhi (about six hours) and check in at your jungle lodge.",
    title: "Jim Corbett National Park",
    day: "A jeep safari in Jim Corbett National Park, India's oldest — the Dhikala and Bijrani zones give you the best chance of tiger, elephant and a lot of birdlife. Zones open and close by season.",
    exit: "Drive to Ramnagar station, or back to Delhi (about six hours).",
  },

  // ── Himachal ─────────────────────────────────────────────────────────
  Shimla: {
    arrive: "Arrive in Shimla — most people fly into Chandigarh and drive up (about 3.5 hours), or ride the toy train from Kalka. Check in and take an evening walk on the Ridge.",
    day: "The Mall Road and the Ridge, Christ Church, then up to Jakhoo temple (mind the monkeys). Kufri is a half-day trip for snow in winter.",
    exit: "Drive down to Chandigarh airport or Kalka station — or take the toy train to Kalka, a UNESCO heritage line.",
  },
  Manali: {
    arrive: "Fly into Bhuntar (Kullu) or take the overnight bus or car from Delhi or Chandigarh, and check in. Old Manali's cafés are an easy first evening.",
    day: "Hadimba temple in the cedar forest, Old Manali's cafés, and the Vashisht hot springs. With a permit, a day trip to Rohtang or through the Atal Tunnel to Sissu is the highlight.",
    exit: "Drive to Bhuntar (Kullu) airport, or take an overnight Volvo or private car back to Chandigarh or Delhi.",
  },
  Kullu: {
    day: "River rafting on the Beas, the Bijli Mahadev temple and the shawl weavers' workshops of the Kullu valley.",
    exit: "Transfer to Bhuntar airport, 10 km away, or drive to Chandigarh.",
  },
  Kasol: {
    day: "The Parvati valley — Kasol's riverside cafés, the gurudwara and hot springs at Manikaran, and a short walk to Chalal village.",
    exit: "Drive to Bhuntar airport (about an hour) or on to Chandigarh.",
  },
  Dharamshala: {
    arrive: "Arrive at Gaggal (Kangra) airport or Pathankot station and drive up to Dharamshala. Evening in McLeod Ganj's Tibetan cafés.",
    day: "Dharamshala, home of the Tibetan government-in-exile — Bhagsu waterfall, the cricket stadium with a Dhauladhar backdrop, and the Norbulingka Institute.",
    exit: "Transfer to Gaggal (Kangra) airport or Pathankot station.",
  },
  "McLeod Ganj": {
    day: "The Dalai Lama's temple complex (Tsuglagkhang), Tibetan momos in the lanes, and the walk up to Bhagsunag.",
    exit: "Transfer to Gaggal (Kangra) airport, about 45 minutes, or Pathankot station.",
  },
  Dalhousie: {
    arrive: "Arrive at Pathankot station or Gaggal airport and drive up to Dalhousie.",
    day: "Colonial churches, walks on Gandhi Chowk, and Panchpula's streams — a quiet hill station that gets fewer crowds than Shimla.",
  },
  Khajjiar: {
    day: "Khajjiar's meadow ringed by deodar forest — the 'mini Switzerland' of Himachal, best on a clear morning.",
    exit: "Drive to Pathankot station or Gaggal (Kangra) airport.",
  },
  Sarahan: {
    mountain: true,
    day: "The Bhimakali temple, a wood-and-stone Himachali shrine, with Srikhand Mahadev peak behind it.",
  },
  Kinnaur: {
    mountain: true,
    day: "The Kinnaur valley — Sangla, Chitkul (the last village on the old Hindustan-Tibet road) and apple orchards against snow peaks.",
  },
  "Spiti Valley": {
    mountain: true,
    title: "Spiti Valley",
    day: "Key monastery, Kibber and Langza's fossil village. Spiti is a cold, high desert above 3,800 m, so we keep the pace slow for acclimatisation.",
    exit: "The long drive out via Kinnaur to Shimla, or over Kunzum La to Manali when the pass is open (roughly June to October).",
  },
  Kaza: {
    mountain: true,
    day: "Kaza is Spiti's main town and your base for Key, Kibber, Hikkim (the world's highest post office) and Komic.",
  },

  // ── Kashmir & Ladakh ─────────────────────────────────────────────────
  Srinagar: {
    arrive:
      "Land at Srinagar airport and transfer to a Dal Lake houseboat. A shikara ride at sunset is the right way to start a Kashmir trip.",
    day: "The Mughal gardens — Nishat, Shalimar and Chashme Shahi — and the Shankaracharya temple, with an evening shikara ride on Dal Lake.",
    exit: "Transfer to Srinagar airport. Security checks here are thorough, so we leave plenty of time.",
  },
  Gulmarg: {
    title: "Gulmarg",
    day: "The Gulmarg Gondola — phase 1 to Kongdori, phase 2 to Apharwat at nearly 4,000 m if the weather allows. Snow from December to March; green meadows the rest of the year.",
    exit: "Drive back to Srinagar airport, about 1.5 hours.",
  },
  Pahalgam: {
    title: "Pahalgam",
    day: "The Betaab and Aru valleys and Chandanwari by local taxi (outside cars aren't allowed in). A pony ride to Baisaran meadow is worth the hour.",
    exit: "Drive to Srinagar airport, about 2.5 hours.",
  },
  Sonmarg: {
    mountain: true,
    day: "A pony ride or walk up to the Thajiwas glacier — Sonmarg is the last big stop before the Zojila pass to Ladakh.",
    exit: "Drive back to Srinagar airport, about 2.5 hours.",
  },
  Yusmarg: {
    day: "Yusmarg's pine meadows and the walk to Doodh Ganga — one of Kashmir's quietest valleys.",
    exit: "Drive back to Srinagar airport, about 1.5 hours.",
  },
  Doodhpathri: {
    day: "Doodhpathri's meadows and milky streams, a two-hour drive from Srinagar that most tours skip.",
  },
  Katra: {
    title: "Vaishno Devi",
    day: "The 13 km climb from Katra to the Vaishno Devi shrine — on foot, by pony, or by helicopter to Sanjichhat. Most pilgrims walk up through the night.",
    exit: "Transfer to Katra station, or Jammu airport (about 1.5 hours).",
  },
  Chandanwari: {
    mountain: true,
    day: "Chandanwari, the starting point of the Pahalgam route to Amarnath, with snow bridges well into summer.",
  },
  Amarnath: {
    mountain: true,
    title: "Amarnath Yatra",
    reach: "The Amarnath cave is reached on foot, by pony, or by helicopter from Baltal or Pahalgam, with registration and a health certificate needed in advance.",
    day: "Darshan at the holy cave of Amarnath, where the ice lingam forms naturally each summer.",
    exit: "Return to Srinagar airport by road.",
  },
  Leh: {
    mountain: true,
    arrive:
      "Fly into Leh (3,500 m) and do nothing for the rest of the day. That's not a suggestion: a full day of rest is how you avoid altitude sickness. Drink water, skip alcohol.",
    title: "Leh acclimatisation",
    day: "An easy day to acclimatise: Shanti Stupa, Leh Palace and the old town's lanes, with plenty of rest. Don't skip this — the passes ahead are above 5,000 m.",
    exit: "Transfer to Leh's Kushok Bakula Rimpochee airport. Flights leave early to beat the afternoon winds.",
  },
  "Sham Valley": {
    day: "The Sham valley — Magnetic Hill, the Indus–Zanskar confluence at Nimmu, and the gurudwara at Pathar Sahib.",
    exit: "Drive back to Leh (about 1.5 hours) for your flight.",
  },
  "Khardung La": {
    passThrough: true,
    day: "Cross Khardung La, one of the highest motorable passes in the world at around 5,300 m — 15 minutes at the top is plenty.",
    exit: "Drive back to Leh for your flight.",
  },
  "Nubra Valley": {
    mountain: true,
    title: "Nubra Valley",
    reach: "Cross Khardung La (about 5,300 m) and drop into the Nubra valley — an inner-line permit is needed, which we arrange.",
    day: "Diskit monastery's giant Maitreya Buddha and the Hunder sand dunes, where you can ride the double-humped Bactrian camels.",
    exit: "Drive back over Khardung La to Leh for your flight.",
  },
  Turtuk: {
    mountain: true,
    day: "Turtuk, a Balti village that was part of Pakistan until 1971 — apricot orchards, stone houses and a different language and cuisine from the rest of Ladakh.",
    exit: "Drive back through Nubra and over Khardung La to Leh for your flight.",
  },
  "Pangong Lake": {
    mountain: true,
    title: "Pangong Lake",
    reach: "Drive over Chang La (about 5,360 m) to Pangong Tso, with an inner-line permit we arrange.",
    day: "Pangong Lake shifts from turquoise to deep blue as the light changes; most of it lies in Tibet. Nights at the lake camps are very cold, even in summer.",
    exit: "Drive back over Chang La to Leh (about five hours) for your flight — or an overnight in Leh if your flight leaves early.",
  },
  "Tso Moriri": {
    mountain: true,
    day: "Tso Moriri, a high, quiet lake in the Changthang plateau, home to nomadic Changpa herders and nesting bar-headed geese.",
    exit: "Drive back to Leh — a long day — for your flight out.",
  },
  Hanle: {
    mountain: true,
    day: "Hanle, home to one of the world's highest observatories and a Dark Sky Reserve — stargazing here is like nowhere else in India.",
  },
  Kargil: {
    mountain: true,
    day: "Kargil and the Drass war memorial, a halfway stop on the Srinagar–Leh highway.",
    exit: "Drive on to Srinagar or Leh for your flight.",
  },

  // ── Sikkim ───────────────────────────────────────────────────────────
  Bagdogra: {
    arrive: "Land at Bagdogra airport (or New Jalpaiguri station) and drive up into the hills — about four hours to Gangtok.",
    day: "Bagdogra is the gateway to Sikkim and Darjeeling.",
    exit: "Drive down to Bagdogra airport or New Jalpaiguri (NJP) railway station.",
  },
  Gangtok: {
    arrive: "Land at Bagdogra airport or New Jalpaiguri station and drive up into the hills — about four hours along the Teesta river to Gangtok. Evening on MG Marg.",
    day: "MG Marg in the evening, Rumtek monastery, the Enchey monastery and the Namgyal Institute of Tibetology. On a clear morning, Kanchenjunga is visible from Tashi viewpoint.",
    exit: "Drive down to Bagdogra airport or NJP station (about four hours).",
  },
  "Tsomgo Lake": {
    day: "Tsomgo Lake at 3,750 m and the Baba Mandir memorial, with a permit we arrange (Indian nationals only for Nathula).",
  },
  "Baba Mandir": {
    day: "Baba Harbhajan Singh Mandir, a shrine to a soldier the army believes still guards the border.",
    exit: "Drive back to Gangtok, then down to Bagdogra airport or NJP station.",
  },
  Lachen: {
    mountain: true,
    reach: "A long drive north through Chungthang to Lachen, with a North Sikkim permit we arrange.",
    day: "Lachen is a simple village and the base for Gurudongmar Lake. Dinner is early, because tomorrow starts before dawn.",
  },
  Gurudongmar: {
    mountain: true,
    title: "Gurudongmar Lake",
    day: "Leave Lachen before dawn for Gurudongmar Lake, sacred to Buddhists and Sikhs, at about 5,180 m. Stay 20–30 minutes at most at this altitude.",
  },
  "Gurudongmar Lake": {
    mountain: true,
    title: "Gurudongmar Lake",
    day: "Leave Lachen before dawn for Gurudongmar Lake, sacred to Buddhists and Sikhs, at about 5,180 m. Stay 20–30 minutes at most at this altitude.",
  },
  Lachung: {
    mountain: true,
    reach: "Drive north via Chungthang to Lachung, with a North Sikkim permit we arrange.",
    day: "Lachung, a mountain village of wooden houses — overnight here for an early start to Yumthang.",
  },
  Yumthang: {
    mountain: true,
    title: "Yumthang Valley",
    day: "Yumthang, the 'valley of flowers' of Sikkim, blooms with rhododendrons in April and May; Zero Point beyond it is snow-covered most of the year.",
    exit: "Drive back via Gangtok to Bagdogra airport or NJP station.",
  },
  "Yumthang Valley": {
    mountain: true,
    title: "Yumthang Valley",
    day: "Yumthang, the 'valley of flowers' of Sikkim, blooms with rhododendrons in April and May; Zero Point beyond it is snow-covered most of the year.",
    exit: "Drive back via Gangtok to Bagdogra airport or NJP station.",
  },
  Pelling: {
    day: "Pemayangtse monastery, the ruins of Rabdentse (Sikkim's second capital) and the glass skywalk — with Kanchenjunga filling the sky on clear mornings.",
    exit: "Drive down to Bagdogra airport or NJP station — a long day, about six hours, so we leave early.",
  },
  Ravangla: {
    day: "Buddha Park and its 130-foot statue, with views of the Kanchenjunga range from the hilltop.",
    exit: "Drive down to Bagdogra airport or NJP station, about five hours.",
  },
  Zuluk: {
    mountain: true,
    day: "Zuluk on the Old Silk Route — the famous switchback road and sunrise over Kanchenjunga from Thambi viewpoint.",
  },
  "Nathang Valley": {
    mountain: true,
    day: "Nathang Valley, a high plateau on the Old Silk Route, with yak herders and wide-open views.",
  },

  // ── Goa & the Konkan ─────────────────────────────────────────────────
  Goa: {
    arrive: "Land at Goa (Dabolim or Mopa airport) and check in. Head straight for the beach — sunset is the Goan welcome.",
    day: "Beaches, Portuguese-era churches in Old Goa and a feni-and-fish-curry lunch at a beach shack.",
    exit: "Transfer to Dabolim or Mopa airport, or Madgaon station.",
  },
  "North Goa": {
    arrive: "Land at Goa (Mopa is the closer airport for the north) and check in near the beach. The rest of the day is yours.",
    day: "Fort Aguada, Calangute and Baga for the buzz, Anjuna's flea market (Wednesdays) and Chapora Fort at sunset.",
    exit: "Transfer to Mopa or Dabolim airport, or Thivim station.",
  },
  "South Goa": {
    day: "The quieter south — Colva and Benaulim beaches, and Palolem's crescent bay. Fewer crowds and better seafood than the north.",
    exit: "Transfer to Dabolim airport or Madgaon station.",
  },
  "Old Goa": {
    arrive: "Land in Goa and check in. The rest of the day is yours.",
    day: "The Basilica of Bom Jesus, which holds the relics of St Francis Xavier, and the Se Cathedral — UNESCO-listed churches from Portuguese Goa.",
  },
  "Basilica of Bom Jesus": {
    day: "The Basilica of Bom Jesus, which holds the relics of St Francis Xavier — the centrepiece of UNESCO-listed Old Goa.",
  },
  "Fort Aguada": {
    day: "Fort Aguada and its 17th-century lighthouse, overlooking the mouth of the Mandovi.",
  },
  Miramar: {
    day: "Miramar beach and a sunset cruise on the Mandovi from Panjim.",
  },
  "Dona Paula": {
    day: "Dona Paula's viewpoint, where the Zuari and Mandovi meet the sea.",
  },
  Calangute: { arrive: "Land in Goa and transfer to Calangute. The rest of the day is for the beach.", day: "Calangute, Goa's busiest beach — water sports in the day and shacks lit up at night." },
  Baga: { day: "Baga's beach and Tito's Lane — the centre of North Goa's nightlife." },
  Candolim: { day: "Candolim's long, quieter beach, a short hop from Fort Aguada." },
  Anjuna: { day: "Anjuna's cliffs and its Wednesday flea market." },
  Vagator: { day: "Vagator's red cliffs and Chapora Fort, the 'Dil Chahta Hai' fort, at sunset.", exit: "Transfer to Mopa airport (about 40 minutes) or Thivim station." },
  Colva: { day: "Colva's wide sands and a seafood lunch at a South Goa shack." },
  Palolem: { day: "Palolem's palm-lined crescent bay, with kayaking out to Butterfly Beach.", exit: "Transfer to Dabolim airport (about 1.5 hours) or Canacona/Madgaon station." },
  "Spice Plantation": {
    day: "A guided walk through a working spice plantation near Ponda, with a Goan buffet lunch on banana leaf.",
    exit: "Transfer to Dabolim airport or Madgaon station.",
  },
  "Dudhsagar Falls": {
    title: "Dudhsagar Falls",
    day: "A jeep safari through Bhagwan Mahavir sanctuary to the four-tiered Dudhsagar Falls — at its fullest after the monsoon, usually closed June to September.",
    exit: "Transfer to Dabolim airport or Madgaon station.",
  },
  Gokarna: {
    day: "Gokarna's Mahabaleshwar temple and its beaches — Om, Kudle and Half Moon — calmer cousins of Goa's.",
    exit: "Transfer to Gokarna Road station, or Dabolim airport in Goa (about 3 hours).",
  },
  Hampi: {
    title: "Hampi",
    day: "The ruins of Vijayanagara: the stone chariot at Vittala temple, Virupaksha temple and sunset from Hemakuta Hill. Hampi is best covered by bicycle or auto.",
    exit: "Transfer to Hospet station, or Ballari's Jindal Vijaynagar airport (about an hour).",
  },

  // ── Kerala ───────────────────────────────────────────────────────────
  Kochi: {
    arrive: "Land at Kochi airport and transfer to Fort Kochi. An evening walk by the Chinese fishing nets at sunset is the best introduction to Kerala.",
    day: "Fort Kochi's Chinese fishing nets, St Francis Church, the Mattancherry Palace and Jew Town's synagogue, ending with a Kathakali performance in the evening.",
    exit: "Transfer to Kochi airport (about an hour from Fort Kochi) or Ernakulam station.",
  },
  Munnar: {
    title: "Munnar tea country",
    day: "Tea estates on every hillside, the Tea Museum, Mattupetty dam and Eravikulam National Park — home of the Nilgiri tahr (closed in Feb–March for calving).",
    exit: "Transfer to Kochi airport, about 4 hours.",
  },
  Thekkady: {
    title: "Thekkady & Periyar",
    day: "A boat ride on Periyar Lake looking for elephants, a spice-garden walk, and a Kalaripayattu martial-arts show in the evening.",
    exit: "Transfer to Madurai airport (about 3.5 hours) or Kochi (about 4.5 hours).",
  },
  Alleppey: {
    title: "Alleppey houseboat",
    day: "Board a private kettuvallam houseboat and spend the day drifting through the backwaters — paddy fields, village life, and a Kerala lunch cooked on board. You sleep on the boat tonight.",
    exit: "Disembark after breakfast and transfer to Kochi airport, about 2 hours.",
  },
  Kumarakom: {
    day: "Kumarakom on Vembanad Lake — a bird sanctuary walk in the morning and an evening canoe through the narrow canals.",
    afterDrive: "Check in by Vembanad Lake and take an evening canoe through the narrow canals.",
    exit: "Transfer to Kochi airport, about 2 hours.",
  },
  Kovalam: {
    arrive: "Land at Trivandrum airport and transfer to Kovalam, about 30 minutes. The rest of the day is for the beach.",
    day: "Kovalam's lighthouse beach and an Ayurvedic massage — this is a day to do very little.",
    exit: "Transfer to Trivandrum airport, about 30 minutes away.",
  },
  Trivandrum: {
    day: "The Padmanabhaswamy temple (Hindus only inside, with a strict dress code), the Napier Museum and Kuthiramalika Palace.",
    exit: "Transfer to Trivandrum airport or station.",
  },
  "Marari Beach": {
    day: "Marari beach, a fishing village with almost no development — hammocks, coconut palms and an unhurried day.",
    exit: "Transfer to Kochi airport, about 1.5 hours.",
  },

  // ── Tamil Nadu & the South ───────────────────────────────────────────
  Chennai: {
    arrive: "Land in Chennai and check in. An evening at Marina Beach, the second-longest urban beach in the world, is how most of the city spends its evenings too.",
    day: "Kapaleeshwarar temple in Mylapore, Fort St George and San Thome Cathedral.",
    exit: "Transfer to Chennai airport or Chennai Central station.",
  },
  Mahabalipuram: {
    title: "Mahabalipuram",
    day: "The Shore Temple, the Five Rathas and Arjuna's Penance — rock-cut Pallava monuments from the 7th century, a UNESCO site on the sea.",
    exit: "Transfer to Chennai airport, about 1.5 hours.",
  },
  Pondicherry: {
    day: "Pondicherry's French Quarter — mustard-yellow villas, the promenade, and the Sri Aurobindo Ashram, with Auroville a short drive out.",
    exit: "Drive to Chennai airport, about 3.5 hours along the East Coast Road.",
  },
  Thanjavur: {
    day: "The Brihadeeswara temple, a thousand-year-old Chola masterpiece whose tower still throws no shadow at noon (or so the guides insist).",
  },
  Kumbakonam: {
    day: "Kumbakonam's temple town — Airavatesvara at Darasuram, another UNESCO Chola temple, and the Mahamaham tank.",
  },
  Chidambaram: {
    day: "The Nataraja temple at Chidambaram, where Shiva is worshipped as the cosmic dancer.",
  },
  Trichy: {
    day: "Srirangam, one of the largest working temples in the world, and the Rock Fort temple climb for the city view.",
    exit: "Transfer to Tiruchirappalli airport or Trichy Junction station.",
  },
  Madurai: {
    arrive: "Arrive at Madurai airport or station and check in. If you're up for it, the Meenakshi temple's night ceremony is the best first evening in South India.",
    title: "Madurai & Meenakshi temple",
    day: "The Meenakshi Amman temple — go in the morning and come back for the night ceremony, when Shiva is carried to Meenakshi's chamber. Thirumalai Nayak Palace in between.",
    afterDrive: "Check in, then visit the Meenakshi Amman temple for the night ceremony, when Shiva is carried in procession to Meenakshi's chamber.",
    exit: "Transfer to Madurai airport or station.",
  },
  Rameswaram: {
    title: "Rameswaram",
    day: "The Ramanathaswamy temple and its endless corridor, a ritual bath in the 22 temple wells, and the drive out to Dhanushkodi, the ghost town at India's tip.",
    exit: "Drive to Madurai airport (about 3.5 hours) or take the train from Rameswaram station across the Pamban bridge.",
  },
  Kanyakumari: {
    day: "Sunrise at Kanyakumari, where three seas meet, then a ferry to the Vivekananda Rock Memorial and the Thiruvalluvar statue.",
    exit: "Transfer to Trivandrum airport, about 2.5 hours, or take the train from Kanyakumari station.",
  },
  Ooty: {
    day: "The Nilgiri Mountain Railway — a UNESCO toy train — the Botanical Gardens and Doddabetta peak.",
    exit: "Ride the toy train down to Mettupalayam, or drive to Coimbatore airport (about 3 hours).",
  },
  Coonoor: {
    day: "Coonoor's tea gardens, Sim's Park and Dolphin's Nose viewpoint, quieter than Ooty.",
    exit: "Transfer to Coimbatore airport, about 2.5 hours.",
  },
  Kodaikanal: {
    day: "Kodai Lake by bicycle, Coaker's Walk and the Pillar Rocks.",
    exit: "Transfer to Madurai airport, about 3.5 hours.",
  },
  Coimbatore: {
    arrive: "Land at Coimbatore airport and drive up to the hills.",
    day: "Coimbatore is the gateway to the Nilgiris, and the Adiyogi statue at Isha is a short drive away.",
    exit: "Transfer to Coimbatore airport or station.",
  },
  Mysore: {
    arrive: "Arrive at Mysore station, or Bengaluru airport (about 3.5 hours by road), and check in.",
    day: "Mysore Palace (lit up with 100,000 bulbs on Sunday evenings), Chamundi Hill and the Devaraja market.",
    exit: "Transfer to Mysore station, or Bengaluru airport (about 3.5 hours).",
  },
  Tirupati: {
    arrive: "Arrive at Tirupati airport or railway station and check in. We brief you on darshan timings and dress code for tomorrow.",
    title: "Tirumala darshan",
    day: "Drive up to Tirumala for darshan at Sri Venkateswara temple. We book special entry darshan where it's available — waiting times without it can run to many hours.",
    exit: "Transfer to Tirupati airport or railway station.",
  },
  Tiruchanur: {
    day: "Darshan at the Padmavathi Ammavari temple at Tiruchanur, traditionally visited after Tirumala.",
  },
  Kanipakam: {
    day: "The Varasiddhi Vinayaka temple at Kanipakam, a popular stop on Tirupati pilgrimages.",
    exit: "Transfer to Tirupati airport or station, about 1.5 hours.",
  },
  Srisailam: {
    arrive: "Arrive at Hyderabad airport and drive to Srisailam, about five hours through the Nallamala forest.",
    title: "Srisailam Jyotirlinga",
    day: "Mallikarjuna Jyotirlinga at Srisailam, on a forested hill above the Krishna river.",
  },

  // ── Jyotirlingas & central India ─────────────────────────────────────
  Ujjain: {
    arrive: "Arrive at Indore airport and drive to Ujjain (about 1.5 hours). In the evening, the Shipra aarti at Ram Ghat is a quiet first look at the city.",
    title: "Ujjain & Mahakaleshwar",
    day: "Mahakaleshwar Jyotirlinga — the pre-dawn Bhasma Aarti needs advance booking, which we handle — plus Kal Bhairav and the Ram Ghat on the Shipra.",
    exit: "Transfer to Indore airport (about 1.5 hours) or Ujjain station.",
  },
  Omkareshwar: {
    title: "Omkareshwar Jyotirlinga",
    day: "Omkareshwar Jyotirlinga, on an island shaped like 'Om' in the Narmada, and Mamleshwar temple across the river.",
    exit: "Transfer to Indore airport, about 2.5 hours.",
  },
  Maheshwar: {
    day: "Maheshwar's Ahilya Fort and ghats on the Narmada, and the looms where Maheshwari saris are still woven by hand.",
    exit: "Transfer to Indore airport, about 2.5 hours.",
  },
  Mandu: {
    day: "Mandu's Afghan-era ruins — the Jahaz Mahal 'ship palace', Hindola Mahal and Rani Roopmati's pavilion.",
    exit: "Transfer to Indore airport, about 2.5 hours.",
  },
  Somnath: {
    arrive: "Arrive at Diu or Rajkot airport, or Veraval station, and drive to Somnath. The evening aarti at the temple on the sea is worth arriving in time for.",
    title: "Somnath Jyotirlinga",
    day: "Somnath, the first of the twelve Jyotirlingas, rebuilt many times on the Arabian Sea shore — stay for the evening sound-and-light show.",
  },
  Dwarka: {
    title: "Dwarka & Nageshwar",
    day: "Dwarkadhish temple, Krishna's kingdom, and a boat to Bet Dwarka.",
  },
  Nageshwar: {
    day: "Nageshwar Jyotirlinga near Dwarka, with its giant seated Shiva.",
    exit: "Transfer to Dwarka station, or Jamnagar airport (about 3 hours).",
  },
  Trimbakeshwar: {
    arrive: "Arrive at Nashik (or Mumbai, about 4 hours) and drive to Trimbakeshwar.",
    title: "Trimbakeshwar Jyotirlinga",
    day: "Trimbakeshwar near Nashik, where the Godavari rises — the lingam has three faces for Brahma, Vishnu and Shiva.",
  },
  Bhimashankar: {
    title: "Bhimashankar Jyotirlinga",
    day: "Bhimashankar Jyotirlinga in the Sahyadri forest, at the source of the Bhima river.",
  },
  Grishneshwar: {
    title: "Grishneshwar & Ellora",
    day: "Grishneshwar, the smallest of the Jyotirlingas, right next to the Ellora caves — set aside a few hours for the Kailasa temple.",
    exit: "Transfer to Aurangabad (Chhatrapati Sambhajinagar) airport or station, about 45 minutes.",
  },

  // ── Varanasi, Ayodhya & the Ramayana trail ──────────────────────────
  Varanasi: {
    title: "Varanasi",
    arrive:
      "Arrive in Varanasi and check in. In the evening, walk down to Dashashwamedh Ghat for the Ganga Aarti — or watch it from a boat on the river.",
    day: "A sunrise boat ride past the ghats and Manikarnika's cremation fires, the Kashi Vishwanath corridor, and the evening Ganga Aarti at Dashashwamedh Ghat.",
    afterDrive: "Check in, then walk down to Dashashwamedh Ghat for the evening Ganga Aarti. A sunrise boat ride on the river is how the next day starts.",
    exit: "Transfer to Varanasi airport or Varanasi Junction station.",
  },
  Ayodhya: {
    arrive: "Arrive at Ayodhya's airport or railway station and check in. The evening aarti on the Saryu at Ram ki Paidi is a gentle start.",
    title: "Ayodhya",
    day: "Darshan at the Shri Ram Janmabhoomi temple, then Hanuman Garhi and the evening aarti on the Saryu at Ram ki Paidi.",
    exit: "Transfer to Ayodhya airport or Ayodhya Dham station.",
  },
  Prayagraj: {
    arrive: "Arrive at Prayagraj airport or station and check in. The evening aarti at the Sangam is the first thing to see.",
    title: "Prayagraj Sangam",
    day: "A boat to the Triveni Sangam, where the Ganga, Yamuna and the mythical Saraswati meet, then the Bade Hanuman temple and Anand Bhawan.",
  },
  Chitrakoot: {
    day: "Chitrakoot, where Ram spent his exile — Ramghat on the Mandakini, the Kamadgiri parikrama and Sati Anusuya ashram.",
  },
  Nandigram: {
    day: "Nandigram, where Bharat ruled Ayodhya from with Ram's sandals on the throne.",
  },
  Shringverpur: {
    day: "Shringverpur on the Ganga, where Ram crossed the river with the boatman Kewat.",
  },
  Vindhyachal: {
    day: "Darshan at the Vindhyavasini Devi temple, a Shakti Peeth on the Ganga.",
  },

  // ── Buddhist circuit & Nepal ─────────────────────────────────────────
  "Bodh Gaya": {
    title: "Bodh Gaya",
    arrive: "Arrive at Gaya airport or station and transfer to Bodh Gaya. The Mahabodhi temple is lit up in the evening — a calm way to begin.",
    day: "The Mahabodhi temple and the Bodhi tree, where the Buddha attained enlightenment, then the international monasteries built by Thailand, Japan, Bhutan and others.",
    exit: "Transfer to Gaya airport or station.",
  },
  Rajgir: {
    title: "Rajgir",
    day: "Ride the ropeway up Griddhakuta (Vulture's Peak), where the Buddha preached, then the Vishwa Shanti Stupa and the hot springs.",
  },
  Nalanda: {
    title: "Nalanda",
    day: "The ruins of Nalanda, the ancient university that taught 10,000 monks — a UNESCO site, with a good museum across the road.",
    exit: "Transfer to Patna airport (about 2.5 hours) or Gaya.",
  },
  Vaishali: {
    day: "Vaishali, where the Buddha gave his last sermon — the Ashokan lion pillar and the relic stupa.",
  },
  Kesariya: {
    day: "Kesariya, one of the tallest Buddhist stupas ever built, partly excavated from a grassy mound.",
  },
  Kushinagar: {
    title: "Kushinagar",
    day: "Kushinagar, where the Buddha attained Mahaparinirvana — the Mahaparinirvana temple and its reclining Buddha, and the Ramabhar stupa.",
    exit: "Transfer to Gorakhpur airport or station, about 1.5 hours away.",
  },
  Sarnath: {
    title: "Sarnath",
    day: "Sarnath, where the Buddha gave his first sermon — the Dhamek stupa, the Ashokan pillar and the museum's lion capital, India's national emblem.",
    exit: "Transfer to Varanasi airport or Varanasi Junction, about 30 minutes away.",
  },
  Shravasti: {
    day: "Shravasti, where the Buddha spent 24 rainy seasons — the Jetavana grove and its ruined monasteries.",
    exit: "Transfer to Lucknow airport, about 4 hours, or Balrampur station.",
  },
  Lumbini: {
    arrive: "Arrive at Bhairahawa airport (or via Gorakhpur and the Sunauli border) and transfer to Lumbini.",
    title: "Lumbini",
    reach: "Cross into Nepal at the Sunauli border (visas on arrival for most nationalities; Indian citizens need only ID) and drive on to Lumbini.",
    day: "The Maya Devi temple marking the exact birthplace of the Buddha, the Ashokan pillar and the monastic zone of temples built by different countries.",
    exit: "Drive to Bhairahawa (Gautam Buddha International Airport, about 30 minutes), or back across the Sunauli border to Gorakhpur station.",
  },
  Kathmandu: {
    arrive: "Land at Kathmandu's Tribhuvan airport and transfer to your hotel. Thamel's lanes are a good first evening out.",
    day: "Pashupatinath temple on the Bagmati, the great Boudhanath stupa and Kathmandu Durbar Square, with Swayambhunath (the monkey temple) at sunset.",
    exit: "Transfer to Tribhuvan International Airport.",
  },
  Bhaktapur: {
    day: "Bhaktapur's Durbar Square and potters' square — the best-preserved of the valley's medieval cities. Try the juju dhau (king curd).",
  },
  Nagarkot: {
    day: "Nagarkot for a Himalayan sunrise — on a clear morning you can see from Annapurna to Everest.",
  },
  Pokhara: {
    title: "Pokhara",
    day: "A boat on Phewa Lake, sunrise over the Annapurnas from Sarangkot, and Devi's Falls. Paragliding from Sarangkot is the classic add-on.",
    exit: "Fly from Pokhara to Kathmandu (25 minutes) or drive (6–7 hours) for your international flight.",
  },
  Chitwan: {
    title: "Chitwan National Park",
    day: "A jeep safari and canoe ride in Chitwan National Park — one-horned rhino are almost certain, tiger very rare — and a Tharu cultural evening.",
    exit: "Drive to Bharatpur airport for a short flight to Kathmandu, or 5–6 hours by road.",
  },
  Jomsom: {
    mountain: true,
    reach: "A short, spectacular mountain flight from Pokhara to Jomsom, between the Annapurna and Dhaulagiri ranges.",
    day: "Jomsom, the windswept capital of Mustang district, on the Kali Gandaki.",
  },
  Muktinath: {
    mountain: true,
    title: "Muktinath darshan",
    day: "Muktinath, sacred to Hindus and Buddhists, at 3,800 m — bathe under its 108 water spouts and see the eternal flame.",
    exit: "Drive down to Jomsom and fly back to Pokhara (flights run in the morning, weather permitting), then on to Kathmandu.",
  },

  // ── Andaman & Lakshadweep ────────────────────────────────────────────
  "Port Blair": {
    arrive: "Land at Port Blair and check in. In the evening, the sound-and-light show at the Cellular Jail tells the story of India's freedom fighters held here.",
    day: "The Cellular Jail museum, Corbyn's Cove beach and a boat out to Ross Island's ruined British settlement.",
    exit: "Transfer to Port Blair's Veer Savarkar airport.",
  },
  "Havelock Island": {
    title: "Havelock (Swaraj Dweep)",
    reach: "A 2-hour ferry from Port Blair to Havelock, now called Swaraj Dweep.",
    day: "Radhanagar beach, often called one of Asia's best, and snorkelling at Elephant beach. This is where most scuba diving happens.",
    exit: "Ferry back to Port Blair and transfer to the airport.",
  },
  "Neil Island": {
    title: "Neil (Shaheed Dweep)",
    reach: "A short ferry from Havelock to Neil Island, now Shaheed Dweep.",
    day: "Natural Bridge rock formation at low tide, Bharatpur beach for snorkelling, and sunset at Laxmanpur.",
    exit: "Ferry back to Port Blair and transfer to the airport. Ferries run to fixed times, so your flight should be in the afternoon.",
  },
  Baratang: {
    day: "Baratang's limestone caves and mud volcano, reached by boat through the mangroves — an early, long day out from Port Blair.",
    exit: "Drive back to Port Blair airport.",
  },
  Kavaratti: {
    title: "Kavaratti, Lakshadweep",
    reach: "Lakshadweep needs an entry permit, which we arrange. Fly via Agatti or sail from Kochi.",
    day: "Kavaratti's lagoon — glass-bottom boats, kayaking and snorkelling over the coral, and the island's mosques.",
    exit: "Transfer to Agatti for the flight to Kochi.",
  },
  Agatti: {
    title: "Agatti, Lakshadweep",
    reach: "Fly from Kochi to Agatti, Lakshadweep's only airport. An entry permit is needed, which we arrange.",
    day: "Agatti's lagoon for snorkelling and the long strip of beach beside the runway.",
    exit: "Fly from Agatti back to Kochi.",
  },
  Bangaram: {
    day: "Bangaram, an uninhabited teardrop of an island ringed by coral — the clearest water in Lakshadweep.",
    exit: "Boat back to Agatti and fly to Kochi.",
  },
  Minicoy: {
    day: "Minicoy, Lakshadweep's southernmost island, with its 19th-century lighthouse and tuna-fishing culture closer to the Maldives than to India.",
    exit: "Fly or sail back via Agatti to Kochi.",
  },
};

/** Looks up a place, tolerating small naming differences. */
export function getPlace(name: string): PlaceGuide | undefined {
  return places[name] ?? places[name.replace(/ (Valley|Lake|Island)$/, "")];
}
