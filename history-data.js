/* ============================================================
   WORLD OF HISTORY — HISTORICAL DATA
   The page layout and behaviour are kept in separate files.
   ============================================================ */

// 1. Chronological event records used by the timeline and map.
const EVENTS = [
  {
    "year": -3100,
    "title": "Unification of Egypt",
    "era": "Ancient world",
    "region": "Africa",
    "text": "Upper and Lower Egypt were united under one ruler. The date is approximate because the earliest written records are limited.",
    "lat": 29.8,
    "lon": 31.2
  },
  {
    "year": -753,
    "title": "Traditional founding of Rome",
    "era": "Ancient world",
    "region": "Europe",
    "text": "753 BCE is the traditional date given by Roman writers for the city's foundation.",
    "lat": 41.9,
    "lon": 12.5
  },
  {
    "year": -551,
    "title": "Birth of Confucius",
    "era": "Ancient world",
    "region": "Asia",
    "text": "The Chinese philosopher's teachings later shaped education, ethics and public life across East Asia.",
    "lat": 35.6,
    "lon": 116.98
  },
  {
    "year": -221,
    "title": "Qin unifies China",
    "era": "Ancient world",
    "region": "Asia",
    "text": "Qin Shi Huang unified rival states and established the first imperial dynasty of China.",
    "lat": 34.3,
    "lon": 108.9
  },
  {
    "year": -44,
    "title": "Assassination of Julius Caesar",
    "era": "Ancient world",
    "region": "Europe",
    "text": "The Roman dictator was killed in the Senate. The event accelerated the end of the Roman Republic.",
    "lat": 41.9,
    "lon": 12.5
  },
  {
    "year": 476,
    "title": "Fall of the Western Roman Empire",
    "era": "Ancient world",
    "region": "Europe",
    "text": "The deposition of the last western emperor is often used as a marker for the end of the Western Roman Empire.",
    "lat": 44.4,
    "lon": 12.2
  },
  {
    "year": 622,
    "title": "Hijra: migration to Medina",
    "era": "Middle Ages",
    "region": "Asia",
    "text": "The migration of Prophet Muhammad and his followers from Mecca to Medina became the starting point of the Islamic calendar.",
    "lat": 24.47,
    "lon": 39.61
  },
  {
    "year": 800,
    "title": "Charlemagne crowned emperor",
    "era": "Middle Ages",
    "region": "Europe",
    "text": "Charlemagne was crowned emperor in Rome, strengthening the idea of a western European empire.",
    "lat": 41.9,
    "lon": 12.5
  },
  {
    "year": 1206,
    "title": "Genghis Khan proclaimed",
    "era": "Middle Ages",
    "region": "Asia",
    "text": "A kurultai proclaimed Temujin as Genghis Khan and marked the formation of the Mongol Empire.",
    "lat": 48,
    "lon": 109
  },
  {
    "year": 1215,
    "title": "Magna Carta sealed",
    "era": "Middle Ages",
    "region": "Europe",
    "text": "King John sealed Magna Carta at Runnymede. It became an influential reference point in constitutional history.",
    "lat": 51.43,
    "lon": -0.56
  },
  {
    "year": 1453,
    "title": "Fall of Constantinople",
    "era": "Middle Ages",
    "region": "Europe",
    "text": "Ottoman forces captured Constantinople, ending the Byzantine Empire and changing trade and power in the region.",
    "lat": 41,
    "lon": 29
  },
  {
    "year": 1465,
    "title": "Founding of the Kazakh Khanate",
    "era": "Middle Ages",
    "region": "Central Asia",
    "text": "Kerei and Zhanibek are traditionally associated with the formation of the Kazakh Khanate. The date is approximate.",
    "lat": 43.5,
    "lon": 73.5
  },
  {
    "year": 1450,
    "title": "Gutenberg's printing press (c. 1450)",
    "era": "Modern era",
    "region": "Europe",
    "text": "Johannes Gutenberg's movable-type printing work helped make books and ideas easier to reproduce in Europe.",
    "lat": 49.99,
    "lon": 8.27
  },
  {
    "year": 1492,
    "title": "Columbus's first voyage",
    "era": "Modern era",
    "region": "Americas",
    "text": "The voyage connected Europe and the Americas through sustained contact, with profound consequences for Indigenous societies.",
    "lat": 24,
    "lon": -74.5
  },
  {
    "year": 1517,
    "title": "Beginning of the Reformation",
    "era": "Modern era",
    "region": "Europe",
    "text": "Martin Luther's challenge to church practices helped launch a religious and political movement across Europe.",
    "lat": 51.87,
    "lon": 12.65
  },
  {
    "year": 1776,
    "title": "American Declaration of Independence",
    "era": "Modern era",
    "region": "Americas",
    "text": "The thirteen colonies declared independence from Great Britain, setting out political principles that shaped the new republic.",
    "lat": 39.95,
    "lon": -75.16
  },
  {
    "year": 1789,
    "title": "French Revolution",
    "era": "Modern era",
    "region": "Europe",
    "text": "The revolution transformed French political institutions and helped spread debates about citizenship and rights.",
    "lat": 48.85,
    "lon": 2.35
  },
  {
    "year": 1868,
    "title": "Meiji Restoration",
    "era": "Modern era",
    "region": "Asia",
    "text": "Political power was restored to the emperor and Japan began rapid institutional, industrial and military reforms.",
    "lat": 35.01,
    "lon": 135.77
  },
  {
    "year": 1896,
    "title": "First modern Olympic Games",
    "era": "Modern era",
    "region": "Europe",
    "text": "The first modern Olympic Games opened in Athens and revived an international sporting tradition.",
    "lat": 37.98,
    "lon": 23.72
  },
  {
    "year": 1945,
    "title": "Signing of the UN Charter",
    "era": "Contemporary era",
    "region": "Americas",
    "text": "The UN Charter was signed in San Francisco as countries sought a framework for international cooperation after World War II.",
    "lat": 37.77,
    "lon": -122.42
  },
  {
    "year": 1945,
    "title": "End of the Second World War",
    "era": "Contemporary era",
    "region": "Asia",
    "text": "Japan's formal surrender in September 1945 marked the end of the Second World War.",
    "lat": 35.4,
    "lon": 139.8
  },
  {
    "year": 1947,
    "title": "Independence of India",
    "era": "Contemporary era",
    "region": "Asia",
    "text": "India became independent from British rule, marking a major turning point in the end of European colonial rule in South Asia.",
    "lat": 28.61,
    "lon": 77.21
  },
  {
    "year": 1961,
    "title": "First human spaceflight",
    "era": "Contemporary era",
    "region": "Central Asia",
    "text": "Yuri Gagarin travelled into space from Baikonur, beginning a new stage in human exploration.",
    "lat": 45.9,
    "lon": 63.3
  },
  {
    "year": 1989,
    "title": "Fall of the Berlin Wall",
    "era": "Contemporary era",
    "region": "Europe",
    "text": "The opening of the Berlin Wall became a powerful symbol of political change in Europe and the approaching end of the Cold War.",
    "lat": 52.52,
    "lon": 13.4
  },
  {
    "year": 1991,
    "title": "Independence of Kazakhstan",
    "era": "Contemporary era",
    "region": "Central Asia",
    "text": "Kazakhstan adopted its constitutional law on state independence on 16 December 1991.",
    "lat": 51.1,
    "lon": 71.4
  }
];

// 2. Biographical records used by the Figures page and HistoryBot.
const PEOPLE = [
  {
    "name": "Cleopatra VII",
    "dates": "69–30 BCE",
    "role": "Queen of Ptolemaic Egypt",
    "region": "Africa",
    "summary": "The last active ruler of the Ptolemaic Kingdom. Cleopatra worked to preserve Egypt's independence while navigating the changing power of Rome.",
    "impact": "Her reign is an important example of diplomacy, political strategy and cultural exchange in the eastern Mediterranean.",
    "fact": "Cleopatra belonged to a Macedonian Greek dynasty but ruled Egypt and used the Egyptian language."
  },
  {
    "name": "Confucius",
    "dates": "551–479 BCE",
    "role": "Chinese philosopher and teacher",
    "region": "Asia",
    "summary": "Confucius taught that social harmony grows from learning, responsibility, respect and ethical behaviour.",
    "impact": "Confucian ideas influenced education, public administration and family ethics across East Asia for many centuries.",
    "fact": "His sayings were collected by later students in a work known as the Analects."
  },
  {
    "name": "Al-Farabi",
    "dates": "c. 872–950",
    "role": "Philosopher and scholar",
    "region": "Central Asia",
    "summary": "Born in the region of Farab, Al-Farabi wrote about logic, politics, music and philosophy. He was later known as the Second Teacher after Aristotle.",
    "impact": "His work helped connect Greek philosophy with intellectual traditions in the medieval Islamic world.",
    "fact": "He wrote about the qualities of an ideal city and the role of education in society."
  },
  {
    "name": "Genghis Khan",
    "dates": "c. 1162–1227",
    "role": "Founder of the Mongol Empire",
    "region": "Asia",
    "summary": "Temujin united Mongol groups and built a large empire that connected territories across much of Eurasia.",
    "impact": "The empire reshaped trade, diplomacy and movement across Eurasia, while also bringing conquest and destruction to many communities.",
    "fact": "The Mongol Empire helped expand long-distance connections along routes later associated with the Silk Road."
  },
  {
    "name": "Leonardo da Vinci",
    "dates": "1452–1519",
    "role": "Renaissance artist and inventor",
    "region": "Europe",
    "summary": "Leonardo combined painting, drawing, engineering and the study of anatomy and nature.",
    "impact": "His notebooks show how observation and experimentation could connect art with scientific inquiry.",
    "fact": "His surviving notebooks contain designs for machines, studies of the human body and observations of water and flight."
  },
  {
    "name": "Abai Kunanbaiuly",
    "dates": "1845–1904",
    "role": "Kazakh poet, thinker and educator",
    "region": "Central Asia",
    "summary": "Abai's poems, translations and prose explored education, morality, knowledge and the future of Kazakh society.",
    "impact": "He became a central figure in Kazakh literature and intellectual history, encouraging learning and cultural openness.",
    "fact": "His Book of Words brings together reflections on character, knowledge and social life."
  },
  {
    "name": "Marie Curie",
    "dates": "1867–1934",
    "role": "Physicist and chemist",
    "region": "Europe",
    "summary": "Marie Curie conducted pioneering research on radioactivity and discovered the elements polonium and radium with Pierre Curie.",
    "impact": "Her scientific work transformed physics and chemistry, and she became the first woman to receive a Nobel Prize.",
    "fact": "She received Nobel Prizes in two different scientific fields: Physics and Chemistry."
  },
  {
    "name": "Nelson Mandela",
    "dates": "1918–2013",
    "role": "South African anti-apartheid leader and president",
    "region": "Africa",
    "summary": "Mandela became a leading figure in the struggle against apartheid and later served as South Africa's first Black president.",
    "impact": "His leadership became associated with democratic transition, reconciliation and the fight against racial discrimination.",
    "fact": "In 1993 he shared the Nobel Peace Prize with F. W. de Klerk."
  },
  {
    "name": "Yuri Gagarin",
    "dates": "1934–1968",
    "role": "Soviet cosmonaut",
    "region": "Europe",
    "summary": "Gagarin became the first human to travel into outer space in 1961, completing one orbit of Earth.",
    "impact": "His flight marked a milestone in space exploration and made the Baikonur Cosmodrome internationally known.",
    "fact": "The spacecraft Vostok 1 completed one orbit of Earth during the historic mission."
  }
];

// 3. Historical territory profiles. Each key matches an event title in EVENTS.
const TERRITORY_DATA = {
  "Unification of Egypt": {
    "polity": "New Kingdom of Egypt (territorial high point)",
    "peak": "c. 1450 BCE, during the reign of Thutmose III — centuries after the early unification shown by this marker.",
    "areaLabel": "No dependable total-area figure",
    "extent": "At its greatest reach, Egyptian power extended south through Nubia to the Fourth Cataract and north into the Levant, reaching as far as areas of modern Syria. Control included a mixture of directly administered territory and dependent rulers.",
    "modernPlaces": "Modern Egypt and Sudan, with Egyptian influence and control extending into parts of the Levant.",
    "note": "The map marker is about the formation of the early Egyptian state around 3100 BCE. The territorial peak belongs to the much later New Kingdom; those two dates must not be confused.",
    "mapUrl": "https://etc.usf.edu/maps/pages/10400/10488/10488.pdf#page=1",
    "mapLabel": "Open the Egyptian Empire map (c. 1450 BCE)",
    "sources": [
      {
        "label": "Egyptian Ministry of Tourism and Antiquities — New Kingdom",
        "url": "https://egymonuments.gov.eg/en/historical-periods/new-kingdom"
      },
      {
        "label": "The Metropolitan Museum of Art — Egypt, 2000–1000 BCE",
        "url": "https://artistproject.metmuseum.org/toah/ht/03/afe.html"
      }
    ]
  },
  "Traditional founding of Rome": {
    "polity": "Roman Empire",
    "peak": "117 CE, under Emperor Trajan — the empire's commonly cited maximum territorial extent.",
    "areaKm2": 5000000,
    "areaLabel": "About 5 million km²",
    "extent": "From northern Britain and the Atlantic-facing provinces across the Mediterranean world to Egypt, the eastern Mediterranean and the Euphrates region. The empire surrounded the Mediterranean Sea and reached from the Atlantic coast to western Asia.",
    "modernPlaces": "Parts of the present-day United Kingdom, Portugal, Spain, France, Belgium, the Netherlands, Germany, Switzerland, Austria, Italy, the Balkans, Greece, Turkey, Syria, Lebanon, Israel, Jordan, Egypt, Tunisia, Algeria and Morocco.",
    "note": "Rome's traditional foundation is dated to 753 BCE. The 5-million-km² figure describes the empire at its later peak in 117 CE, not the small city at its foundation.",
    "mapUrl": "https://www.visualcapitalist.com/map-roman-empire-maximum-extent-in-117-ad/",
    "mapLabel": "Open the Roman Empire maximum-extent map",
    "sources": [
      {
        "label": "National Library of Australia — The Roman Empire",
        "url": "https://www.library.gov.au/learn/digital-classroom/medium-aevum-middle-age/imperium-romanum-roman-empire"
      },
      {
        "label": "Visual Capitalist — Maximum extent of the Roman Empire in 117 CE",
        "url": "https://www.visualcapitalist.com/map-roman-empire-maximum-extent-in-117-ad/"
      }
    ]
  },
  "Birth of Confucius": {
    "polity": "State of Lu (Confucius's home state)",
    "peak": "Confucius lived in Lu during the Spring and Autumn period (traditionally 551–479 BCE). Lu was a regional domain, not a continent-spanning empire.",
    "areaLabel": "No reliable area figure",
    "extent": "A regional state centred around Qufu in what is now Shandong Province in eastern China. Lu remained under the same ruling lineage until it was conquered by Chu in 249 BCE.",
    "modernPlaces": "Qufu, Shandong Province, China.",
    "note": "It would be misleading to assign the territory of a later Chinese empire to the State of Lu. This marker is deliberately linked to the smaller polity in which Confucius lived.",
    "sources": [
      {
        "label": "Wiley Online Library — Lu (Griet Vankeerberghen, McGill University)",
        "url": "https://onlinelibrary.wiley.com/doi/10.1002/9781119399919.eahaa00650"
      }
    ]
  },
  "Qin unifies China": {
    "polity": "Qin Empire — first unified imperial China",
    "peak": "221–206 BCE. The unification in 221 BCE created the first imperial state to rule the main Chinese heartland under one emperor.",
    "areaLabel": "No standard area figure used here",
    "extent": "The Qin realm covered the core areas traditionally known as China Proper. The Qin state did not include all the far-western, northern and highland territories that later Qing rulers brought under imperial control.",
    "modernPlaces": "The central and eastern Chinese heartland; not the full territory of today's People's Republic of China.",
    "note": "A later Qing imperial territory was substantially larger than the Qin realm. It is important not to project modern borders or the Qing map backwards onto 221 BCE.",
    "mapUrl": "https://web.ung.edu/media/university-press/World%20History%20Textbook-082817.pdf#page=141",
    "mapLabel": "Open the university textbook map of the Qin conquest",
    "sources": [
      {
        "label": "University of North Georgia — World History: Warring States and Qin Conquest (map)",
        "url": "https://web.ung.edu/media/university-press/World%20History%20Textbook-082817.pdf#page=141"
      },
      {
        "label": "University of Virginia — research on Qin and the historical meaning of China",
        "url": "https://libraetd.lib.virginia.edu/downloads/h415pb10b?filename=1_Huang_Chih-Jung_2019_SJD.pdf#page=18"
      },
      {
        "label": "Oxford Academic — Qing Dynasty up to 1840",
        "url": "https://academic.oup.com/reference/62338/reference-article-abstract/554184391"
      }
    ]
  },
  "Assassination of Julius Caesar": {
    "polity": "Roman Republic (late Republican territories)",
    "peak": "44 BCE, the year of Caesar's assassination. Rome already controlled a broad Mediterranean network of provinces; the later imperial maximum came under Trajan in 117 CE.",
    "areaKm2": 5000000,
    "areaLabel": "Later Roman imperial peak: about 5 million km²",
    "extent": "By 44 BCE, Roman power included Italy, much of Iberia and Gaul, Greece, North Africa and parts of western Asia. The exact provincial borders changed over time, and the later 117 CE peak includes territories acquired after Caesar's lifetime.",
    "modernPlaces": "The Mediterranean basin, especially modern Italy, Spain, Portugal, France, Greece, Tunisia and parts of Turkey and the Levant.",
    "note": "The area bar refers to the later Roman Empire in 117 CE, not to the Republic on the day Caesar was killed. The linked classroom map explains the changing provincial borders around 44 BCE.",
    "mapUrl": "https://media.bloomsbury.com/rep/files/Roman%20empire%20map_%20notes%20and%20glossary%20of%20places.pdf#page=1",
    "mapLabel": "Open the Roman territories map and notes",
    "sources": [
      {
        "label": "Bloomsbury — Roman Empire map notes, including the 44 BCE boundaries",
        "url": "https://media.bloomsbury.com/rep/files/Roman%20empire%20map_%20notes%20and%20glossary%20of%20places.pdf#page=1"
      },
      {
        "label": "National Library of Australia — Roman Empire at its peak",
        "url": "https://www.library.gov.au/learn/digital-classroom/medium-aevum-middle-age/imperium-romanum-roman-empire"
      }
    ]
  },
  "Fall of the Western Roman Empire": {
    "polity": "Western Roman Empire (the wider Roman Empire as historical context)",
    "peak": "The unified Roman Empire reached its widest extent in 117 CE. The western state that ended in 476 CE was only one part of that earlier empire.",
    "areaLabel": "No separate reliable area figure for the Western Empire in 476",
    "extent": "By 476, imperial authority in the West had contracted greatly. The final western emperor ruled in Italy; earlier western imperial territories had included much of western and southern Europe and North Africa.",
    "modernPlaces": "Italy, parts of western Europe and North Africa, depending on the period being discussed.",
    "note": "The often-quoted figure of about 5 million km² applies to the entire Roman Empire at its peak in 117 CE. It should not be presented as the area of the Western Empire in 476.",
    "sources": [
      {
        "label": "National Library of Australia — Roman Empire, expansion and peak",
        "url": "https://www.library.gov.au/learn/digital-classroom/medium-aevum-middle-age/imperium-romanum-roman-empire"
      }
    ]
  },
  "Hijra: migration to Medina": {
    "polity": "Early Muslim polity and its later Umayyad imperial phase",
    "peak": "The Umayyad Caliphate’s widest political reach is usually placed around 740–750 CE, more than a century after the Hijra of 622 CE.",
    "areaLabel": "No single dependable area figure",
    "extent": "The map for 750 CE shows the caliphate extending from the Iberian Peninsula and North Africa across Egypt, the Levant and Persia to parts of Central Asia. The frontier and the level of central control varied between provinces and dependent regions.",
    "modernPlaces": "Parts of modern Spain and Portugal, North Africa, Egypt, the Middle East, Iran, Afghanistan and Central Asia.",
    "note": "Published area estimates differ because they count directly administered provinces, tributary regions and frontier zones differently. To avoid a misleading exact figure, this profile uses the University of South Florida’s map of the caliphate in 750 CE rather than presenting one area estimate as settled fact. The marker itself shows the Hijra, not the later territorial maximum.",
    "mapUrl": "https://etc.usf.edu/maps/pages/3600/3646/3646.htm",
    "mapLabel": "Open the University of South Florida map of the Umayyad Caliphate (750 CE)",
    "sources": [
      {
        "label": "Oxford Academic — Umayyad History",
        "url": "https://academic.oup.com/reference/62384/reference-article-abstract/555074743"
      },
      {
        "label": "University of South Florida — The Moslem Empire under the Umayyad Caliphate, 750 CE (map and description)",
        "url": "https://etc.usf.edu/maps/pages/3600/3646/3646.htm"
      },
      {
        "label": "Carey, Allfree & Cairns — Road to Manzikert: Byzantine and Islamic Warfare (historical discussion of the expansion)",
        "url": "https://api.nla.am/server/api/core/bitstreams/a5148c38-1233-42b9-9689-b3d2d730d194/content#page=168"
      }
    ]
  },
  "Charlemagne crowned emperor": {
    "polity": "Carolingian Empire under Charlemagne",
    "peak": "Around 814 CE, at Charlemagne's death. This was the largest territorial configuration of the Carolingian realm.",
    "areaLabel": "No stable, widely accepted km² estimate",
    "extent": "The empire included much of modern France and Germany, parts of Italy, the Low Countries, Austria and central Europe, as well as the Spanish March along the northeastern frontier of the Iberian Peninsula.",
    "modernPlaces": "France, Germany, Belgium, the Netherlands, Luxembourg, western Austria, northern and central Italy, and adjacent parts of central Europe.",
    "note": "The boundaries were medieval and included different forms of royal authority and frontier dependence. A historical boundary map is more meaningful than a falsely precise area figure.",
    "mapUrl": "https://etc.usf.edu/maps/pages/3600/3650/3650.htm",
    "mapLabel": "Open the 814 CE map of Charlemagne's Empire",
    "sources": [
      {
        "label": "University of South Florida — Europe at the Time of Charlemagne, 814",
        "url": "https://etc.usf.edu/maps/pages/3600/3650/3650.htm"
      }
    ]
  },
  "Genghis Khan proclaimed": {
    "polity": "Mongol Empire and its successor khanates",
    "peak": "The widest commonly depicted extent is around 1279, after Kublai Khan’s Yuan forces completed the conquest of the Southern Song. This is more than 70 years after the 1206 proclamation.",
    "areaKm2": 24000000,
    "areaLabel": "Commonly cited estimate: about 24 million km² (contested)",
    "extent": "The commonly used 1279 map shows Mongol-ruled or Mongol-led territories stretching from eastern Europe and the Black Sea region across the Eurasian steppe and Central Asia to Mongolia, China and the Korean Peninsula. The map is a broad reconstruction, not a surveyed border.",
    "modernPlaces": "Parts of modern eastern Europe, Russia, Ukraine, Kazakhstan and other Central Asian states, Iran, Iraq, Turkey, Mongolia, China and the Korean Peninsula. The degree of direct rule differed by region.",
    "note": "The 1206 marker is the political foundation under Temüjin (Genghis Khan), not the date of the territorial maximum. The often repeated 24-million-km² figure is approximate and disputed: medieval northern borders and the status of successor khanates are difficult to define. By the later 13th century, the khanates were increasingly politically autonomous.",
    "mapUrl": "https://commons.wikimedia.org/wiki/File:Mongol_Empire_(greatest_extent).svg",
    "mapLabel": "Open the Wikimedia map of the Mongol Empire at its 1279 extent",
    "sources": [
      {
        "label": "Stephen Pow — The Mongol Empire’s Northern Border: Re-evaluating the Surface Area (2018, academic chapter)",
        "url": "https://files.archaeolingua.hu/Laszlovszky60/Final.pdf#page=24"
      },
      {
        "label": "Wikimedia Commons — Mongol Empire at greatest extent, 1279 (Ali Zifan; CC BY-SA 4.0)",
        "url": "https://commons.wikimedia.org/wiki/File:Mongol_Empire_(greatest_extent).svg"
      },
      {
        "label": "Guinness World Records — largest contiguous empire (popular reference for the 24-million-km² estimate)",
        "url": "https://www.guinnessworldrecords.com/world-records/86621-largest-empire-contiguous"
      }
    ],
    "mapImageUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Mongol_Empire_%28greatest_extent%29.svg/960px-Mongol_Empire_%28greatest_extent%29.svg.png",
    "mapImageAlt": "Map of the Mongol Empire at its greatest commonly depicted extent in 1279",
    "mapImageCredit": "Map by Ali Zifan (2015), Wikimedia Commons, CC BY-SA 4.0. The map depicts 1279 and is a historical reconstruction.",
    "mapImageCreditUrl": "https://commons.wikimedia.org/wiki/File:Mongol_Empire_(greatest_extent).svg"
  },
  "Magna Carta sealed": {
    "polity": "Angevin dominions under the Plantagenet kings",
    "peak": "The broadest Angevin arrangement was reached under Henry II, especially by about 1172 — before Magna Carta was sealed under King John in 1215.",
    "areaLabel": "No reliable single area estimate",
    "extent": "Henry II's dominions stretched from the Scottish border through England and large parts of western France toward the Pyrenees. His authority also extended, in varying forms, into Wales, Ireland and parts of Scotland.",
    "modernPlaces": "England, parts of Wales and Ireland, and western France including Normandy, Anjou, Maine, Touraine and Aquitaine.",
    "note": "The Angevin dominions were a collection of lands held under different titles and relationships, not one compact modern-style state. King John had already lost Normandy by 1215.",
    "mapUrl": "https://magnacarta.cmp.uea.ac.uk/static/schools/downloads/Key%20Stage%203%20Schools%20Educational%20Resource%20Pack.pdf#page=4",
    "mapLabel": "Open the University of East Anglia map of the Angevin Empire",
    "sources": [
      {
        "label": "English Heritage — The Angevin Empire",
        "url": "https://www.english-heritage.org.uk/visit/places/dover-castle/history-and-stories/angevin-empire"
      },
      {
        "label": "University of East Anglia — Magna Carta educational map",
        "url": "https://magnacarta.cmp.uea.ac.uk/static/schools/downloads/Key%20Stage%203%20Schools%20Educational%20Resource%20Pack.pdf#page=4"
      }
    ]
  },
  "Fall of Constantinople": {
    "polity": "Byzantine (Eastern Roman) Empire",
    "peak": "The empire's broadest territorial restoration came under Justinian I (527–565 CE), particularly in the 550s after campaigns in North Africa, Italy and parts of Spain.",
    "areaLabel": "No single dependable area figure used here",
    "extent": "Under Justinian, imperial rule again included the eastern Mediterranean, the Balkans, Asia Minor, North Africa, much of Italy and a foothold in southern Spain. These western reconquests were expensive and some were not held for long.",
    "modernPlaces": "Parts of modern Turkey, Greece, the Balkans, Italy, Tunisia, Libya, Algeria and southern Spain, depending on the year.",
    "note": "The empire's territorial maximum was centuries before Constantinople fell in 1453. The 1453 marker is the end of Byzantine rule in the city, not the empire's peak.",
    "mapUrl": "https://openstax.org/books/world-history-volume-1/pages/10-2-the-byzantine-empire-and-persia",
    "mapLabel": "Open the OpenStax overview of the Byzantine Empire",
    "sources": [
      {
        "label": "University of Cambridge — The Age of Justinian",
        "url": "https://www.hist.cam.ac.uk/age-justinian"
      },
      {
        "label": "OpenStax — The Byzantine Empire and Persia",
        "url": "https://openstax.org/books/world-history-volume-1/pages/10-2-the-byzantine-empire-and-persia"
      }
    ]
  },
  "Founding of the Kazakh Khanate": {
    "polity": "Kazakh Khanate under Qasym (Kasym) Khan and later rulers",
    "peak": "The first major territorial high point came in the first quarter of the 16th century, especially during Qasym Khan’s rule (1511–1521). The 1465 marker marks the Khanate’s foundation, not its later high point.",
    "areaLabel": "No dependable total-area figure",
    "extent": "The 2011 Kazakhstan history textbook describes Qasym Khan’s domain as reaching the Yaik (Ural) River in the west; the right bank of the Syr Darya and Sairam in the south; much of Zhetysu (Semirechye) in the southeast; and broad steppe lands around Ulytau, Lake Balkhash and the Karkaraly foothills in the north and northeast.",
    "modernPlaces": "The Khanate’s heartland lay across much of present-day Kazakhstan, while its frontiers also reached into neighbouring parts of Central Asia. These were changing frontier zones, not modern surveyed national borders.",
    "note": "A precise area in km² is not given by the historical source and should not be invented. The textbook map shows several stages of expansion (early 15th century, mid-16th century and late 16th–early 17th century); the accompanying text identifies Qasym Khan’s first-quarter-16th-century high point. Do not confuse this historical Khanate with the modern Republic of Kazakhstan shown by the 1991 marker.",
    "mapUrl": "https://e-history.kz/storage/upload/library_ru_files/iblock/36e/36ea4e79ae72d6b264ffffc382f2bd90.pdf#page=76",
    "mapLabel": "Open the Kazakhstan history textbook map of the Khanate’s changing borders (PDF page 76)",
    "sources": [
      {
        "label": "G. V. Kan — History of Kazakhstan (university textbook, 2011), section 4.3 and map of the Kazakh Khanate, pp. 75–79",
        "url": "https://e-history.kz/storage/upload/library_ru_files/iblock/36e/36ea4e79ae72d6b264ffffc382f2bd90.pdf#page=76"
      },
      {
        "label": "E-history.kz — Political history of Qasym Khan",
        "url": "https://e-history.kz/en/history-of-kazakhstan/show/9556"
      },
      {
        "label": "Oxford Academic — The Kazakh Khanate (Joo-Yup Lee)",
        "url": "https://academic.oup.com/edited-volume/61799/chapter-abstract/546328793"
      }
    ]
  },
  "Gutenberg's printing press (c. 1450)": {
    "polity": "Holy Roman Empire; Mainz was one of its constituent territories",
    "peak": "The Holy Roman Empire existed in varying forms from the early medieval period until 1806. Mainz in the mid-15th century belonged to this political framework.",
    "areaLabel": "No single reliable area figure",
    "extent": "The empire's reach varied over time and included a changing network of kingdoms, duchies, bishoprics and imperial cities in central and western Europe. Its core included much of modern Germany, Austria, Bohemia and Moravia; other areas belonged to it at different times.",
    "modernPlaces": "Primarily Germany, Austria and Czechia, with parts of neighbouring countries depending on the date.",
    "note": "The Holy Roman Empire was not a centralized nation-state with one fixed border. It is more accurate to describe its political components than to assign it a single peak-area number.",
    "sources": [
      {
        "label": "University of Oldenburg — Holy Roman Empire of the German Nation",
        "url": "https://ome-lexikon.uni-oldenburg.de/en/countries/holy-roman-empire-of-the-german-nation"
      },
      {
        "label": "Encyclopaedia Britannica — Holy Roman Empire",
        "url": "https://www.britannica.com/place/Holy-Roman-Empire"
      }
    ]
  },
  "Columbus's first voyage": {
    "polity": "Spanish Empire",
    "peak": "Late 18th to early 19th century. A commonly cited estimate places its area around 13.7 million km² by about 1780–1810, long after Columbus's first voyage.",
    "areaKm2": 13700000,
    "areaLabel": "About 13.7 million km²",
    "extent": "The Spanish monarchy controlled large parts of Central and South America, the Caribbean, territories in North America, the Philippines and other possessions. Its global empire consisted of distant territories and maritime routes, not one continuous landmass.",
    "modernPlaces": "Large parts of present-day Mexico, Central America, much of South America, the Caribbean, the southwestern United States, the Philippines and other regions.",
    "note": "The 1492 marker shows the voyage that initiated sustained Spanish expansion across the Atlantic. The maximum area was reached centuries later; the estimate depends on whether claimed, occupied and administered territories are counted.",
    "sources": [
      {
        "label": "Statista — Historical expansion of Spain (citing International Studies Quarterly)",
        "url": "https://www.statista.com/statistics/1872932/historical-expansion-of-spain/"
      }
    ]
  },
  "Beginning of the Reformation": {
    "polity": "Holy Roman Empire in the early 16th century",
    "peak": "The Reformation began in 1517 within an empire that still contained hundreds of different political and ecclesiastical territories.",
    "areaLabel": "No single reliable area figure",
    "extent": "The empire's central lands included German-speaking territories and other regions of central Europe. The exact outline changed over centuries, while local princes, bishops and free cities held substantial authority.",
    "modernPlaces": "Germany, Austria, Czechia and parts of surrounding central and western Europe, depending on the date.",
    "note": "The Reformation did not occur in a single centralized German nation-state. Religious and political authority was divided among the emperor and many territorial rulers.",
    "sources": [
      {
        "label": "Encyclopaedia Britannica — Holy Roman Empire",
        "url": "https://www.britannica.com/place/Holy-Roman-Empire"
      },
      {
        "label": "History.com — What Was the Holy Roman Empire?",
        "url": "https://www.history.com/articles/holy-roman-empire"
      }
    ]
  },
  "American Declaration of Independence": {
    "polity": "United States of America (present-day territorial extent)",
    "peak": "The present-day United States reached its current 50-state configuration in 1959, after Alaska and Hawaii joined. The Declaration marker is from 1776, when the country was much smaller.",
    "areaKm2": 9849165,
    "areaLabel": "About 9.85 million km² (2025 total area: land + water)",
    "extent": "The present-day United States spans the contiguous states, Alaska and Hawaii, as well as associated island areas counted in federal geography tables. Its 1776 territory was limited to the original thirteen colonies along the Atlantic coast.",
    "modernPlaces": "The 50 U.S. states and associated areas included in the Census Bureau's geographic statistics.",
    "note": "The area is the U.S. Census Bureau’s 2025 total of land and water area. It describes the modern 50-state United States, not the territory of the 13 colonies in 1776.",
    "sources": [
      {
        "label": "U.S. Census Bureau — Annual Geographic Information Table, 2025 (land and water area)",
        "url": "https://data.census.gov/table/GEOINFO2025.GEOINFO"
      }
    ]
  },
  "French Revolution": {
    "polity": "Kingdom of France in 1789 (later French overseas empire noted separately)",
    "peak": "The metropolitan French territory around the Revolution is measured at approximately 531,865 km² in a 2024 historical-geography study. This is not the later colonial empire.",
    "areaKm2": 531865,
    "areaLabel": "About 531,865 km² (France in 1789)",
    "extent": "In 1789, France was a European kingdom with a complex mosaic of provinces and jurisdictions. The study maps the territory and separately identifies small enclaves or neighbouring jurisdictions outside the French total. The French overseas empire reached a much wider extent much later, in 1920.",
    "modernPlaces": "The 1789 kingdom was centred in western Europe. The later colonial empire of 1920 also included extensive territories in Africa, the Middle East, Southeast Asia, the Caribbean and the Pacific.",
    "note": "The area displayed here refers to France in 1789. Martin Thomas’s study gives 12,540,000 km² for France and its colonial empire in July 1920; that later figure is not the size of revolutionary France. The two measurements describe different periods and different kinds of territory.",
    "mapUrl": "https://ekstern.filer.uib.no/svf/Econ%20web/2024/Marc%20Goni%20The%20atlas%20of%20local%20jurisdictions%20of%20Ancien%20Regime%20Franc.pdf#page=12",
    "mapLabel": "Open the research map of France in 1789",
    "sources": [
      {
        "label": "Gay, Gobbi & Goni — The atlas of local jurisdictions of Ancien Régime France (Journal of Historical Geography, 2024; France in 1789: 531,865 km²)",
        "url": "https://ekstern.filer.uib.no/svf/Econ%20web/2024/Marc%20Goni%20The%20atlas%20of%20local%20jurisdictions%20of%20Ancien%20Regime%20Franc.pdf#page=12"
      },
      {
        "label": "Martin Thomas — The French empire between the wars (Manchester University Press, 2005; overview on JSTOR)",
        "url": "https://www.jstor.org/stable/jj.21996290"
      }
    ]
  },
  "Meiji Restoration": {
    "polity": "Empire of Japan (territorial peak)",
    "peak": "The Japanese Empire reached its widest wartime reach around 1942, decades after the Meiji Restoration began in 1868.",
    "areaLabel": "No directly comparable area figure",
    "extent": "At its widest wartime reach, Japan controlled its home islands and a network of colonies, occupied areas and military-administered territories across East Asia, Southeast Asia and the western Pacific. Those territories did not all have the same legal or administrative status.",
    "modernPlaces": "Japan, the Korean Peninsula, Taiwan, parts of China and Southeast Asia, and numerous Pacific islands. The nature of control differed from place to place.",
    "note": "A single area total can be misleading because some sources count occupied territory, puppet states and military zones differently. The profile therefore describes the geographical reach without treating every area as equally annexed or administered.",
    "sources": [
      {
        "label": "Sebastian Conrad — academic study hosted by Freie Universität Berlin",
        "url": "https://refubium.fu-berlin.de/bitstream/handle/fub188/17097/download2.pdf?sequence=1#page=5"
      }
    ]
  },
  "First modern Olympic Games": {
    "polity": "Modern Greek state",
    "peak": "The marker refers to the modern Olympic Games of 1896. The modern Greek state's current area is 131,957 km²; its borders were smaller in 1896 and expanded later.",
    "areaKm2": 131957,
    "areaLabel": "131,957 km² (present-day Greece)",
    "extent": "Present-day Greece includes the mainland and numerous islands in the Aegean and Ionian seas. The modern state expanded through later territorial changes, so today's area should not be projected back onto 1896.",
    "modernPlaces": "The Hellenic Republic (Greece).",
    "note": "This is the present-day area from UN data, not the smaller Greek state that existed in 1896. Greece’s borders expanded during later decades, so the modern area is shown only as a current geographical reference.",
    "sources": [
      {
        "label": "United Nations Statistics Division — UNData: Greece (surface area 131,957 km²)",
        "url": "https://data.un.org/legacy/en/iso/gr.html"
      },
      {
        "label": "Greek Ministry of Foreign Affairs — Environment and geography",
        "url": "https://www.mfa.gr/switzerland/en/about-greece/energy-and-environment/environment.html"
      }
    ]
  },
  "Signing of the UN Charter": {
    "polity": "United States of America (present-day territorial extent)",
    "peak": "The figure refers to the modern United States after Alaska and Hawaii became states (1959), not the exact U.S. territory at the 1945 signing of the Charter.",
    "areaKm2": 9849165,
    "areaLabel": "About 9.85 million km² (2025 total area: land + water)",
    "extent": "The United States spans North America from the Atlantic to the Pacific, with Alaska in the northwest, Hawaii in the Pacific and associated island areas in federal geographic reporting.",
    "modernPlaces": "The 50 U.S. states and associated areas counted in the Census Bureau's geography tables.",
    "note": "The marker identifies the 1945 signing in San Francisco. The area shown uses the U.S. Census Bureau’s 2025 total land-and-water area as a current geographic reference.",
    "sources": [
      {
        "label": "U.S. Census Bureau — Annual Geographic Information Table, 2025 (land and water area)",
        "url": "https://data.census.gov/table/GEOINFO2025.GEOINFO"
      }
    ]
  },
  "End of the Second World War": {
    "polity": "Empire of Japan (wartime territorial peak)",
    "peak": "The wartime Japanese Empire had reached its broadest reach around 1942; by the end of the Second World War in 1945 it had already lost much of that territory.",
    "areaLabel": "No directly comparable area figure",
    "extent": "The wartime empire stretched across East Asia and Southeast Asia and included large occupied territories on the Asian mainland and islands in the Pacific. Its territorial reach contracted sharply by the end of the war.",
    "modernPlaces": "Japan, the Korean Peninsula, Taiwan, parts of China and Southeast Asia, and Pacific islands; forms of control varied.",
    "note": "The map and territory description refer to the 1942 wartime maximum, not to the situation in 1945. Estimates vary depending on whether occupied regions and dependent regimes are counted as part of the empire.",
    "sources": [
      {
        "label": "Sebastian Conrad — academic study hosted by Freie Universität Berlin",
        "url": "https://refubium.fu-berlin.de/bitstream/handle/fub188/17097/download2.pdf?sequence=1#page=5"
      }
    ]
  },
  "Independence of India": {
    "polity": "Republic of India (present-day territory)",
    "peak": "The modern Indian state has a total area of 3,287,263 km² in current official reference data.",
    "areaKm2": 3287263,
    "areaLabel": "3,287,263 km²",
    "extent": "India occupies much of the Indian subcontinent, from the Himalayas in the north to the Indian Ocean in the south, between the Arabian Sea and the Bay of Bengal.",
    "modernPlaces": "The Republic of India. The 1947 partition created India and Pakistan; today's borders differ from British India before partition.",
    "note": "The area shown is for the present-day Republic of India, not all of British India in 1947.",
    "sources": [
      {
        "label": "Embassy of India — Fact Sheet: India (area 3,287,263 km²)",
        "url": "https://www.eoibucharest.gov.in/india-1.php"
      },
      {
        "label": "World Bank — Surface area, India",
        "url": "https://data.worldbank.org/indicator/AG.SRF.TOTL.K2?locations=IN"
      }
    ]
  },
  "First human spaceflight": {
    "polity": "Union of Soviet Socialist Republics (USSR)",
    "peak": "The USSR's maximum territorial area during its existence (1922–1991) was about 22.4 million km².",
    "areaKm2": 22402200,
    "areaLabel": "22,402,200 km² (historical reference figure)",
    "extent": "The Soviet Union stretched across northern Eurasia, from the Baltic and Black Seas in the west to the Pacific Ocean in the east, and from the Arctic in the north to Central Asia and the Caucasus in the south.",
    "modernPlaces": "The territories of the 15 former Soviet republics, now independent states, including Russia, Kazakhstan, Ukraine, the Baltic states, the South Caucasus and Central Asia.",
    "note": "Baikonur was in the Kazakh Soviet Socialist Republic, one of the USSR's union republics. The 22.4-million-km² figure describes the whole Soviet Union, not Kazakhstan alone.",
    "sources": [
      {
        "label": "U.S. Department of State, Office of the Geographer — U.S.S.R.: Civil Divisions (declassified report; gives 22,402,200 km²)",
        "url": "https://www.cia.gov/readingroom/docs/CIA-RDP08C01297R000500010004-4.pdf#page=5"
      },
      {
        "label": "United Nations — USSR: territory and population table (historical area reference)",
        "url": "https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/un_1969_growth_of_the_worlds_urban_and_rural_population_1920-2000.pdf#page=100"
      },
      {
        "label": "U.S. Library of Congress — Soviet Union: A Country Study",
        "url": "https://tile.loc.gov/storage-services/master/frd/frdcstdy/so/sovietunioncount00zick/sovietunioncount00zick.pdf#page=189"
      }
    ]
  },
  "Fall of the Berlin Wall": {
    "polity": "Reunified Germany",
    "peak": "The present-day Federal Republic after reunification in 1990 has an area of 357,683 km² in the official 2025 statistical data.",
    "areaKm2": 357683,
    "areaLabel": "357,683 km² (Germany, 31 December 2025)",
    "extent": "Modern Germany occupies central Europe, bounded by Denmark and the Baltic and North Seas to the north, Poland and Czechia to the east, Austria and Switzerland to the south, and France, Luxembourg, Belgium and the Netherlands to the west.",
    "modernPlaces": "The Federal Republic of Germany. In 1989, Germany was divided into the Federal Republic of Germany and the German Democratic Republic; reunification followed in 1990.",
    "note": "The area is for reunified Germany as measured at 31 December 2025. It is not the territory of either East or West Germany in 1989.",
    "sources": [
      {
        "label": "German Federal Statistical Office (Destatis) — Floor area by Länder, 31 December 2025",
        "url": "https://www.destatis.de/EN/Themes/Economic-Sectors-Enterprises/Agriculture-Forestry-Fisheries/Land-Use/Tables/areas-laender.html"
      },
      {
        "label": "Federal Environment Agency — Germany’s land area, updated 18 December 2026",
        "url": "https://www.umweltbundesamt.de/daten/umweltzustand-trends/flaeche-boden-land-oekosysteme/flaechennutzung-in-deutschland"
      }
    ]
  },
  "Independence of Kazakhstan": {
    "polity": "Republic of Kazakhstan (modern state)",
    "peak": "Since independence on 16 December 1991, the independent Republic of Kazakhstan has retained its present territory of 2,724,900 km².",
    "areaKm2": 2724900,
    "areaLabel": "2,724,900 km² (official current territory)",
    "extent": "Kazakhstan extends from the Caspian Sea and lower Ural River region in the west to the Altai Mountains in the east, and from the northern steppe to the Tien Shan and other mountain ranges in the south.",
    "modernPlaces": "The present-day Republic of Kazakhstan, with Astana as its capital. The marker near Astana represents the modern state and the 1991 independence milestone.",
    "note": "This is the territory of modern Kazakhstan, not the historical Kazakh Khanate. The Khanate’s changing 15th–17th-century extent is described separately under the 1465 marker.",
    "sources": [
      {
        "label": "Government of Kazakhstan — About Kazakhstan (territory: 2,724,900 km²; updated 12 July 2026)",
        "url": "https://www.gov.kz/article/19305?lang=en"
      },
      {
        "label": "Wikimedia Commons — Kazakhstan location map (derived from UN map)",
        "url": "https://commons.wikimedia.org/wiki/File:Kazakhstan_location_map.svg"
      }
    ],
    "mapUrl": "https://commons.wikimedia.org/wiki/File:Kazakhstan_location_map.svg",
    "mapLabel": "Open the modern Kazakhstan map (UN-derived, Wikimedia Commons)",
    "mapImageUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Kazakhstan_location_map.svg/1200px-Kazakhstan_location_map.svg.png",
    "mapImageAlt": "Modern political and regional map of Kazakhstan",
    "mapImageCredit": "Map by NordNordWest, derived from United Nations and public geographic data; Wikimedia Commons. See the file page for details and reuse information.",
    "mapImageCreditUrl": "https://commons.wikimedia.org/wiki/File:Kazakhstan_location_map.svg"
  }
};

// Extra HistoryBot answers: [sample question, keywords, answer]
const BOT_FAQ = [
["Hello", "hello|hi|hey|good morning|good evening", "Hello! Ask me about an event, a person or a year, or tap a question below."],
["What can you do?", "what can you do|help|who are you", "I answer questions about the events, people and history topics stored in this website."],
["Are you a real AI?", "are you ai|real ai|are you a robot|neural network", "No. I am a keyword-based JavaScript bot. I search prepared data and do not generate new text."],
["Who made this website?", "who made this|who created this|author of this|who is the author", "This website was created by Yerlikuly Yertis as an ICT course project at Narxoz University."],
["How do I use the timeline?", "use the timeline|how to search|save notes|study notes", "Open Events & AI. Search or filter the table, sort it by year, write notes and mark events as studied."],
["Where is the map?", "where is the map|open the map|interactive map", "Choose Map in the top menu, then select a point or an event name."],
["What is the video about?", "video", "The video on the Figures page is about Leonardo da Vinci, Napoleon Bonaparte and Albert Einstein."],
["Who was Napoleon?", "napoleon|bonaparte", "Napoleon Bonaparte (1769–1821) was a French general who became Emperor of the French. The Civil Code of 1804 is part of his legacy."],
["Who was Einstein?", "einstein|relativity", "Albert Einstein (1879–1955) was a theoretical physicist who developed the theory of relativity."],
["Who was Isaac Newton?", "newton|gravity", "Isaac Newton (1643–1727) was an English scientist known for the laws of motion and universal gravitation."],
["Who was Alexander the Great?", "alexander the great|alexander of macedon", "Alexander the Great (356–323 BCE) was a king of Macedon whose conquests reached from Greece to India."],
["Who was Tomyris?", "tomyris", "Tomyris was a queen of the Massagetae. According to Herodotus, her army defeated Cyrus the Great around 530 BCE."],
["Who was Ablai Khan?", "ablai|abylai", "Ablai Khan (1711–1781) was a Kazakh ruler who strengthened the khanate and balanced relations with Russia and Qing China."],
["What was the Silk Road?", "silk road|silk roads", "The Silk Roads were routes linking Asia and Europe that carried goods, ideas and technologies."],
["Who built the pyramids?", "pyramid|pyramids", "Ancient Egyptians built the pyramids as royal tombs. The Great Pyramid of Giza was built for Khufu around 2560 BCE."],
["What was Ancient Greece?", "ancient greece|greek civilization", "Ancient Greece was a group of city-states known for philosophy, theatre and early democracy in Athens."],
["Who were the Vikings?", "viking|vikings", "The Vikings were seafarers from Scandinavia who raided, traded and settled between the late 8th and 11th centuries."],
["What was the Renaissance?", "renaissance", "The Renaissance was a cultural revival in Europe, roughly the 14th to 17th centuries, that began in Italy."],
["What was the Industrial Revolution?", "industrial revolution", "It was the shift to machine production and steam power that began in Britain in the 18th century."],
["When was World War I?", "world war i|world war 1|first world war", "The First World War lasted from 1914 to 1918."],
["What was the Cold War?", "cold war", "The Cold War was the rivalry between the United States and the Soviet Union from the late 1940s to 1991."],
["Who landed on the Moon first?", "moon|neil armstrong", "Neil Armstrong became the first person to walk on the Moon on 20 July 1969, during Apollo 11."],
["When did the internet appear?", "internet|arpanet", "The internet grew out of ARPANET, which sent its first message in 1969."]
];
