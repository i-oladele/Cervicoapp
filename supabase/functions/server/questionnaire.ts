// Appendix II, "Questionnaire Latest" (December 2026). 46 questions: A 1–13, B 14–26, C 27–33, D 34–46.
// Question ids were renumbered in this version, so stored answers must always be read together with
// the questionnaireVersion saved beside them.
export const questionnaireVersion = "appendix-II-2026-12";

export interface Question {
  id: string;
  section: "A" | "B" | "C" | "D";
  text: string;
  kind: "number" | "text" | "choice" | "multi";
  options: string[] | null;
  // Ask only when question when[0] was answered when[1].
  when: [string, string] | null;
  // Options that also need a typed answer, stored under `${id}Other`.
  specify?: string[];
}

const yesNo = ["Yes", "No"];
const trueFalse = ["True", "False", "Don’t know"];
const agreement = ["Strongly Agree", "Agree", "Undecided", "Disagree", "Strongly Disagree"];

const statement = (id: string, text: string): Question => ({ id, section: "B", text, kind: "choice", options: trueFalse, when: null });
const usability = (id: string, text: string): Question => ({ id, section: "D", text, kind: "choice", options: agreement, when: null });

export const questions: Question[] = [
  // Section A: socio-demographic characteristics
  { id: "1", section: "A", text: "Age at last birthday (years)", kind: "number", options: null, when: null },
  { id: "2", section: "A", text: "Religion", kind: "choice", options: ["Christianity", "Moslem", "Traditionalist"], when: null },
  { id: "3", section: "A", text: "Marital status", kind: "choice", options: ["Single", "Married", "Cohabiting", "Separated/Divorced", "Widowed"], when: null },
  { id: "4", section: "A", text: "Highest level of education completed", kind: "choice", options: ["No formal education", "Primary", "Secondary", "Tertiary", "Postgraduate"], when: null },
  { id: "5", section: "A", text: "Occupation", kind: "choice", options: ["Unemployed", "Trader/business owner", "Artisan", "Civil/public servant", "Professional", "Other"], when: null, specify: ["Other"] },
  { id: "6", section: "A", text: "Number of children ever born", kind: "number", options: null, when: null },
  { id: "7", section: "A", text: "Town/Community of Residence", kind: "text", options: null, when: null },
  { id: "8", section: "A", text: "Local Government Area", kind: "text", options: null, when: null },
  { id: "9", section: "A", text: "Average monthly income", kind: "choice", options: ["No income", "Less than ₦50,000", "₦50,000–₦99,999", "₦100,000–₦199,999", "₦200,000 and above"], when: null },
  { id: "10", section: "A", text: "Do you own a smartphone?", kind: "choice", options: ["Yes, my own", "No, but I use another person’s smartphone regularly"], when: null },
  { id: "11", section: "A", text: "How often do you have internet data on the phone?", kind: "choice", options: ["Always or most days", "Sometimes", "Rarely"], when: null },
  { id: "12", section: "A", text: "Preferred language for health information", kind: "choice", options: ["English", "Yoruba", "Both"], when: null },
  { id: "13", section: "A", text: "How long does it usually take you to travel from your home to the nearest health facility where cervical cancer screening services are available?", kind: "choice", options: ["Less than 30 minutes", "30–59 minutes", "1 hour or more", "I do not know where it is done"], when: null },

  // Section B: knowledge. The statements are for every woman, including those who have not heard of cervical cancer.
  { id: "14", section: "B", text: "Have you heard of cervical cancer (Cancer of the neck of the womb)?", kind: "choice", options: yesNo, when: null },
  { id: "15", section: "B", text: "If yes, where did you hear about it? (Tick all that apply)", kind: "multi", options: ["Radio/television", "Pamphlets/posters", "Family members", "Friends", "Neighbours", "Health workers", "Religious leaders", "Community groups"], when: ["14", "Yes"] },
  statement("16", "Cervical cancer is caused mainly by persistent infection with a virus called Human Papillomavirus (HPV)."),
  statement("17", "HPV is transmitted mainly through sexual contact."),
  statement("18", "Poor personal hygiene does not cause cervical cancer."),
  statement("19", "A woman living with HIV has a higher risk of developing cervical cancer."),
  statement("20", "Only women who have many sexual partners can develop cervical cancer."),
  statement("21", "A woman who feels well and has no symptoms does not need cervical cancer screening."),
  statement("22", "Women aged 30–49 years are within the recommended age range for cervical cancer screening."),
  statement("23", "VIA, HPV testing and Pap smear are methods used for cervical cancer screening."),
  statement("24", "Cervical cancer screening is very painful and can damage the womb."),
  statement("25", "Women with normal screening results may need to repeat screening at recommended intervals."),
  statement("26", "Early changes detected through cervical cancer screening can be treated before they develop into cancer."),

  // Section C: uptake of screening
  { id: "27", section: "C", text: "Before participating in this study, have you ever undergone cervical cancer screening?", kind: "choice", options: yesNo, when: null },
  { id: "28", section: "C", text: "If yes, when was your most recent cervical cancer screening?", kind: "choice", options: ["Within the last 12 months", "More than 1 year but less than 3 years ago", "3 years ago or more", "I cannot remember"], when: ["27", "Yes"] },
  { id: "29", section: "C", text: "Since enrollment in this study, have you undergone cervical cancer screening?", kind: "choice", options: yesNo, when: null },
  { id: "30", section: "C", text: "If yes, which screening method did you receive? (Tick all that apply)", kind: "multi", options: ["HPV test", "Visual inspection method with Acetic Acid or Lugol’s iodine", "Pap smear/cytology", "More than one method", "Not sure"], when: ["29", "Yes"] },
  { id: "31", section: "C", text: "Where did you undergo the screening during the study period?", kind: "choice", options: ["The health facility where I am participating in this study", "Another government health facility", "Private health facility", "Other"], when: ["29", "Yes"], specify: ["Another government health facility", "Private health facility", "Other"] },
  { id: "32", section: "C", text: "If you have not undergone cervical cancer screening since enrolling in this study, what is the main reason?", kind: "choice", options: ["Cost of screening", "Distance or transportation difficulties", "Lack of time", "Fear of the screening procedure", "Fear of the screening result", "Husband/partner or family did not agree", "I did not know where to go for screening", "I did not think screening was necessary", "Other"], when: ["29", "No"], specify: ["Other"] },
  { id: "33", section: "C", text: "If you have done screening during the study period, are you willing to provide consent for the researcher to confirm the screening record from the health facility?", kind: "choice", options: yesNo, when: ["29", "Yes"] },

  // Section D: usability and cultural appropriateness (intervention group, endline only)
  usability("34", "The information provided by CerviHealthCoApp about cervical cancer and screening is clear and understandable."),
  usability("35", "The information provided is relevant to my needs concerning cervical cancer screening."),
  usability("36", "I find the application useful for learning about cervical cancer screening."),
  usability("37", "The application has increased my understanding of the importance of cervical cancer screening."),
  usability("38", "CerviHealthCoApp has helped me know where and how to access cervical cancer screening services."),
  usability("39", "The application is easy to navigate from one section to another."),
  usability("40", "I learned to use CerviHealthCoApp quickly without difficulty."),
  usability("41", "I can use the application without needing assistance from another person."),
  usability("42", "The application functions properly when I use its available features."),
  usability("43", "The language used in the application is appropriate for my cultural and linguistic background."),
  usability("44", "The pictures, illustrations and examples used in the application are appropriate and easy to understand."),
  usability("45", "The reminders and notifications provided by the application helped me plan to undergo cervical cancer screening."),
  usability("46", "Overall, I am satisfied with the quality of the application."),
];

export function needsSpecify(q: Question, answer: unknown) {
  return !!q.specify?.includes(answer as string);
}

// Knowledge score: the 11 True/False statements (16–26), 1 point per correct answer, total 0–11.
// "Don’t know" and incorrect answers score 0. Questions 14 (heard of it) and 15 (sources) describe
// awareness and are not scored. Pending the researcher's confirmation; answers are stored, so
// assessments can be rescored if the rule changes.
export const knowledgeScoringVersion = "appendix-II-2026-12-11-item-v1";
const knowledgeKey: Record<string, "True" | "False"> = {
  "16": "True",
  "17": "True",
  "18": "True",
  "19": "True",
  "20": "False",
  "21": "False",
  "22": "True",
  "23": "True",
  "24": "False",
  "25": "True",
  "26": "True",
};
export function scoreKnowledge(answers: Record<string, unknown>) {
  const items: Record<string, 0 | 1> = {};
  for (const [id, correct] of Object.entries(knowledgeKey)) items[id] = answers[id] === correct ? 1 : 0;
  const score = Object.values(items).reduce<number>((sum, point) => sum + point, 0);
  return { score, total: Object.keys(knowledgeKey).length, items };
}
