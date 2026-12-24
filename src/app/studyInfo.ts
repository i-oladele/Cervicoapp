import { screeningCenters } from "../../supabase/functions/server/facilities";

// Study details shown to participants. Fill these in from the researcher before
// study use. Empty values are hidden in the app (nothing is shown as a placeholder).

type Bilingual = { en: string; yo: string };

export const studyInfo = {
  researcherName: "Oyedero Lolade Comfort",
  institution: "University of Ibadan",
  // Shown on the consent screen as the contact for questions and withdrawal.
  researcherPhone: "+234 803 371 1510",
  researcherEmail: "loladeoyedero@gmail.com",
  // Full committee name, if the researcher wants it shown alongside the number.
  ethicsCommittee: "",
  ethicsApprovalNumber: "OSHREC/PRS/2026/842/01/360",
};

// Hospitals in the intervention group, offered at registration. Not all of them screen: see
// screeningFacilities below. `details` holds the verified
// clinic days, opening hours and cost in each language, for example
// { en: "Tuesdays and Thursdays, 8am–2pm. Free during the study.", yo: "..." }.
// While it is empty the app asks the participant to check with the research assistant.
export const studyFacilities: { id: string; name: string; details: Bilingual }[] = [
  { id: "asubiaro", name: "State Specialist Hospital, Asubiaro, Osogbo", details: { en: "Screening day: Fridays (gynaecology clinic), 8am–4pm. Cost: free.", yo: "Ọjọ́ àyẹ̀wò: ọjọ́ Ẹtì (Friday), ní ilé ìwòsàn àwọn obìnrin (gynaecology clinic), láti aago mẹ́jọ àárọ̀ sí aago mẹ́rin ìrọ̀lẹ́. Owó: ọ̀fẹ́ ni." } },
  { id: "oke-ogbo", name: "State Hospital, Oke-Ogbo, Ile-Ife", details: { en: "Health education on cervical cancer only. Screening is not done here.", yo: "Ẹ̀kọ́ ìlera nípa jẹjẹrẹ ọrùn ilé-ọmọ nìkan. A kì í ṣe àyẹ̀wò níbí." } },
];

// The hospitals where a screening date can be booked.
export const screeningFacilities = studyFacilities.filter((f) => screeningCenters.includes(f.id));

export const facilityName = (id: string) => studyFacilities.find((f) => f.id === id)?.name || id;
