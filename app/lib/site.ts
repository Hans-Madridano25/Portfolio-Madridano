const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const vercelUrl = (
  process.env.VERCEL_ENV === "production"
    ? process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
    : process.env.VERCEL_URL
)?.trim();

export const site = {
  name: "Zedy Hans Madridano",
  title: "Zedy Hans Madridano | System Developer & Full-Stack Web Developer",
  description:
    "The portfolio of Zedy Hans Madridano, a system developer and full-stack web developer at Cotta Realty & Development Corporation.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "zedhansmadridano@gmail.com",
  profileLinks: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/zedy-hans-madridano" },
    { name: "GitHub", url: "https://github.com/Hans-Madridano25" },
  ],
  url: configuredUrl || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"),
};

export const isIndexableDeployment =
  process.env.VERCEL_ENV === undefined
    ? process.env.NODE_ENV === "production"
    : process.env.VERCEL_ENV === "production";
