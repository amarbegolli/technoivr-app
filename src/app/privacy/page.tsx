import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politika e Privatësisë | TechnoIVR",
  description:
    "Si i mbledhim, i ruajmë dhe i përdorim të dhënat tuaja personale në TechnoIVR.",
};

export default function PrivacyPage() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4 text-gray-700 leading-relaxed">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#0f2942] mb-2">
          Politika e Privatësisë
        </h1>
        <p className="text-sm text-gray-500 mb-10">
          Përditësuar së fundi: dhjetor 2026
        </p>

        <h2 className="text-xl font-bold text-[#0f2942] mt-8 mb-3">
          1. Çfarë të dhënash mbledhim
        </h2>
        <p>
          Kur na shkruani përmes formularit të kontaktit, mbledhim emrin tuaj,
          numrin e telefonit, adresën e email-it dhe përmbajtjen e mesazhit që
          na dërgoni. Të dhëna të tjera personale nuk kërkojmë.
        </p>

        <h2 className="text-xl font-bold text-[#0f2942] mt-8 mb-3">
          2. Pse i përdorim
        </h2>
        <p>
          Këto të dhëna i përdorim vetëm për t&apos;iu përgjigjur kërkesës suaj,
          për t&apos;ju kontaktuar rreth shërbimeve tona dhe për të përgatitur
          ofertat që kërkoni.
        </p>

        <h2 className="text-xl font-bold text-[#0f2942] mt-8 mb-3">
          3. Si i ruajmë
        </h2>
        <p>
          Mesazhet ruhen në një bazë të dhënash të sigurt, e qasshme vetëm nga
          administratorët e faqes. Të dhënat i mbajmë sa është e nevojshme për
          qëllimin për të cilin i keni dhënë.
        </p>

        <h2 className="text-xl font-bold text-[#0f2942] mt-8 mb-3">
          4. Ndarja me palë të treta
        </h2>
        <p>
          Nuk i shesim dhe nuk ua japim të dhënat tuaja palëve të treta për
          qëllime marketingu. Faqja përdor shërbime teknike (hosting dhe bazë të
          dhënash) që i përpunojnë të dhënat vetëm për të e mundësuar
          funksionimin e faqes.
        </p>

        <h2 className="text-xl font-bold text-[#0f2942] mt-8 mb-3">
          5. Cookies dhe analitika
        </h2>
        <p>
          Përdorim Google Analytics për të kuptuar si përdoret faqja (p.sh.
          sa vizitorë kemi dhe cilat faqe shihen). Ky shërbim vendos cookies dhe
          mbledh të dhëna statistikore. Mund t&apos;i çaktivizoni cookies nga
          cilësimet e shfletuesit tuaj.
        </p>

        <h2 className="text-xl font-bold text-[#0f2942] mt-8 mb-3">
          6. Të drejtat tuaja
        </h2>
        <p>
          Mund të kërkoni në çdo kohë të shihni, korrigjoni ose fshini të
          dhënat tuaja që i kemi ruajtur. Mjafton të na kontaktoni.
        </p>

        <h2 className="text-xl font-bold text-[#0f2942] mt-8 mb-3">
          7. Kontakti
        </h2>
        <p>
          Për çdo pyetje rreth kësaj politike, na shkruani në:{" "}
          <a
            href="mailto:technoivr9@gmail.com"
            className="text-[#e8730a] hover:underline"
          >
            technoivr9@gmail.com
          </a>
        </p>
      </div>
    </section>
  );
}