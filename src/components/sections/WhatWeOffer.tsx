import { useTranslations } from "next-intl";
import Reveal from "@/components/Reveal";

export default function WhatWeOffer() {
  const t = useTranslations("WhatWeOffer");

  return (
    <section className="py-16 bg-white">
      <Reveal className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#0f2942] mb-6">
          {t("title")}
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed">{t("text")}</p>
      </Reveal>
    </section>
  );
}