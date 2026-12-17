import { FaPhone, FaWhatsapp } from "react-icons/fa";
import { useTranslations } from "next-intl";
import TrackedLink from "@/components/sections/TrackedLink";

const PHONE = "+38344474170";
const WHATSAPP = "38344474170";

export default function FloatingContact() {
  const t = useTranslations("Floating");
  const whatsappUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    t("whatsappMessage")
  )}`;

  return (
    <div
      className="fixed right-4 z-30 flex flex-col gap-3"
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
    >
      {/* Telefoni shfaqet vetëm në mobile, ku thirrja është e mundur me një prekje */}
      <TrackedLink
        href={`tel:${PHONE}`}
        eventName="floating_click_phone"
        className="sm:hidden flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white shadow-lg transition hover:scale-110 hover:bg-accent-dark"
      >
        <FaPhone size={22} aria-hidden="true" />
        <span className="sr-only">{t("call")}</span>
      </TrackedLink>

      <div className="relative">
        <span
          className="absolute inset-0 rounded-full bg-[#25D366] animate-soft-pulse"
          aria-hidden="true"
        />
        <TrackedLink
          href={whatsappUrl}
          eventName="floating_click_whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-110"
        >
          <FaWhatsapp size={30} aria-hidden="true" />
          <span className="sr-only">{t("whatsapp")}</span>
        </TrackedLink>
      </div>
    </div>
  );
}