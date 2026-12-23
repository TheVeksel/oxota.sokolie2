import type { Metadata } from "next";

import { Header } from "../../components/home/Header";
import { AccommodationPricePage } from "../../components/pricing/AccommodationPricePage";

export const metadata: Metadata = {
  title: "Аренда домов для проживания",
  description:
    "Дома на территории охотничьих угодий Соколье: Медвежья берлога, Лисья нора и Мишкин бор. Цены, фото, условия заезда и онлайн-бронирование на sokolie-camp.ru.",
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
