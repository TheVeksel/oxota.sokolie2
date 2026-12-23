import { ArrowRight, ArrowUpRight, CalendarCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { campActivities, campHost, campHouses, campUrl } from "./campData";

type CampPromoSectionProps = {
  // На главной ведём на страницу проживания, на самой странице проживания эта кнопка не нужна.
  showAccommodationLink?: boolean;
  // На странице проживания дома уже показаны выше, список справа не дублируем.
  showHouses?: boolean;
};

export function CampPromoSection({
  showAccommodationLink = true,
  showHouses = true,
}: CampPromoSectionProps) {
  return (
    <section id="camp" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
      <div className="relative overflow-hidden rounded-[40px] border border-[#d7c7a0]/20 shadow-2xl shadow-black/40">
        <Image
          src="/camp-river-night.jpg"
          alt="Дома базы отдыха Соколье на берегу реки вечером"
          fill
          sizes="(min-width: 1280px) 1200px, 100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,7,5,0.94)_0%,rgba(5,7,5,0.78)_45%,rgba(5,7,5,0.25)_100%)]" />

        <div
          className={`relative grid gap-10 p-6 sm:p-10 lg:p-14 ${showHouses ? "lg:grid-cols-[1.1fr_0.9fr]" : ""}`}
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d7c7a0]/25 bg-[#d7c7a0]/12 px-4 py-2 text-xs uppercase tracking-[0.3em] text-[#f3e5c0]">
              <CalendarCheck className="h-4 w-4" />
              Онлайн-бронирование
            </div>
            <h2 className="mt-6 max-w-xl text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
              Дома на территории угодий: для охоты и просто отдыха
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/75">
              База отдыха «Соколье» стоит в лесу на берегу реки Лепсари, в 40
              минутах от Петербурга. Приезжайте на охоту, на рыбалку или на
              выходные с семьёй. Свободные даты видно сразу, бронирование без
              посредников на {campHost}.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={campUrl}
                target="_blank"
                rel="noopener"
                className="group inline-flex items-center gap-2 rounded-full bg-[#d7c7a0] px-6 py-3.5 text-sm font-semibold text-[#0b0f0b] transition hover:bg-[#ead9b6]"
              >
                Забронировать онлайн
                <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              {showAccommodationLink && (
                <Link
                  href="/accommodation-prices"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/14"
                >
                  Дома и цены <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>

            <div className="mt-10 grid max-w-xl gap-3 sm:grid-cols-2">
              {campActivities.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-black/30 p-4 backdrop-blur-sm"
                >
                  <p className="text-sm font-medium text-[#f3e5c0]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-white/65">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {showHouses && (
            <div className="flex flex-col justify-end gap-3">
              {campHouses.map((house) => (
                <a
                  key={house.id}
                  href={house.bookingUrl}
                  target="_blank"
                  rel="noopener"
                  className="group flex items-center justify-between gap-3 rounded-3xl border border-white/12 bg-black/45 p-5 backdrop-blur-md transition hover:border-[#d7c7a0]/50 hover:bg-black/60"
                >
                  <div className="min-w-0">
                    <p className="text-lg font-medium text-white">
                      {house.name}
                    </p>
                    <p className="mt-1 text-sm text-white/60">
                      {house.capacity} · {house.area}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-4">
                    <div className="text-right">
                      <p className="whitespace-nowrap text-lg font-semibold text-[#f3e5c0]">
                        {house.price}
                      </p>
                      <p className="text-xs text-white/55">{house.priceNote}</p>
                    </div>
                    <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d7c7a0] sm:inline-flex text-[#0b0f0b] transition group-hover:bg-[#ead9b6]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
