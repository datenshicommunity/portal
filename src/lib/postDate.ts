// One fixed locale and time zone, so the server-rendered date matches what the browser renders.
const formatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "Asia/Jakarta",
});

export const formatPostDate = (date: string) => formatter.format(new Date(date));
