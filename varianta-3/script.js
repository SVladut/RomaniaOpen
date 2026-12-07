const toggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const languageButton = document.querySelector(".language-button");
const languageMenu = document.querySelector(".language-menu");
const languageCode = document.querySelector(".language-code");
const contactLink = document.querySelector(".button-whatsapp");

toggle?.addEventListener("click", () => {
  const isOpen = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("open", !isOpen);
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    toggle?.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
  });
});

const translations = {
  ro: {
    pageTitle:"SKIF Romania Open 2027 | Timișoara",
    description:"SKIF Romania Open 2027 — Three days. One Way. 2–4 aprilie, Timișoara.",
    navLabel:"Navigare principală",navProgram:"Program",navCategories:"Categorii",navFees:"Taxe",navLocation:"Locație",
    navCta:"Confirmă participarea",menuLabel:"Meniu",languageLabel:"Selectează limba",languageListLabel:"Selectează limba",
    dateCardLabel:"Datele principale ale evenimentului",locationImageLabel:"Timișoara și afișul SKIF Romania Open 2027",
    eyebrow:"Timișoara, România",heroTitleTop:"Three days.",heroTitleBottom:"One Way.",
    heroIntro:"Se reunesc generații, națiuni și tradiții într-o sărbătoare internațională a karate-ului Shotokan.",
    heroPrimary:"Descoperă evenimentul",heroPdf:"Deschide invitația PDF",april:"APRILIE",
    seminar:"Seminar",competition:"Competiție",seminarExam:"Seminar + examene",scrollLabel:"DERULEAZĂ PENTRU DETALII",
    aprilYear:"APRILIE 2027",internationalSeminar:"Seminar internațional",seminarExams:"Seminar & examene DAN",
    programKicker:"Trei zile de karate",programTitle:"Programul evenimentului",aprilShort:"APR",
    dayOne:"ZIUA I · SEMINAR",seminarTitle:"Shuseki Shihan Manabu Murakami",
    dayTwo:"ZIUA II · COMPETIȚIE",competitionText:"Toate categoriile de vârstă. Kihon, Kata, Kumite, Yakusoku și probe Open.",
    viewDisciplines:"Vezi disciplinele",dayThree:"ZIUA III · SEMINAR & EXAMEN",
    finalDayTitle:"Antrenament și promovări",photoSession:"Ședință foto",danExam:"Examen SKIF DAN",fromTime:"din 12:30",
    categoriesKicker:"Participare pentru toate vârstele",categoriesTitle:"Categorii & discipline",
    kids:"KIDS",kidsAge:"până la 7 ani",juniors:"CHILDREN / CADETS / JUNIORS",
    juniorsAge:"7 – 17 ani",seniors:"SENIORS",seniorsAge:"18 – 39 ani",masters:"MASTERS",mastersAge:"40+ ani",
    categoryNote:"Probe Open Kata și Open Kumite sunt disponibile pentru cadeți, juniori și seniori.",
    feesKicker:"Informații de participare",feesTitle:"Taxe & facilități",
    feesIntro:"Planifică participarea la competiție și seminarul internațional.",fullInvitation:"Vezi invitația integrală",
    firstEvent:"Primul eveniment individual",secondEvent:"Al doilea eveniment individual",thirdEvent:"Al treilea eveniment individual",
    teamEvents:"Kata / Kumite pe echipe",perMember:"per membru",yakusoku:"Yakusoku",perTeam:"per echipă",
    openEvents:"Open Kata / Open Kumite",perEvent:"per probă",seminarFees:"SEMINAR",
    oneSession:"o sesiune",bothSessions:"ambele sesiuni",party:"SAYONARA PARTY",
    partyNote:"per persoană · un bilet gratuit per țară",shirt:"TRICOU PERSONALIZAT",
    shirtNote:"precomandă până la 1 martie 2027",book:"CARTEA EVENIMENTULUI",
    servicesKicker:"O experiență fără griji",servicesTitle:"Transport & cazare",
    transportTitle:"Transport",transportText:"Transport gratuit pentru delegațiile internaționale, dacă este necesar, între cazare și locul competiției.",
    accommodationTitle:"Cazare",accommodationText:"Sprijin pentru rezervare și pachete speciale. Delegațiile cu peste cinci participanți beneficiază de o noapte gratuită cu mic dejun pentru șeful delegației și un arbitru internațional recunoscut SKIF Europe.",
    locationKicker:"Locația competiției",venueTitle:"Universitatea Politehnică Timișoara",openMaps:"Deschide în Google Maps",
    registrationKicker:"Înregistrare",registrationTitle:"Ne vedem la Timișoara.",
    registrationText:"Confirmă participarea prin WhatsApp până la 25 februarie 2027 pentru a primi linkul de înregistrare.",
    confirmWhatsApp:"Confirmă pe WhatsApp",contactMessage:"Bună! Dorim să confirmăm participarea la SKIF Romania Open 2027."
  },
  en: {
    pageTitle:"SKIF Romania Open 2027 | Timișoara",
    description:"SKIF Romania Open 2027 — Three days. One Way. 2–4 April, Timișoara.",
    navLabel:"Main navigation",navProgram:"Schedule",navCategories:"Categories",navFees:"Fees",navLocation:"Venue",
    navCta:"Confirm participation",menuLabel:"Menu",languageLabel:"Select language",languageListLabel:"Select language",
    dateCardLabel:"Main event dates",locationImageLabel:"Timișoara and the SKIF Romania Open 2027 poster",
    eyebrow:"Timișoara, Romania",heroTitleTop:"Three days.",heroTitleBottom:"One Way.",
    heroIntro:"Generations, nations and traditions unite in an international celebration of Shotokan karate.",
    heroPrimary:"Discover the event",heroPdf:"Open PDF invitation",april:"APRIL",
    seminar:"Seminar",competition:"Competition",seminarExam:"Seminar + exams",scrollLabel:"SCROLL FOR DETAILS",
    aprilYear:"APRIL 2027",internationalSeminar:"International seminar",seminarExams:"Seminar & DAN examinations",
    programKicker:"Three days of karate",programTitle:"Event schedule",aprilShort:"APR",
    dayOne:"DAY I · SEMINAR",seminarTitle:"Shuseki Shihan Manabu Murakami",
    dayTwo:"DAY II · COMPETITION",competitionText:"All age categories. Kihon, Kata, Kumite, Yakusoku and Open events.",
    viewDisciplines:"Explore disciplines",dayThree:"DAY III · SEMINAR & EXAM",
    finalDayTitle:"Training and grading",photoSession:"Photo session",danExam:"SKIF DAN examination",fromTime:"from 12:30",
    categoriesKicker:"Participation for every age",categoriesTitle:"Categories & disciplines",
    kids:"KIDS",kidsAge:"up to 7 years",juniors:"CHILDREN / CADETS / JUNIORS",
    juniorsAge:"7 – 17 years",seniors:"SENIORS",seniorsAge:"18 – 39 years",masters:"MASTERS",mastersAge:"40+ years",
    categoryNote:"Open Kata and Open Kumite are available for cadets, juniors and seniors.",
    feesKicker:"Participation information",feesTitle:"Fees & facilities",
    feesIntro:"Plan your participation in the competition and international seminar.",fullInvitation:"View the full invitation",
    firstEvent:"First individual event",secondEvent:"Second individual event",thirdEvent:"Third individual event",
    teamEvents:"Team Kata / Kumite",perMember:"per member",yakusoku:"Yakusoku",perTeam:"per team",
    openEvents:"Open Kata / Open Kumite",perEvent:"per event",seminarFees:"SEMINAR",
    oneSession:"one session",bothSessions:"both sessions",party:"SAYONARA PARTY",
    partyNote:"per person · one free ticket per country",shirt:"CUSTOM EVENT T-SHIRT",
    shirtNote:"pre-order until 1 March 2027",book:"EVENT BOOK",
    servicesKicker:"A worry-free experience",servicesTitle:"Transport & accommodation",
    transportTitle:"Transport",transportText:"Complimentary transport is available for international delegations, if needed, between accommodation and the competition venue.",
    accommodationTitle:"Accommodation",accommodationText:"Support with bookings and special packages. Delegations with more than five participants receive one complimentary night with breakfast for the Head of Delegation and one international referee recognised by SKIF Europe.",
    locationKicker:"Competition venue",venueTitle:"Politehnica University of Timișoara",openMaps:"Open in Google Maps",
    registrationKicker:"Registration",registrationTitle:"See you in Timișoara.",
    registrationText:"Confirm your participation via WhatsApp by 25 February 2027 to receive the registration link.",
    confirmWhatsApp:"Confirm on WhatsApp",contactMessage:"Hello! We would like to confirm our participation in SKIF Romania Open 2027."
  },
  hu: {
    pageTitle:"SKIF Romania Open 2027 | Temesvár",
    description:"SKIF Romania Open 2027 — Three days. One Way. Április 2–4., Temesvár.",
    navLabel:"Fő navigáció",navProgram:"Program",navCategories:"Kategóriák",navFees:"Díjak",navLocation:"Helyszín",
    navCta:"Részvétel megerősítése",menuLabel:"Menü",languageLabel:"Nyelv kiválasztása",languageListLabel:"Nyelv kiválasztása",
    dateCardLabel:"Az esemény fő dátumai",locationImageLabel:"Temesvár és a SKIF Romania Open 2027 plakátja",
    eyebrow:"Temesvár, Románia",heroTitleTop:"Three days.",heroTitleBottom:"One Way.",
    heroIntro:"Nemzedékek, nemzetek és hagyományok találkoznak a Shotokan karate nemzetközi ünnepén.",
    heroPrimary:"Ismerd meg az eseményt",heroPdf:"PDF-meghívó megnyitása",april:"ÁPRILIS",
    seminar:"Szeminárium",competition:"Verseny",seminarExam:"Szeminárium + vizsgák",scrollLabel:"GÖRGESS A RÉSZLETEKÉRT",
    aprilYear:"2027. ÁPRILIS",internationalSeminar:"Nemzetközi szeminárium",seminarExams:"Szeminárium és DAN-vizsgák",
    programKicker:"Három nap karate",programTitle:"Eseményprogram",aprilShort:"ÁPR",
    dayOne:"I. NAP · SZEMINÁRIUM",seminarTitle:"Shuseki Shihan Manabu Murakami",
    dayTwo:"II. NAP · VERSENY",competitionText:"Minden korosztály. Kihon, Kata, Kumite, Yakusoku és Open versenyszámok.",
    viewDisciplines:"Versenyszámok",dayThree:"III. NAP · SZEMINÁRIUM ÉS VIZSGA",
    finalDayTitle:"Edzés és fokozatvizsga",photoSession:"Csoportfotózás",danExam:"SKIF DAN-vizsga",fromTime:"12:30-tól",
    categoriesKicker:"Részvétel minden korosztálynak",categoriesTitle:"Kategóriák és versenyszámok",
    kids:"KIDS",kidsAge:"7 éves korig",juniors:"GYEREKEK / CADET / JUNIOR",
    juniorsAge:"7–17 éves",seniors:"FELNŐTTEK",seniorsAge:"18–39 éves",masters:"MASTERS",mastersAge:"40+ éves",
    categoryNote:"Open Kata és Open Kumite a kadet, junior és felnőtt kategóriákban érhető el.",
    feesKicker:"Részvételi információk",feesTitle:"Díjak és lehetőségek",
    feesIntro:"Tervezd meg részvételedet a versenyen és a nemzetközi szemináriumon.",fullInvitation:"Teljes meghívó megtekintése",
    firstEvent:"Első egyéni versenyszám",secondEvent:"Második egyéni versenyszám",thirdEvent:"Harmadik egyéni versenyszám",
    teamEvents:"Csapat Kata / Kumite",perMember:"tagonként",yakusoku:"Yakusoku",perTeam:"csapatonként",
    openEvents:"Open Kata / Open Kumite",perEvent:"versenyszámonként",seminarFees:"SZEMINÁRIUM",
    oneSession:"egy foglalkozás",bothSessions:"mindkét foglalkozás",party:"SAYONARA PARTY",
    partyNote:"személyenként · országonként egy ingyenes jegy",shirt:"EGYEDI ESEMÉNYPÓLÓ",
    shirtNote:"előrendelés 2027. március 1-jéig",book:"ESEMÉNYKÖNYV",
    servicesKicker:"Gondtalan élmény",servicesTitle:"Közlekedés és szállás",
    transportTitle:"Közlekedés",transportText:"Szükség esetén ingyenes transzfert biztosítunk a nemzetközi küldöttségek szállása és a versenyhelyszín között.",
    accommodationTitle:"Szállás",accommodationText:"Segítünk a foglalásban és különleges csomagokat kínálunk. Az ötnél több résztvevős küldöttségek vezetője és egy SKIF Europe által elismert nemzetközi bíró egy ingyenes éjszakát kap reggelivel.",
    locationKicker:"A verseny helyszíne",venueTitle:"Temesvári Politechnikai Egyetem",openMaps:"Megnyitás a Google Térképen",
    registrationKicker:"Regisztráció",registrationTitle:"Találkozzunk Temesváron.",
    registrationText:"A regisztrációs link megkapásához erősítsd meg részvételed WhatsAppon 2027. február 25-ig.",
    confirmWhatsApp:"Megerősítés WhatsAppon",contactMessage:"Üdvözlöm! Szeretnénk megerősíteni részvételünket a SKIF Romania Open 2027 versenyen."
  },
  sl: {
    pageTitle:"SKIF Romania Open 2027 | Temišvar",
    description:"SKIF Romania Open 2027 — Three days. One Way. 2.–4. april, Temišvar.",
    navLabel:"Glavna navigacija",navProgram:"Program",navCategories:"Kategorije",navFees:"Prijavnine",navLocation:"Lokacija",
    navCta:"Potrdite udeležbo",menuLabel:"Meni",languageLabel:"Izberite jezik",languageListLabel:"Izberite jezik",
    dateCardLabel:"Glavni datumi dogodka",locationImageLabel:"Temišvar in plakat SKIF Romania Open 2027",
    eyebrow:"Temišvar, Romunija",heroTitleTop:"Three days.",heroTitleBottom:"One Way.",
    heroIntro:"Generacije, narodi in tradicije se združijo na mednarodnem prazniku karateja Shotokan.",
    heroPrimary:"Odkrijte dogodek",heroPdf:"Odpri povabilo PDF",april:"APRIL",
    seminar:"Seminar",competition:"Tekmovanje",seminarExam:"Seminar + izpiti",scrollLabel:"POMAKNITE SE ZA PODROBNOSTI",
    aprilYear:"APRIL 2027",internationalSeminar:"Mednarodni seminar",seminarExams:"Seminar in izpiti DAN",
    programKicker:"Trije dnevi karateja",programTitle:"Program dogodka",aprilShort:"APR",
    dayOne:"1. DAN · SEMINAR",seminarTitle:"Shuseki Shihan Manabu Murakami",
    dayTwo:"2. DAN · TEKMOVANJE",competitionText:"Vse starostne kategorije. Kihon, Kata, Kumite, Yakusoku in odprte discipline.",
    viewDisciplines:"Oglejte si discipline",dayThree:"3. DAN · SEMINAR IN IZPIT",
    finalDayTitle:"Vadba in napredovanje",photoSession:"Skupinsko fotografiranje",danExam:"Izpit SKIF DAN",fromTime:"od 12.30",
    categoriesKicker:"Sodelovanje za vse starosti",categoriesTitle:"Kategorije in discipline",
    kids:"OTROCI",kidsAge:"do 7 let",juniors:"OTROCI / KADETI / JUNIORJI",
    juniorsAge:"7–17 let",seniors:"ODRASLI",seniorsAge:"18–39 let",masters:"MAJSTRI",mastersAge:"40+ let",
    categoryNote:"Odprti disciplini Kata in Kumite sta na voljo za kadete, mladince in člane.",
    feesKicker:"Informacije o udeležbi",feesTitle:"Prijavnine in ugodnosti",
    feesIntro:"Načrtujte udeležbo na tekmovanju in mednarodnem seminarju.",fullInvitation:"Oglejte si celotno povabilo",
    firstEvent:"Prvi posamezni dogodek",secondEvent:"Drugi posamezni dogodek",thirdEvent:"Tretji posamezni dogodek",
    teamEvents:"Ekipni Kata / Kumite",perMember:"na člana",yakusoku:"Yakusoku",perTeam:"na ekipo",
    openEvents:"Open Kata / Open Kumite",perEvent:"na disciplino",seminarFees:"SEMINAR",
    oneSession:"ena seja",bothSessions:"obe seji",party:"SAYONARA ZABAVA",
    partyNote:"na osebo · ena brezplačna vstopnica na državo",shirt:"MAJICA DOGODKA PO MERI",
    shirtNote:"prednaročilo do 1. marca 2027",book:"KNJIGA DOGODKA",
    servicesKicker:"Brezskrbna izkušnja",servicesTitle:"Prevoz in namestitev",
    transportTitle:"Prevoz",transportText:"Po potrebi je za mednarodne delegacije na voljo brezplačen prevoz med nastanitvijo in prizoriščem tekmovanja.",
    accommodationTitle:"Namestitev",accommodationText:"Pomagamo pri rezervacijah in posebnih paketih. Delegacije z več kot petimi udeleženci prejmejo brezplačno nočitev z zajtrkom za vodjo delegacije in mednarodnega sodnika, priznanega s strani SKIF Europe.",
    locationKicker:"Lokacija tekmovanja",venueTitle:"Politehniška univerza v Timișoari",openMaps:"Odpri v Google Zemljevidih",
    registrationKicker:"Registracija",registrationTitle:"Se vidimo v Temišvarju.",
    registrationText:"Za povezavo do spletne registracije potrdite udeležbo prek WhatsAppa do 25. februarja 2027.",
    confirmWhatsApp:"Potrdite prek WhatsAppa",contactMessage:"Pozdravljeni! Želimo potrditi udeležbo na tekmovanju SKIF Romania Open 2027."
  },
  sk: {
    pageTitle:"SKIF Romania Open 2027 | Timișoara",
    description:"SKIF Romania Open 2027 — Three days. One Way. 2.–4. apríla, Timișoara.",
    navLabel:"Hlavná navigácia",navProgram:"Program",navCategories:"Kategórie",navFees:"Poplatky",navLocation:"Miesto",
    navCta:"Potvrdiť účasť",menuLabel:"Menu",languageLabel:"Vyberte jazyk",languageListLabel:"Vyberte jazyk",
    dateCardLabel:"Hlavné dátumy podujatia",locationImageLabel:"Timișoara a plagát SKIF Romania Open 2027",
    eyebrow:"Timișoara, Rumunsko",heroTitleTop:"Three days.",heroTitleBottom:"One Way.",
    heroIntro:"Generácie, národy a tradície sa stretávajú na medzinárodnej oslave karate Shotokan.",
    heroPrimary:"Objavte podujatie",heroPdf:"Otvoriť pozvánku PDF",april:"APRÍL",
    seminar:"Seminár",competition:"Súťaž",seminarExam:"Seminár + skúšky",scrollLabel:"POSUŇTE SA PRE PODROBNOSTI",
    aprilYear:"APRÍL 2027",internationalSeminar:"Medzinárodný seminár",seminarExams:"Seminár a skúšky DAN",
    programKicker:"Tri dni karate",programTitle:"Program podujatia",aprilShort:"APR",
    dayOne:"1. DEŇ · SEMINÁR",seminarTitle:"Shuseki Shihan Manabu Murakami",
    dayTwo:"2. DEŇ · SÚŤAŽ",competitionText:"Všetky vekové kategórie. Kihon, Kata, Kumite, Yakusoku a otvorené disciplíny.",
    viewDisciplines:"Zobraziť disciplíny",dayThree:"3. DEŇ · SEMINÁR A SKÚŠKA",
    finalDayTitle:"Tréning a skúšky",photoSession:"Spoločné fotografovanie",danExam:"Skúška SKIF DAN",fromTime:"od 12:30",
    categoriesKicker:"Účasť pre všetky vekové kategórie",categoriesTitle:"Kategórie a disciplíny",
    kids:"DETI",kidsAge:"do 7 rokov",juniors:"DETI / KADETI / JUNIORI",
    juniorsAge:"7–17 rokov",seniors:"SENIORI",seniorsAge:"18–39 rokov",masters:"MAJSTRI",mastersAge:"40+ rokov",
    categoryNote:"Open Kata a Open Kumite sú dostupné pre kadetov, juniorov a seniorov.",
    feesKicker:"Informácie o účasti",feesTitle:"Poplatky a výhody",
    feesIntro:"Naplánujte si účasť na súťaži a medzinárodnom seminári.",fullInvitation:"Zobraziť celú pozvánku",
    firstEvent:"Prvá individuálna disciplína",secondEvent:"Druhá individuálna disciplína",thirdEvent:"Tretia individuálna disciplína",
    teamEvents:"Tímová Kata / Kumite",perMember:"na člena",yakusoku:"Yakusoku",perTeam:"za tím",
    openEvents:"Open Kata / Open Kumite",perEvent:"za disciplínu",seminarFees:"SEMINÁR",
    oneSession:"jedno stretnutie",bothSessions:"obe stretnutia",party:"SAYONARA PARTY",
    partyNote:"na osobu · jeden lístok zdarma za krajinu",shirt:"TRIČKO NA MIERU",
    shirtNote:"predobjednávka do 1. marca 2027",book:"KNIHA PODUJATIA",
    servicesKicker:"Bezstarostný zážitok",servicesTitle:"Doprava a ubytovanie",
    transportTitle:"Doprava",transportText:"V prípade potreby je pre medzinárodné delegácie k dispozícii bezplatná doprava medzi ubytovaním a miestom súťaže.",
    accommodationTitle:"Ubytovanie",accommodationText:"Pomôžeme s rezerváciou a zabezpečíme špeciálne balíky. Delegácie s viac ako piatimi účastníkmi získajú jednu noc s raňajkami zdarma pre vedúceho delegácie a medzinárodného rozhodcu uznaného SKIF Europe.",
    locationKicker:"Miesto súťaže",venueTitle:"Polytechnická univerzita Timișoara",openMaps:"Otvoriť v Google Maps",
    registrationKicker:"Registrácia",registrationTitle:"Vidíme sa v Timișoare.",
    registrationText:"Účasť potvrďte cez WhatsApp do 25. februára 2027 a získajte odkaz na online registráciu.",
    confirmWhatsApp:"Potvrdiť cez WhatsApp",contactMessage:"Dobrý deň! Chceme potvrdiť našu účasť na SKIF Romania Open 2027."
  },
  de: {
    pageTitle:"SKIF Romania Open 2027 | Timișoara",
    description:"SKIF Romania Open 2027 — Three days. One Way. 2.–4. April, Timișoara.",
    navLabel:"Hauptnavigation",navProgram:"Programm",navCategories:"Kategorien",navFees:"Gebühren",navLocation:"Austragungsort",
    navCta:"Teilnahme bestätigen",menuLabel:"Menü",languageLabel:"Sprache auswählen",languageListLabel:"Sprache auswählen",
    dateCardLabel:"Die wichtigsten Veranstaltungsdaten",locationImageLabel:"Timișoara und das Plakat des SKIF Romania Open 2027",
    eyebrow:"Timișoara, Rumänien",heroTitleTop:"Three days.",heroTitleBottom:"One Way.",
    heroIntro:"Generationen, Nationen und Traditionen vereinen sich zu einem internationalen Fest des Shotokan-Karate.",
    heroPrimary:"Veranstaltung entdecken",heroPdf:"PDF-Einladung öffnen",april:"APRIL",
    seminar:"Seminar",competition:"Wettkampf",seminarExam:"Seminar + Prüfungen",scrollLabel:"WEITERSCROLLEN FÜR DETAILS",
    aprilYear:"APRIL 2027",internationalSeminar:"Internationales Seminar",seminarExams:"Seminar & DAN-Prüfungen",
    programKicker:"Drei Tage Karate",programTitle:"Programm",aprilShort:"APR",
    dayOne:"TAG I · SEMINAR",seminarTitle:"Shuseki Shihan Manabu Murakami",
    dayTwo:"TAG II · WETTKAMPF",competitionText:"Alle Altersklassen. Kihon, Kata, Kumite, Yakusoku und Open-Wettbewerbe.",
    viewDisciplines:"Disziplinen entdecken",dayThree:"TAG III · SEMINAR & PRÜFUNG",
    finalDayTitle:"Training und Prüfungen",photoSession:"Gruppenfoto",danExam:"SKIF-DAN-Prüfung",fromTime:"ab 12:30",
    categoriesKicker:"Teilnahme für jedes Alter",categoriesTitle:"Kategorien & Disziplinen",
    kids:"KINDER",kidsAge:"bis 7 Jahre",juniors:"KINDER / KADETTEN / JUNIOREN",
    juniorsAge:"7–17 Jahre",seniors:"SENIOREN",seniorsAge:"18–39 Jahre",masters:"MASTERS",mastersAge:"40+ Jahre",
    categoryNote:"Open Kata und Open Kumite werden für Kadetten, Junioren und Senioren angeboten.",
    feesKicker:"Teilnahmeinformationen",feesTitle:"Gebühren & Leistungen",
    feesIntro:"Planen Sie Ihre Teilnahme am Wettkampf und am internationalen Seminar.",fullInvitation:"Gesamte Einladung ansehen",
    firstEvent:"Erste Einzelwertung",secondEvent:"Zweite Einzelwertung",thirdEvent:"Dritte Einzelwertung",
    teamEvents:"Team Kata / Kumite",perMember:"pro Mitglied",yakusoku:"Yakusoku",perTeam:"pro Team",
    openEvents:"Open Kata / Open Kumite",perEvent:"pro Wettbewerb",seminarFees:"SEMINAR",
    oneSession:"eine Sitzung",bothSessions:"beide Sitzungen",party:"SAYONARA PARTY",
    partyNote:"pro Person · ein freies Ticket pro Land",shirt:"PERSONALISIERTES EVENT-T-SHIRT",
    shirtNote:"Vorbestellung bis 1. März 2027",book:"EVENTBUCH",
    servicesKicker:"Ein rundum angenehmes Erlebnis",servicesTitle:"Transport & Unterkunft",
    transportTitle:"Transport",transportText:"Für internationale Delegationen wird bei Bedarf ein kostenloser Transfer zwischen Unterkunft und Wettkampfstätte angeboten.",
    accommodationTitle:"Unterkunft",accommodationText:"Wir unterstützen bei Buchungen und vermitteln Sonderpakete. Delegationen mit mehr als fünf Teilnehmenden erhalten eine kostenlose Übernachtung mit Frühstück für den Delegationsleiter und einen von SKIF Europe anerkannten internationalen Kampfrichter.",
    locationKicker:"Wettkampfort",venueTitle:"Polytechnische Universität Timișoara",openMaps:"In Google Maps öffnen",
    registrationKicker:"Anmeldung",registrationTitle:"Wir sehen uns in Timișoara.",
    registrationText:"Bestätigen Sie Ihre Teilnahme bis zum 25. Februar 2027 per WhatsApp, um den Link zur Online-Anmeldung zu erhalten.",
    confirmWhatsApp:"Über WhatsApp bestätigen",contactMessage:"Guten Tag! Wir möchten unsere Teilnahme am SKIF Romania Open 2027 bestätigen."
  },
  fr: {
    pageTitle:"SKIF Romania Open 2027 | Timișoara",
    description:"SKIF Romania Open 2027 — Three days. One Way. Du 2 au 4 avril, Timișoara.",
    navLabel:"Navigation principale",navProgram:"Programme",navCategories:"Catégories",navFees:"Tarifs",navLocation:"Lieu",
    navCta:"Confirmer la participation",menuLabel:"Menu",languageLabel:"Choisir la langue",languageListLabel:"Choisir la langue",
    dateCardLabel:"Dates principales de l’événement",locationImageLabel:"Timișoara et l’affiche du SKIF Romania Open 2027",
    eyebrow:"Timișoara, Roumanie",heroTitleTop:"Three days.",heroTitleBottom:"One Way.",
    heroIntro:"Générations, nations et traditions se réunissent pour célébrer le karaté Shotokan à l’international.",
    heroPrimary:"Découvrir l’événement",heroPdf:"Ouvrir l’invitation PDF",april:"AVRIL",
    seminar:"Séminaire",competition:"Compétition",seminarExam:"Séminaire + examens",scrollLabel:"DÉFILER POUR LES DÉTAILS",
    aprilYear:"AVRIL 2027",internationalSeminar:"Séminaire international",seminarExams:"Séminaire & examens DAN",
    programKicker:"Trois jours de karaté",programTitle:"Programme de l’événement",aprilShort:"AVR",
    dayOne:"JOUR I · SÉMINAIRE",seminarTitle:"Shuseki Shihan Manabu Murakami",
    dayTwo:"JOUR II · COMPÉTITION",competitionText:"Toutes les catégories d’âge. Kihon, Kata, Kumite, Yakusoku et épreuves Open.",
    viewDisciplines:"Voir les disciplines",dayThree:"JOUR III · SÉMINAIRE & EXAMEN",
    finalDayTitle:"Entraînement et examens",photoSession:"Photo de groupe",danExam:"Examen SKIF DAN",fromTime:"à partir de 12 h 30",
    categoriesKicker:"Participation à tout âge",categoriesTitle:"Catégories & disciplines",
    kids:"ENFANTS",kidsAge:"jusqu’à 7 ans",juniors:"ENFANTS / CADETS / JUNIORS",
    juniorsAge:"7 – 17 ans",seniors:"SENIORS",seniorsAge:"18 – 39 ans",masters:"MAÎTRES",mastersAge:"40 ans et plus",
    categoryNote:"Les épreuves Open Kata et Open Kumite sont ouvertes aux cadets, juniors et seniors.",
    feesKicker:"Informations de participation",feesTitle:"Tarifs & prestations",
    feesIntro:"Planifiez votre participation à la compétition et au séminaire international.",fullInvitation:"Voir l’invitation complète",
    firstEvent:"Première épreuve individuelle",secondEvent:"Deuxième épreuve individuelle",thirdEvent:"Troisième épreuve individuelle",
    teamEvents:"Équipe Kata / Kumite",perMember:"par membre",yakusoku:"Yakusoku",perTeam:"par équipe",
    openEvents:"Open Kata / Open Kumite",perEvent:"par épreuve",seminarFees:"SÉMINAIRE",
    oneSession:"une séance",bothSessions:"les deux séances",party:"SAYONARA PARTY",
    partyNote:"par personne · un billet gratuit par pays",shirt:"TEE-SHIRT PERSONNALISÉ",
    shirtNote:"précommande jusqu’au 1er mars 2027",book:"LIVRE DE L’ÉVÉNEMENT",
    servicesKicker:"Un séjour sans souci",servicesTitle:"Transport & hébergement",
    transportTitle:"Transport",transportText:"Un transport gratuit est disponible pour les délégations internationales, si nécessaire, entre l’hébergement et le lieu de compétition.",
    accommodationTitle:"Hébergement",accommodationText:"Nous aidons à réserver et proposons des forfaits spéciaux. Les délégations de plus de cinq participants bénéficient d’une nuit gratuite avec petit-déjeuner pour le chef de délégation et un arbitre international reconnu par SKIF Europe.",
    locationKicker:"Lieu de la compétition",venueTitle:"Université Polytechnique de Timișoara",openMaps:"Ouvrir dans Google Maps",
    registrationKicker:"Inscription",registrationTitle:"Rendez-vous à Timișoara.",
    registrationText:"Confirmez votre participation sur WhatsApp avant le 25 février 2027 pour recevoir le lien d’inscription en ligne.",
    confirmWhatsApp:"Confirmer sur WhatsApp",contactMessage:"Bonjour ! Nous souhaitons confirmer notre participation au SKIF Romania Open 2027."
  }
};

function setLanguage(lang) {
  const dictionary = translations[lang] || translations.ro;
  document.documentElement.lang = lang;
  document.title = dictionary.pageTitle;
  document.querySelector('meta[name="description"]').content = dictionary.description;
  languageCode.textContent = lang.toUpperCase();

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const translation = dictionary[element.dataset.i18n];
    if (translation) element.textContent = translation;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const translation = dictionary[element.dataset.i18nAria];
    if (translation) element.setAttribute("aria-label", translation);
  });
  document.querySelectorAll("[data-lang]").forEach((option) => {
    option.setAttribute("aria-selected", String(option.dataset.lang === lang));
  });
  if (contactLink) {
    contactLink.href = `https://wa.me/40722998322?text=${encodeURIComponent(dictionary.contactMessage)}`;
  }
  try { localStorage.setItem("skif-language", lang); } catch (_) {}
}

languageButton?.addEventListener("click", () => {
  const isOpen = languageButton.getAttribute("aria-expanded") === "true";
  languageButton.setAttribute("aria-expanded", String(!isOpen));
  languageMenu.classList.toggle("open", !isOpen);
});

document.querySelectorAll("[data-lang]").forEach((option) => {
  option.addEventListener("click", () => {
    setLanguage(option.dataset.lang);
    languageButton.setAttribute("aria-expanded", "false");
    languageMenu.classList.remove("open");
  });
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".language-switcher")) {
    languageButton?.setAttribute("aria-expanded", "false");
    languageMenu?.classList.remove("open");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    languageButton?.setAttribute("aria-expanded", "false");
    languageMenu?.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
    navLinks?.classList.remove("open");
  }
});

let selectedLanguage = "ro";
try { selectedLanguage = localStorage.getItem("skif-language") || "ro"; } catch (_) {}
setLanguage(translations[selectedLanguage] ? selectedLanguage : "ro");
