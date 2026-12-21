import type { Metadata } from "next";

import { Header } from "../../components/home/Header";
import { PriceListPage } from "../../components/pricing/PriceListPage";

export const metadata: Metadata = {
  title: "Прайс-лист на охоту",
  description:
    "Актуальные цены на охоту в Ленинградской области: лось, кабан, пушнина, бобр и птица. Стоимость путёвок и охотничьих ресурсов в угодьях Соколье.",
  alternates: {
    canonical: "/price-list",
  },
};

export default function PriceListRoute() {
  return (
    <>
      <Header />
      <PriceListPage />
    </>
  );
}
