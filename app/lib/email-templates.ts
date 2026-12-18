import type { NewsletterDraft } from "./subscribers";

/** Ready-to-edit emails. {name} becomes each person's first name. Words are a starting point: change them to fit the moment. */
export type EmailTemplate = { id: string; label: string; group: "Season" | "Sell" | "Keep in touch"; audience: string; draft: NewsletterDraft };

const shop = { buttonLabel: "Shop now", buttonLink: "/shop" };

export const EMAIL_TEMPLATES: EmailTemplate[] = [
  { id: "christmas", label: "Christmas", group: "Season", audience: "all", draft: { subject: "Christmas gifts that arrive on time", heading: "Sort your Christmas gifts early, {name}.", body: "Christmas is close and delivery gets busy in the last two weeks of December. If you are sending a gift to someone in another state, order now so it lands before the 24th.\n\nYou pay securely online and get a delivery code. The rider only hands over the parcel when the code is given, so the gift gets to the right person.", ...shop, buttonLabel: "Pick a gift" } },
  { id: "new-year", label: "New Year", group: "Season", audience: "all", draft: { subject: "New year, new things for your home", heading: "Happy new year, {name}.", body: "Thank you for shopping with us last year. We have new things lined up for this one and we will tell you first when they land.\n\nIf you have been waiting to treat yourself, this is a good week to do it.", ...shop } },
  { id: "valentine", label: "Valentine's Day", group: "Season", audience: "all", draft: { subject: "A Valentine's gift they will actually use", heading: "Valentine's is on the 14th, {name}.", body: "Skip the last-minute rush. Pick something they will use every day and we will deliver it to them, anywhere in Nigeria.\n\nOrder by the 9th for delivery outside your state.", ...shop, buttonLabel: "Find a gift" } },
  { id: "mothers-day", label: "Mother's Day", group: "Season", audience: "all", draft: { subject: "Something nice for Mummy", heading: "Mother's Day is coming, {name}.", body: "She does a lot. Send her something she will enjoy, delivered straight to her door with a delivery code so it gets to her and nobody else.", ...shop, buttonLabel: "Shop for her" } },
  { id: "sallah", label: "Eid / Sallah", group: "Season", audience: "all", draft: { subject: "Barka da Sallah from us", heading: "Barka da Sallah, {name}.", body: "Wishing you and your family a joyful Eid. If you are getting gifts or getting your home ready for visitors, order early so your parcel arrives before the holiday.", ...shop } },
  { id: "easter", label: "Easter", group: "Season", audience: "all", draft: { subject: "Easter is this weekend", heading: "Happy Easter in advance, {name}.", body: "Easter is a long weekend and riders take a break too. Order by Wednesday so it gets to you before the holiday.", ...shop } },
  { id: "childrens-day", label: "Children's Day", group: "Season", audience: "all", draft: { subject: "For the little ones on Children's Day", heading: "Children's Day is on the 27th.", body: "A small treat for the children in your life, delivered to your door. Order a few days ahead so it arrives in time.", ...shop } },
  { id: "fathers-day", label: "Father's Day", group: "Season", audience: "all", draft: { subject: "Daddy deserves something nice too", heading: "Father's Day is on Sunday, {name}.", body: "Get him something useful. Order by Wednesday for delivery before Sunday.", ...shop, buttonLabel: "Shop for him" } },
  { id: "back-to-school", label: "Back to school", group: "Season", audience: "all", draft: { subject: "Getting ready for resumption?", heading: "School resumes soon.", body: "If you are restocking the house before resumption, we have a few things that make busy mornings easier. Order this week to have them before the rush.", ...shop } },
  { id: "independence", label: "Independence Day", group: "Season", audience: "all", draft: { subject: "Happy Independence Day", heading: "Happy Independence Day, {name}.", body: "We are a small Nigerian business, and we are grateful for every order from people like you. Enjoy the holiday.", ...shop } },
  { id: "black-friday", label: "Black Friday", group: "Season", audience: "all", draft: { subject: "Our Black Friday prices are live", heading: "Black Friday is here, {name}.", body: "Prices are down on selected items until Monday night. Stock is limited and once a size or colour is gone, it is gone.\n\nSame secure payment and delivery code as always.", ...shop, buttonLabel: "See the deals" } },
  { id: "payday", label: "Month end (payday)", group: "Season", audience: "all", draft: { subject: "Salary week treat", heading: "It is salary week, {name}.", body: "If you have had something in your cart for a while, this is the week to get it. Delivery takes 2 to 7 working days anywhere in Nigeria.", ...shop } },
  { id: "new-arrival", label: "New product", group: "Sell", audience: "all", draft: { subject: "Just in: [product name]", heading: "Something new, {name}.", body: "We just added [product name]. [One line on why people will like it.]\n\nThe first batch is small. If you want one, order early.", buttonLabel: "Take a look", buttonLink: "/shop" } },
  { id: "offer", label: "Offer or sale", group: "Sell", audience: "all", draft: { subject: "[x]% off until [day]", heading: "A little something for you, {name}.", body: "Use code [CODE] at checkout for [x]% off. It works until [day] at midnight.\n\nPay securely online and get your delivery code by email.", buttonLabel: "Use my code", buttonLink: "/shop" } },
  { id: "low-stock", label: "Almost sold out", group: "Sell", audience: "all", draft: { subject: "[product name] is almost gone", heading: "Only a few left, {name}.", body: "[product name] has been moving fast and we have just a few left. We will restock, but it may take a few weeks.", buttonLabel: "Get yours", buttonLink: "/shop" } },
  { id: "restock", label: "Back in stock", group: "Sell", audience: "all", draft: { subject: "[product name] is back", heading: "It is back, {name}.", body: "[product name] is in stock again. The last batch went quickly, so do not wait too long.", buttonLabel: "Shop it now", buttonLink: "/shop" } },
  { id: "miss-you", label: "We miss you", group: "Keep in touch", audience: "lapsed:60", draft: { subject: "We have not seen you in a while, {name}", heading: "We miss you, {name}.", body: "It has been a while since your last order and we wanted to say hello. We have added new things since then.\n\nIf something did not go well last time, reply to this email and tell us. We read every reply.", buttonLabel: "See what is new", buttonLink: "/shop" } },
  { id: "changes", label: "We made some changes", group: "Keep in touch", audience: "all", draft: { subject: "We made some changes", heading: "A quick update, {name}.", body: "We have been working on [what changed, for example faster delivery to the North or a new way to pay]. [One line on what it means for them.]\n\nThank you for sticking with us.", buttonLabel: "Visit the store", buttonLink: "/" } },
  { id: "thinking", label: "Thinking of you", group: "Keep in touch", audience: "customers", draft: { subject: "Just checking in, {name}", heading: "How is everything, {name}?", body: "We hope you are enjoying your order. If you ever need help with it, reply to this email or send us a message on WhatsApp.\n\nThank you for buying from a small Nigerian business. It means a lot.", buttonLabel: "Leave a review", buttonLink: "/" } },
];

/** A date in the coming year that is worth an email, and the day to send it. */
export type SeasonDate = { id: string; name: string; date: string; sendOn: string; template: string; note?: string };

const iso = (d: Date) => d.toISOString().slice(0, 10);
const utc = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d));
const plusDays = (d: Date, n: number) => new Date(d.getTime() + n * 86_400_000);

/** Easter Sunday (Gregorian), by the anonymous algorithm. */
function easter(y: number) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  return utc(y, Math.floor((h + l - 7 * m + 114) / 31), ((h + l - 7 * m + 114) % 31) + 1);
}
/** The nth given weekday (0 is Sunday) of a month. */
function nthWeekday(y: number, month: number, weekday: number, n: number) {
  const first = utc(y, month, 1);
  return plusDays(first, ((weekday - first.getUTCDay() + 7) % 7) + (n - 1) * 7);
}
/** Expected Eid dates. The real day depends on the moon, so they can move by a day. */
const EID_FITR: Record<number, string> = { 2027: "2027-03-10", 2028: "2028-02-27", 2029: "2029-02-15" };
const EID_ADHA: Record<number, string> = { 2027: "2027-05-17", 2028: "2028-05-05", 2029: "2029-04-24" };

/** Season dates from today for the next 12 months, soonest first. Send days are a few days ahead so delivery lands in time. */
export function seasonCalendar(today: string): SeasonDate[] {
  const start = new Date(`${today}T00:00:00Z`);
  const end = plusDays(start, 366);
  const out: SeasonDate[] = [];
  const add = (id: string, name: string, date: Date, lead: number, template: string, note?: string) => {
    const sendOn = plusDays(date, -lead);
    if (date >= start && date <= end) out.push({ id: `${id}-${iso(date)}`, name, date: iso(date), sendOn: iso(sendOn < start ? start : sendOn), template, note });
  };
  const year = start.getUTCFullYear();
  for (const y of [year, year + 1]) {
    add("new-year", "New Year", utc(y, 1, 1), 3, "new-year");
    add("valentine", "Valentine's Day", utc(y, 2, 14), 10, "valentine", "Send 10 days ahead so out-of-state orders arrive in time.");
    add("mothers-day", "Mother's Day (Mothering Sunday)", plusDays(easter(y), -21), 10, "mothers-day");
    if (EID_FITR[y]) add("eid-fitr", "Eid al-Fitr (Sallah)", new Date(`${EID_FITR[y]}T00:00:00Z`), 7, "sallah", "Expected date. It can move by a day.");
    add("easter", "Easter", easter(y), 7, "easter");
    add("childrens-day", "Children's Day", utc(y, 5, 27), 7, "childrens-day");
    if (EID_ADHA[y]) add("eid-adha", "Eid al-Adha (Sallah)", new Date(`${EID_ADHA[y]}T00:00:00Z`), 7, "sallah", "Expected date. It can move by a day.");
    add("fathers-day", "Father's Day", nthWeekday(y, 6, 0, 3), 7, "fathers-day");
    add("back-to-school", "School resumption", nthWeekday(y, 9, 1, 2), 10, "back-to-school", "Most schools resume in the second week of September.");
    add("independence", "Independence Day", utc(y, 10, 1), 2, "independence");
    add("black-friday", "Black Friday", plusDays(nthWeekday(y, 11, 4, 4), 1), 1, "black-friday");
    add("christmas", "Christmas", utc(y, 12, 25), 18, "christmas", "Send early. Delivery gets slow from mid-December.");
  }
  // The next two month ends, when most people get paid.
  for (let i = 0; i < 2; i += 1) {
    const d = utc(start.getUTCFullYear(), start.getUTCMonth() + 1 + i, 25);
    add("payday", "Month end (salary week)", d, 0, "payday");
  }
  return out.sort((a, b) => a.sendOn.localeCompare(b.sendOn));
}

/** Lagos is UTC+1 all year. Turns a Lagos day and hour into the UTC time stored on a job. */
export const lagosToUtc = (day: string, hour: number, minute = 0) => new Date(Date.UTC(Number(day.slice(0, 4)), Number(day.slice(5, 7)) - 1, Number(day.slice(8, 10)), hour - 1, minute)).toISOString();
export const lagosToday = (now = new Date()) => now.toLocaleDateString("en-CA", { timeZone: "Africa/Lagos" });
export const lagosHour = (now = new Date()) => Number(now.toLocaleString("en-GB", { timeZone: "Africa/Lagos", hour: "2-digit", hour12: false }));

/** The next time the clock in Lagos shows this hour, as UTC. */
export function nextSendTime(hour: number, now = new Date()) {
  const today = lagosToday(now);
  const at = lagosToUtc(today, hour);
  if (new Date(at).getTime() > now.getTime()) return at;
  const tomorrow = new Date(`${today}T12:00:00Z`); tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
  return lagosToUtc(tomorrow.toISOString().slice(0, 10), hour);
}
