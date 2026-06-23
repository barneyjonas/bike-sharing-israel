window.PROVIDERS = [
  {
    id: "metrofun",
    name: "Metrofun",
    hebrewName: "מטרופן",
    vehicleTypes: ["bike", "e-bike"],
    hasEV: true,
    description: "Bike-sharing service in Tel Aviv-Yafo and Herzliya, built on the legacy Tel-O-Fun service and currently operating with regular bikes and e-bikes.",
    descriptionHe: "שירות שיתוף אופניים בתל אביב-יפו ובהרצליה, המבוסס על גרעין השירות הוותיק תל-אופן ופועל כיום עם אופניים רגילים וחשמליים.",
    category: "station_and_zone_bikeshare",
    serviceTypeLabel: "Station / zone-based bikeshare",
    serviceTypeLabelHe: "שיתוף אופניים מבוסס תחנות / אזורים",
    returnModel: "Return according to the current Metrofun map; older docking stations are no longer active, and some central Tel Aviv trip endings may require marked parking bays.",
    returnModelHe: "החזרה לפי מפת Metrofun העדכנית; תחנות העגינה הישנות אינן פעילות, ובמרכז תל אביב ייתכן שסיום נסיעה יתאפשר רק במפרצי חניה מסומנים.",
    pricingModels: ["unlock fee", "per minute", "monthly plan", "annual plan", "DigiTel discount"],
    pricingModelsHe: ["דמי פתיחה", "לפי דקה", "מנוי חודשי", "מנוי שנתי", "הנחת דיגיתל"],
    pricingSummary: "Single ride: regular bike ₪5 unlock + ₪0.40/min; e-bike ₪5 unlock + ₪0.65/min. Monthly: ₪39 or DigiTel ₪29, then ₪4 unlock + ₪0.30/min regular or ₪0.60/min e-bike. Annual: ₪249 or DigiTel ₪149.",
    pricingSummaryHe: "נסיעה בודדת: אופניים רגילים 5 ₪ פתיחה + 0.40 ₪ לדקה; אופניים חשמליים 5 ₪ פתיחה + 0.65 ₪ לדקה. חודשי: 39 ₪ או דיגיתל 29 ₪, ואז 4 ₪ פתיחה + 0.30 ₪ לדקה רגיל או 0.60 ₪ לדקה חשמלי. שנתי: 249 ₪ או דיגיתל 149 ₪.",
    cities: ["Tel Aviv-Yafo", "Herzliya"],
    cityNamesHe: ["תל אביב-יפו", "הרצליה"],
    appBased: true,
    touristFriendly: "unknown",
    bestFor: ["Tel Aviv rides", "Herzliya", "regular bikes", "e-bikes", "DigiTel users"],
    bestForHe: ["נסיעות בתל אביב", "הרצליה", "אופניים רגילים", "אופניים חשמליים", "משתמשי דיגיתל"],
    website: "https://metrofun.co.il/",
    logoUrl: "https://www.google.com/s2/favicons?sz=96&domain=metrofun.co.il",
    confidence: "high",
    lastChecked: "22 June 2026",
    lastCheckedHe: "22 ביוני 2026",
    dataStatus: "Official site, municipal Tel Aviv page and app listings checked. No public machine-readable real-time API, KML or GeoJSON endpoint was found in the checked sources.",
    dataStatusHe: "נבדקו האתר הרשמי, עמוד עיריית תל אביב ועמודי האפליקציה. לא נמצא במקורות שנבדקו API ציבורי בזמן אמת, KML או GeoJSON.",
    notes: "Research mentions about 800 regular bikes, 700 e-bikes and about 180 Tel Aviv-Yafo stations; app listing mentions 400+ stations/points across Tel Aviv and Herzliya.",
    sources: [
      { label: "Official Metrofun website", labelHe: "אתר Metrofun הרשמי", url: "https://metrofun.co.il/", status: "official" },
      { label: "Metrofun pricing", labelHe: "מחירי Metrofun", url: "https://metrofun.co.il/", status: "official" },
      { label: "Metrofun contact", labelHe: "יצירת קשר Metrofun", url: "https://metrofun.co.il/", status: "official" },
      { label: "Tel Aviv municipal page", labelHe: "עמוד עיריית תל אביב", url: "https://www.tel-aviv.gov.il/", status: "official" }
    ]
  },
  {
    id: "jerufun",
    name: "Jerufun",
    hebrewName: "ג׳רופן",
    vehicleTypes: ["bike", "e-bike"],
    hasEV: true,
    description: "Jerusalem bike-sharing service with regular bikes and e-bikes. Municipal open data lists station records with latitude and longitude columns.",
    descriptionHe: "שירות שיתוף אופניים בירושלים עם אופניים רגילים וחשמליים. מאגר המידע העירוני כולל רשומות תחנות עם עמודות קווי אורך ורוחב.",
    category: "station_based_bikeshare",
    serviceTypeLabel: "Station-based bikeshare",
    serviceTypeLabelHe: "שיתוף אופניים מבוסס תחנות",
    returnModel: "Station-based return. On Shabbat and holidays, e-bikes are available only at selected stations while regular bikes operate at all stations according to the operator FAQ.",
    returnModelHe: "החזרה בתחנות. בשבתות וחגים אופניים חשמליים זמינים רק בתחנות נבחרות, בעוד אופניים רגילים פועלים בכל התחנות לפי שאלות ותשובות של המפעיל.",
    pricingModels: ["unlock fee", "per minute", "3-month plan", "annual plan", "Yerushalmi discount"],
    pricingModelsHe: ["דמי פתיחה", "לפי דקה", "מנוי 3 חודשים", "מנוי שנתי", "הנחת ירושלמי"],
    pricingSummary: "Single ride: ₪5 unlock + ₪0.25/min regular or ₪0.75/min e-bike. 3 months: ₪132 or Yerushalmi ₪99; then ₪2 unlock + ₪0.10/min regular or ₪0.30/min e-bike. Annual: ₪360 or Yerushalmi ₪270.",
    pricingSummaryHe: "נסיעה בודדת: 5 ₪ פתיחה + 0.25 ₪ לדקה רגיל או 0.75 ₪ לדקה חשמלי. 3 חודשים: 132 ₪ או ירושלמי 99 ₪; ואז 2 ₪ פתיחה + 0.10 ₪ לדקה רגיל או 0.30 ₪ לדקה חשמלי. שנתי: 360 ₪ או ירושלמי 270 ₪.",
    cities: ["Jerusalem"],
    cityNamesHe: ["ירושלים"],
    appBased: true,
    touristFriendly: "unknown",
    bestFor: ["Jerusalem", "station data", "regular bikes", "e-bikes", "open data"],
    bestForHe: ["ירושלים", "נתוני תחנות", "אופניים רגילים", "אופניים חשמליים", "דאטה פתוחה"],
    website: "https://jerufun.co.il/",
    logoUrl: "https://www.google.com/s2/favicons?sz=96&domain=jerufun.co.il",
    confidence: "high",
    lastChecked: "22 June 2026",
    lastCheckedHe: "22 ביוני 2026",
    dataStatus: "Official site, municipal pages, app listings and Jerusalem Datacity station dataset checked. Static station data/API exists; no public real-time feed was found.",
    dataStatusHe: "נבדקו האתר הרשמי, עמודים עירוניים, עמודי אפליקציה ומאגר תחנות Jerusalem Datacity. קיים דאטה/API סטטי של תחנות; לא נמצא פיד ציבורי בזמן אמת.",
    notes: "Current city page shows 88 station/location records. Launch phase in 2021 reported 200 bikes at 25 stations.",
    sources: [
      { label: "Official Jerufun website", labelHe: "אתר Jerufun הרשמי", url: "https://jerufun.co.il/", status: "official" },
      { label: "Jerusalem Datacity station dataset", labelHe: "מאגר תחנות Jerusalem Datacity", url: "https://jerusalem.datacity.org.il/dataset/jerufun/resource/3372a28e-e3ff-439b-9ae3-8709127d08b3", status: "official" },
      { label: "Station data download", labelHe: "הורדת נתוני תחנות", url: "https://jerusalem.datacity.org.il/dataset/147b9e5c-8108-4872-a914-fa53d7e3f230/resource/3372a28e-e3ff-439b-9ae3-8709127d08b3/download/-25.xls", status: "official" }
    ]
  }
];

window.CATEGORY_LABELS = {
  en: {
    station_and_zone_bikeshare: "Station / zone-based bikeshare",
    station_based_bikeshare: "Station-based bikeshare"
  },
  he: {
    station_and_zone_bikeshare: "שיתוף אופניים מבוסס תחנות / אזורים",
    station_based_bikeshare: "שיתוף אופניים מבוסס תחנות"
  }
};

window.CITY_TRANSLATIONS = {
  "Herzliya": "הרצליה",
  "Jerusalem": "ירושלים",
  "Tel Aviv": "תל אביב",
  "Tel Aviv-Yafo": "תל אביב-יפו"
};
