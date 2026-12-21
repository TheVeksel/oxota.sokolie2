import type { Metadata } from "next";

import { Header } from "../../components/home/Header";
import { GalleryPage } from "../../components/gallery/GalleryPage";

export const metadata: Metadata = {
  title: "Фотогалерея",
  description:
    "Фотографии охотничьих угодий в Соколье: территория, леса Ленинградской области, гостевые дома и обстановка внутри.",
  alternates: {
    canonical: "/gallery",
  },
};

export default function GalleryRoute() {
  return (
    <>
      <Header />
      <GalleryPage />
    </>
  );
}
