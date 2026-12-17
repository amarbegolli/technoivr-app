import { getTranslations, setRequestLocale } from "next-intl/server";
import { prisma } from "@/lib/prisma";
import GalleryGrid from "@/components/sections/GalleryGrid";
import { getPageNumber } from "@/lib/pagination";
import { Link } from "@/i18n/navigation";
import Reveal from "@/components/Reveal";

export const revalidate = 300;

const PAGE_SIZE = 9;

export default async function GalleryPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Gallery");
  const tp = await getTranslations("Pagination");

  const query = await searchParams;
  const currentPage = getPageNumber(query.page);

  let photos: Awaited<ReturnType<typeof prisma.photo.findMany>> = [];
  let totalCount = 0;
  let isGalleryUnavailable = false;

  try {
    [photos, totalCount] = await Promise.all([
      prisma.photo.findMany({
        orderBy: { order: "asc" },
        skip: (currentPage - 1) * PAGE_SIZE,
        take: PAGE_SIZE,
      }),
      prisma.photo.count(),
    ]);
  } catch (error) {
    // Keep the public page available if the database is temporarily unreachable.
    console.error("Unable to load gallery photos:", error);
    isGalleryUnavailable = true;
  }

  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  return (
    <section className="max-w-6xl mx-auto px-4 py-12 sm:py-16 md:py-20">
      <Reveal>
        <div className="text-center mb-10 sm:mb-14 bg-gradient-to-b from-blue-100 to-white -mx-4 px-4 pt-8 sm:pt-10 pb-6 rounded-b-2xl">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t("title")}
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">{t("subtitle")}</p>
        </div>
      </Reveal>

      {isGalleryUnavailable ? (
        <div
          role="alert"
          className="mx-auto max-w-2xl rounded-xl border border-amber-200 bg-amber-50 px-6 py-5 text-center text-amber-950"
        >
          <p className="font-semibold">{t("unavailableTitle")}</p>
          <p className="mt-2 text-sm">{t("unavailableText")}</p>
        </div>
      ) : (
        <>
                  <GalleryGrid
            photos={photos.map((photo) => ({
              ...photo,
              caption:
                locale === "en" && photo.captionEn
                  ? photo.captionEn
                  : photo.caption,
            }))}
          />

          {photos.length === 0 && (
            <p className="text-center text-gray-500">{t("empty")}</p>
          )}
        </>
      )}

      {!isGalleryUnavailable && totalPages > 1 && (
        <div className="flex flex-wrap justify-center items-center gap-2 mt-10 sm:mt-12">
          {currentPage > 1 && (
            <Link
              href={`/gallery?page=${currentPage - 1}`}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50"
            >
              {tp("previous")}
            </Link>
          )}

          <span className="text-sm text-gray-600 px-4">
            {tp("page", { current: currentPage, total: totalPages })}
          </span>

          {currentPage < totalPages && (
            <Link
              href={`/gallery?page=${currentPage + 1}`}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50"
            >
              {tp("next")}
            </Link>
          )}
        </div>
      )}
    </section>
  );
}