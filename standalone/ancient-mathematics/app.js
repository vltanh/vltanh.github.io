(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const all = (s) => [...document.querySelectorAll(s)];
  const index = [
    ["Chapter 01", "Where did the other 411 rations go?", "01-clay.html", "Mesopotamia Clay and grain"],
    ["Experiment", "The missing 411 rations", "01-clay.html#experiment", "Where did the other 411 rations go?"],
    ["Chapter 02", "Can a correct answer be the wrong one?", "02-tablets.html", "Babylonia Squares in clay"],
    ["Experiment", "Two answers to one puzzle", "02-tablets.html#experiment", "Can a correct answer be the wrong one?"],
    ["Chapter 03", "How would you check a scribe’s work?", "03-egypt.html", "Egypt The scribe’s check"],
    ["Experiment", "Turn a circle into a square", "03-egypt.html#experiment", "How would you check a scribe’s work?"],
    ["Chapter 04", "How do you double a square?", "04-cords.html", "India and Greece A cord and a diagonal"],
    ["Experiment", "Build a double square", "04-cords.html#experiment", "How do you double a square?"],
    ["Chapter 05", "What can you trust in a drawing?", "05-euclid.html", "Alexandria Euclid’s drawings"],
    ["Experiment", "Walk around a circle", "05-euclid.html#experiment", "What can you trust in a drawing?"],
    ["Chapter 06", "How much water holds up a boat?", "06-archimedes.html", "Syracuse Archimedes at the waterline"],
    ["Experiment", "Fence in a circle", "06-archimedes.html#experiment", "How much water holds up a boat?"],
    ["Chapter 07", "How high is an island you cannot reach?", "07-reckoning.html", "China The distant island"],
    ["Experiment", "Survey an island", "07-reckoning.html#experiment", "How high is an island you cannot reach?"],
    ["Chapter 08", "How much of a date is a day name?", "08-calendars.html", "Mesoamerica and the Mediterranean The return of a day"],
    ["Experiment", "Find the next 7 Deer", "08-calendars.html#experiment", "How much of a date is a day name?"],
    ["Chapter 09", "How do you measure a world too big to cross?", "09-measuring.html", "Greece and Rome Measuring the Earth"],
    ["Experiment", "Measure a planet with a shadow", "09-measuring.html#experiment", "How do you measure a world too big to cross?"],
    ["Chapter 10", "How many answers does a good answer hide?", "10-numbers.html", "Egypt and Alexandria Diophantus and the unknown"],
    ["Experiment", "Split a square into two squares", "10-numbers.html#experiment", "How many answers does a good answer hide?"],
    ["Chapter 11", "Can you tell what was sliced?", "11-curves.html", "Greek geometry The shape of a slice"],
    ["Experiment", "Reflect a ray of light", "11-curves.html#experiment", "Can you tell what was sliced?"],
    ["Chapter 12", "How close is close enough?", "12-circle.html", "China and India A thread around the circle"],
    ["Experiment", "Which cord fits best?", "12-circle.html#experiment", "How close is close enough?"],
    ["Artifact", "Barley and emmer account", "artifacts.html#primary", "Clay tablet P03"],
    ["Artifact", "The square tablet, YBC 7289", "artifacts.html#ybc", "Clay tablet P15"],
    ["Artifact", "Rhind Mathematical Papyrus", "artifacts.html#rhind", "Papyrus detail P19"],
    ["Artifact", "Diagrams beside Plato’s Meno", "artifacts.html#plato", "Later manuscript P25"],
    ["Artifact", "A fragment of Euclid’s Elements", "artifacts.html#euclid", "Papyrus fragment P28"],
    ["Artifact", "Archimedes Palimpsest", "artifacts.html#pal", "Later manuscript P37"],
    ["Artifact", "Tsinghua multiplication table", "artifacts.html#china", "Bamboo slips P27"],
    ["Artifact", "Antikythera mechanism", "artifacts.html#antf", "Bronze mechanism N053"],
    ["Artifact", "World map after Ptolemy", "artifacts.html#ptol", "Printed map N070"],
    ["Artifact", "Diophantus, Arithmetica II.8", "artifacts.html#dioph", "Printed edition P52"],
    ["Artifact", "Apollonius, Conics", "artifacts.html#con2", "Later manuscript detail P44"],
    ["Artifact", "The Āryabhaṭīya in print", "artifacts.html#aryabhata", "Printed edition P60"],
    ["Artifact", "Plimpton 322", "artifacts.html#plimpton", "Clay tablet P14"],
    ["P01", "W 6704 · P000803", "catalogue.html#p01", "3500–3350 BCE Mesopotamia"],
    ["F01", "P001334 · Uruk · W 9579,cl · VAT 15251", "catalogue.html#f01", "3350–3200 BCE Mesopotamia"],
    ["P02", "W 19408,76+ · P003118", "catalogue.html#p02", "3350–3200 BCE Mesopotamia"],
    ["F02", "P005068 · Jemdet Nasr · MSVO 1, 1", "catalogue.html#f02", "3200–3000 BCE Mesopotamia"],
    ["F03", "P005069 · Jemdet Nasr · MSVO 1, 2", "catalogue.html#f03", "3200–3000 BCE Mesopotamia"],
    ["F04", "P005070 · Jemdet Nasr · MSVO 1, 3", "catalogue.html#f04", "3200–3000 BCE Mesopotamia"],
    ["F05", "P005071 · Jemdet Nasr · MSVO 1, 4", "catalogue.html#f05", "3200–3000 BCE Mesopotamia"],
    ["F06", "P005072 · Jemdet Nasr · MSVO 1, 5 + 6", "catalogue.html#f06", "3200–3000 BCE Mesopotamia"],
    ["F07", "P005432 · MSVO 4, 30 · VAT 5326", "catalogue.html#f07", "3200–3000 BCE Mesopotamia"],
    ["N001", "CUNES 50-08-076 · CUSAS 1, 7", "catalogue.html#n001", "3200–3000 BCE Mesopotamia"],
    ["N002", "CUNES 52-06-031 · CUSAS 21, 38", "catalogue.html#n002", "3200–3000 BCE Mesopotamia"],
    ["N003", "CUSAS 31, 7 · P006397", "catalogue.html#n003", "3200–3000 BCE Mesopotamia"],
    ["N004", "Susa · MDP 26, 437", "catalogue.html#n004", "c. 3100–2900 BCE Mesopotamia"],
    ["N005", "Susa · MDP 26, 439", "catalogue.html#n005", "c. 3100–2900 BCE Mesopotamia"],
    ["P03", "Barley and emmer account", "catalogue.html#p03", "3100–2900 BCE Mesopotamia"],
    ["P04", "MS 3047", "catalogue.html#p04", "27th–26th centuries BCE, uncertain Mesopotamia"],
    ["N006", "TSŠ 190 · Ist Š 0190", "catalogue.html#n006", "2600–2500 BCE Mesopotamia"],
    ["P05", "VAT 12593", "catalogue.html#p05", "2600–2500 BCE Mesopotamia"],
    ["P06", "TSŠ 50 · barley rations", "catalogue.html#p06", "2600–2500 BCE Mesopotamia"],
    ["P07", "TSŠ 671 · disputed ration", "catalogue.html#p07", "2600–2500 BCE Mesopotamia"],
    ["N007", "Zabalam · AoF 39, 222", "catalogue.html#n007", "2500–2340 BCE Mesopotamia"],
    ["N008", "OIP 14, 70 · OIM A00681", "catalogue.html#n008", "2500–2340 BCE Mesopotamia"],
    ["N009", "Ebla · RA 83, 1, fig. 1", "catalogue.html#n009", "2350–2250 BCE Mesopotamia"],
    ["N010", "ITT 4, 7375 · Ist L 07375", "catalogue.html#n010", "2340–2200 BCE tag Mesopotamia"],
    ["N011", "MAD 5, 112 · Ashmolean 1924-0689", "catalogue.html#n011", "2340–2200 BCE Mesopotamia"],
    ["N012", "Akhmim · Cairo wooden boards", "catalogue.html#n012", "Middle Kingdom Egypt"],
    ["P08", "MS 3866", "catalogue.html#p08", "19th century BCE Babylonia"],
    ["P09", "YBC 6967", "catalogue.html#p09", "c. 1900 BCE Babylonia"],
    ["P14", "Plimpton 322", "catalogue.html#p14", "19th–17th centuries BCE Babylonia"],
    ["P15", "YBC 7289", "catalogue.html#p15", "Old Babylonian period Babylonia"],
    ["P16", "YBC 7302", "catalogue.html#p16", "Old Babylonian period Babylonia"],
    ["P17", "BM 13901, problem 1", "catalogue.html#p17", "Old Babylonian period Babylonia"],
    ["P18", "Si.427 · land survey", "catalogue.html#p18", "Old Babylonian period Babylonia"],
    ["LH1", "Lahun · UC 32118B", "catalogue.html#lh1", "Middle Kingdom Egypt"],
    ["LH2", "Lahun · UC 32134A", "catalogue.html#lh2", "Middle Kingdom Egypt"],
    ["LH3", "Lahun · UC 32134B", "catalogue.html#lh3", "Middle Kingdom Egypt"],
    ["LH4", "Lahun · UC 32160", "catalogue.html#lh4", "Middle Kingdom Egypt"],
    ["LH5", "Lahun · UC 32161", "catalogue.html#lh5", "Middle Kingdom Egypt"],
    ["LH6", "Lahun · UC 32162", "catalogue.html#lh6", "Middle Kingdom Egypt"],
    ["N013", "Moscow Mathematical Papyrus 10", "catalogue.html#n013", "Middle Kingdom Egypt"],
    ["N014", "Berlin 6619 · second problem", "catalogue.html#n014", "Middle Kingdom Egypt"],
    ["N015", "IM 67118 · Db₂-146", "catalogue.html#n015", "1900–1600 BCE Babylonia"],
    ["N016", "IM 55357 · Tell Harmal", "catalogue.html#n016", "1900–1600 BCE Babylonia"],
    ["N017", "YBC 7290 · area of a trapezoid", "catalogue.html#n017", "1900–1600 BCE Babylonia"],
    ["N018", "YBC 7358", "catalogue.html#n018", "1900–1600 BCE Babylonia"],
    ["N019", "BM 15285", "catalogue.html#n019", "1900–1600 BCE Babylonia"],
    ["N020", "IM 121565 · Me-Turran", "catalogue.html#n020", "1900–1600 BCE Babylonia"],
    ["N021", "AO 8862 · Larsa", "catalogue.html#n021", "1900–1600 BCE Babylonia"],
    ["N022", "BM 85196 · problem 15", "catalogue.html#n022", "1900–1600 BCE Babylonia"],
    ["N023", "VAT 8389 · TMB 103", "catalogue.html#n023", "1900–1600 BCE Babylonia"],
    ["N024", "VAT 8391 · TMB 107", "catalogue.html#n024", "1900–1600 BCE Babylonia"],
    ["N025", "VAT 8528 · TMB 118", "catalogue.html#n025", "1900–1600 BCE Babylonia"],
    ["N026", "IM 52916 · coefficient list", "catalogue.html#n026", "1900–1600 BCE Babylonia"],
    ["N027", "AO 6770 · TCL 18, 154", "catalogue.html#n027", "1900–1600 BCE Babylonia"],
    ["P10", "Lahun papyrus UC 32159", "catalogue.html#p10", "c. 1850 BCE Egypt"],
    ["P11", "Moscow Mathematical Papyrus 14", "catalogue.html#p11", "c. 1850 BCE Egypt"],
    ["P13", "Egyptian Mathematical Leather Roll", "catalogue.html#p13", "Middle Kingdom, uncertain Egypt"],
    ["P12", "Berlin Papyrus 6619, problem 1", "catalogue.html#p12", "c. 1800 BCE Egypt"],
    ["P19", "Rhind Mathematical Papyrus 50", "catalogue.html#p19", "c. 1650–1550 BCE Egypt"],
    ["P20", "Rhind Mathematical Papyrus 56", "catalogue.html#p20", "c. 1650–1550 BCE Egypt"],
    ["P21", "Rhind Mathematical Papyrus 79", "catalogue.html#p21", "c. 1650–1550 BCE Egypt"],
    ["N028", "Senmut 153", "catalogue.html#n028", "New Kingdom Egypt"],
    ["N029", "Turin 57170", "catalogue.html#n029", "New Kingdom Egypt"],
    ["N030", "Papyrus Anastasi I · Hori’s challenges 14.2–17.2", "catalogue.html#n030", "c. 13th c. BCE Egypt"],
    ["P22", "Baudhāyana Śulbasūtra", "catalogue.html#p22", "First millennium BCE, often c. 800 India and Greece"],
    ["N031", "Mānava Śulbasūtra", "catalogue.html#n031", "1st millennium BCE India and Greece"],
    ["P23", "Āpastamba Śulbasūtra", "catalogue.html#p23", "First millennium BCE, often c. 600 India and Greece"],
    ["N033", "Vedāṅga Jyotiṣa · Ṛgvedic recension", "catalogue.html#n033", "1st millennium BCE, disputed India and Greece"],
    ["N034", "Vedāṅga Jyotiṣa · Yajurvedic recension", "catalogue.html#n034", "1st millennium BCE, disputed India and Greece"],
    ["P24", "Hippocrates of Chios · lunes", "catalogue.html#p24", "5th century BCE India and Greece"],
    ["N032", "Kātyāyana Śulbasūtra", "catalogue.html#n032", "1st millennium BCE India and Greece"],
    ["P25", "Plato · Meno 82b–85b", "catalogue.html#p25", "4th century BCE India and Greece"],
    ["P26", "Plato · Theaetetus 147d–148b", "catalogue.html#p26", "4th century BCE India and Greece"],
    ["N035", "Plato · Timaeus 35b–36b and 53c–56c", "catalogue.html#n035", "4th c. BCE India and Greece"],
    ["N036", "Aristotle · Physics VI", "catalogue.html#n036", "4th c. BCE India and Greece"],
    ["N037", "Later Mohist Canons · geometry and explanations", "catalogue.html#n037", "4th–3rd c. BCE India and Greece"],
    ["P27", "Tsinghua bamboo multiplication table", "catalogue.html#p27", "c. 310–300 BCE China"],
    ["N038", "Sthānāṅga Sūtra", "catalogue.html#n038", "Early Jain layers, dates debated India and Greece"],
    ["N039", "Sūryaprajñapti", "catalogue.html#n039", "Early Jain layers, dates debated India and Greece"],
    ["N040", "Candraprajñapti", "catalogue.html#n040", "Early Jain layers, dates debated India and Greece"],
    ["N041", "Jambūdvīpaprajñapti", "catalogue.html#n041", "Early Jain layers, dates debated India and Greece"],
    ["N084", "Euclid · On Divisions of Figures", "catalogue.html#n084", "c. 300 BCE Alexandria"],
    ["P28", "Euclid · Elements I.47", "catalogue.html#p28", "c. 300 BCE Alexandria"],
    ["P29", "Euclid · Elements VII.2", "catalogue.html#p29", "c. 300 BCE Alexandria"],
    ["P30", "Euclid · Elements IX.36", "catalogue.html#p30", "c. 300 BCE Alexandria"],
    ["P31", "Euclid · Elements XIII.18", "catalogue.html#p31", "c. 300 BCE Alexandria"],
    ["P33", "Aristarchus · Sizes and Distances of the Sun and Moon", "catalogue.html#p33", "3rd century BCE Greece and Rome"],
    ["N042", "Bhagavatī Sūtra", "catalogue.html#n042", "Last centuries BCE to early CE India and Greece"],
    ["N043", "San Bartolo · 7 Deer fragments", "catalogue.html#n043", "300–200 BCE Mesoamerica and the Mediterranean"],
    ["N044", "Liye Qin slips · nine nines", "catalogue.html#n044", "3rd c. BCE China"],
    ["P32", "Piṅgala · Chandaḥśāstra", "catalogue.html#p32", "Late first millennium BCE, disputed India and Greece"],
    ["P34", "Archimedes · Measurement of a Circle 3", "catalogue.html#p34", "3rd century BCE Syracuse"],
    ["P35", "Archimedes · On the Sphere and Cylinder I.34", "catalogue.html#p35", "3rd century BCE Syracuse"],
    ["P36", "Archimedes · On the Equilibrium of Planes I.6", "catalogue.html#p36", "3rd century BCE Syracuse"],
    ["P37", "Archimedes · The Method 1", "catalogue.html#p37", "3rd century BCE Syracuse"],
    ["P38", "Archimedes · Quadrature of the Parabola 24", "catalogue.html#p38", "3rd century BCE Syracuse"],
    ["P39", "Archimedes · On Spirals 24", "catalogue.html#p39", "3rd century BCE Syracuse"],
    ["N146", "Archimedes · On Floating Bodies I.1 · Central circular sections", "catalogue.html#n146", "3rd century BCE Syracuse"],
    ["N147", "Archimedes · On Floating Bodies I.2 · The spherical free surface", "catalogue.html#n147", "3rd century BCE Syracuse"],
    ["N148", "Archimedes · On Floating Bodies I.3 · Neutral immersion", "catalogue.html#n148", "3rd century BCE Syracuse"],
    ["N149", "Archimedes · On Floating Bodies I.4 · Emergence above the waterline", "catalogue.html#n149", "3rd century BCE Syracuse"],
    ["N150", "Archimedes · On Floating Bodies I.5 · Flotation and displacement", "catalogue.html#n150", "3rd century BCE Syracuse"],
    ["N151", "Archimedes · On Floating Bodies I.6 · Upward thrust", "catalogue.html#n151", "3rd century BCE Syracuse"],
    ["P40", "Archimedes · On Floating Bodies I.7", "catalogue.html#p40", "3rd century BCE Syracuse"],
    ["P41", "Archimedes · The Sand-Reckoner", "catalogue.html#p41", "3rd century BCE Syracuse"],
    ["P42", "Archimedes · Stomachion", "catalogue.html#p42", "3rd century BCE, fragmentary Syracuse"],
    ["P43", "Eratosthenes · measuring Earth", "catalogue.html#p43", "3rd century BCE Greece and Rome"],
    ["N045", "Peking University Qin slips · Suàn shù", "catalogue.html#n045", "c. 216 BCE, proposed China"],
    ["N046", "Yuelu Academy Qin slips · Shù 數", "catalogue.html#n046", "c. 212 BCE, proposed China"],
    ["N047", "AO 6456 · TCL 6, 31", "catalogue.html#n047", "Hellenistic period Mesoamerica and the Mediterranean"],
    ["N048", "AO 6484 + Ist Uruk 180,21", "catalogue.html#n048", "Hellenistic period Mesoamerica and the Mediterranean"],
    ["N049", "Diocles · On Burning Mirrors", "catalogue.html#n049", "c. 200 BCE Greek geometry"],
    ["N085", "Apollonius · Cutting Off a Ratio", "catalogue.html#n085", "c. 200 BCE Greek geometry"],
    ["N086", "Apollonius · Conics V–VII", "catalogue.html#n086", "c. 200 BCE Greek geometry"],
    ["P44", "Apollonius · Conics I.11", "catalogue.html#p44", "c. 200 BCE Greek geometry"],
    ["P45", "Suàn shù shū 15 · the weaver", "catalogue.html#p45", "By 186 BCE China"],
    ["N050", "Shuihudi M77 · Shù shù", "catalogue.html#n050", "Before 157 BCE China"],
    [
      "DM1",
      "Demotic mathematical papyrus · Cairo JE 89127–89130 + 89137–89143, verso",
      "catalogue.html#dm1",
      "Greco-Roman Egypt, broad dating Egypt and Alexandria",
    ],
    ["DM2", "Demotic mathematical papyrus · BM 10399", "catalogue.html#dm2", "Greco-Roman Egypt, broad dating Egypt and Alexandria"],
    ["DM3", "Demotic mathematical papyrus · BM 10520", "catalogue.html#dm3", "Greco-Roman Egypt, broad dating Egypt and Alexandria"],
    ["DM4", "Demotic mathematical papyrus · BM 10794", "catalogue.html#dm4", "Greco-Roman Egypt, broad dating Egypt and Alexandria"],
    ["DM5", "Demotic mathematical papyrus · Carlsberg 30", "catalogue.html#dm5", "Greco-Roman Egypt, broad dating Egypt and Alexandria"],
    ["N051", "Hypsicles · Elements XIV", "catalogue.html#n051", "2nd c. BCE Alexandria"],
    ["N052", "Hypsicles · On Ascensions", "catalogue.html#n052", "2nd c. BCE Mesoamerica and the Mediterranean"],
    ["N053", "Antikythera mechanism · back plate inscription", "catalogue.html#n053", "2nd–1st c. BCE Mesoamerica and the Mediterranean"],
    ["N054", "Theodosius · On Habitations", "catalogue.html#n054", "c. 2nd c. BCE Mesoamerica and the Mediterranean"],
    ["N055", "Theodosius · On Days and Nights", "catalogue.html#n055", "c. 2nd c. BCE Mesoamerica and the Mediterranean"],
    ["N056", "Jupiter’s displacement · BM 40054 and BM 34757", "catalogue.html#n056", "c. 350–50 BCE Mesoamerica and the Mediterranean"],
    [
      "N057",
      "Astral compendium · BM 47886 + 47914, possible Mercury procedure",
      "catalogue.html#n057",
      "Late Babylonian Mesoamerica and the Mediterranean",
    ],
    ["P46", "Zhōubì Suànjīng", "catalogue.html#p46", "c. 100 BCE–100 CE China"],
    ["P48", "The Nine Chapters VIII.1", "catalogue.html#p48", "Han period, c. 1st century BCE–1st century CE China"],
    ["N058", "Qumran 4Q321 · Mishmarot", "catalogue.html#n058", "1st c. BCE Mesoamerica and the Mediterranean"],
    ["N059", "Chiapa de Corzo Stela 2", "catalogue.html#n059", "36 BCE? calendar date Mesoamerica and the Mediterranean"],
    ["N060", "Tres Zapotes Stela C", "catalogue.html#n060", "32 BCE calendar date Mesoamerica and the Mediterranean"],
    ["N061", "Vitruvius · On Architecture IX.7–8", "catalogue.html#n061", "1st c. BCE Greece and Rome"],
    ["P47", "Vitruvius · On Architecture IX, preface", "catalogue.html#p47", "1st century BCE Greece and Rome"],
    ["N062", "Liu Xin · Jiā liàng hú", "catalogue.html#n062", "early 1st c. CE China"],
    ["N063", "El Baúl Stela 1", "catalogue.html#n063", "37 CE? calendar date Mesoamerica and the Mediterranean"],
    ["P49", "Heron · Metrica I.8", "catalogue.html#p49", "1st century CE Greece and Rome"],
    ["N064", "Columella · On Agriculture V.1–3", "catalogue.html#n064", "1st c. CE Greece and Rome"],
    ["N065", "Pliny · Natural History II", "catalogue.html#n065", "1st c. CE Greece and Rome"],
    ["N066", "Hàn shū · Treatise on pitch pipes and the calendar, part I", "catalogue.html#n066", "1st–2nd c. CE China"],
    ["N087", "Frontinus · De agrorum qualitate", "catalogue.html#n087", "late 1st c. CE Greece and Rome"],
    ["N067", "Frontinus · On the Aqueducts of Rome I", "catalogue.html#n067", "c. 97 CE Greece and Rome"],
    ["N068", "Menelaus · Spherics III", "catalogue.html#n068", "c. 100 CE Greece and Rome"],
    ["N088", "Balbus · Expositio et ratio omnium formarum", "catalogue.html#n088", "Roman imperial period Greece and Rome"],
    ["N089", "Hyginus Gromaticus · Constitutio limitum", "catalogue.html#n089", "Roman imperial period Greece and Rome"],
    ["P50", "Nicomachus · Introduction to Arithmetic", "catalogue.html#p50", "c. 100 CE Greece and Rome"],
    ["N069", "Takalik Abaj Stela 5 · left column", "catalogue.html#n069", "2nd c. CE, disputed reading Mesoamerica and the Mediterranean"],
    ["N070", "Ptolemy · Geography I.20–24", "catalogue.html#n070", "2nd c. CE Greece and Rome"],
    ["N071", "Ptolemy · Planetary Hypotheses", "catalogue.html#n071", "2nd c. CE Greece and Rome"],
    ["N090", "Siculus Flaccus · De condicionibus agrorum", "catalogue.html#n090", "Roman imperial period Greece and Rome"],
    ["N091", "Ptolemy · Planisphaerium", "catalogue.html#n091", "2nd c. CE Greece and Rome"],
    ["N092", "Ptolemy · Analemma", "catalogue.html#n092", "2nd c. CE Greece and Rome"],
    ["N093", "Ptolemy · Handy Tables", "catalogue.html#n093", "2nd c. CE Greece and Rome"],
    ["N094", "Ptolemy · Phaseis", "catalogue.html#n094", "2nd c. CE Greece and Rome"],
    ["P51", "Ptolemy · Almagest I.10–11", "catalogue.html#p51", "c. 150 CE Greece and Rome"],
    ["N072", "Mishnah Eruvin 1.5 · round beam", "catalogue.html#n072", "c. 200 CE Greece and Rome"],
    ["N073", "Anuyogadvāra Sūtra", "catalogue.html#n073", "Early centuries CE, uncertain China and India"],
    ["N074", "Lalitavistara · chapter 12", "catalogue.html#n074", "Early centuries CE, uncertain China and India"],
    ["N075", "Yavanajātaka · chapter 79", "catalogue.html#n075", "c. 3rd–5th c. CE, disputed Mesoamerica and the Mediterranean"],
    ["N095", "Diophantus · On Polygonal Numbers", "catalogue.html#n095", "3rd c. CE? Egypt and Alexandria"],
    ["N098", "Diophantus · Arithmetica I.1 · Sum and difference", "catalogue.html#n098", "3rd c. CE? Egypt and Alexandria"],
    ["N099", "Diophantus · Arithmetica I.2 · Sum and ratio", "catalogue.html#n099", "3rd c. CE? Egypt and Alexandria"],
    ["N100", "Diophantus · Arithmetica I.3 · Ratio with an additive excess", "catalogue.html#n100", "3rd c. CE? Egypt and Alexandria"],
    ["N101", "Diophantus · Arithmetica I.4 · Ratio and difference", "catalogue.html#n101", "3rd c. CE? Egypt and Alexandria"],
    ["N102", "Diophantus · Arithmetica I.5 · Sum of two fractional shares", "catalogue.html#n102", "3rd c. CE? Egypt and Alexandria"],
    ["N103", "Diophantus · Arithmetica I.6 · Excess of one fractional share", "catalogue.html#n103", "3rd c. CE? Egypt and Alexandria"],
    ["N104", "Diophantus · Arithmetica I.7 · Two subtractions from an unknown", "catalogue.html#n104", "3rd c. CE? Egypt and Alexandria"],
    ["N105", "Diophantus · Arithmetica I.8 · Common addition", "catalogue.html#n105", "3rd c. CE? Egypt and Alexandria"],
    ["N106", "Diophantus · Arithmetica I.9 · Common subtraction", "catalogue.html#n106", "3rd c. CE? Egypt and Alexandria"],
    ["N107", "Diophantus · Arithmetica I.10 · Transfer between two amounts", "catalogue.html#n107", "3rd c. CE? Egypt and Alexandria"],
    ["N108", "Diophantus · Arithmetica I.11 · Addition and subtraction on one unknown", "catalogue.html#n108", "3rd c. CE? Egypt and Alexandria"],
    ["N109", "Diophantus · Arithmetica I.12 · Two interlocking partitions", "catalogue.html#n109", "3rd c. CE? Egypt and Alexandria"],
    ["N110", "Diophantus · Arithmetica I.13 · Three interlocking partitions", "catalogue.html#n110", "3rd c. CE? Egypt and Alexandria"],
    ["N111", "Diophantus · Arithmetica I.14 · Product proportional to the sum", "catalogue.html#n111", "3rd c. CE? Egypt and Alexandria"],
    ["N112", "Diophantus · Arithmetica I.15 · Two alternative gifts", "catalogue.html#n112", "3rd c. CE? Egypt and Alexandria"],
    ["N113", "Diophantus · Arithmetica I.16 · Three pair sums", "catalogue.html#n113", "3rd c. CE? Egypt and Alexandria"],
    ["N114", "Diophantus · Arithmetica I.17 · Four sums of triples", "catalogue.html#n114", "3rd c. CE? Egypt and Alexandria"],
    ["N115", "Diophantus · Arithmetica I.18 · Excesses of pairs over the third", "catalogue.html#n115", "3rd c. CE? Egypt and Alexandria"],
    ["N116", "Diophantus · Arithmetica I.19 · Excesses of triples over the fourth", "catalogue.html#n116", "3rd c. CE? Egypt and Alexandria"],
    ["N117", "Diophantus · Arithmetica I.20 · Division with two extreme ratios", "catalogue.html#n117", "3rd c. CE? Egypt and Alexandria"],
    [
      "N118",
      "Diophantus · Arithmetica I.21 · Three ordered quantities with fractional gaps",
      "catalogue.html#n118",
      "3rd c. CE? Egypt and Alexandria",
    ],
    ["N119", "Diophantus · Arithmetica I.22 · Cyclic gifts among three", "catalogue.html#n119", "3rd c. CE? Egypt and Alexandria"],
    ["N120", "Diophantus · Arithmetica I.23 · Cyclic gifts among four", "catalogue.html#n120", "3rd c. CE? Egypt and Alexandria"],
    ["N121", "Diophantus · Arithmetica I.24 · Three augmented holdings", "catalogue.html#n121", "3rd c. CE? Egypt and Alexandria"],
    ["N122", "Diophantus · Arithmetica I.25 · Four augmented holdings", "catalogue.html#n122", "3rd c. CE? Egypt and Alexandria"],
    ["N123", "Diophantus · Arithmetica I.26 · Square and its side", "catalogue.html#n123", "3rd c. CE? Egypt and Alexandria"],
    ["N124", "Diophantus · Arithmetica I.27 · Sum and product", "catalogue.html#n124", "3rd c. CE? Egypt and Alexandria"],
    ["N125", "Diophantus · Arithmetica I.28 · Sum and sum of squares", "catalogue.html#n125", "3rd c. CE? Egypt and Alexandria"],
    ["N126", "Diophantus · Arithmetica I.29 · Sum and difference of squares", "catalogue.html#n126", "3rd c. CE? Egypt and Alexandria"],
    ["N127", "Diophantus · Arithmetica I.30 · Difference and product", "catalogue.html#n127", "3rd c. CE? Egypt and Alexandria"],
    ["N128", "Diophantus · Arithmetica I.31 · Sum of squares relative to sum", "catalogue.html#n128", "3rd c. CE? Egypt and Alexandria"],
    ["N129", "Diophantus · Arithmetica I.32 · Sum of squares relative to difference", "catalogue.html#n129", "3rd c. CE? Egypt and Alexandria"],
    ["N130", "Diophantus · Arithmetica I.33 · Difference of squares relative to sum", "catalogue.html#n130", "3rd c. CE? Egypt and Alexandria"],
    [
      "N131",
      "Diophantus · Arithmetica I.34 · Difference of squares relative to difference",
      "catalogue.html#n131",
      "3rd c. CE? Egypt and Alexandria",
    ],
    ["N132", "Diophantus · Arithmetica I.35 · Lesser square relative to greater number", "catalogue.html#n132", "3rd c. CE? Egypt and Alexandria"],
    ["N133", "Diophantus · Arithmetica I.36 · Lesser square relative to lesser number", "catalogue.html#n133", "3rd c. CE? Egypt and Alexandria"],
    ["N134", "Diophantus · Arithmetica I.37 · Lesser square relative to sum", "catalogue.html#n134", "3rd c. CE? Egypt and Alexandria"],
    ["N135", "Diophantus · Arithmetica I.38 · Lesser square relative to difference", "catalogue.html#n135", "3rd c. CE? Egypt and Alexandria"],
    ["N136", "Diophantus · Arithmetica I.39 · Three products in arithmetic progression", "catalogue.html#n136", "3rd c. CE? Egypt and Alexandria"],
    ["N137", "Diophantus · Arithmetica II.1 · Sum relative to sum of squares", "catalogue.html#n137", "3rd c. CE? Egypt and Alexandria"],
    [
      "N138",
      "Diophantus · Arithmetica II.2 · Difference relative to difference of squares",
      "catalogue.html#n138",
      "3rd c. CE? Egypt and Alexandria",
    ],
    ["N139", "Diophantus · Arithmetica II.3 · Product relative to sum or difference", "catalogue.html#n139", "3rd c. CE? Egypt and Alexandria"],
    ["N140", "Diophantus · Arithmetica II.4 · Sum of squares relative to difference", "catalogue.html#n140", "3rd c. CE? Egypt and Alexandria"],
    ["N141", "Diophantus · Arithmetica II.5 · Difference of squares relative to sum", "catalogue.html#n141", "3rd c. CE? Egypt and Alexandria"],
    ["N142", "Diophantus · Arithmetica II.6 · Given difference and excess", "catalogue.html#n142", "3rd c. CE? Egypt and Alexandria"],
    ["N143", "Diophantus · Arithmetica II.7 · Free difference and proportional excess", "catalogue.html#n143", "3rd c. CE? Egypt and Alexandria"],
    ["P52", "Diophantus · Arithmetica II.8", "catalogue.html#p52", "3rd century CE, date uncertain Egypt and Alexandria"],
    ["N144", "Diophantus · Arithmetica II.9 · A distinct representation by two squares", "catalogue.html#n144", "3rd c. CE? Egypt and Alexandria"],
    ["N145", "Diophantus · Arithmetica II.10 · Two squares of given difference", "catalogue.html#n145", "3rd c. CE? Egypt and Alexandria"],
    ["P53", "Liu Hui · commentary on the Nine Chapters", "catalogue.html#p53", "263 CE China"],
    ["P54", "Liu Hui · Sea Island Mathematical Manual 1", "catalogue.html#p54", "263 CE China"],
    ["P55", "Stela 29 · Long Count", "catalogue.html#p55", "292 CE Mesoamerica and the Mediterranean"],
    ["N076", "Serenus · On a Section of a Cylinder", "catalogue.html#n076", "c. 3rd–4th c. CE Greek geometry"],
    ["N077", "Serenus · On a Section of a Cone", "catalogue.html#n077", "c. 3rd–4th c. CE Greek geometry"],
    ["N096", "Pappus · Collection V, the honeycomb preface", "catalogue.html#n096", "4th c. CE Greek geometry"],
    ["N097", "Pappus · Collection VIII", "catalogue.html#n097", "4th c. CE Greek geometry"],
    ["P57", "Pappus · Collection VII", "catalogue.html#p57", "4th century CE Greek geometry"],
    ["P56", "Sūnzǐ Suànjīng III.26", "catalogue.html#p56", "3rd–5th centuries CE China"],
    ["N078", "Theon of Alexandria · Commentary on the Almagest", "catalogue.html#n078", "4th c. CE Greece and Rome"],
    ["N079", "Theon of Alexandria · Commentaries on the Handy Tables", "catalogue.html#n079", "4th c. CE Greece and Rome"],
    ["N080", "Martianus Capella · Marriage of Philology and Mercury VII", "catalogue.html#n080", "5th c. CE Alexandria"],
    ["N081", "Tikal Stela 31", "catalogue.html#n081", "5th c. CE Mesoamerica and the Mediterranean"],
    ["P58", "Zhang Qiujian · hundred fowls", "catalogue.html#p58", "5th century CE China"],
    ["N082", "Lokavibhāga", "catalogue.html#n082", "458 CE, transmitted later China and India"],
    ["N083", "Proclus · Commentary on Euclid I", "catalogue.html#n083", "5th c. CE Alexandria"],
    ["P59", "Zu Chongzhi · bounds for π", "catalogue.html#p59", "5th century CE China and India"],
    ["P60", "Āryabhaṭa · Āryabhaṭīya, Gaṇitapāda 10", "catalogue.html#p60", "499 CE China and India"],
  ];
  const nav = $("#nav"),
    menu = $(".menu");
  function toggleNav(open) {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
  }
  menu.onclick = () => toggleNav(!nav.classList.contains("open"));
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target)) toggleNav(false);
  });
  const finder = $("#finder"),
    find = $("#find"),
    results = $("#results");
  const normalize = (v) =>
    v
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[’']/g, "");
  const contains = (terms, text) =>
    normalize(terms)
      .trim()
      .split(/\s+/)
      .every((word) => normalize(text).includes(word));
  function search() {
    results.replaceChildren();
    const found = index.filter(([tag, name, , alias]) => contains(find.value, tag + " " + name + " " + alias));
    found.sort((a, b) => Number(normalize(b[0]) === normalize(find.value.trim())) - Number(normalize(a[0]) === normalize(find.value.trim())));
    const first = !find.value.trim();
    const show = first ? found.filter((x) => x[0].startsWith("Chapter")) : found;
    $("#count").textContent = first
      ? "Browse all chapters"
      : show.length
        ? show.length + " result" + (show.length === 1 ? "" : "s")
        : "No matches. Try a place, an object or a study number.";
    for (const [tag, name, url] of show) {
      const a = document.createElement("a"),
        label = document.createElement("span");
      label.textContent = tag;
      a.href = url;
      a.append(label, name);
      results.append(a);
    }
    results.scrollTop = 0;
  }
  function openSearch() {
    find.value = "";
    search();
    finder.showModal();
    find.focus();
  }
  $(".search").onclick = openSearch;
  find.addEventListener("input", search);
  find.onkeydown = (e) => {
    const first = $("a", results);
    if (first && e.key === "Enter") {
      e.preventDefault();
      first.click();
    }
    if (first && e.key === "ArrowDown") {
      e.preventDefault();
      first.focus();
    }
  };
  results.onclick = () => finder.close();
  for (const dialog of all("dialog")) {
    $(".dismiss", dialog).onclick = () => dialog.close();
    dialog.addEventListener("click", (e) => {
      const rect = dialog.getBoundingClientRect();
      if (e.target === dialog && (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)) dialog.close();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") toggleNav(false);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && !$("dialog[open]")) {
      e.preventDefault();
      openSearch();
    }
  });
  for (const btn of all("[data-layout]"))
    btn.onclick = () => {
      for (const el of all("[data-layout]")) el.setAttribute("aria-pressed", String(btn === el));
      $(".cards").classList.toggle("list", btn.dataset.layout === "list");
    };
  const viewer = $("#viewer"),
    canvas = $(".canvas"),
    image = $("img", canvas);
  let scale = 1;
  function zoom(level) {
    const old = scale;
    scale = Math.max(1, Math.min(5, level));
    const x = canvas.scrollLeft + canvas.clientWidth / 2,
      y = canvas.scrollTop + canvas.clientHeight / 2;
    image.style.width = image.style.height = 100 * scale + "%";
    canvas.scrollLeft = (x * scale) / old - canvas.clientWidth / 2;
    canvas.scrollTop = (y * scale) / old - canvas.clientHeight / 2;
    canvas.style.cursor = scale === 5 ? "zoom-out" : "zoom-in";
    $("#smaller").disabled = scale === 1;
    $("#larger").disabled = scale === 5;
  }
  $("#smaller").onclick = () => zoom(scale - 1);
  $("#larger").onclick = () => zoom(scale + 1);
  canvas.onclick = () => zoom(scale === 5 ? 1 : scale + 1);
  $("#credit").onclick = () => viewer.close();
  for (const photo of all(".photo"))
    photo.onclick = () => {
      const name = photo.dataset.object;
      const reverse = photo.classList.contains("reverse");
      image.src = "media/" + (reverse ? "grain-other" : name) + ".webp";
      image.alt = reverse ? "Reverse of the grain account" : $("img", photo)?.alt || "Clay account with grain marks and round impressions";
      $("#viewtitle").textContent = photo.dataset.name + (reverse ? " · reverse" : "");
      $("#credit").href = "artifacts.html#" + name;
      viewer.showModal();
      zoom(1);
    };
  for (const btn of all(".turn"))
    btn.onclick = () => {
      const parent = btn.closest("figure,article"),
        photo = $(".photo", parent);
      const reverse = photo.classList.toggle("reverse");
      const src = "media/" + (reverse ? "grain-other" : "primary") + ".webp";
      btn.setAttribute("aria-pressed", String(reverse));
      $("span", btn).textContent = reverse ? "Show front" : "Show reverse";
      const face = $("#face", photo);
      if (face) {
        face.setAttribute("href", src);
        face.setAttribute("clip-path", reverse ? "url(#reverse)" : "url(#obverse)");
        $(".tablet", photo).setAttribute("aria-label", "The Met’s grain account, " + (reverse ? "reverse" : "front"));
      } else {
        const pic = $("img", photo);
        pic.src = src;
        pic.alt = reverse
          ? "Reverse of the account, with round impressions across the middle."
          : "Front of the grain account, with drawings of stalks.";
      }
    };
  if ($("#filter")) {
    const input = $("#query"),
      select = $("#filter"),
      rows = all(".records article");
    function filter() {
      let shown = 0;
      for (const row of rows) {
        row.hidden = (select.value && select.value !== row.dataset.ch) || !contains(input.value, row.textContent);
        if (!row.hidden) shown++;
      }
      $("#matches").textContent = shown === 0 ? "No matches. Try Reset." : shown === 1 ? "1 study" : shown + " studies";
    }
    function clear() {
      input.value = "";
      select.value = "";
      filter();
    }
    input.oninput = filter;
    select.onchange = filter;
    $("#clear").onclick = () => {
      clear();
      input.focus();
    };
    function reveal() {
      const row = document.getElementById(location.hash.slice(1));
      if (row && row.matches(".records article")) {
        clear();
        row.scrollIntoView({ block: "center" });
      }
    }
    window.addEventListener("hashchange", reveal);
    filter();
    reveal();
  }
  const bar = $(".progress");
  if (bar) {
    function progress() {
      bar.style.transform = "scaleX(" + Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)) + ")";
    }
    window.addEventListener("scroll", progress, { passive: true });
    progress();
  }
})();
