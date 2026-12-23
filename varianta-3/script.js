const toggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const languageButton = document.querySelector(".language-button");
const languageMenu = document.querySelector(".language-menu");
const languageCode = document.querySelector(".language-code");
const languageFlag = languageButton.querySelector(".language-flag");
const languageOptions = [...languageMenu.querySelectorAll("[data-lang]")];
const contactLinks = document.querySelectorAll("[data-contact]");
const stayMap = document.querySelector(".stay-map iframe");
const expandStayListOnLoad = !window.matchMedia("(max-width: 680px), (hover: none) and (pointer: coarse)").matches;
const stayRates = document.querySelectorAll(".offer-card dd data");
const ronPerEuro = 5.3490; // ECB reference rate, 2026-12-22
const clockTime = document.querySelector(".countdown time");
const seminarStart = new Date(clockTime.dateTime);
const clockLabel = document.getElementById("clock-label");
const clockValues = document.querySelector(".countdown-values");
const clockDigits = clockValues.querySelectorAll("[data-unit]");
const soundToggle = document.querySelector(".sound-toggle");
const pageAudio = document.getElementById("page-audio");

toggle?.addEventListener("click", () => {
  const isOpen = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("open", !isOpen);
});

function closeNavigation() {
  toggle.setAttribute("aria-expanded", "false");
  navLinks.classList.remove("open");
}

function closeLanguageMenu() {
  languageButton.setAttribute("aria-expanded", "false");
  languageMenu.classList.remove("open");
}

navLinks?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNavigation));

const translations = {
  ...additionalTranslations,
  ro: {
    pageTitle:"SKIF Romania Open 2027 | Timișoara",
    description:"SKIF Romania Open 2027 — Three days. One Way. 2–4 aprilie, Timișoara.",
    navLabel:"Navigare principală",navProgram:"Program",navCategories:"Categorii",navFees:"Taxe",navLocation:"Locații",
    navCta:"Confirmă participarea",menuLabel:"Meniu",languageLabel:"Selectează limba",languageListLabel:"Selectează limba",
    locationImageLabel:"Baza sportivă nr. 4 a Universității Politehnica Timișoara",
    eyebrow:"Timișoara, România",heroTitleTop:"Three days.",heroTitleBottom:"One Way.",
    heroIntro:"Se reunesc generații, națiuni și tradiții într-o sărbătoare internațională a karate-ului Shotokan.",
    heroPartnerRole:"Partener principal și coorganizator al evenimentului",
    soundLabel:"Sunet",
    heroPrimary:"Descoperă evenimentul",heroPdf:"Deschide invitația PDF",april:"APRILIE",
    untilSeminar:"Până la primul seminar",firstSeminar:"Primul seminar",days:"Zile",hours:"Ore",minutes:"Minute",seconds:"Secunde",
    aprilYear:"APRILIE 2027",internationalSeminar:"Seminar internațional",seminarExams:"Seminar & examene DAN",
    programKicker:"Trei zile de karate",programTitle:"Programul evenimentului",aprilShort:"APR",
    dayOne:"ZIUA I · SEMINAR",seminarTitle:"Shuseki Shihan Manabu Murakami",
    dayTwo:"ZIUA II · COMPETIȚIE",competitionText:"Toate categoriile de vârstă. Kihon, Kata, Kumite, Yakusoku și probe Open.",
    viewDisciplines:"Vezi disciplinele",dayThree:"ZIUA III · SEMINAR & EXAMEN",
    finalDayTitle:"Antrenament și examen",photoSession:"Ședință foto",danExam:"Examen SKIF DAN",fromTime:"din 12:30",
    categoriesKicker:"Participare pentru toate vârstele",categoriesTitle:"Categorii & discipline",
    kids:"KIDS",kidsAge:"până la 7 ani",juniors:"CHILDREN / CADETS / JUNIORS",
    juniorsAge:"7 – 17 ani",seniors:"SENIORS",seniorsAge:"18 – 39 ani",masters:"MASTERS",mastersAge:"40+ ani",
    categoryNote:"Probe Open Kata și Open Kumite sunt disponibile pentru cadeți, juniori și seniori.",
    feesKicker:"Informații de participare",feesTitle:"Taxe & facilități",
    competitionFees:"Taxe de competiție",seminarExtras:"Seminar și opțiuni",
    feesIntro:"Planifică participarea la competiție și seminarul internațional.",fullInvitation:"Vezi invitația integrală",
    firstEvent:"Prima probă individuală",secondEvent:"A doua probă individuală",
    teamEvents:"Kata / Kumite pe echipe",perMember:"per membru",yakusoku:"Yakusoku",perTeam:"per echipă",
    openEvents:"Open Kata / Open Kumite",perEvent:"per probă",seminarFees:"SEMINAR",
    oneSession:"o sesiune",bothSessions:"ambele sesiuni",party:"SAYONARA PARTY",
    partyNote:"per persoană · un bilet gratuit per țară",shirt:"TRICOU PERSONALIZAT",
    shirtNote:"precomandă până la 1 martie 2027",book:"CARTEA EVENIMENTULUI",
    servicesTitle:"Cazare & transport",
    transportTitle:"Transport",transportText:"Transport gratuit pentru delegațiile internaționale, dacă este necesar, între cazare și locul competiției.",
    accommodationTitle:"Sprijin pentru delegații",accommodationText:"Sprijin pentru rezervare și pachete speciale. Delegațiile cu peste cinci participanți beneficiază de o noapte gratuită cu mic dejun pentru șeful delegației și un arbitru internațional recunoscut SKIF Europe.",
    locationKicker:"Locația competiției",venueTitle:"Universitatea Politehnică Timișoara",openMaps:"Deschide în Google Maps",
    seminarVenueLink:"Stagiu tehnic · Giroc",seminarVenueKicker:"Stagiu tehnic cu Manabu Murakami",seminarVenueHall:"Sala de sport · Giroc",
    registrationKicker:"Înregistrare",registrationTitle:"Ne vedem la Timișoara.",
    registrationText:"Confirmă participarea prin WhatsApp până la 25 februarie 2027 pentru a primi linkul de înregistrare.",
    confirmWhatsApp:"Confirmă pe WhatsApp",contactMessage:"Bună! Dorim să confirmăm participarea la SKIF Romania Open 2027.",
    skipLink:"Sari la conținut",
    navAccommodation:"Cazare",
    individualLimit:"Maximum două probe individuale per sportiv.",
    offersTitle:"Oferte speciale negociate de organizatori",
    offerRatesNote:"Organizatorii confirmă disponibilitatea, moneda și condițiile fiecărui tarif.",
    askAccommodation:"Întreabă pe WhatsApp",
    hotel:"Hotel",
    guesthouse:"Pensiune",
    villa:"Vilă",
    places:"locuri",
    bedBreakfast:"Cazare cu mic dejun",
    fullBoard:"Pensiune completă",
    singleRoom:"Cameră single",
    doubleRoom:"Cameră dublă",
    tripleRoom:"Cameră triplă",
    rateOnRequest:"Tarif la cerere",
    offerTerms:"Condițiile ofertelor",
    offerTermStaff:"Același tarif se aplică atât copiilor, cât și adulților din staff.",
    offerTermRooms:"Tariful este independent de tipul camerei (dublă sau apartament).",
    offerTermMenus:"Meniurile vor fi stabilite în prealabil împreună cu reprezentanții clubului.",
    offerTermStay:"Cazarea și mesele se oferă pe întreaga perioadă a șederii, conform programului stabilit.",
    staySearchTitle:"Cazări în apropierea sălii",
    staySearchIntro:"Compară pe hartă opțiunile disponibile pentru weekendul 2–4 aprilie 2027.",
    stayMapTitle:"Harta cazărilor din Timișoara",
    accommodationMessage:"Bună ziua! Aș dori detalii despre ofertele de cazare pentru SKIF Romania Open 2027.",
  },
  en: {
    pageTitle:"SKIF Romania Open 2027 | Timișoara",
    description:"SKIF Romania Open 2027 — Three days. One Way. 2–4 April, Timișoara.",
    navLabel:"Main navigation",navProgram:"Schedule",navCategories:"Categories",navFees:"Fees",navLocation:"Venues",
    navCta:"Confirm participation",menuLabel:"Menu",languageLabel:"Select language",languageListLabel:"Select language",
    locationImageLabel:"Politehnica University Timișoara Sports Base No. 4",
    eyebrow:"Timișoara, Romania",heroTitleTop:"Three days.",heroTitleBottom:"One Way.",
    heroIntro:"Generations, nations and traditions unite in an international celebration of Shotokan karate.",
    heroPartnerRole:"Main partner and co-organizer of the event",
    soundLabel:"Sound",
    heroPrimary:"Discover the event",heroPdf:"Open PDF invitation",april:"APRIL",
    untilSeminar:"Until the first seminar",firstSeminar:"First seminar",days:"Days",hours:"Hours",minutes:"Minutes",seconds:"Seconds",
    aprilYear:"APRIL 2027",internationalSeminar:"International seminar",seminarExams:"Seminar & DAN examinations",
    programKicker:"Three days of karate",programTitle:"Event schedule",aprilShort:"APR",
    dayOne:"DAY I · SEMINAR",seminarTitle:"Shuseki Shihan Manabu Murakami",
    dayTwo:"DAY II · COMPETITION",competitionText:"All age categories. Kihon, Kata, Kumite, Yakusoku and Open events.",
    viewDisciplines:"Explore disciplines",dayThree:"DAY III · SEMINAR & EXAM",
    finalDayTitle:"Training and examination",photoSession:"Photo session",danExam:"SKIF DAN examination",fromTime:"from 12:30",
    categoriesKicker:"Participation for every age",categoriesTitle:"Categories & disciplines",
    kids:"KIDS",kidsAge:"up to 7 years",juniors:"CHILDREN / CADETS / JUNIORS",
    juniorsAge:"7 – 17 years",seniors:"SENIORS",seniorsAge:"18 – 39 years",masters:"MASTERS",mastersAge:"40+ years",
    categoryNote:"Open Kata and Open Kumite are available for cadets, juniors and seniors.",
    feesKicker:"Participation information",feesTitle:"Fees & facilities",
    competitionFees:"Competition fees",seminarExtras:"Seminar & extras",
    feesIntro:"Plan your participation in the competition and international seminar.",fullInvitation:"View the full invitation",
    firstEvent:"First individual discipline",secondEvent:"Second individual discipline",
    teamEvents:"Team Kata / Kumite",perMember:"per member",yakusoku:"Yakusoku",perTeam:"per team",
    openEvents:"Open Kata / Open Kumite",perEvent:"per event",seminarFees:"SEMINAR",
    oneSession:"one session",bothSessions:"both sessions",party:"SAYONARA PARTY",
    partyNote:"per person · one free ticket per country",shirt:"CUSTOM EVENT T-SHIRT",
    shirtNote:"pre-order until 1 March 2027",book:"EVENT BOOK",
    servicesTitle:"Accommodation & transport",
    transportTitle:"Transport",transportText:"Complimentary transport is available for international delegations, if needed, between accommodation and the competition venue.",
    accommodationTitle:"Delegation support",accommodationText:"Support with bookings and special packages. Delegations with more than five participants receive one complimentary night with breakfast for the Head of Delegation and one international referee recognised by SKIF Europe.",
    locationKicker:"Competition venue",venueTitle:"Politehnica University of Timișoara",openMaps:"Open in Google Maps",
    seminarVenueLink:"Technical seminar · Giroc",seminarVenueKicker:"Technical seminar with Manabu Murakami",seminarVenueHall:"Sports hall · Giroc",
    registrationKicker:"Registration",registrationTitle:"See you in Timișoara.",
    registrationText:"Confirm your participation via WhatsApp by 25 February 2027 to receive the registration link.",
    confirmWhatsApp:"Confirm on WhatsApp",contactMessage:"Hello! We would like to confirm our participation in SKIF Romania Open 2027.",
    skipLink:"Skip to content",
    navAccommodation:"Accommodation",
    individualLimit:"A maximum of two individual disciplines per athlete.",
    offersTitle:"Special rates arranged by the organisers",
    offerRatesNote:"The organisers will confirm availability, currency and rate terms.",
    askAccommodation:"Ask on WhatsApp",
    hotel:"Hotel",
    guesthouse:"Guesthouse",
    villa:"Villa",
    places:"places",
    bedBreakfast:"Bed and breakfast",
    fullBoard:"Full board",
    singleRoom:"Single room",
    doubleRoom:"Double room",
    tripleRoom:"Triple room",
    rateOnRequest:"Rate on request",
    offerTerms:"Offer terms",
    offerTermStaff:"The same rate applies to children and adult staff members.",
    offerTermRooms:"The rate is the same for double rooms and apartments.",
    offerTermMenus:"Menus will be agreed in advance with club representatives.",
    offerTermStay:"Accommodation and meals are provided throughout the stay according to the agreed schedule.",
    staySearchTitle:"Stays near the venue",
    staySearchIntro:"Compare available stays for 2–4 April 2027 on the map.",
    stayMapTitle:"Accommodation map for Timișoara",
    accommodationMessage:"Hello! I’d like to know more about the accommodation offers for SKIF Romania Open 2027.",
  },
  hu: {
    pageTitle:"SKIF Romania Open 2027 | Temesvár",
    description:"SKIF Romania Open 2027 — Three days. One Way. Április 2–4., Temesvár.",
    navLabel:"Fő navigáció",navProgram:"Program",navCategories:"Kategóriák",navFees:"Díjak",navLocation:"Helyszínek",
    navCta:"Részvétel megerősítése",menuLabel:"Menü",languageLabel:"Nyelv kiválasztása",languageListLabel:"Nyelv kiválasztása",
    locationImageLabel:"A Temesvári Műszaki Egyetem 4. számú sportcsarnoka",
    eyebrow:"Temesvár, Románia",heroTitleTop:"Three days.",heroTitleBottom:"One Way.",
    heroIntro:"Nemzedékek, nemzetek és hagyományok találkoznak a Shotokan karate nemzetközi ünnepén.",
    heroPartnerRole:"A rendezvény fő partnere és társszervezője",
    soundLabel:"Hang",
    heroPrimary:"Ismerd meg az eseményt",heroPdf:"PDF-meghívó megnyitása",april:"ÁPRILIS",
    untilSeminar:"Az első szemináriumig",firstSeminar:"Első szeminárium",days:"Nap",hours:"Óra",minutes:"Perc",seconds:"Másodperc",
    aprilYear:"2027. ÁPRILIS",internationalSeminar:"Nemzetközi szeminárium",seminarExams:"Szeminárium és DAN-vizsgák",
    programKicker:"Három nap karate",programTitle:"Eseményprogram",aprilShort:"ÁPR",
    dayOne:"I. NAP · SZEMINÁRIUM",seminarTitle:"Shuseki Shihan Manabu Murakami",
    dayTwo:"II. NAP · VERSENY",competitionText:"Minden korosztály. Kihon, Kata, Kumite, Yakusoku és Open versenyszámok.",
    viewDisciplines:"Versenyszámok",dayThree:"III. NAP · SZEMINÁRIUM ÉS VIZSGA",
    finalDayTitle:"Edzés és vizsga",photoSession:"Csoportfotózás",danExam:"SKIF DAN-vizsga",fromTime:"12:30-tól",
    categoriesKicker:"Részvétel minden korosztálynak",categoriesTitle:"Kategóriák és versenyszámok",
    kids:"KIDS",kidsAge:"7 éves korig",juniors:"GYEREKEK / CADET / JUNIOR",
    juniorsAge:"7–17 éves",seniors:"FELNŐTTEK",seniorsAge:"18–39 éves",masters:"MASTERS",mastersAge:"40+ éves",
    categoryNote:"Open Kata és Open Kumite a kadet, junior és felnőtt kategóriákban érhető el.",
    feesKicker:"Részvételi információk",feesTitle:"Díjak és lehetőségek",
    competitionFees:"Versenynevezési díjak",seminarExtras:"Szeminárium és kiegészítők",
    feesIntro:"Tervezd meg részvételedet a versenyen és a nemzetközi szemináriumon.",fullInvitation:"Teljes meghívó megtekintése",
    firstEvent:"Első egyéni versenyszám",secondEvent:"Második egyéni versenyszám",
    teamEvents:"Csapat Kata / Kumite",perMember:"tagonként",yakusoku:"Yakusoku",perTeam:"csapatonként",
    openEvents:"Open Kata / Open Kumite",perEvent:"versenyszámonként",seminarFees:"SZEMINÁRIUM",
    oneSession:"egy foglalkozás",bothSessions:"mindkét foglalkozás",party:"SAYONARA PARTY",
    partyNote:"személyenként · országonként egy ingyenes jegy",shirt:"EGYEDI ESEMÉNYPÓLÓ",
    shirtNote:"előrendelés 2027. március 1-jéig",book:"ESEMÉNYKÖNYV",
    servicesTitle:"Szállás és közlekedés",
    transportTitle:"Közlekedés",transportText:"Szükség esetén ingyenes transzfert biztosítunk a nemzetközi küldöttségek szállása és a versenyhelyszín között.",
    accommodationTitle:"A küldöttségek támogatása",accommodationText:"Segítünk a foglalásban és különleges csomagokat kínálunk. Az ötnél több résztvevős küldöttségek vezetője és egy SKIF Europe által elismert nemzetközi bíró egy ingyenes éjszakát kap reggelivel.",
    locationKicker:"A verseny helyszíne",venueTitle:"Temesvári Politechnikai Egyetem",openMaps:"Megnyitás a Google Térképen",
    seminarVenueLink:"Technikai szeminárium · Giroc",seminarVenueKicker:"Technikai szeminárium Manabu Murakamival",seminarVenueHall:"Sportcsarnok · Giroc",
    registrationKicker:"Regisztráció",registrationTitle:"Találkozzunk Temesváron.",
    registrationText:"A regisztrációs link megkapásához erősítsd meg részvételed WhatsAppon 2027. február 25-ig.",
    confirmWhatsApp:"Megerősítés WhatsAppon",contactMessage:"Üdvözlöm! Szeretnénk megerősíteni részvételünket a SKIF Romania Open 2027 versenyen.",
    skipLink:"Ugrás a tartalomra",
    navAccommodation:"Szállás",
    individualLimit:"Versenyzőnként legfeljebb két egyéni versenyszám.",
    offersTitle:"A szervezők által kialkudott ajánlatok",
    offerRatesNote:"A szervezők igazolják vissza a foglalhatóságot, a pénznemet és a feltételeket.",
    askAccommodation:"Érdeklődés WhatsAppon",
    hotel:"Szálloda",
    guesthouse:"Panzió",
    villa:"Villa",
    places:"férőhely",
    bedBreakfast:"Szállás reggelivel",
    fullBoard:"Teljes ellátás",
    singleRoom:"Egyágyas szoba",
    doubleRoom:"Kétágyas szoba",
    tripleRoom:"Háromágyas szoba",
    rateOnRequest:"Ár kérésre",
    offerTerms:"Az ajánlatok feltételei",
    offerTermStaff:"A gyermekekre és a felnőtt stábtagokra ugyanaz az ár vonatkozik.",
    offerTermRooms:"A kétágyas szoba és az apartman ára azonos.",
    offerTermMenus:"A menüt előzetesen egyeztetjük a klub képviselőivel.",
    offerTermStay:"A szállás és az étkezés a megállapodott program szerint a teljes tartózkodásra biztosított.",
    staySearchTitle:"Szállások a sportcsarnok közelében",
    staySearchIntro:"Hasonlítsd össze a térképen a 2027. április 2–4. közötti lehetőségeket.",
    stayMapTitle:"Temesvári szállások térképe",
    accommodationMessage:"Jó napot! A SKIF Romania Open 2027 szállásajánlatairól szeretnék érdeklődni.",
  },
  sl: {
    pageTitle:"SKIF Romania Open 2027 | Temišvar",
    description:"SKIF Romania Open 2027 — Three days. One Way. 2.–4. april, Temišvar.",
    navLabel:"Glavna navigacija",navProgram:"Program",navCategories:"Kategorije",navFees:"Prijavnine",navLocation:"Lokaciji",
    navCta:"Potrdite udeležbo",menuLabel:"Meni",languageLabel:"Izberite jezik",languageListLabel:"Izberite jezik",
    locationImageLabel:"Športna baza št. 4 Politehniške univerze v Temišvaru",
    eyebrow:"Temišvar, Romunija",heroTitleTop:"Three days.",heroTitleBottom:"One Way.",
    heroIntro:"Generacije, narodi in tradicije se združijo na mednarodnem prazniku karateja Shotokan.",
    heroPartnerRole:"Glavni partner in soorganizator dogodka",
    soundLabel:"Zvok",
    heroPrimary:"Odkrijte dogodek",heroPdf:"Odpri povabilo PDF",april:"APRIL",
    untilSeminar:"Do prvega seminarja",firstSeminar:"Prvi seminar",days:"Dnevi",hours:"Ure",minutes:"Minute",seconds:"Sekunde",
    aprilYear:"APRIL 2027",internationalSeminar:"Mednarodni seminar",seminarExams:"Seminar in izpiti DAN",
    programKicker:"Trije dnevi karateja",programTitle:"Program dogodka",aprilShort:"APR",
    dayOne:"1. DAN · SEMINAR",seminarTitle:"Shuseki Shihan Manabu Murakami",
    dayTwo:"2. DAN · TEKMOVANJE",competitionText:"Vse starostne kategorije. Kihon, Kata, Kumite, Yakusoku in odprte discipline.",
    viewDisciplines:"Oglejte si discipline",dayThree:"3. DAN · SEMINAR IN IZPIT",
    finalDayTitle:"Vadba in izpit",photoSession:"Skupinsko fotografiranje",danExam:"Izpit SKIF DAN",fromTime:"od 12.30",
    categoriesKicker:"Sodelovanje za vse starosti",categoriesTitle:"Kategorije in discipline",
    kids:"OTROCI",kidsAge:"do 7 let",juniors:"OTROCI / KADETI / JUNIORJI",
    juniorsAge:"7–17 let",seniors:"ODRASLI",seniorsAge:"18–39 let",masters:"MAJSTRI",mastersAge:"40+ let",
    categoryNote:"Odprti disciplini Kata in Kumite sta na voljo za kadete, mladince in člane.",
    feesKicker:"Informacije o udeležbi",feesTitle:"Prijavnine in ugodnosti",
    competitionFees:"Tekmovalne prijavnine",seminarExtras:"Seminar in dodatne možnosti",
    feesIntro:"Načrtujte udeležbo na tekmovanju in mednarodnem seminarju.",fullInvitation:"Oglejte si celotno povabilo",
    firstEvent:"Prva posamična disciplina",secondEvent:"Druga posamična disciplina",
    teamEvents:"Ekipni Kata / Kumite",perMember:"na člana",yakusoku:"Yakusoku",perTeam:"na ekipo",
    openEvents:"Open Kata / Open Kumite",perEvent:"na disciplino",seminarFees:"SEMINAR",
    oneSession:"ena seja",bothSessions:"obe seji",party:"SAYONARA ZABAVA",
    partyNote:"na osebo · ena brezplačna vstopnica na državo",shirt:"MAJICA DOGODKA PO MERI",
    shirtNote:"prednaročilo do 1. marca 2027",book:"KNJIGA DOGODKA",
    servicesTitle:"Namestitev in prevoz",
    transportTitle:"Prevoz",transportText:"Po potrebi je za mednarodne delegacije na voljo brezplačen prevoz med nastanitvijo in prizoriščem tekmovanja.",
    accommodationTitle:"Podpora delegacijam",accommodationText:"Pomagamo pri rezervacijah in posebnih paketih. Delegacije z več kot petimi udeleženci prejmejo brezplačno nočitev z zajtrkom za vodjo delegacije in mednarodnega sodnika, priznanega s strani SKIF Europe.",
    locationKicker:"Lokacija tekmovanja",venueTitle:"Politehniška univerza v Timișoari",openMaps:"Odpri v Google Zemljevidih",
    seminarVenueLink:"Tehnični seminar · Giroc",seminarVenueKicker:"Tehnični seminar z Manabujem Murakamijem",seminarVenueHall:"Športna dvorana · Giroc",
    registrationKicker:"Registracija",registrationTitle:"Se vidimo v Temišvarju.",
    registrationText:"Za povezavo do spletne registracije potrdite udeležbo prek WhatsAppa do 25. februarja 2027.",
    confirmWhatsApp:"Potrdite prek WhatsAppa",contactMessage:"Pozdravljeni! Želimo potrditi udeležbo na tekmovanju SKIF Romania Open 2027.",
    skipLink:"Preskoči na vsebino",
    navAccommodation:"Namestitev",
    individualLimit:"Največ dve posamični disciplini na tekmovalca.",
    offersTitle:"Posebne ponudbe, dogovorjene z organizatorji",
    offerRatesNote:"Organizatorji potrdijo razpoložljivost, valuto in pogoje posamezne cene.",
    askAccommodation:"Vprašajte prek WhatsAppa",
    hotel:"Hotel",
    guesthouse:"Penzion",
    villa:"Vila",
    places:"mest",
    bedBreakfast:"Nočitev z zajtrkom",
    fullBoard:"Polni penzion",
    singleRoom:"Enoposteljna soba",
    doubleRoom:"Dvoposteljna soba",
    tripleRoom:"Triposteljna soba",
    rateOnRequest:"Cena na povpraševanje",
    offerTerms:"Pogoji ponudb",
    offerTermStaff:"Za otroke in odrasle člane osebja velja enaka cena.",
    offerTermRooms:"Cena je enaka za dvoposteljno sobo ali apartma.",
    offerTermMenus:"Meniji se predhodno dogovorijo s predstavniki kluba.",
    offerTermStay:"Namestitev in obroki so na voljo ves čas bivanja po dogovorjenem programu.",
    staySearchTitle:"Namestitve v bližini dvorane",
    staySearchIntro:"Na zemljevidu primerjajte možnosti za 2.–4. april 2027.",
    stayMapTitle:"Zemljevid namestitev v Temišvaru",
    accommodationMessage:"Pozdravljeni! Zanimajo me ponudbe namestitve za SKIF Romania Open 2027.",
  },
  sk: {
    pageTitle:"SKIF Romania Open 2027 | Timișoara",
    description:"SKIF Romania Open 2027 — Three days. One Way. 2.–4. apríla, Timișoara.",
    navLabel:"Hlavná navigácia",navProgram:"Program",navCategories:"Kategórie",navFees:"Poplatky",navLocation:"Miesta konania",
    navCta:"Potvrdiť účasť",menuLabel:"Menu",languageLabel:"Vyberte jazyk",languageListLabel:"Vyberte jazyk",
    locationImageLabel:"Športová hala č. 4 Polytechnickej univerzity v Temešvári",
    eyebrow:"Timișoara, Rumunsko",heroTitleTop:"Three days.",heroTitleBottom:"One Way.",
    heroIntro:"Generácie, národy a tradície sa stretávajú na medzinárodnej oslave karate Shotokan.",
    heroPartnerRole:"Hlavný partner a spoluorganizátor podujatia",
    soundLabel:"Zvuk",
    heroPrimary:"Objavte podujatie",heroPdf:"Otvoriť pozvánku PDF",april:"APRÍL",
    untilSeminar:"Do prvého seminára",firstSeminar:"Prvý seminár",days:"Dni",hours:"Hodiny",minutes:"Minúty",seconds:"Sekundy",
    aprilYear:"APRÍL 2027",internationalSeminar:"Medzinárodný seminár",seminarExams:"Seminár a skúšky DAN",
    programKicker:"Tri dni karate",programTitle:"Program podujatia",aprilShort:"APR",
    dayOne:"1. DEŇ · SEMINÁR",seminarTitle:"Shuseki Shihan Manabu Murakami",
    dayTwo:"2. DEŇ · SÚŤAŽ",competitionText:"Všetky vekové kategórie. Kihon, Kata, Kumite, Yakusoku a otvorené disciplíny.",
    viewDisciplines:"Zobraziť disciplíny",dayThree:"3. DEŇ · SEMINÁR A SKÚŠKA",
    finalDayTitle:"Tréning a skúška",photoSession:"Spoločné fotografovanie",danExam:"Skúška SKIF DAN",fromTime:"od 12:30",
    categoriesKicker:"Účasť pre všetky vekové kategórie",categoriesTitle:"Kategórie a disciplíny",
    kids:"DETI",kidsAge:"do 7 rokov",juniors:"DETI / KADETI / JUNIORI",
    juniorsAge:"7–17 rokov",seniors:"SENIORI",seniorsAge:"18–39 rokov",masters:"MAJSTRI",mastersAge:"40+ rokov",
    categoryNote:"Open Kata a Open Kumite sú dostupné pre kadetov, juniorov a seniorov.",
    feesKicker:"Informácie o účasti",feesTitle:"Poplatky a výhody",
    competitionFees:"Súťažné poplatky",seminarExtras:"Seminár a doplnky",
    feesIntro:"Naplánujte si účasť na súťaži a medzinárodnom seminári.",fullInvitation:"Zobraziť celú pozvánku",
    firstEvent:"Prvá individuálna disciplína",secondEvent:"Druhá individuálna disciplína",
    teamEvents:"Tímová Kata / Kumite",perMember:"na člena",yakusoku:"Yakusoku",perTeam:"za tím",
    openEvents:"Open Kata / Open Kumite",perEvent:"za disciplínu",seminarFees:"SEMINÁR",
    oneSession:"jedno stretnutie",bothSessions:"obe stretnutia",party:"SAYONARA PARTY",
    partyNote:"na osobu · jeden lístok zdarma za krajinu",shirt:"TRIČKO NA MIERU",
    shirtNote:"predobjednávka do 1. marca 2027",book:"KNIHA PODUJATIA",
    servicesTitle:"Ubytovanie a doprava",
    transportTitle:"Doprava",transportText:"V prípade potreby je pre medzinárodné delegácie k dispozícii bezplatná doprava medzi ubytovaním a miestom súťaže.",
    accommodationTitle:"Podpora delegácií",accommodationText:"Pomôžeme s rezerváciou a zabezpečíme špeciálne balíky. Delegácie s viac ako piatimi účastníkmi získajú jednu noc s raňajkami zdarma pre vedúceho delegácie a medzinárodného rozhodcu uznaného SKIF Europe.",
    locationKicker:"Miesto súťaže",venueTitle:"Polytechnická univerzita Timișoara",openMaps:"Otvoriť v Google Maps",
    seminarVenueLink:"Technický seminár · Giroc",seminarVenueKicker:"Technický seminár s Manabuom Murakamim",seminarVenueHall:"Športová hala · Giroc",
    registrationKicker:"Registrácia",registrationTitle:"Vidíme sa v Timișoare.",
    registrationText:"Účasť potvrďte cez WhatsApp do 25. februára 2027 a získajte odkaz na online registráciu.",
    confirmWhatsApp:"Potvrdiť cez WhatsApp",contactMessage:"Dobrý deň! Chceme potvrdiť našu účasť na SKIF Romania Open 2027.",
    skipLink:"Preskočiť na obsah",
    navAccommodation:"Ubytovanie",
    individualLimit:"Najviac dve individuálne disciplíny na pretekára.",
    offersTitle:"Ponuky dohodnuté organizátormi",
    offerRatesNote:"Organizátori potvrdia dostupnosť, menu a podmienky jednotlivých cien.",
    askAccommodation:"Opýtať sa cez WhatsApp",
    hotel:"Hotel",
    guesthouse:"Penzión",
    villa:"Vila",
    places:"miest",
    bedBreakfast:"Ubytovanie s raňajkami",
    fullBoard:"Plná penzia",
    singleRoom:"Jednolôžková izba",
    doubleRoom:"Dvojlôžková izba",
    tripleRoom:"Trojlôžková izba",
    rateOnRequest:"Cena na vyžiadanie",
    offerTerms:"Podmienky ponúk",
    offerTermStaff:"Pre deti aj dospelých členov sprievodu platí rovnaká cena.",
    offerTermRooms:"Cena je rovnaká pre dvojlôžkovú izbu aj apartmán.",
    offerTermMenus:"Jedálny lístok sa vopred dohodne so zástupcami klubu.",
    offerTermStay:"Ubytovanie a strava sa poskytujú počas celého pobytu podľa dohodnutého programu.",
    staySearchTitle:"Ubytovanie v blízkosti haly",
    staySearchIntro:"Porovnajte na mape dostupné možnosti na 2. – 4. apríla 2027.",
    stayMapTitle:"Mapa ubytovania v Temešvári",
    accommodationMessage:"Dobrý deň! Chceli by sme sa informovať o ponukách ubytovania pre SKIF Romania Open 2027.",
  },
  de: {
    pageTitle:"SKIF Romania Open 2027 | Timișoara",
    description:"SKIF Romania Open 2027 — Three days. One Way. 2.–4. April, Timișoara.",
    navLabel:"Hauptnavigation",navProgram:"Programm",navCategories:"Kategorien",navFees:"Gebühren",navLocation:"Veranstaltungsorte",
    navCta:"Teilnahme bestätigen",menuLabel:"Menü",languageLabel:"Sprache auswählen",languageListLabel:"Sprache auswählen",
    locationImageLabel:"Sporthalle Nr. 4 der Polytechnischen Universität Timișoara",
    eyebrow:"Timișoara, Rumänien",heroTitleTop:"Three days.",heroTitleBottom:"One Way.",
    heroIntro:"Generationen, Nationen und Traditionen vereinen sich zu einem internationalen Fest des Shotokan-Karate.",
    heroPartnerRole:"Hauptpartner und Mitveranstalter des Events",
    soundLabel:"Ton",
    heroPrimary:"Veranstaltung entdecken",heroPdf:"PDF-Einladung öffnen",april:"APRIL",
    untilSeminar:"Bis zum ersten Seminar",firstSeminar:"Erstes Seminar",days:"Tage",hours:"Stunden",minutes:"Minuten",seconds:"Sekunden",
    aprilYear:"APRIL 2027",internationalSeminar:"Internationales Seminar",seminarExams:"Seminar & DAN-Prüfungen",
    programKicker:"Drei Tage Karate",programTitle:"Programm",aprilShort:"APR",
    dayOne:"TAG I · SEMINAR",seminarTitle:"Shuseki Shihan Manabu Murakami",
    dayTwo:"TAG II · WETTKAMPF",competitionText:"Alle Altersklassen. Kihon, Kata, Kumite, Yakusoku und Open-Wettbewerbe.",
    viewDisciplines:"Disziplinen entdecken",dayThree:"TAG III · SEMINAR & PRÜFUNG",
    finalDayTitle:"Training und Prüfung",photoSession:"Gruppenfoto",danExam:"SKIF-DAN-Prüfung",fromTime:"ab 12:30",
    categoriesKicker:"Teilnahme für jedes Alter",categoriesTitle:"Kategorien & Disziplinen",
    kids:"KINDER",kidsAge:"bis 7 Jahre",juniors:"KINDER / KADETTEN / JUNIOREN",
    juniorsAge:"7–17 Jahre",seniors:"SENIOREN",seniorsAge:"18–39 Jahre",masters:"MASTERS",mastersAge:"40+ Jahre",
    categoryNote:"Open Kata und Open Kumite werden für Kadetten, Junioren und Senioren angeboten.",
    feesKicker:"Teilnahmeinformationen",feesTitle:"Gebühren & Leistungen",
    competitionFees:"Wettkampfgebühren",seminarExtras:"Seminar & Extras",
    feesIntro:"Planen Sie Ihre Teilnahme am Wettkampf und am internationalen Seminar.",fullInvitation:"Gesamte Einladung ansehen",
    firstEvent:"Erste Einzeldisziplin",secondEvent:"Zweite Einzeldisziplin",
    teamEvents:"Team Kata / Kumite",perMember:"pro Mitglied",yakusoku:"Yakusoku",perTeam:"pro Team",
    openEvents:"Open Kata / Open Kumite",perEvent:"pro Wettbewerb",seminarFees:"SEMINAR",
    oneSession:"eine Sitzung",bothSessions:"beide Sitzungen",party:"SAYONARA PARTY",
    partyNote:"pro Person · ein freies Ticket pro Land",shirt:"PERSONALISIERTES EVENT-T-SHIRT",
    shirtNote:"Vorbestellung bis 1. März 2027",book:"EVENTBUCH",
    servicesTitle:"Unterkunft & Transport",
    transportTitle:"Transport",transportText:"Für internationale Delegationen wird bei Bedarf ein kostenloser Transfer zwischen Unterkunft und Wettkampfstätte angeboten.",
    accommodationTitle:"Unterstützung für Delegationen",accommodationText:"Wir unterstützen bei Buchungen und vermitteln Sonderpakete. Delegationen mit mehr als fünf Teilnehmenden erhalten eine kostenlose Übernachtung mit Frühstück für den Delegationsleiter und einen von SKIF Europe anerkannten internationalen Kampfrichter.",
    locationKicker:"Wettkampfort",venueTitle:"Polytechnische Universität Timișoara",openMaps:"In Google Maps öffnen",
    seminarVenueLink:"Technikseminar · Giroc",seminarVenueKicker:"Technikseminar mit Manabu Murakami",seminarVenueHall:"Sporthalle · Giroc",
    registrationKicker:"Anmeldung",registrationTitle:"Wir sehen uns in Timișoara.",
    registrationText:"Bestätigen Sie Ihre Teilnahme bis zum 25. Februar 2027 per WhatsApp, um den Link zur Online-Anmeldung zu erhalten.",
    confirmWhatsApp:"Über WhatsApp bestätigen",contactMessage:"Guten Tag! Wir möchten unsere Teilnahme am SKIF Romania Open 2027 bestätigen.",
    skipLink:"Zum Inhalt springen",
    navAccommodation:"Unterkunft",
    individualLimit:"Maximal zwei Einzeldisziplinen pro Person.",
    offersTitle:"Sonderangebote der Veranstalter",
    offerRatesNote:"Die Veranstalter bestätigen Verfügbarkeit, Währung und Tarifbedingungen.",
    askAccommodation:"Per WhatsApp anfragen",
    hotel:"Hotel",
    guesthouse:"Pension",
    villa:"Villa",
    places:"Plätze",
    bedBreakfast:"Übernachtung mit Frühstück",
    fullBoard:"Vollpension",
    singleRoom:"Einzelzimmer",
    doubleRoom:"Doppelzimmer",
    tripleRoom:"Dreibettzimmer",
    rateOnRequest:"Preis auf Anfrage",
    offerTerms:"Angebotsbedingungen",
    offerTermStaff:"Für Kinder und erwachsene Betreuer gilt derselbe Preis.",
    offerTermRooms:"Der Preis gilt für Doppelzimmer und Apartments gleichermaßen.",
    offerTermMenus:"Die Menüs werden vorab mit den Vereinsvertretern abgestimmt.",
    offerTermStay:"Unterkunft und Mahlzeiten stehen für den gesamten Aufenthalt nach dem vereinbarten Ablauf zur Verfügung.",
    staySearchTitle:"Unterkünfte in Hallennähe",
    staySearchIntro:"Vergleichen Sie auf der Karte verfügbare Unterkünfte für den 2.–4. April 2027.",
    stayMapTitle:"Karte der Unterkünfte in Timișoara",
    accommodationMessage:"Guten Tag! Ich interessiere mich für die Unterkunftsangebote für die SKIF Romania Open 2027.",
  },
  fr: {
    pageTitle:"SKIF Romania Open 2027 | Timișoara",
    description:"SKIF Romania Open 2027 — Three days. One Way. Du 2 au 4 avril, Timișoara.",
    navLabel:"Navigation principale",navProgram:"Programme",navCategories:"Catégories",navFees:"Tarifs",navLocation:"Lieux",
    navCta:"Confirmer la participation",menuLabel:"Menu",languageLabel:"Choisir la langue",languageListLabel:"Choisir la langue",
    locationImageLabel:"Complexe sportif nº 4 de l’Université Polytechnique de Timișoara",
    eyebrow:"Timișoara, Roumanie",heroTitleTop:"Three days.",heroTitleBottom:"One Way.",
    heroIntro:"Générations, nations et traditions se réunissent pour célébrer le karaté Shotokan à l’international.",
    heroPartnerRole:"Partenaire principal et coorganisateur de l’événement",
    soundLabel:"Son",
    heroPrimary:"Découvrir l’événement",heroPdf:"Ouvrir l’invitation PDF",april:"AVRIL",
    untilSeminar:"Avant le premier stage",firstSeminar:"Premier stage",days:"Jours",hours:"Heures",minutes:"Minutes",seconds:"Secondes",
    aprilYear:"AVRIL 2027",internationalSeminar:"Séminaire international",seminarExams:"Séminaire & examens DAN",
    programKicker:"Trois jours de karaté",programTitle:"Programme de l’événement",aprilShort:"AVR",
    dayOne:"JOUR I · SÉMINAIRE",seminarTitle:"Shuseki Shihan Manabu Murakami",
    dayTwo:"JOUR II · COMPÉTITION",competitionText:"Toutes les catégories d’âge. Kihon, Kata, Kumite, Yakusoku et épreuves Open.",
    viewDisciplines:"Voir les disciplines",dayThree:"JOUR III · SÉMINAIRE & EXAMEN",
    finalDayTitle:"Entraînement et examen",photoSession:"Photo de groupe",danExam:"Examen SKIF DAN",fromTime:"à partir de 12 h 30",
    categoriesKicker:"Participation à tout âge",categoriesTitle:"Catégories & disciplines",
    kids:"ENFANTS",kidsAge:"jusqu’à 7 ans",juniors:"ENFANTS / CADETS / JUNIORS",
    juniorsAge:"7 – 17 ans",seniors:"SENIORS",seniorsAge:"18 – 39 ans",masters:"MAÎTRES",mastersAge:"40 ans et plus",
    categoryNote:"Les épreuves Open Kata et Open Kumite sont ouvertes aux cadets, juniors et seniors.",
    feesKicker:"Informations de participation",feesTitle:"Tarifs & prestations",
    competitionFees:"Tarifs de la compétition",seminarExtras:"Stage et options",
    feesIntro:"Planifiez votre participation à la compétition et au séminaire international.",fullInvitation:"Voir l’invitation complète",
    firstEvent:"Première épreuve individuelle",secondEvent:"Deuxième épreuve individuelle",
    teamEvents:"Équipe Kata / Kumite",perMember:"par membre",yakusoku:"Yakusoku",perTeam:"par équipe",
    openEvents:"Open Kata / Open Kumite",perEvent:"par épreuve",seminarFees:"SÉMINAIRE",
    oneSession:"une séance",bothSessions:"les deux séances",party:"SAYONARA PARTY",
    partyNote:"par personne · un billet gratuit par pays",shirt:"TEE-SHIRT PERSONNALISÉ",
    shirtNote:"précommande jusqu’au 1er mars 2027",book:"LIVRE DE L’ÉVÉNEMENT",
    servicesTitle:"Hébergement et transport",
    transportTitle:"Transport",transportText:"Un transport gratuit est disponible pour les délégations internationales, si nécessaire, entre l’hébergement et le lieu de compétition.",
    accommodationTitle:"Aide aux délégations",accommodationText:"Nous aidons à réserver et proposons des forfaits spéciaux. Les délégations de plus de cinq participants bénéficient d’une nuit gratuite avec petit-déjeuner pour le chef de délégation et un arbitre international reconnu par SKIF Europe.",
    locationKicker:"Lieu de la compétition",venueTitle:"Université Polytechnique de Timișoara",openMaps:"Ouvrir dans Google Maps",
    seminarVenueLink:"Stage technique · Giroc",seminarVenueKicker:"Stage technique avec Manabu Murakami",seminarVenueHall:"Salle de sport · Giroc",
    registrationKicker:"Inscription",registrationTitle:"Rendez-vous à Timișoara.",
    registrationText:"Confirmez votre participation sur WhatsApp avant le 25 février 2027 pour recevoir le lien d’inscription en ligne.",
    confirmWhatsApp:"Confirmer sur WhatsApp",contactMessage:"Bonjour ! Nous souhaitons confirmer notre participation au SKIF Romania Open 2027.",
    skipLink:"Aller au contenu",
    navAccommodation:"Hébergement",
    individualLimit:"Deux épreuves individuelles maximum par athlète.",
    offersTitle:"Offres négociées par les organisateurs",
    offerRatesNote:"Les organisateurs confirment les disponibilités, la devise et les conditions tarifaires.",
    askAccommodation:"Poser une question sur WhatsApp",
    hotel:"Hôtel",
    guesthouse:"Pension",
    villa:"Villa",
    places:"places",
    bedBreakfast:"Hébergement avec petit-déjeuner",
    fullBoard:"Pension complète",
    singleRoom:"Chambre simple",
    doubleRoom:"Chambre double",
    tripleRoom:"Chambre triple",
    rateOnRequest:"Tarif sur demande",
    offerTerms:"Conditions des offres",
    offerTermStaff:"Le même tarif s’applique aux enfants et aux membres adultes de l’encadrement.",
    offerTermRooms:"Le tarif est identique pour une chambre double ou un appartement.",
    offerTermMenus:"Les menus seront convenus à l’avance avec les représentants du club.",
    offerTermStay:"L’hébergement et les repas sont prévus pour toute la durée du séjour, selon le programme convenu.",
    staySearchTitle:"Hébergements près du lieu de compétition",
    staySearchIntro:"Comparez sur la carte les hébergements disponibles du 2 au 4 avril 2027.",
    stayMapTitle:"Carte des hébergements à Timișoara",
    accommodationMessage:"Bonjour ! Je souhaiterais en savoir plus sur les offres d’hébergement pour le SKIF Romania Open 2027.",
  }
};

function setLanguage(option) {
  const lang = option.dataset.lang;
  const baseLanguage = lang.split("-")[0];
  const dictionary = translations[baseLanguage];
  document.documentElement.lang = lang;
  document.title = dictionary.pageTitle;
  document.querySelector('meta[name="description"]').content = dictionary.description;
  languageCode.textContent = baseLanguage.toUpperCase();
  languageFlag.src = option.querySelector(".language-flag").src;
  clockTime.textContent = new Intl.DateTimeFormat(lang === "en" ? "en-GB" : lang, {
    dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Bucharest"
  }).format(seminarStart);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const translation = dictionary[element.dataset.i18n];
    if (translation) element.textContent = translation;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const translation = dictionary[element.dataset.i18nAria];
    if (translation) element.setAttribute("aria-label", translation);
  });
  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    element.title = dictionary[element.dataset.i18nTitle];
  });
  languageOptions.forEach((languageOption) => {
    languageOption.setAttribute("aria-selected", String(languageOption === option));
  });
  contactLinks.forEach((link) => {
    const url = new URL(link.href);
    url.searchParams.set("text", dictionary[link.dataset.contact]);
    link.href = url;
  });
  const currency = baseLanguage === "ro" ? "RON" : "EUR";
  const euroFormat = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 });
  stayRates.forEach((rate) => {
    const roundedEuros = Math.round((Number(rate.value) / ronPerEuro) * 2) / 2;
    rate.textContent = currency === "RON" ? rate.value : `≈ ${euroFormat.format(roundedEuros)}`;
    rate.nextElementSibling.textContent = currency;
  });
  const stayMapUrl = new URL(stayMap.src);
  stayMapUrl.searchParams.set("currency", currency);
  if (expandStayListOnLoad) stayMapUrl.searchParams.set("listviewexpand", "true");
  if (stayMap.src !== stayMapUrl.href) stayMap.src = stayMapUrl.href;
  try { localStorage.setItem("skif-language", lang); } catch (_) {}
}

languageButton?.addEventListener("click", () => {
  const isOpen = languageButton.getAttribute("aria-expanded") === "true";
  languageButton.setAttribute("aria-expanded", String(!isOpen));
  languageMenu.classList.toggle("open", !isOpen);
  if (!isOpen) languageMenu.querySelector('[aria-selected="true"]')?.focus();
});

languageMenu.addEventListener("keydown", (event) => {
  const index = languageOptions.indexOf(document.activeElement);
  const last = languageOptions.length - 1;
  const destinations = { ArrowDown: Math.min(last, index + 1), ArrowUp: Math.max(0, index - 1), Home: 0, End: last };
  if (!Object.hasOwn(destinations, event.key)) return;
  event.preventDefault();
  languageOptions[destinations[event.key]].focus();
});

languageOptions.forEach((option) => {
  option.addEventListener("click", () => {
    setLanguage(option);
    closeLanguageMenu();
    languageButton.focus();
  });
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".language-switcher")) closeLanguageMenu();
  if (!event.target.closest(".nav-links, .nav-toggle")) closeNavigation();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (languageMenu.classList.contains("open")) {
      closeLanguageMenu();
      languageButton.focus();
    } else if (navLinks.classList.contains("open")) {
      closeNavigation();
      toggle.focus();
    }
  }
});

let selectedLanguage = "ro";
try { selectedLanguage = localStorage.getItem("skif-language") || "ro"; } catch (_) {}
const selectedOption = languageOptions.find((option) => option.dataset.lang === selectedLanguage);
const savedBaseLanguage = selectedLanguage.split("-")[0];
const equivalentOption = languageOptions.find((option) => option.dataset.lang.split("-")[0] === savedBaseLanguage);
setLanguage(selectedOption || equivalentOption || languageOptions[0]);

function updateCountdown() {
  const now = Date.now();
  const remaining = Math.ceil((seminarStart.getTime() - now) / 1000);
  const labelKey = remaining > 0 ? "untilSeminar" : "firstSeminar";
  if (clockLabel.dataset.i18n !== labelKey) {
    clockLabel.dataset.i18n = labelKey;
    clockLabel.textContent = translations[document.documentElement.lang.split("-")[0]][labelKey];
  }
  clockValues.hidden = remaining <= 0;
  if (clockValues.hidden) return;

  const values = {
    days: Math.floor(remaining / 86400),
    hours: Math.floor(remaining / 3600) % 24,
    minutes: Math.floor(remaining / 60) % 60,
    seconds: remaining % 60
  };
  clockDigits.forEach((digit) => {
    const value = String(values[digit.dataset.unit]).padStart(2, "0");
    if (digit.textContent !== value) digit.textContent = value;
  });
  window.setTimeout(updateCountdown, 1000 - now % 1000);
}

updateCountdown();

function updateSoundToggle() {
  soundToggle.setAttribute("aria-pressed", String(!pageAudio.paused && !pageAudio.ended));
}

for (const event of ["play", "playing", "pause", "ended", "error"]) {
  pageAudio.addEventListener(event, updateSoundToggle);
}

function playOnFirstClick(event) {
  if (!event.isTrusted) return;
  document.removeEventListener("click", playOnFirstClick, true);
  if (!soundToggle.contains(event.target) && pageAudio.paused) {
    pageAudio.play().catch(updateSoundToggle);
  }
}

soundToggle.addEventListener("click", () => {
  if (pageAudio.paused || pageAudio.ended) {
    pageAudio.play().catch(updateSoundToggle);
  } else {
    pageAudio.pause();
  }
});

soundToggle.hidden = false;
pageAudio.play().catch((error) => {
  updateSoundToggle();
  if (error.name === "NotAllowedError") {
    document.addEventListener("click", playOnFirstClick, true);
  }
});
