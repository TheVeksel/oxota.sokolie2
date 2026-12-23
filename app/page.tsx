import { AboutSection } from "../components/home/AboutSection";
import { CampPromoSection } from "../components/camp/CampPromoSection";
import { ContactSection } from "../components/home/ContactSection";
import { FeaturesSection } from "../components/home/FeaturesSection";
import { GallerySection } from "../components/home/GallerySection";
import { Header } from "../components/home/Header";
import { HeroSection } from "../components/home/HeroSection";
import { HuntTypesSection } from "../components/home/HuntTypesSection";
import { NewsSection } from "../components/home/NewsSection";
import {
  officeAddress,
  officeEmail,
  officePhone,
} from "../components/contacts/contactData";
import { siteName, siteUrl } from "@/lib/site";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: siteName,
  url: siteUrl,
  logo: `${siteUrl}/logo.jpg`,
  image: `${siteUrl}/logo.jpg`,
  description:
    "Охотничьи угодья в Ленинградской области: охота на лося, кабана, пушнину и птицу с проживанием.",
  telephone: officePhone,
  email: officeEmail,
  address: {
    "@type": "PostalAddress",
    streetAddress: officeAddress,
    addressLocality: "Всеволожск",
    addressRegion: "Ленинградская область",
    addressCountry: "RU",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Wednesday", "Thursday", "Friday"],
      opens: "11:00",
      closes: "17:00",
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main className="min-h-screen overflow-x-hidden bg-[#050705] text-white selection:bg-[#b49b6a]/30 selection:text-white">
        <HeroSection />
        <AboutSection />
        <CampPromoSection />
        <FeaturesSection />
        <HuntTypesSection />
        <GallerySection />
        <NewsSection />
        <ContactSection />
      </main>
    </>
  );
}
