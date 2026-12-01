const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const vercelUrl = (
  process.env.VERCEL_ENV === "production"
    ? process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
    : process.env.VERCEL_URL
)?.trim();

export const site = {
  name: "Zedy Hans Madridano",
  title: "Zedy Hans Madridano | Web & App Developer",
  description:
    "The portfolio of Zedy Hans Madridano, an Information Technology student focused on web and app development.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "zedhansmadridano@gmail.com",
  url: configuredUrl || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"),
};

export const isIndexableDeployment =
  process.env.VERCEL_ENV === undefined
    ? process.env.NODE_ENV === "production"
    : process.env.VERCEL_ENV === "production";
