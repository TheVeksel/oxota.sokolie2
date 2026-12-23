import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Check,
  Clock,
  Home,
  Mail,
  MapPin,
  Phone,
  Ruler,
  Users,
} from "lucide-react";

import { CampPromoSection } from "../camp/CampPromoSection";
import {
  campAddress,
  campEmail,
  campHost,
  campHours,
  campHouses,
  campPhone,
  campPhoneHref,
  campUrl,
  type CampHouse,
} from "../camp/campData";

function HouseSection({ house, index }: { house: CampHouse; index: number }) {
  const [cover, ...rest] = house.gallery;

  return (
    <section
      id={house.id}
      className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 lg:px-10"
    >
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm text-white/80">
            <Home className="h-4 w-4 text-[#d7c7a0]" />
            Дом {index + 1} из {campHouses.length}
          </div>
          <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
            {house.name}
          </h2>
          <p className="mt-3 text-lg text-white/70">{house.summary}</p>
        </div>
        <div className="flex flex-wrap gap-2 text-sm text-white/78">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2">
            <Users className="h-4 w-4 text-[#d7c7a0]" /> {house.capacity}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2">
            <Ruler className="h-4 w-4 text-[#d7c7a0]" /> {house.area}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2">
            <BedDouble className="h-4 w-4 text-[#d7c7a0]" /> {house.beds}
          </span>
        </div>
      </div>

      <div className="mt-10 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="grid grid-cols-2 gap-4">
          <div className="relative col-span-2 min-h-[22rem] overflow-hidden rounded-[30px] border border-white/10 bg-[#0a100a]">
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              sizes="(min-width: 1280px) 640px, 100vw"
              className="object-cover"
            />
          </div>
          {rest.map((image) => (
            <div
              key={image.src}
              className="relative min-h-[12rem] overflow-hidden rounded-[24px] border border-white/10 bg-[#0a100a]"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1280px) 320px, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <div className="space-y-4 rounded-[28px] border border-white/10 bg-white/[0.035] p-6 text-base leading-7 text-white/72">
            {house.description.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            {house.amenities.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-white/78"
              >
                <Check className="h-4 w-4 shrink-0 text-[#d7c7a0]" />
                {item}
              </div>
            ))}
          </div>

          <div className="rounded-[30px] border border-[#d7c7a0]/25 bg-[linear-gradient(135deg,rgba(215,199,160,0.18),rgba(215,199,160,0.06))] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.28)]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-[#ead9b6]">
                  Стоимость
                </p>
                <p className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-white">
                  {house.price}
                </p>
                <p className="mt-1 text-sm text-white/70">{house.priceNote}</p>
              </div>
              <a
                href={house.bookingUrl}
                target="_blank"
                rel="noopener"
                className="group inline-flex items-center gap-2 rounded-full bg-[#d7c7a0] px-6 py-3.5 text-sm font-semibold text-[#0b0f0b] transition hover:bg-[#ead9b6]"
              >
                Забронировать
                <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
            <ul className="mt-5 space-y-2 border-t border-white/10 pt-5 text-sm leading-6 text-white/72">
              {house.rules.map((rule) => (
                <li key={rule} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d7c7a0]" />
                  {rule}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-white/50">
              Актуальные цены и свободные даты на {campHost}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AccommodationPricePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#050705] text-white selection:bg-[#b49b6a]/30 selection:text-white">
      <section className="relative overflow-hidden border-b border-white/8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(215,199,160,0.16),transparent_24%),radial-gradient(circle_at_82%_18%,rgba(76,35,24,0.18),transparent_20%),linear-gradient(135deg,rgba(7,11,7,0.97),rgba(7,11,7,0.82))]" />

        <div className="relative mx-auto max-w-7xl px-6 pb-10 pt-20 lg:px-10">
          <Link
            href="/price-list"
            className="inline-flex items-center gap-2 text-sm text-white/62 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />К охотничьему прайсу
          </Link>

          <div className="mt-8 max-w-4xl">
            <p className="text-xs uppercase tracking-[0.35em] text-[#d7c7a0]">
              Проживание
            </p>
            <h1 className="mt-4 text-5xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-6xl">
              Дома на территории охотничьих угодий
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/70">
              Для охотников, рыбаков и всех, кто хочет отдохнуть в лесу у реки.
              Дома принадлежат базе отдыха «Соколье»: там же подробные описания,
              все фотографии и онлайн-бронирование без посредников.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {campHouses.map((house) => (
              <Link
                key={house.id}
                href={`#${house.id}`}
                className="group relative min-h-[15rem] overflow-hidden rounded-[30px] border border-white/10"
              >
                <Image
                  src={house.gallery[0].src}
                  alt={house.gallery[0].alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050705]/95 via-[#050705]/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xl font-semibold">{house.name}</p>
                  <p className="mt-1 text-sm text-white/70">
                    {house.capacity} · {house.area}
                  </p>
                  <p className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#f3e5c0]">
                    {house.price} {house.priceNote}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CampPromoSection showAccommodationLink={false} showHouses={false} />

      {campHouses.map((house, index) => (
        <HouseSection key={house.id} house={house} index={index} />
      ))}

      <section className="mx-auto max-w-7xl px-6 pb-24 pt-8 lg:px-10">
        <div className="grid gap-6 rounded-[36px] border border-white/10 bg-white/[0.035] p-7 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[#d7c7a0]">
              Бронь и вопросы
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Выберите даты онлайн или позвоните на базу
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/68">
              На {campHost} свободные даты видно сразу. Если остались вопросы о
              проживании, напишите или позвоните: до приезда расскажут, как
              добраться.
            </p>
            <a
              href={campUrl}
              target="_blank"
              rel="noopener"
              className="group mt-7 inline-flex items-center gap-2 rounded-full bg-[#d7c7a0] px-6 py-3.5 text-sm font-semibold text-[#0b0f0b] transition hover:bg-[#ead9b6]"
            >
              Перейти на {campHost}
              <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="space-y-3 text-sm text-white/78">
            <a
              href={campPhoneHref}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 transition hover:border-[#d7c7a0]/40"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#d7c7a0]" />
              {campPhone}
            </a>
            <a
              href={`mailto:${campEmail}`}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 transition hover:border-[#d7c7a0]/40"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#d7c7a0]" />
              {campEmail}
            </a>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
              <Clock className="h-4 w-4 shrink-0 text-[#d7c7a0]" />
              {campHours}
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d7c7a0]" />
              {campAddress}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
