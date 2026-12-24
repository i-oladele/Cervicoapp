// Study hospitals where screening can be booked. State Hospital, Oke-Ogbo gives health education
// on cervical cancer only and does not screen, so it must not be added here.
export const screeningCenters = ["asubiaro"];

// Weekdays on which each facility offers screening (0 = Sunday … 5 = Friday).
// Used by the booking screen and the server. A facility not listed here accepts any day.
export const screeningWeekdays: Record<string, number[]> = {
  asubiaro: [5],
};

// Dates on which a facility is closed, such as public holidays.
// Confirmed by the study team; add new dates here as they are announced.
export const closedDates: Record<string, string[]> = {
  asubiaro: ["2026-12-25", "2026-12-28", "2027-01-01"],
};

export function isClosedDate(facilityId: string, date: string) {
  return !!closedDates[facilityId]?.includes(date);
}

// `date` is YYYY-MM-DD; read as UTC so the weekday never depends on the device's time zone.
export function isScreeningDay(facilityId: string, date: string) {
  const days = screeningWeekdays[facilityId];
  return !days || days.includes(new Date(date + "T00:00:00Z").getUTCDay());
}
