import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Reveal from "@/components/Reveal";

const CONTACT_EMAIL = "technoivr9@gmail.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Privacy" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Privacy");

  const sections = [1, 2, 3, 4, 5, 6] as const;

  return (
    <section className="py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4 text-gray-700 leading-relaxed">
        <Reveal>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0f2942] mb-2">
            {t("title")}
          </h1>
          <p className="text-sm text-gray-500 mb-10">{t("updated")}</p>
        </Reveal>
        {sections.map((n) => (
          <div key={n}>
            <h2 className="text-xl font-bold text-[#0f2942] mt-8 mb-3">
              {t(`s${n}Title`)}
            </h2>
            <p>{t(`s${n}Text`)}</p>
          </div>
        ))}

        <h2 className="text-xl font-bold text-[#0f2942] mt-8 mb-3">
          {t("s7Title")}
        </h2>
        <p>
          {t("s7Text")}{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-[#e8730a] hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </section>
  );
}