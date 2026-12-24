export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://andaman-living-phuket.vercel.app"
).replace(/\/$/, "");

export const site = {
  name: "Andaman Living Phuket",
  tagline: "Phuket Real Estate",
  lineId: "@497vvrfv",
  phone: "076-999-999",
  phoneHref: "tel:+6676999999",
  email: "boycs.thanawat@gmail.com",
  address: "---",
  lineUrl: "https://lin.ee/sewPlE4",
};

export const abs = (path: string) => path.startsWith("https://") ? path : `${SITE_URL}${path}`;
