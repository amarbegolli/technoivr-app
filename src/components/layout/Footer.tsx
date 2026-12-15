import NextLink from "next/link";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white font-bold text-lg mb-3">TechnoIVR</h3>
          <div className="text-sm leading-relaxed">
            <p>{t("tagline")}</p>
            <p>• {t("bullet1")}</p>
            <p>• {t("bullet2")}</p>
            <p>• {t("bullet3")}</p>
          </div>
        </div>

        <div>
          <h3 className="text-white font-bold text-lg mb-3">{t("quickLinks")}</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/gallery" className="hover:text-white transition">{t("gallery")}</Link></li>
            <li><Link href="/materials" className="hover:text-white transition">{t("materials")}</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">{t("contactLink")}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold text-lg mb-3">{t("contactHeading")}</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <FaPhone className="text-primary-light" size={14} />
              +383 44 474 170
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope className="text-primary-light" size={14} />
              technoivr9@gmail.com
            </li>
            <li className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-primary-light" size={14} />
              {t("location")}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center text-sm text-gray-500">
        <span>© {new Date().getFullYear()} TechnoIVR. {t("rights")}</span>
        <Link href="/privacy" className="text-gray-300 transition">
          {t("privacy")}
        </Link>
        {/* /admin nuk përkthehet, prandaj përdorim Link-un e zakonshëm */}
        <NextLink href="/admin" className="text-gray-600 hover:text-gray-400 transition">
          {t("login")}
        </NextLink>
      </div>
    </footer>
  );
}