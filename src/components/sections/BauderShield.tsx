import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Reveal from "@/components/Reveal";

export default function BauderShield() {
  const t = useTranslations("Bauder");

  const features = [t("feature1"), t("feature2"), t("feature3")];

  return (
    <section className="bg-white py-16 md:py-20 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <Reveal direction="left">
          <div className="relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-gray-100 shadow-2xl">
              <Image
                src="/images/hero/batllavica-hidroizolim.jpg"
                alt={t("imageAlt")}
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-6 right-6 rounded-2xl bg-white/95 backdrop-blur px-5 py-4 shadow-lg border border-gray-100 flex items-center gap-4">
              <span className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                {t("badgeNumber")}
              </span>
              <div>
                <p className="font-semibold text-primary">{t("badgeTitle")}</p>
                <p className="text-sm text-gray-600">{t("badgeSubtitle")}</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal direction="right" delay={150}>
          <div className="text-center lg:text-left pb-8 lg:pb-0">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0f2942] mb-5">
              {t.rich("title", {
                brand: (chunks) => <span className="text-primary">{chunks}</span>,
              })}
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-xl mx-auto lg:mx-0 mb-8">
              {t.rich("text", {
                strong: (chunks) => (
                  <strong className="text-[#0f2942]">{chunks}</strong>
                ),
              })}
            </p>

            <ul className="space-y-3 text-left max-w-md mx-auto lg:mx-0 mb-8">
              {features.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="mt-1 w-5 h-5 rounded-full bg-accent/15 text-accent flex items-center justify-center text-xs" aria-hidden="true">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex justify-center lg:justify-start">
              <Link
                href="/gallery"
                className="border-2 border-primary text-primary px-8 py-3.5 rounded-lg font-medium hover:bg-primary/5 transition text-center"
              >
                {t("cta")}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}