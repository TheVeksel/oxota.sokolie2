import type { Metadata } from "next";

import { Header } from "../../components/home/Header";
import { ContactsPage } from "../../components/contacts/ContactsPage";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Адрес офиса охотничьих угодий в Соколье (Всеволожск, Колтушское шоссе 109), часы работы, телефоны егерей и карта угодий.",
  alternates: {
    canonical: "/contacts",
  },
};

export default function ContactsRoute() {
  return (
    <>
      <Header />
      <ContactsPage />
    </>
  );
}
