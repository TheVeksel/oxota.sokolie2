import type { Metadata } from "next";

import { Header } from "../../components/home/Header";
import { AccommodationPricePage } from "../../components/pricing/AccommodationPricePage";

export const metadata: Metadata = {
  title: "Аренда домов для проживания",
  description:
    "Гостевые дома на территории охотничьих угодий в Соколье: Медвежья берлога, Лисья нора. Цены на проживание, фото и условия аренды.",
  alternates: {
    canonical: "/accommodation-prices",
  },
};

export default function AccommodationPricesRoute() {
  return (
    <>
      <Header />
      <AccommodationPricePage />
    </>
  );
}
