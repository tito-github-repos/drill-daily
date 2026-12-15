import type { Metadata } from "next";

export const SITE_URL = "https://www.dodaily.co.in";
const OG_IMAGE = "/img/dd-logo.png";

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} | Do Daily`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Do Daily",
      locale: "en_IN",
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary", title: fullTitle, description, images: [OG_IMAGE] },
  };
}