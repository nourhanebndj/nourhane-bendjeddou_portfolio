import { Plus_Jakarta_Sans, Inter, Cairo } from "next/font/google";
import "./globals.css";
import { LangProvider } from "./i18n";
import { profile, skills } from "./data";
import { SITE_URL } from "./site";

const display = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-d" });
const body = Inter({ subsets: ["latin"], variable: "--font-b" });
const arabic = Cairo({ subsets: ["arabic", "latin"], weight: ["400", "600", "700", "800"], variable: "--font-ar" });

const title = "Nourhane Bendjeddou – Backend, data & WordPress developer";
const description =
  "Freelance backend, data and WordPress developer in Annaba, Algeria. Websites, mobile apps and data pipelines for agencies and brands in France.";
const image = { url: `${SITE_URL}og.jpg`, width: 1200, height: 630, alt: title };

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  alternates: { canonical: SITE_URL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    type: "website", url: SITE_URL, siteName: profile.name, title, description, images: [image],
    locale: "en_US", alternateLocale: ["fr_FR", "ar_DZ"],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#130C10" },
  ],
};

// Données structurées : aident Google à relier le site à la personne
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${SITE_URL}#website`, url: SITE_URL, name: profile.name, publisher: { "@id": `${SITE_URL}#person` } },
    {
      "@type": "ProfilePage", "@id": SITE_URL, url: SITE_URL, name: title, description,
      isPartOf: { "@id": `${SITE_URL}#website` }, mainEntity: { "@id": `${SITE_URL}#person` },
    },
    {
      "@type": "Person", "@id": `${SITE_URL}#person`, name: profile.name, url: SITE_URL,
      image: `${SITE_URL}images/photo_profil.webp`,
      jobTitle: "Backend, data and WordPress developer",
      address: { "@type": "PostalAddress", addressLocality: "Annaba", addressCountry: "DZ" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Badji Mokhtar University, Annaba" },
      knowsAbout: skills.flatMap(([, items]) => items),
      sameAs: [profile.github, profile.linkedin],
    },
  ],
};

// Thème et langue appliqués avant le premier rendu (pas de flash)
const init = `try{var d=document.documentElement,t=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");d.dataset.theme=t;var l=localStorage.getItem("lang");if(l){d.lang=l;d.dir=l==="ar"?"rtl":"ltr"}if(!sessionStorage.getItem("seen")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.load=""}catch(e){document.documentElement.dataset.theme="dark"}`;
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${arabic.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: init }} /></head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
