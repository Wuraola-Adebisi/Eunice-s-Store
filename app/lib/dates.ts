/** Adds working days (Monday to Friday) to a date. */
export function addWorkingDays(from: Date, days: number) {
  const date = new Date(from);
  let left = days;
  while (left > 0) {
    date.setDate(date.getDate() + 1);
    const day = date.getDay();
    if (day !== 0 && day !== 6) left -= 1;
  }
  return date;
}

export function deliveryWindow(min: number, max: number, from = new Date()) {
  const format = new Intl.DateTimeFormat("en-NG", { weekday: "long", day: "numeric", month: "long", timeZone: "Africa/Lagos" });
  return `${format.format(addWorkingDays(from, min))} to ${format.format(addWorkingDays(from, max))}`;
}
