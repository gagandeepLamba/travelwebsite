export interface ThemeContentEntry {
  heading: string;
  overview: string[];
  faqs: { question: string; answer: string }[];
}

export const themeContent: Record<string, ThemeContentEntry> = {
  "golden-triangle-tour": {
    heading: "Planning your Golden Triangle trip",
    overview: [
      "Delhi, Agra and Jaipur form India's most-travelled circuit for a reason: three or four days is enough to go from Mughal-era tombs to the Taj Mahal at sunrise to pink-sandstone forts, without the long transfers that come with most of India's other heritage routes. The three cities sit within a five-hour drive of each other, so even the shortest version of this trip avoids the backtracking that eats up time on less compact itineraries.",
      "Agra is a one-night stop for almost everyone — the Taj is best seen at sunrise, when the crowds are thinner and the marble hasn't yet turned harsh white under the midday sun, so we build every Golden Triangle itinerary around an early entry rather than a rushed afternoon visit. Jaipur rewards more time: Amber Fort is worth a full morning, and the old city's bazaars are where most travellers end up doing their actual souvenir shopping, not at the fort gift shops.",
      "The add-on versions of this tour exist because four days rarely feels like enough once people are already in Rajasthan. Ranthambore works if you have two extra days and want a tiger safari without flying anywhere new; Udaipur, Pushkar and Jodhpur extend the trip west into proper desert-and-lake Rajasthan; and the Varanasi and Haridwar-Rishikesh combinations turn the same base itinerary into a heritage-plus-spiritual trip for travellers who want both in one visa run.",
    ],
    faqs: [
      {
        question: "How many days do I actually need for the Golden Triangle?",
        answer:
          "Four nights / five days is the comfortable minimum — one night in Agra, two in Jaipur, with Delhi covered on arrival and departure days. Three nights works if you're willing to see Agra as a long day trip rather than an overnight stop, but you'll be moving fast.",
      },
      {
        question: "What's the best time of year to visit?",
        answer:
          "October to March. Summers in Delhi and Agra regularly cross 40°C, which makes the Taj Mahal genuinely uncomfortable to visit by mid-morning. Winter mornings can be foggy, so if photography is a priority, aim for November or February.",
      },
      {
        question: "Is the Taj Mahal closed on any day?",
        answer:
          "Yes — the Taj Mahal is closed to visitors every Friday for prayers at the mosque inside the complex. We plan itineraries around this automatically, but it's worth knowing if you're customising dates yourself.",
      },
      {
        question: "Can Ranthambore or Udaipur be added to a short trip?",
        answer:
          "Ranthambore adds two nights and needs advance safari permit booking, since zones fill up in peak season (November–March). Udaipur adds a full day of driving each way from Jaipur, so it suits itineraries of six nights or longer rather than a quick four-day run.",
      },
    ],
  },

  "rajasthan-tour-packages": {
    heading: "Planning your Rajasthan trip",
    overview: [
      "Rajasthan is too large to see properly in one trip, which is why we've split it into route-based packages rather than one fixed \"best of Rajasthan\" itinerary. A Jaipur-only weekend, a Jaipur-Jodhpur run, and the full Grand Rajasthan circuit through Mandawa, Bikaner, Jaisalmer, Udaipur and Chittorgarh are genuinely different trips, not the same route with days added — so pick based on how much desert, how many forts, and how much driving you actually want.",
      "The desert stretch — Bikaner to Jaisalmer to Jodhpur — is where most of the driving happens, and it's also where the overnight camel-camp evenings live, so we don't try to compress it. Udaipur and the lake cities sit apart from that route geographically, which is why they show up as an add-on rather than a default stop on the shorter itineraries.",
      "If you're choosing between packages, the honest rule of thumb is: two cities and under a week, go Jaipur-Jodhpur or Jaipur-Udaipur; a week to ten days, the Rajasthan Desert Tour or Complete Rajasthan Tour covers the full west; anything past ten days is really the Grand Rajasthan Tour, which is the only itinerary here that also reaches Mandawa's painted havelis and Chittorgarh's fort.",
    ],
    faqs: [
      {
        question: "Which Rajasthan cities should I prioritise on a short trip?",
        answer:
          "Jaipur and Jodhpur cover the widest range in the least driving — pink-city palaces and forts in Jaipur, the Blue City and Mehrangarh Fort in Jodhpur. Add Udaipur if lakes and palace architecture matter more to you than desert.",
      },
      {
        question: "Is the desert camp / camel safari included in every package?",
        answer:
          "It's included on the itineraries that pass through Jaisalmer or Bikaner, since that's where the dunes are. Jaipur-only or Jaipur-Udaipur packages don't include it — check each package's inclusions list, since we've noted it explicitly wherever it's part of the trip.",
      },
      {
        question: "How much internal travel is there between cities?",
        answer:
          "Everything runs by private road transfer, not train or flight, and Rajasthan's cities are spread out — Jaipur to Jodhpur is around 6 hours, Jodhpur to Jaisalmer another 5. Longer packages build in that driving time deliberately rather than rushing it.",
      },
      {
        question: "What's the best season for Rajasthan?",
        answer:
          "October through March. The desert stretch in particular is genuinely difficult in peak summer, with Jaisalmer and Bikaner regularly touching 45°C between April and June.",
      },
    ],
  },

  "char-dham-yatra": {
    heading: "Planning your Char Dham Yatra",
    overview: [
      "The Char Dham circuit — Yamunotri, Gangotri, Kedarnath and Badrinath — opens for only about six months a year, roughly late April to early November, with exact dates set annually by the temple committees around Akshaya Tritiya. Outside that window the shrines are closed and inaccessible under snow, so trip dates aren't flexible the way they are for most Indian itineraries.",
      "Kedarnath is the logistical outlier of the four: there's no road to the temple, so the last stretch is either a trek of around 16-18km from Gaurikund or a helicopter transfer, and we build both options into our itineraries depending on time and mobility. The other three shrines are reachable by road, though the drives through the Garhwal Himalayas are long and the roads narrow, which is why even the most compact version of this yatra runs nine nights.",
      "We route every itinerary through Haridwar or Rishikesh as the staging point, since that's where road transport, permits and accommodation logistics are organised from. If you're short on time or trekking isn't realistic for your group, the helicopter yatra covers all four shrines in five nights instead of eleven — it costs considerably more, but it's the only way to do the full circuit on a one-week timeline.",
    ],
    faqs: [
      {
        question: "When does the Char Dham Yatra open and close each year?",
        answer:
          "Dates are announced annually by the respective temple committees, typically opening around late April (Akshaya Tritiya) and closing around late October to mid-November (Diwali period for Kedarnath and Yamunotri, Bhai Dooj for Gangotri and Badrinath). We recommend confirming exact dates 2-3 months before travel.",
      },
      {
        question: "Do I have to trek to Kedarnath, or can I fly?",
        answer:
          "Both are available. The trek from Gaurikund is roughly 16-18km each way and takes most travellers a full day; helicopter services run from Phata, Sersi and Guptkashi and cut that to a 15-20 minute flight, subject to weather and seat availability, which we book in advance where the itinerary calls for it.",
      },
      {
        question: "Is this trip physically demanding?",
        answer:
          "The Kedarnath trek is the main physical component — high altitude, uneven terrain, and possible weather delays. The other three shrines are far less strenuous. If trekking is a concern, ask us about the helicopter-inclusive itineraries.",
      },
      {
        question: "How is this different from the Do Dham Yatra?",
        answer:
          "Do Dham covers only Kedarnath and Badrinath, skipping Yamunotri and Gangotri — it's a shorter, less physically demanding version for travellers who want the two most-visited shrines without the full circuit.",
      },
    ],
  },

  "do-dham-yatra": {
    heading: "Planning your Do Dham Yatra",
    overview: [
      "Do Dham is the two-shrine version of the Char Dham circuit — Kedarnath and Badrinath only, skipping Yamunotri and Gangotri. It's the route most families choose when the full four-shrine yatra feels too long or too physically demanding, since it cuts the trip down to five or six nights while still covering the two most-visited and most significant of the four Dhams.",
      "Kedarnath still requires either the Gaurikund trek or a helicopter transfer — that part of the logistics doesn't change just because Yamunotri and Gangotri are dropped from the route. What does change is the driving: without the Yamunotri-Gangotri leg, the road distances are shorter and the itinerary has more breathing room, which is why we're able to offer add-ons like Auli, Chopta, Valley of Flowers and Hemkund Sahib on top of the core two shrines without pushing the trip past nine or ten days.",
      "Same seasonal window applies here as Char Dham: the shrines are only open roughly late April to early November, so travel dates aren't flexible outside that window. If Valley of Flowers is the reason you're adding days, note that it only blooms from roughly June to September, which is narrower than the general yatra season.",
    ],
    faqs: [
      {
        question: "Why choose Do Dham over the full Char Dham Yatra?",
        answer:
          "Time and effort, mainly. Do Dham skips Yamunotri and Gangotri, which cuts 3-4 days off the trip and reduces the total driving distance — a good fit if you want Kedarnath and Badrinath specifically, without committing to the full 10-12 day circuit.",
      },
      {
        question: "Is the Kedarnath trek included, or can I skip it?",
        answer:
          "The standard itinerary includes the Gaurikund trek; helicopter transfers are available as an alternative on request, subject to seat availability and weather, and are already built into a couple of our packages for travellers who'd rather not trek.",
      },
      {
        question: "When is Valley of Flowers actually in bloom?",
        answer:
          "Roughly June to September, peaking in late July and August after the monsoon sets in. Outside that window the park itself may be closed, so if that's the reason you're booking a Do Dham + Valley of Flowers package, travel dates matter more than usual.",
      },
      {
        question: "What is Triyugi Narayan, and why is it on some itineraries?",
        answer:
          "Triyugi Narayan is a small village near Kedarnath, home to a temple where, according to tradition, Shiva and Parvati were married beside an eternal flame said to have burned continuously ever since. It's become a genuinely popular Himalayan wedding destination, which is why we also run a dedicated wedding package there.",
      },
    ],
  },

  "kashmir-tour-packages": {
    heading: "Planning your Kashmir trip",
    overview: [
      "Srinagar, Gulmarg, Pahalgam and Sonmarg each do something different, which is why most of our Kashmir itineraries combine at least two of them rather than staying put in one valley. Srinagar is the houseboat-and-Dal-Lake base almost everyone starts from; Gulmarg is the gondola and, in winter, the skiing; Pahalgam is where the Betaab and Aru valleys are, plus the road toward the Amarnath base camp; Sonmarg sits highest and greenest, on the way to Ladakh.",
      "Kashmir genuinely has two very different seasons worth visiting for, and we've built separate packages around each: April to June and September to early November for valley scenery, houseboats and gondola rides without snow closures, and December to February specifically for the Gulmarg snow season, when the gondola runs over snowfields instead of meadows. The tulip season is its own narrow window — the Indira Gandhi Memorial Tulip Garden blooms for roughly three to four weeks from late March into April, and we run a dedicated short itinerary timed around it.",
      "The honeymoon and family versions of these trips use the same core route — Srinagar, Gulmarg, Pahalgam — but change the pacing and inclusions: houseboat stays with private dinners for couples, gentler day-to-day scheduling for families. If Ladakh is also on your list, the combined Kashmir-Ladakh itinerary is worth a look, since flying between the two independently usually costs more than doing them as one routed trip.",
    ],
    faqs: [
      {
        question: "What's the best time to visit Kashmir?",
        answer:
          "It depends what you want. April–June and September–November give you green valleys and clear houseboat weather. December–February is snow season in Gulmarg specifically, good for skiing and snow activities. Late March–April is tulip season in Srinagar. Kashmir doesn't really have a bad season — it has different seasons for different trips.",
      },
      {
        question: "Do I need any special permits to visit Kashmir?",
        answer:
          "No special permits are required for Indian nationals to visit Srinagar, Gulmarg, Pahalgam or Sonmarg. Foreign nationals should carry a valid passport and visa; check current advisories before travel, as access can occasionally be affected by local conditions.",
      },
      {
        question: "Is the houseboat stay comfortable, or is it a gimmick?",
        answer:
          "It's a genuine highlight, not a novelty stop — houseboats on Dal Lake are fitted out like proper hotel rooms, most with attached bathrooms and heating, and the shikara ride to reach them at sunset is one of the more memorable parts of a Kashmir trip.",
      },
      {
        question: "Can Amarnath Yatra be added to a Kashmir holiday?",
        answer:
          "Yes, but it requires a separate yatra registration and health certificate through the official process, and only runs during the annual yatra window (typically June-August). Our Kashmir & Amarnath Yatra package includes registration assistance, but it's a pilgrimage trek, not a leisure add-on — plan for it specifically rather than tacking it onto a relaxed valley holiday.",
      },
    ],
  },

  "sikkim-tour-packages": {
    heading: "Planning your Sikkim trip",
    overview: [
      "Sikkim splits cleanly into two kinds of trip: Gangtok and Pelling, which are road-accessible and need no special paperwork, and North Sikkim — Lachen, Lachung, Gurudongmar Lake, Yumthang Valley — which requires an inner line permit and is genuinely higher-altitude, colder and more remote. Most travellers do both in one trip, but it's worth knowing upfront that North Sikkim adds altitude considerations that a Gangtok-Pelling loop doesn't.",
      "Gurudongmar Lake sits at around 5,430 metres, among the highest lakes in the world reachable by road, and Yumthang Valley is nicknamed the \"Valley of Flowers\" for its rhododendron blooms, best seen between March and May. The Old Silk Route through Zuluk and Nathang Valley — sometimes called Sikkim's \"mini Ladakh\" for its high-altitude, near-treeless landscape — is a separate detour from the standard North Sikkim route, and we only include it on the itineraries built specifically around it.",
      "Permits take a little lead time to arrange for North Sikkim, so if your package includes Lachen, Lachung or the Silk Route, book with at least a couple of weeks' notice where possible. Pelling, on the other hand, needs no permit and is worth the extra night mainly for its Kanchenjunga views and the Pemayangtse Monastery.",
    ],
    faqs: [
      {
        question: "Do I need a permit to visit Sikkim?",
        answer:
          "Gangtok and Pelling don't require any permit for Indian nationals. North Sikkim (Lachen, Lachung, Gurudongmar Lake, Yumthang Valley) and the Old Silk Route do require an Inner Line Permit, which we arrange as part of any package that includes those areas — foreign nationals face additional restrictions in some North Sikkim zones.",
      },
      {
        question: "How high is Gurudongmar Lake, and is altitude sickness a concern?",
        answer:
          "Around 5,430 metres — high enough that altitude sickness is a real possibility. We build in an acclimatisation stop in Lachen before the drive up, and itineraries include basic oxygen support; travellers with heart or lung conditions should check with a doctor before booking.",
      },
      {
        question: "When does Yumthang Valley actually look like the photos?",
        answer:
          "The rhododendron bloom peaks roughly March to May. Outside that window the valley is still scenic but without the flower cover — worth knowing if that's specifically why you're booking.",
      },
      {
        question: "How is the Old Silk Route different from a standard Sikkim trip?",
        answer:
          "It's a detour through Zuluk and Nathang Valley on a historic trade route to Tibet — dramatic switchback roads and stark, high-altitude scenery rather than the greener valleys of Lachung or Pelling. It's only included on our Silk Route and Complete Sikkim packages, not the standard itineraries.",
      },
    ],
  },

  "goa-tour-packages": {
    heading: "Planning your Goa trip",
    overview: [
      "North and South Goa are close enough geographically that most itineraries cover both, but they're genuinely different trips: North Goa — Calangute, Baga, Candolim, Anjuna, Vagator — is where the nightlife, flea markets and beach shacks are; South Goa — Colva, Palolem, Old Goa's Basilica of Bom Jesus — is quieter, with fewer crowds and more heritage. A short trip forces a choice between them; anything from four nights up, we'd suggest doing both.",
      "Dudhsagar Falls, one of India's tallest waterfalls, is a half-day jeep-safari detour from either base and is worth the trip only if you're comfortable with a fairly rough forest track — it's included on several of our packages specifically because of how often travellers ask for it. Gokarna and Hampi, further south and inland respectively, work as multi-day extensions rather than day trips, which is why they show up as dedicated 6N/7D packages rather than add-ons to the shorter itineraries.",
      "Goa's calendar shifts the trip more than most Indian destinations: December–February is peak season with the best weather and the Christmas/New Year beach parties; June–September is monsoon, when Dudhsagar is at its most dramatic but beach days are unreliable; and the Carnival in February brings parades and street food that don't happen the rest of the year. We've built seasonal packages around each.",
    ],
    faqs: [
      {
        question: "Should I stay in North Goa or South Goa?",
        answer:
          "North Goa if nightlife, beach shacks and a livelier scene matter to you; South Goa if you want quieter beaches and heritage sites like the Basilica of Bom Jesus. For four nights or more, we'd recommend splitting your stay between both rather than picking one.",
      },
      {
        question: "Is Dudhsagar Falls worth the detour?",
        answer:
          "Yes, if you're up for a bumpy jeep safari through Bhagwan Mahavir Wildlife Sanctuary to reach it — the falls are genuinely spectacular, especially just after monsoon (September–November), but the approach isn't a relaxed day out.",
      },
      {
        question: "What's the best time to visit Goa?",
        answer:
          "November to February for classic beach weather. June to September is monsoon — beaches are less swimmable and some shacks close, but it's the best time to see Dudhsagar Falls at full flow and the whole state turns lush green.",
      },
      {
        question: "Can Gokarna or Hampi be added to a Goa trip?",
        answer:
          "Yes — both are a few hours from Goa by road and work well as 2-3 day extensions. Gokarna is a quieter beach-and-temple town; Hampi is a UNESCO World Heritage ruins site. We run each as a dedicated combination package rather than a rushed day trip.",
      },
    ],
  },

  "kerala-tour-packages": {
    heading: "Planning your Kerala trip",
    overview: [
      "Every Kerala itinerary we run is built around the same three ingredients in different proportions: Munnar's tea-garden hills, Alleppey or Kumarakom's backwaters on a houseboat, and a beach stop at the end — Kovalam, Kanyakumari or Marari. How much time goes to each depends on the package: the shorter ones pick two of the three, the Grand and Complete itineraries do all of it plus Thekkady's wildlife sanctuary and Trivandrum.",
      "The houseboat night is the one component almost nobody skips, and for good reason — cruising the backwaters at sunset, mooring for the night on a quiet canal, is a genuinely different experience from a normal hotel stay, and every package here includes at least one. Munnar's tea plantations are best in the early morning mist, which is why our Munnar days are always scheduled with a first-light viewpoint stop before the rest of the itinerary gets going.",
      "Kerala doesn't really have an off-season the way desert or Himalayan destinations do — September through March is the recommended window mainly because the monsoon (roughly June–August) makes backwater cruising choppier and hill visibility poorer, not because the state is unpleasant. If Ayurveda and monsoon rains are actually why you're travelling, several Kerala resorts specifically market June–August as their treatment season.",
    ],
    faqs: [
      {
        question: "Is one night on a houseboat enough?",
        answer:
          "For most travellers, yes — you board in the afternoon, cruise until evening, moor overnight on a quiet backwater canal, and disembark after breakfast. It's less about distance covered and more about the slow-paced experience itself, so one night captures it well.",
      },
      {
        question: "What's the best time to visit Kerala?",
        answer:
          "September to March gives the most reliable weather for both the hills and the backwaters. June to August is monsoon — heavier rain and rougher backwater conditions, but also when many resorts run their Ayurveda treatment programmes, since the climate is considered ideal for it in Ayurvedic tradition.",
      },
      {
        question: "How is the Kerala Honeymoon package different from the standard tours?",
        answer:
          "Same core route — Munnar, backwaters, sometimes Kumarakom — but with romantic add-ons: private candlelight dinners on the houseboat, a couple's Ayurvedic spa session, and room décor on arrival. It's paced a little slower than the family or highlights itineraries.",
      },
      {
        question: "Do I need to worry about mosquitoes or health precautions on the backwaters?",
        answer:
          "Standard tropical-travel precautions apply — mosquito repellent in the evenings is a good idea. Houseboats are equipped with netting and, on most operators, basic insect control, so it's a manageable part of the trip rather than a real concern.",
      },
    ],
  },

  "tamil-nadu-tour-packages": {
    heading: "Planning your Tamil Nadu trip",
    overview: [
      "Tamil Nadu's itineraries here split into three distinct trips: the Chennai-Mahabalipuram-Pondicherry coastal-heritage run, the Madurai-Rameswaram-Kanyakumari temple-and-coastline circuit, and the Ooty-Coonoor-Kodaikanal hill-station loop. They don't overlap much geographically, so the longer packages that combine all three — Grand and Complete Tamil Nadu — genuinely cover the length of the state, not just a wider radius around one city.",
      "The temple circuit is where most of the state's UNESCO-recognised architecture lives — Mahabalipuram's shore temple and rock-cut monuments, Thanjavur's Brihadeeswarar Temple, and the vast temple corridors of Madurai and Rameswaram. These aren't quick photo stops; the Meenakshi Amman Temple complex alone easily fills half a day, which is why our temple-focused itineraries move at a noticeably slower pace than the heritage-coast ones.",
      "Ooty and Coonoor sit apart from the rest of the state both geographically and climatically — genuinely cool Nilgiri hill-station weather in a state that's otherwise tropical, reachable via the narrow-gauge Nilgiri Mountain Railway, which is a UNESCO World Heritage line in its own right. We've kept the hill-station packages separate from the temple and coastal ones rather than force-combining them, since the travel time between the two regions is substantial.",
    ],
    faqs: [
      {
        question: "Are the Tirupati packages separate from the rest of Tamil Nadu?",
        answer:
          "Yes — Tirupati is in Andhra Pradesh, not Tamil Nadu, but it's a common add-on for travellers already in South India for temple tourism, so we run it as its own set of short darshan-focused packages rather than folding it into a Tamil Nadu itinerary.",
      },
      {
        question: "How much time should I budget for temple visits?",
        answer:
          "More than you'd expect — Meenakshi Amman Temple in Madurai, Brihadeeswarar Temple in Thanjavur and the Ramanathaswamy corridors in Rameswaram are large complexes best explored unhurried, typically half a day each including a guided walk-through of the architecture and history.",
      },
      {
        question: "Is Ooty worth combining with the temple circuit?",
        answer:
          "Only if you have the time for it — the Nilgiris are a genuine detour from Chennai/Madurai/Rameswaram, not a short add-on. Our Complete Tamil Nadu Tour includes it precisely because it's an 11-12 day itinerary built to cover that distance properly.",
      },
      {
        question: "What's the best season to visit?",
        answer:
          "November to March for the coastal and temple circuit, when the heat is manageable. Ooty and Coonoor are pleasant nearly year-round given their altitude, though September to June avoids the heaviest Nilgiri monsoon rains.",
      },
    ],
  },

  "jyotirlinga-yatra": {
    heading: "Planning your Jyotirlinga Yatra",
    overview: [
      "The twelve Jyotirlingas are spread across seven states, which means the full pilgrimage genuinely takes the better part of three weeks and multiple flights or trains between clusters — it's not a trip most people do in one go, which is why we've built it as regional packages first and the complete 12 Jyotirlinga Yatra as a separate, longer commitment.",
      "Ujjain does more work than any other single stop on this list, since it's home to Mahakaleshwar — one of the most visited Jyotirlingas — and is also within reach of Omkareshwar, making it the natural base for anyone doing a short Madhya Pradesh-focused yatra. The pre-dawn Bhasma Aarti at Mahakaleshwar is a particular draw and requires advance booking through the temple's official system, which is why we run a dedicated Bhasma Aarti-focused itinerary rather than assuming every Ujjain visitor wants to attempt it.",
      "Outside Madhya Pradesh, the Jyotirlingas cluster loosely by region: Maharashtra has three (Trimbakeshwar, Bhimashankar, Grishneshwar), Gujarat has two (Somnath, Nageshwar), and the remaining shrines — Kedarnath, Kashi Vishwanath, Mallikarjuna, Vaidyanath, Rameswaram — sit far enough apart that they're better combined with other regional pilgrimages (Kedarnath with Char Dham, Kashi Vishwanath with a Varanasi trip) than visited as isolated stops.",
    ],
    faqs: [
      {
        question: "Can I really visit all 12 Jyotirlingas in one trip?",
        answer:
          "Yes, but it's genuinely an 18-19 day undertaking involving multiple flights or long train journeys between clusters — Gujarat, Madhya Pradesh, Maharashtra, Andhra Pradesh, Uttarakhand, Uttar Pradesh, Jharkhand and Tamil Nadu are all involved. Most travellers do it in regional stages instead, which is why we offer both the full yatra and the smaller state-wise packages.",
      },
      {
        question: "How do I book the Mahakaleshwar Bhasma Aarti?",
        answer:
          "It requires advance booking through the temple's official online system, and slots are limited. We assist with the booking process as part of our Bhasma Aarti-specific package, but availability isn't guaranteed and depends on the temple's allocation for your travel dates.",
      },
      {
        question: "Is the Kedarnath Jyotirlinga the same trip as the Char Dham Yatra?",
        answer:
          "Kedarnath is both a Jyotirlinga and one of the four Char Dham shrines, so if you're including it as part of a 12 Jyotirlinga Yatra, it follows the same seasonal window (roughly late April to early November) and the same trek-or-helicopter access as our dedicated Char Dham packages.",
      },
      {
        question: "What should I wear or bring for temple darshan?",
        answer:
          "Modest, traditional clothing is expected at all twelve shrines — many enforce a dress code at the entrance. We share destination-specific guidance (dress code, photography rules, donation etiquette) with every yatra booking ahead of travel.",
      },
    ],
  },

  "leh-ladakh-tour-packages": {
    heading: "Planning your Leh Ladakh trip",
    overview: [
      "Ladakh's short travel season — roughly June to September, when the high passes are reliably open — means every itinerary here is built around the same core logistics: a mandatory acclimatisation day in Leh before any drive above 4,000 metres, then Nubra Valley (via Khardung La), Pangong Lake, and, on the longer packages, the more remote Tso Moriri and Hanle.",
      "That first day in Leh isn't padding — Leh itself sits at around 3,500 metres, and pushing straight on to Khardung La or Chang La without acclimatising is the single most common cause of altitude sickness among travellers here. Every package on this page includes it, and we don't offer a version that skips it, regardless of how tight the schedule is.",
      "The longer itineraries — Ladakh Explorer, Ultimate Ladakh Expedition — reach genuinely remote territory: Hanle, one of the world's highest dark-sky reserves, and Tso Moriri, a high-altitude lake with almost none of Pangong's tourist infrastructure. Turtuk, a Balti village near the Line of Control that only opened to tourists in 2010, shows up on the adventure-focused packages for travellers who want somewhere further off the standard route.",
    ],
    faqs: [
      {
        question: "Why does every itinerary include an acclimatisation day?",
        answer:
          "Leh sits at roughly 3,500 metres, and altitude sickness risk rises sharply above 3,000m without proper acclimatisation. A full rest day in Leh before pushing on to higher passes (Khardung La is over 5,300m) significantly reduces that risk — it's not optional padding, it's the single most effective precaution we can build in.",
      },
      {
        question: "When is Ladakh actually open for travel?",
        answer:
          "Roughly June to September. Outside that window, the high passes connecting Leh to Nubra Valley, Pangong and beyond are typically snowbound and closed. Some winter itineraries exist for the Chadar Trek and similar specialist trips, but our standard packages run in the summer season.",
      },
      {
        question: "Is Pangong Lake worth the long drive?",
        answer:
          "Most travellers say yes — it's one of the highest saltwater lakes in the world, and the colour shifts through the day are genuinely striking. It's a long drive each way over Chang La (over 5,300m), which is why overnight camping by the lake, included in most of our itineraries, makes more sense than a rushed day trip.",
      },
      {
        question: "What's the difference between Tso Moriri and Pangong Lake?",
        answer:
          "Pangong is the better-known, more visited lake, straddling the India-China border with easier road access. Tso Moriri is further south, entirely within India, higher and considerably less developed for tourism — it's included only on our longer, more remote-focused itineraries.",
      },
    ],
  },

  "buddhist-circuit-tour": {
    heading: "Planning your Buddhist Circuit trip",
    overview: [
      "The core Buddhist Circuit follows the events of the Buddha's life in something close to chronological order: Bodh Gaya, where enlightenment occurred under the Bodhi Tree; Sarnath, near Varanasi, site of the first sermon; and Kushinagar, where the Buddha's parinirvana took place. Rajgir and Nalanda sit close to Bodh Gaya geographically and are almost always included together — Nalanda's university ruins are one of the best-preserved ancient seats of learning anywhere in Asia.",
      "Lumbini, the Buddha's birthplace, is across the border in Nepal, which is why several of our itineraries include Indo-Nepal border crossing assistance — it's a straightforward land crossing, but one that needs planning ahead of time rather than treating as an afterthought. The itineraries that skip Lumbini stay entirely within Bihar and Uttar Pradesh and run a few days shorter as a result.",
      "A meaningful share of travellers on this circuit come from Southeast Asia, Japan and South Korea specifically for the pilgrimage significance, which is why we also run combination itineraries with the Taj Mahal and Delhi-Agra heritage sites — for many international visitors, this is their one trip to India, and pairing the pilgrimage circuit with the country's best-known monument makes sense logistically as much as symbolically.",
    ],
    faqs: [
      {
        question: "Do I need a visa to cross into Nepal for Lumbini?",
        answer:
          "Indian nationals can cross without a visa. Foreign nationals typically need a Nepal visa, available on arrival at the border for many nationalities — we handle border crossing logistics as part of any itinerary that includes Lumbini, but recommend checking current visa requirements for your specific nationality before booking.",
      },
      {
        question: "What order does the circuit typically follow?",
        answer:
          "Most itineraries run Bodh Gaya → Rajgir/Nalanda → Varanasi/Sarnath → Kushinagar, sometimes extending to Lumbini, Vaishali, Kesariya and Shravasti on the longer packages. It roughly traces the Buddha's life chronologically, though we adjust the exact sequence based on flight/train access points.",
      },
      {
        question: "Is this trip only relevant for Buddhist pilgrims?",
        answer:
          "No — while it holds deep religious significance for Buddhist travellers, the historical and archaeological content (Nalanda University, ancient stupas, Ashokan pillars) draws a broad range of history and heritage travellers too.",
      },
      {
        question: "Can the Taj Mahal be combined with this circuit?",
        answer:
          "Yes, several of our itineraries specifically route through Delhi and Agra before or after the core Buddhist sites, since a meaningful number of travellers on this circuit are visiting India once and want both covered in a single trip.",
      },
    ],
  },

  "himachal-tour-packages": {
    heading: "Planning your Himachal trip",
    overview: [
      "Shimla and Manali are the two anchors almost every Himachal itinerary is built around, but they serve different purposes — Shimla is colonial-era hill-station charm with easy access, Manali is the gateway to genuinely high-altitude terrain like Solang Valley and, on longer trips, Rohtang Pass and Spiti. Most first-time visitors combine both; repeat visitors tend to pick a specific region — Dharamshala-McLeod Ganj for Tibetan Buddhist culture, Dalhousie-Khajjiar for quieter colonial hill towns, or Kasol for the backpacker Parvati Valley scene.",
      "Spiti Valley is a genuinely different trip from the rest of Himachal — high-altitude cold desert rather than green hill station, with monasteries like Key that feel closer to Ladakh or Tibet than to Shimla. It's only accessible roughly May to October, and we run it as its own road-trip-style package rather than folding it into a standard Shimla-Manali itinerary, since the pacing and altitude considerations are different.",
      "Himachal's seasons genuinely change what the trip looks like: April–May for apple blossoms, June–September for monsoon greenery (and Spiti's best road conditions), and December–February for snow in Shimla and Manali specifically. We've built dedicated seasonal packages — snow tours, apple blossom tours, monsoon escapes — around each of these windows rather than running one itinerary year-round.",
    ],
    faqs: [
      {
        question: "Is Spiti Valley part of a standard Himachal trip?",
        answer:
          "No — Spiti is a separate high-altitude desert region with its own road-trip-style itinerary (Manali–Kaza–Spiti Valley), open roughly May to October. It's a genuinely different landscape and pace from the Shimla-Manali circuit, so we run it as its own package rather than combining the two.",
      },
      {
        question: "When is the best time for snow in Manali?",
        answer:
          "December to February for reliable snow in and around Manali and Solang Valley. Rohtang Pass itself is typically closed in deep winter, so high-altitude snow activities are concentrated around Solang and Kufri during this period.",
      },
      {
        question: "What's the difference between Dharamshala and McLeod Ganj?",
        answer:
          "McLeod Ganj is the upper part of Dharamshala town, home to the Dalai Lama's residence, the Tsuglagkhang Complex, and most of the Tibetan Buddhist cultural sites — it's what most travellers actually mean when they say they're visiting \"Dharamshala.\"",
      },
      {
        question: "Do I need any permits for Spiti Valley?",
        answer:
          "Indian nationals don't need a special permit for most of Spiti Valley itself, though certain areas near the border may require one. Foreign nationals may need Protected/Restricted Area Permits for parts of the region — we advise on current requirements when booking a Spiti-inclusive package.",
      },
    ],
  },

  "nepal-tour-packages": {
    heading: "Planning your Nepal trip",
    overview: [
      "Kathmandu and Pokhara are the two stops on almost every Nepal itinerary here, and they do different jobs — Kathmandu carries the temple and heritage weight (Pashupatinath, Boudhanath, Swayambhunath, Durbar Square), Pokhara is the lakeside, mountain-view city, with Sarangkot's sunrise over the Annapurna range as the signature moment. Chitwan, added on the longer packages, is where the jungle safari component comes in, a genuinely different experience from the hill and heritage stops.",
      "Muktinath sits apart from the standard circuit — it's a genuine pilgrimage site sacred to both Hindus and Buddhists, reached via a scenic flight to Jomsom, and it's the reason several of our itineraries run specifically as spiritual circuits rather than general sightseeing trips. Lumbini, the Buddha's birthplace, plays a similar role, and shows up on itineraries that combine Nepal with the broader Buddhist Circuit or a run to Ayodhya.",
      "Since Nepal shares a land border with India, several of these packages are built for travellers doing a shorter, more direct trip than a full international holiday would require — Indian nationals don't need a visa to enter Nepal, which is part of why quick 2-3 night Kathmandu or Pashupatinath-focused trips are viable in a way they wouldn't be for most other international destinations on this site.",
    ],
    faqs: [
      {
        question: "Do Indian citizens need a visa for Nepal?",
        answer:
          "No — Indian nationals can enter Nepal without a visa, using a valid passport or approved photo ID. This is part of why several of our Nepal packages run as short as 2-3 nights, which wouldn't be practical for most other international trips on our site.",
      },
      {
        question: "Is the Everest scenic flight worth adding?",
        answer:
          "It's a popular add-on for travellers who want mountain views without a trek — an early-morning flight from Kathmandu offering close views of Everest and the surrounding peaks, weather permitting. We include it as an optional add-on on request, since it depends on clear morning conditions.",
      },
      {
        question: "How do I reach Muktinath, and is it strenuous?",
        answer:
          "Most itineraries fly from Pokhara to Jomsom, then drive or trek the final stretch to Muktinath. It's more logistically involved than the standard Kathmandu-Pokhara loop but not a serious trek — the flight covers the difficult terrain.",
      },
      {
        question: "What's the best time to visit Nepal?",
        answer:
          "October to April generally offers the clearest weather and best mountain visibility. The monsoon (June–September) brings heavier rain and can affect mountain flights and some road travel, though Kathmandu and Pokhara remain accessible.",
      },
    ],
  },

  "uttarakhand-tour-packages": {
    heading: "Planning your Uttarakhand trip",
    overview: [
      "Uttarakhand's tourism splits fairly cleanly into three kinds of trip: lake-and-hill-station towns (Nainital, Mussoorie, Dhanaulti), the Ganga pilgrimage towns (Haridwar, Rishikesh), and higher-altitude trekking and pilgrimage destinations (Auli, Chopta, Valley of Flowers, Hemkund Sahib). Most short trips pick one category; the Classic and Grand Uttarakhand itineraries combine all three, which is why they run five to eight nights rather than two or three.",
      "Haridwar and Rishikesh work as a pair for a reason — Haridwar's Har Ki Pauri Ganga Aarti and Rishikesh's Triveni Ghat Aarti are both worth seeing, and they're a short drive apart, so nearly every itinerary that includes one includes the other. Rishikesh also does double duty as the gateway to Uttarakhand's yoga and adventure-sports scene, which is a separate strand of travel from the hill-station and pilgrimage packages here.",
      "Chopta-Tungnath-Chandrashila and the Auli region are where this state's genuine trekking terrain lives — Tungnath is the highest Shiva temple in the world, and the Chandrashila summit trek is typically done at sunrise for Himalayan panoramas. These sit at meaningfully higher altitude and require more physical effort than the lake-town itineraries, so we've kept them as distinct packages rather than blending them into the gentler Nainital-Mussoorie routes.",
    ],
    faqs: [
      {
        question: "What's the difference between Nainital and Mussoorie?",
        answer:
          "Both are colonial-era lake/hill-station towns, but Nainital is built around Naini Lake with boating as the centrepiece, while Mussoorie is more spread along a ridge with viewpoints like Lal Tibba and Kempty Falls as the draws. They're roughly comparable in character; picking between them often comes down to which fits your route better.",
      },
      {
        question: "When can I see the Valley of Flowers?",
        answer:
          "The national park is typically open and in bloom from roughly June to September, peaking in late July and August. Outside this window it's usually closed, so travel dates matter if that's the main reason for the trip.",
      },
      {
        question: "Is the Chandrashila trek suitable for beginners?",
        answer:
          "It's a moderate trek, more demanding than a hill-station walk but manageable for reasonably fit travellers with no serious trekking experience. We schedule it with a guide and build in acclimatisation time given the altitude gain from Chopta.",
      },
      {
        question: "Can Jim Corbett National Park be combined with a hill-station trip?",
        answer:
          "Yes — several of our itineraries pair Nainital with Jim Corbett, since they're a reasonable driving distance apart. Corbett is best visited November through June, when the park is open for safaris; it closes during the monsoon months.",
      },
    ],
  },

  "yoga-retreat-packages": {
    heading: "Planning your yoga retreat",
    overview: [
      "Rishikesh anchors most of these retreats — it's internationally recognised as a centre for yoga and meditation, sitting on the Ganga with easy access to ashrams, teacher-training programmes and the evening Aarti at Triveni Ghat, which most of our Rishikesh-based retreats build into the daily rhythm rather than treating as an optional sightseeing add-on. Goa and Kerala retreats trade the river-and-mountain setting for beach or backwater surroundings, with Kerala specifically pairing yoga with traditional Ayurvedic treatment.",
      "The 200-hour Yoga Teacher Training is a different commitment from the shorter retreats — it's a genuine certification programme (Yoga Alliance recognised) running 21-22 days, with structured daily practice, anatomy and philosophy coursework, and a supervised teaching practicum, not a relaxed holiday with yoga sessions attached. If you're looking for certification rather than a personal practice reset, that's the package built for it; everything else on this page is a retreat, not a course.",
      "The specialty retreats — digital detox, women-only, corporate wellness — use the same core locations and instructors as our standard retreats but change the structure: phones handed in at check-in for the digital detox week, a women-only group setting with journaling and community circles, or a compressed, team-oriented format for corporate groups. Pick based on the group dynamic you want, not just the location.",
    ],
    faqs: [
      {
        question: "Do I need prior yoga experience to join a retreat?",
        answer:
          "No — our standard retreats (Rishikesh, Goa, Kerala) are designed for all levels, with sessions typically offering modifications for beginners. The 200-Hour Yoga Teacher Training expects a reasonably established personal practice, since it moves at a faster, more technical pace.",
      },
      {
        question: "Is the 200-hour Teacher Training internationally recognised?",
        answer:
          "It's structured to Yoga Alliance 200-hour standards, which is the most widely recognised certification benchmark internationally for teaching yoga. We include certification as part of the package on successful completion of the coursework and teaching practicum.",
      },
      {
        question: "What's included in a typical retreat day?",
        answer:
          "Most retreats run two yoga sessions a day (morning and evening), plus meditation or pranayama sessions, vegetarian meals, and destination-specific extras — Ganga Aarti in Rishikesh, Ayurvedic treatments in Kerala, beach time in Goa. Each package's inclusions list the specifics.",
      },
      {
        question: "Can I book a retreat for a group or corporate team?",
        answer:
          "Yes — our Corporate Wellness & Yoga Retreat is built specifically for that, with a shorter format and team-oriented activities alongside the yoga sessions, and group sizes are customisable. Get in touch and we'll tailor dates and format to your team.",
      },
    ],
  },

  "andaman-lakshadweep-packages": {
    heading: "Planning your island trip",
    overview: [
      "Andaman and Lakshadweep are genuinely different trips despite both being island destinations — Andaman (Port Blair, Havelock, Neil Island) is more developed for tourism, easier to reach by direct flight, and has more infrastructure for water sports and independent exploration. Lakshadweep (accessed via Kochi) is smaller, less developed, and restricted enough in visitor numbers that its lagoons and reefs feel noticeably less crowded — the trade-off is fewer flights and a more limited choice of islands open to tourism.",
      "Radhanagar Beach on Havelock Island is the single most-photographed spot in the Andamans for good reason, but Neil Island's Bharatpur and Laxmanpur beaches are quieter and, for many travellers, just as memorable — we include both on any itinerary running five nights or longer rather than treating Havelock as the only stop worth a full day.",
      "Scuba diving is genuinely good in both island groups, and it's the main reason to choose our diving-focused packages over the standard sightseeing itineraries — Havelock's reefs and Lakshadweep's Kavaratti and Agatti lagoons both offer certified dives suitable for beginners as well as more experienced divers, and we build in PADI-instructor-led dives rather than assuming you'll arrange them independently.",
    ],
    faqs: [
      {
        question: "Andaman or Lakshadweep — which should I choose?",
        answer:
          "Andaman if you want easier access (direct flights to Port Blair), more developed tourism infrastructure and a wider choice of activities. Lakshadweep if you want a quieter, less-visited island experience — access is via ship or limited flights from Kochi, and visitor numbers on some islands are capped, which keeps the reefs and lagoons less crowded.",
      },
      {
        question: "Do I need any permits to visit these islands?",
        answer:
          "Indian nationals don't need a permit for the Andaman Islands. Foreign nationals require a Restricted Area Permit for Andaman, usually issued on arrival. Lakshadweep requires a permit for all visitors, Indian and foreign, which we arrange as part of any Lakshadweep booking.",
      },
      {
        question: "Is scuba diving suitable for beginners?",
        answer:
          "Yes — our diving packages include PADI-certified instructor-led dives with training for first-timers, alongside options for certified divers who want to go deeper or explore specific reef sites. No prior diving experience is required for the introductory dives.",
      },
      {
        question: "What's the best time to visit?",
        answer:
          "October to May for both island groups, avoiding the monsoon and cyclone-prone months (roughly May–September for the Bay of Bengal, June–September for the Arabian Sea near Lakshadweep). December to February tends to have the calmest seas for boat transfers between islands.",
      },
    ],
  },

  "hotel-booking": {
    heading: "How our hotel booking service works",
    overview: [
      "Instead of an automated search-and-book widget, hotel requests here go to a person: tell us your city, dates and budget, and our team checks live rates across our hotel network rather than just marking up a public listing site. That's why we can consistently do better than the online rate for the same room — we're negotiating directly with properties, not reselling a public price.",
      "This matters most for the trips that don't fit neatly into a standard search filter — a family that needs two connecting rooms, a group booking across several rooms in peak season, or a property in a smaller town that doesn't show up reliably on the big booking platforms. Those are exactly the requests where a human checking availability directly with the hotel finds options an algorithm doesn't surface.",
      "We reply within 3 hours on every enquiry (sooner on WhatsApp or phone for anything urgent), and every quote comes with the room category, meal plan and cancellation terms spelled out upfront — no rate that changes at checkout.",
    ],
    faqs: [
      {
        question: "How is this different from booking on a hotel site myself?",
        answer:
          "We check rates directly with our hotel partner network, which often beats the publicly listed price, and we can secure requests — specific room types, connecting rooms, group blocks — that are harder to guarantee through a self-serve booking site.",
      },
      {
        question: "How quickly will I get a quote?",
        answer:
          "Within 3 hours for standard requests during business hours; urgent same-day or next-day stays are handled faster over phone or WhatsApp.",
      },
      {
        question: "Can you book hotels as part of a larger trip, not standalone?",
        answer:
          "Yes — most hotel bookings we handle are part of a full tour package, but we also book standalone stays for travellers who just need accommodation without a full itinerary.",
      },
      {
        question: "What if I need to change or cancel my booking?",
        answer:
          "Cancellation terms are confirmed with every quote before you pay, and our team handles the change or cancellation directly with the property on your behalf — you don't have to negotiate it yourself.",
      },
    ],
  },

  "flight-booking": {
    heading: "How our flight booking service works",
    overview: [
      "We quote fares the same way a good travel agent always has: checking multiple airlines and routing options for your specific dates, rather than showing you whatever a single search engine ranks first. That often turns up a better combination of price, layover and timing than a single-airline search would, particularly on international routes with multiple viable connection points.",
      "Send us your departure and arrival cities, dates and passenger count, and we come back with a fare quote — including the full breakdown, not just a headline number — within 3 hours. There's no markup hidden in the price; what we quote is what you pay.",
      "This works for straightforward point-to-point tickets, but it's especially useful for multi-city routings, group bookings where seats need to be held together, or infant/child fares where the rules vary enough between airlines that a generic search tool often gets it wrong.",
    ],
    faqs: [
      {
        question: "Do you charge extra on top of the airline fare?",
        answer:
          "No — the fare we quote is the fare you pay. We work off discounted rates negotiated with airlines and consolidators, not a markup on the public price.",
      },
      {
        question: "Can you book multi-city or complex routings?",
        answer:
          "Yes — multi-city itineraries and less common routings are exactly where a human-checked quote tends to beat a standard fare search, since we can compare combinations across airlines rather than one at a time.",
      },
      {
        question: "How do child and infant fares work?",
        answer:
          "Rules vary by airline and route — we confirm the applicable fare and any required documentation (like proof of age) as part of your quote, so there are no surprises at check-in.",
      },
      {
        question: "What if my flight gets cancelled or rescheduled by the airline?",
        answer:
          "We handle rebooking and follow-up with the airline on your behalf where possible, since we hold the original booking details and can act on your behalf without you having to navigate the airline's support line yourself.",
      },
    ],
  },

  "visa-assistance": {
    heading: "How our visa assistance works",
    overview: [
      "Visa rules genuinely differ by destination and by passport, and most delays we see come down to one of two things: an incomplete document set, or a form filled out in a way that doesn't match what the embassy or e-visa portal expects. Our job is to catch both before submission, not after a rejection.",
      "For popular routes — Dubai, Thailand, Singapore, Malaysia, Mauritius — we already know the current document checklist, processing time and common rejection reasons, so we can tell you almost immediately what you'll need. For less common destinations, we research the current requirements directly from the embassy or official visa authority rather than relying on outdated third-party guides.",
      "Once your application is filed, we track its status and follow up on your behalf until it's resolved — you're not left refreshing a portal or calling an embassy helpline yourself.",
    ],
    faqs: [
      {
        question: "Which destinations do you handle visa assistance for?",
        answer:
          "Dubai, Thailand, Singapore, Malaysia, Mauritius and other popular international destinations are covered as standard; for less common routes, we research current requirements directly from the relevant embassy or e-visa authority before advising you.",
      },
      {
        question: "How long does visa processing typically take?",
        answer:
          "It varies significantly by destination and visa type — e-visas for some Southeast Asian countries can process in a few days, while embassy-stamped visas can take several weeks. We confirm the current expected timeline for your specific destination when you enquire.",
      },
      {
        question: "What documents will I usually need?",
        answer:
          "Typically a valid passport with sufficient validity remaining, passport photos, proof of travel and accommodation, and financial documents — the exact list depends on the destination and visa type, which we confirm upfront so there are no last-minute surprises.",
      },
      {
        question: "Do you guarantee visa approval?",
        answer:
          "No travel agency can guarantee approval, since the final decision rests with the destination country's authorities — what we do guarantee is that your application is complete, correctly filled and submitted with the right supporting documents, which is the main thing within anyone's control.",
      },
    ],
  },

  "custom-itineraries": {
    heading: "How custom itinerary planning works",
    overview: [
      "Most of our packages start as a fixed template, which works well for popular circuits — but not every trip fits one. Custom itineraries exist for the requests that don't: an unusual combination of destinations, a specific pace (more days in one place, fewer in another), or a trip built around a particular interest rather than the standard sightseeing list.",
      "You tell us the destination, trip length and a rough day-by-day sense of what you want — as much or as little detail as you have — and one of our travel experts turns that into a fully priced itinerary with hotels, transport and activities worked out. It's a conversation, not a form that spits out a quote; expect a follow-up call or message to confirm details before you get pricing.",
      "This works whether you're combining destinations that don't appear together in any of our standard packages, extending a package with extra days somewhere specific, or building a trip completely from scratch around a milestone — a honeymoon, an anniversary, a multi-generational family trip with different needs across ages.",
    ],
    faqs: [
      {
        question: "How much detail do I need to provide?",
        answer:
          "As much or as little as you have — a rough idea of destination and trip length is enough to start the conversation; the more specific you can be about pace and interests, the more accurate the first draft itinerary will be.",
      },
      {
        question: "How long does it take to get a custom itinerary?",
        answer:
          "Initial acknowledgement comes within a few hours; a full priced itinerary typically follows within 1-2 business days, depending on how many destinations and how much research the specific trip needs.",
      },
      {
        question: "Can I combine destinations from different existing packages?",
        answer:
          "Yes — that's one of the most common custom itinerary requests. If you like the Rajasthan circuit but also want a few days in Kerala, or want to add an international leg to a domestic trip, that's exactly what this service is built for.",
      },
      {
        question: "Is a custom itinerary more expensive than a standard package?",
        answer:
          "Not inherently — pricing depends on the actual destinations, hotel categories and duration you choose, not on whether it's custom. Highly bespoke requests (private guides, unusual routings) can cost more than a standard group-friendly package, but that's about what's included, not the customisation itself.",
      },
    ],
  },

  ngo: {
    heading: "About our social initiative",
    overview: [
      "Plan Our Travel India's NGO work runs alongside the travel business, not as a marketing add-on — it's organised through partnerships with established welfare organisations already working in the areas we support, rather than us running programmes independently from scratch. That's a deliberate choice: local organisations already have the trust and ground knowledge that make a health camp or education programme actually work.",
      "The Vimal Environmental and Social Welfare Society partnership focuses on rural education and health access, while our wellness-camp work brings yoga and health awareness to villages, urban slums and city centres that don't otherwise have easy access to it. Customised camps — organised on request for a specific community's needs — round out the programme, and are open to volunteers and philanthropists who want to get involved directly rather than just contribute funds.",
      "If you're travelling with us and want to combine your trip with some form of giving back, or if you're a business or individual looking to sponsor a camp, get in touch — this side of what we do runs on relationships, not a fixed donation form.",
    ],
    faqs: [
      {
        question: "How can I get involved with these programmes?",
        answer:
          "Reach out through our contact page — volunteer opportunities and camp sponsorships are coordinated directly rather than through an automated sign-up, since we match volunteers and supporters to specific camps based on timing and location.",
      },
      {
        question: "Are these programmes run directly by Plan Our Travel India?",
        answer:
          "They're run in partnership with established welfare organisations already active in the relevant communities — our role is to organise, support and, in some cases, fund specific camps and initiatives rather than operate independently as a separate charity.",
      },
      {
        question: "Can I request a customised camp for a specific community?",
        answer:
          "Yes — customised health, education and wellness camps can be organised on request for a specific rural area or village, and we welcome philanthropists and volunteers who want to participate directly in planning or funding one.",
      },
    ],
  },
};
