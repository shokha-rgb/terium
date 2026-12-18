// Brand settings. Links come from env so they can be changed without code edits.
export const site = {
  name: "Terium",
  domain: "terium.kz",
  tagline: "Дерматолог в чате. Анонимно.",
  price: 4990,
  followUpPrice: 2990,
  doctorShare: 0.7,
  responseHours: 2,
  instagram: "https://instagram.com/terium",
  tiktok: "https://www.tiktok.com/@terium.kz",
  // Waitlist lives in a Telegram channel/bot until the Kazakhstan-hosted backend is live.
  waitlistUrl: process.env.NEXT_PUBLIC_WAITLIST_URL ?? "https://t.me/terium_kz",
  doctorContactUrl:
    process.env.NEXT_PUBLIC_DOCTOR_CONTACT_URL ?? "https://t.me/terium_kz",
};

export function tenge(n: number) {
  return `${n.toLocaleString("ru-RU").replace(/,/g, " ")} ₸`;
}
