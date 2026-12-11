/**
 * Opening dates for the 2027 yatras. Nothing here is a guess: until a date is
 * officially announced, `date` stays empty and the page shows the expected
 * window and when the announcement is due.
 *
 * TO UPDATE when a date is announced: set `date` (YYYY-MM-DD), set
 * `announced` to the day it was announced, and change `lastUpdated` below.
 * The page, its "last updated" line and its Event markup update themselves.
 */

export interface ShrineDate {
  name: string;
  /** Official opening date, once announced. */
  date?: string;
  /** Day the date was announced (YYYY-MM-DD). */
  announced?: string;
  expectedWindow: string;
  howAnnounced: string;
  winterSeat?: string;
  place: string;
}

export interface YatraDates {
  year: number;
  lastUpdated: string;
  shrines: ShrineDate[];
}

export const charDhamDates2027: YatraDates = {
  year: 2027,
  lastUpdated: "2026-12-11",
  shrines: [
    {
      name: "Yamunotri",
      expectedWindow: "Late April or early May 2027",
      howAnnounced: "Traditionally opens on Akshaya Tritiya. The exact time is announced in spring.",
      winterSeat: "Kharsali (Khushimath)",
      place: "Uttarkashi district, Uttarakhand",
    },
    {
      name: "Gangotri",
      expectedWindow: "Late April or early May 2027",
      howAnnounced: "Traditionally opens on Akshaya Tritiya. The exact time is announced in spring.",
      winterSeat: "Mukhba",
      place: "Uttarkashi district, Uttarakhand",
    },
    {
      name: "Kedarnath",
      expectedWindow: "Late April or May 2027",
      howAnnounced: "Announced on Mahashivratri at the Omkareshwar temple in Ukhimath.",
      winterSeat: "Omkareshwar temple, Ukhimath",
      place: "Rudraprayag district, Uttarakhand",
    },
    {
      name: "Badrinath",
      expectedWindow: "Late April or May 2027",
      howAnnounced: "Announced on Basant Panchami at the Narendra Nagar palace in Tehri.",
      winterSeat: "Pandukeshwar and Jyotirmath",
      place: "Chamoli district, Uttarakhand",
    },
  ],
};

export const amarnathDates2027: YatraDates = {
  year: 2027,
  lastUpdated: "2026-12-11",
  shrines: [
    {
      name: "Amarnath Yatra begins",
      expectedWindow: "Late June or early July 2027",
      howAnnounced: "Announced by the Shri Amarnathji Shrine Board, usually in spring, along with the opening of registration.",
      place: "Amarnath cave, Jammu & Kashmir",
    },
    {
      name: "Amarnath Yatra ends",
      expectedWindow: "Raksha Bandhan (Shravan Purnima), August 2027",
      howAnnounced: "The yatra traditionally ends on Shravan Purnima. Confirmed in the Shrine Board's announcement.",
      place: "Amarnath cave, Jammu & Kashmir",
    },
  ],
};
