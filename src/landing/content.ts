// Wording that only the landing page uses. Everything else comes from the app's own translations
// and studyInfo, so the two stay in step.
//
// Do not add facts about cervical cancer here (causes, risk, who should be screened, methods).
// The app keeps its lessons locked until the baseline questionnaire is done, and this page is
// public, so teaching them here could affect the study. scripts/check-review.mjs enforces this.
type Bilingual = { en: string; yo: string };

export const copy = {
  skip: { en: "Skip to main content", yo: "Lọ sí àkóónú pàtàkì" },
  openApp: { en: "Open the app", yo: "Ṣí àpù náà" },
  heroTitle: { en: "Learn about cervical screening. Plan your visit.", yo: "Kọ́ nípa àyẹ̀wò ọrùn ilé-ọmọ. Ṣètò ìbẹ̀wò rẹ." },
  heroNote: { en: "For women taking part in the study at hospitals in Osun State.", yo: "Fún àwọn obìnrin tó ń kópa nínú ìwádìí náà ní àwọn ilé ìwòsàn ní Ìpínlẹ̀ Ọ̀ṣun." },
  homeAlt: { en: "The app’s home screen, showing your progress through the first questionnaire, the lessons and the last questionnaire", yo: "Ojú-ìwé àkọ́kọ́ àpù náà, tó ń fi ìlọsíwájú rẹ hàn" },
  calendarAlt: { en: "The app’s booking screen, with a hospital chosen and the available Fridays shown on a calendar", yo: "Ojú-ìwé yíyan ọjọ́ àyẹ̀wò nínú àpù náà, pẹ̀lú àwọn ọjọ́ Ẹtì tó wà" },
  stepsTitle: { en: "How it works", yo: "Bí ó ṣe ń ṣiṣẹ́" },
  bookTitle: { en: "Choose a date, and get a reminder", yo: "Yan ọjọ́ kan, kí o sì gba ìránnilétí" },
  bookBody: { en: "Pick the screening hospital and the calendar shows the days you can choose. If you turn reminders on, your phone tells you:", yo: "Yan ilé ìwòsàn àyẹ̀wò, kàlẹ́ńdà yóò sì fi àwọn ọjọ́ tí o lè yàn hàn ọ́. Bí o bá tan ìránnilétí, fóònù rẹ yóò sọ fún ọ ní:" },
  hospitalsTitle: { en: "Study hospitals", yo: "Àwọn ilé ìwòsàn ìwádìí" },
  studyTitle: { en: "Part of a University of Ibadan study", yo: "Apá kan ìwádìí Yunifásítì Ìbàdàn" },
  privacyTitle: { en: "Your information", yo: "Àlàyé nípa rẹ" },
  choiceTitle: { en: "Your choice", yo: "Ìpinnu rẹ" },
  questionsTitle: { en: "Before you start", yo: "Kí o tó bẹ̀rẹ̀" },
  closingTitle: { en: "Ready to begin?", yo: "Ṣé o ti ṣetán láti bẹ̀rẹ̀?" },
  closingBody: { en: "Have your phone number and questionnaire serial number with you.", yo: "Ní nọ́mbà fóònù rẹ àti nọ́mbà ìtẹ̀léra ìwé ìbéèrè rẹ lọ́wọ́." },
  disclaimer: { en: "This app gives health education. It does not replace advice from a health worker.", yo: "Àpù yìí ń fúnni ní ẹ̀kọ́ ìlera. Kò rọ́pò ìmọ̀ràn òṣìṣẹ́ ìlera." },
} satisfies Record<string, Bilingual>;

// The order the app itself enforces.
export const steps: { title: Bilingual; body: Bilingual }[] = [
  {
    title: { en: "Read about the study", yo: "Ka nípa ìwádìí náà" },
    body: { en: "Choose English or Yoruba, then read or listen to what taking part means before you agree.", yo: "Yan èdè Gẹ̀ẹ́sì tàbí Yorùbá, kí o sì ka tàbí gbọ́ ohun tí ìkópa túmọ̀ sí kí o tó gbà." },
  },
  {
    title: { en: "Register", yo: "Forúkọ sílẹ̀" },
    body: { en: "Use your phone number, a 4-digit PIN you choose, and the serial number from your research assistant.", yo: "Lo nọ́mbà fóònù rẹ, PIN oní nọ́mbà mẹ́rin tí o yàn, àti nọ́mbà ìtẹ̀léra tí olùrànlọ́wọ́ ìwádìí fún ọ." },
  },
  {
    title: { en: "Answer the first questionnaire", yo: "Dáhùn ìwé ìbéèrè àkọ́kọ́" },
    body: { en: "Your answers show the researchers where you are starting from. The lessons open when you finish.", yo: "Ìdáhùn rẹ ń fi ibi tí o ti ń bẹ̀rẹ̀ han àwọn olùwádìí. Àwọn ẹ̀kọ́ yóò ṣí nígbà tí o bá parí." },
  },
  {
    title: { en: "Learn at your own pace", yo: "Kọ́ ẹ̀kọ́ bí ó ṣe rọ̀ ọ́ lọ́rùn" },
    body: { en: "Short illustrated lessons, videos and answers to common questions. Tap Listen to hear a lesson read aloud, if your phone has a voice for your language.", yo: "Àwọn ẹ̀kọ́ kúkúrú pẹ̀lú àwòrán, fídíò àti ìdáhùn sí àwọn ìbéèrè tó wọ́pọ̀. Tẹ Gbọ́ láti gbọ́ ẹ̀kọ́ náà, bí fóònù rẹ bá ní ohùn fún èdè rẹ." },
  },
  {
    title: { en: "Answer the last questionnaire", yo: "Dáhùn ìwé ìbéèrè ìkẹyìn" },
    body: { en: "It shows what has changed, and lets you say what you think of the app.", yo: "Ó ń fi ohun tó ti yí padà hàn, ó sì fún ọ láàyè láti sọ èrò rẹ nípa àpù náà." },
  },
];

export const questions: { q: Bilingual; a: Bilingual }[] = [
  {
    q: { en: "Who can register?", yo: "Ta ló lè forúkọ sílẹ̀?" },
    a: { en: "Women taking part in the study at one of the study hospitals. You need a questionnaire serial number, which your research assistant will give you.", yo: "Àwọn obìnrin tó ń kópa nínú ìwádìí náà ní ọ̀kan nínú àwọn ilé ìwòsàn ìwádìí. O nílò nọ́mbà ìtẹ̀léra ìwé ìbéèrè, èyí tí olùrànlọ́wọ́ ìwádìí yóò fún ọ." },
  },
  {
    q: { en: "Do I have to download anything?", yo: "Ṣé mo ní láti gba ohunkóhun sílẹ̀?" },
    a: { en: "No. The app opens in your phone’s browser. On iPhone, reminders only work after you add the app to your Home Screen; the app shows you how.", yo: "Rárá. Àpù náà ń ṣí nínú aṣàwákiri fóònù rẹ. Lórí iPhone, ìránnilétí máa ń ṣiṣẹ́ nìkan lẹ́yìn tí o bá fi àpù náà sí Home Screen rẹ; àpù náà yóò fi bí o ṣe máa ṣe é hàn ọ́." },
  },
  {
    q: { en: "What if I forget my PIN?", yo: "Bí mo bá gbàgbé PIN mi ńkọ́?" },
    a: { en: "You get a private recovery code when you register. Save it somewhere safe, and use it to choose a new PIN. If you lose both, contact your study team.", yo: "Wọn yóò fún ọ ní kóòdù ìmúpadàbọ̀ nígbà tí o bá forúkọ sílẹ̀. Fi í pamọ́ síbi tó láàbò, kí o sì lò ó láti yan PIN tuntun. Bí o bá pàdánù méjèèjì, kàn sí ẹgbẹ́ ìwádìí." },
  },
  {
    q: { en: "Can I change my screening date?", yo: "Ṣé mo lè yí ọjọ́ àyẹ̀wò mi padà?" },
    a: { en: "Yes. You can change it in the app at any time.", yo: "Bẹ́ẹ̀ ni. O lè yí i padà nínú àpù náà nígbàkúgbà." },
  },
];
