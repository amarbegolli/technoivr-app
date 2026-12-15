import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/sections/Hero";
import WhatWeOffer from "@/components/sections/WhatWeOffer";
import ProjectsShowcase from "@/components/sections/ProjectsShowcase";
import BauderShield from "@/components/sections/BauderShield";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <WhatWeOffer />
      <ProjectsShowcase />
      <BauderShield />
    </>
  );
}