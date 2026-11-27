/**
 * Night Train — the timetable is the engine.
 *
 * Everything in this kit is read off one working timetable: five
 * stations, their arrival and departure times, the distance from
 * Kellhaven, and the platform at each end. The departure board on the
 * journey page, the leg summary in the booking email, the fold-out
 * itinerary and its route map are all just the timetable, laid out
 * four different ways.
 *
 * Money is integer cents; times are fixed strings in 24-hour railway
 * time. The railway, the cities and the passenger are fictional.
 */

export const railway = {
  name: "The Aurora Line",
  operator: "Aurora Line Railways",
  tagline: "Sleep your way north.",
  addressLines: ["1 Lantern Yard", "Kellhaven, KH 1042"],
  phone: "+1 (555) 014-2077",
  phoneHref: "tel:+15550142077",
  email: "berths@auroraline.example",
  site: "auroraline.example",
} as const;

export const passenger = {
  firstName: "Mara",
  lastName: "Lindqvist",
  fullName: "Mara Lindqvist",
} as const;

export const train = {
  number: "47",
  name: "Aurora Night Express",
  dateLabel: "Sunday, 14 March 2027",
  dateShort: "Sun 14 Mar 2027",
  arrivalDateShort: "Mon 15 Mar 2027",
  boarding: "Boarding from 21:05",
} as const;

export const ticket = {
  code: "NT-2027-0314",
  kind: "Sleeper cabin",
  cabin: "Cabin 7",
  berth: "Berth 12 (lower)",
  manageHref: "https://auroraline.example/tickets/NT-2027-0314",
} as const;

/**
 * One row of the timetable. `arr` is null at the origin, `dep` is null
 * at the terminus, and a passing stop has neither doors nor platform.
 */
export interface Station {
  name: string;
  arr: string | null;
  dep: string | null;
  km: number;
  platform: string | null;
  board: string;
  note: string;
}

export const timetable: Station[] = [
  {
    name: "Kellhaven",
    arr: null,
    dep: "21:40",
    km: 0,
    platform: "Platform 3",
    board: "BOARDING",
    note: "Departure, Kellhaven Central. Check in at the carriage door.",
  },
  {
    name: "Duskhollow",
    arr: "23:02",
    dep: "23:05",
    km: 118,
    platform: "Platform 1",
    board: "ON TIME",
    note: "Three minutes. No boarding after the whistle.",
  },
  {
    name: "Thornmere",
    arr: "01:14",
    dep: "01:20",
    km: 264,
    platform: "Platform 2",
    board: "ON TIME",
    note: "Water stop. Stretch on the platform if you like — it is cold.",
  },
  {
    name: "Velden Crossing",
    arr: null,
    dep: "04:05",
    km: 431,
    platform: null,
    board: "PASSING",
    note: "The train slows for the crossing but does not open its doors.",
  },
  {
    name: "Brindlewick",
    arr: "07:15",
    dep: null,
    km: 588,
    platform: "Platform 2",
    board: "ARRIVES",
    note: "Terminus. Breakfast in the station hall until 08:30.",
  },
];

export const origin = timetable[0];
export const terminus = timetable[timetable.length - 1];

/** The leg the passenger actually bought: first station to last. */
export const leg = {
  from: origin.name,
  to: terminus.name,
  dep: origin.dep as string,
  arr: terminus.arr as string,
  km: terminus.km - origin.km,
} as const;

export interface PriceLine {
  label: string;
  detail: string;
  amountCents: number;
}

export const priceLines: PriceLine[] = [
  { label: `Sleeper fare, ${leg.from} → ${leg.to}`, detail: "cabin 7, berth 12", amountCents: 11800 },
  { label: "Dining-car supper", detail: "three courses, served at 22:30", amountCents: 1800 },
  { label: "Booking fee", detail: "per order", amountCents: 1200 },
];

export const totalCents = priceLines.reduce((sum, line) => sum + line.amountCents, 0);

export interface Carriage {
  name: string;
  body: string;
}

export const carriages: Carriage[] = [
  { name: "Your cabin", body: "Cabin 7, berth 12 (lower). A made-up bed, a reading lamp, a window blind and a door that locks from inside." },
  { name: "The dining car", body: "Supper at 22:30, nightcaps until 01:00, and coffee from 06:00 as the hills go past." },
  { name: "The observation lounge", body: "The last car on the train: armchairs, a wood stove, and the biggest windows on the line." },
];

export const travelNote =
  "Check in at Platform 3 from 21:05. The 21:40 departure cannot wait — but if you miss it, your ticket moves to the next night's train at no charge.";

export const finePrint = [
  "Tickets are non-refundable but transferable — give your code to a friend. Berths are made up from 22:00; the dining car takes the ticket code as payment for extras.",
  "The Aurora Line, Kellhaven and Brindlewick are fictional; no real railway or journey exists behind this ticket.",
];

/** Format integer cents as dollars, e.g. 14800 -> "$148.00". */
export function usd(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}
