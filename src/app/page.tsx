import Link from "next/link";
import { FileText, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  BRAND_THEME,
  HERO_SLIDES,
  getCompanyProfile,
} from "@/lib/company";
import HeroSlider from "@/components/HeroSlider";
import LogoMark from "@/components/LogoMark";

export const revalidate = 10800;

export default async function HomePage() {
  const company = await getCompanyProfile();

  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://biniakos-techniki.vercel.app"
  ).replace(/\/$/, "");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: company.companyName,
    alternateName: [company.tradeName, company.companyNameEn],
    url: siteUrl,
    logo: `${siteUrl}/icon-512.png`,
    image: `${siteUrl}/og-image.png`,
    identifier: [
      {
        "@type": "PropertyValue",
        name: "Αρ. Γ.Ε.ΜΗ.",
        value: company.gemiNo,
      },
      {
        "@type": "PropertyValue",
        name: "Α.Φ.Μ.",
        value: company.afm,
      },
      {
        "@type": "PropertyValue",
        name: "EUID",
        value: company.euid,
      },
    ],
    telephone: `+30${company.phoneRaw}`,
    email: company.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.streetAddress,
      addressLocality: company.city,
      postalCode: company.zipCode,
      addressCountry: "GR",
    },
    areaServed: ["Βόλος", "Πήλιο", "Μαγνησία", "Θεσσαλία"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Κατασκευαστικές & Τεχνικές Υπηρεσίες",
      itemListElement: company.activities.map((a) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: a.descr,
          category: `ΚΑΔ ${a.code}`,
        },
      })),
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+30${company.phoneRaw}`,
      email: company.email,
      contactType: "customer service",
      areaServed: "GR",
      availableLanguage: ["el", "en"],
    },
    description: company.objectiveSummary,
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 min-w-0">
            <LogoMark />
            <div className="min-w-0">
              <div className="font-black text-base sm:text-xl tracking-tight leading-none truncate">
                <span className="text-slate-950">{company.brandFirst}</span>{" "}
                <span style={{ color: BRAND_THEME.accentHex }}>
                  {company.brandRest}
                </span>
              </div>
              <div className="text-[10px] font-bold tracking-wider uppercase text-slate-500 mt-1 truncate">
                {company.legalBadge}
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={company.phoneHref}
              style={{ backgroundColor: BRAND_THEME.accentHex }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-white font-extrabold text-xs sm:text-sm shadow-sm hover:brightness-110 transition"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">{company.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Full-Screen Cinematic Hero Slider */}
      <main className="flex-1">
        <HeroSlider
          slides={HERO_SLIDES}
          accentHex={BRAND_THEME.accentHex}
          phoneDisplay={company.phoneDisplay}
          phoneHref={company.phoneHref}
        />
      </main>

      {/* Footer */}
      <footer
        id="contact"
        style={{ borderTopColor: BRAND_THEME.accentHex }}
        className="bg-slate-50 text-slate-600 border-t-4"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1: Brand */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-3">
              <LogoMark size="sm" />
              <div className="min-w-0">
                <div className="font-black text-base leading-tight">
                  <span className="text-slate-950">{company.brandFirst}</span>{" "}
                  <span style={{ color: BRAND_THEME.accentHex }}>
                    {company.brandRest}
                  </span>
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mt-1 truncate">
                  {company.legalBadge}
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {company.objectiveSummary}
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-4">
              Πλοήγηση
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/"
                  className="text-slate-600 hover:text-slate-950 transition"
                >
                  Αρχική Σελίδα
                </Link>
              </li>
              <li>
                <Link
                  href="/gemi"
                  className="inline-flex items-center gap-1.5 font-semibold hover:brightness-90 transition"
                  style={{ color: BRAND_THEME.accentHex }}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Δημοσιότητα Γ.Ε.ΜΗ.
                </Link>
              </li>
              <li>
                <a
                  href={company.phoneHref}
                  className="text-slate-600 hover:text-slate-950 transition"
                >
                  Τηλεφωνική Επικοινωνία
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="text-slate-600 hover:text-slate-950 transition"
                >
                  Αποστολή Email
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Corporate Details */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-4">
              Εταιρικά Στοιχεία
            </h3>
            <div className="space-y-1.5 text-xs text-slate-600 leading-relaxed">
              <div>
                <strong className="text-slate-900">Επωνυμία:</strong>{" "}
                {company.companyName}
              </div>
              <div>
                <strong className="text-slate-900">Λατινικά:</strong>{" "}
                {company.companyNameEn}
              </div>
              <div>
                <strong className="text-slate-900">Διακριτικός Τίτλος:</strong>{" "}
                {company.tradeName}
              </div>
              <div>
                <strong className="text-slate-900">Αρ. Γ.Ε.ΜΗ.:</strong>{" "}
                <span className="font-mono text-slate-900 font-semibold">
                  {company.gemiNo}
                </span>
              </div>
              <div>
                <strong className="text-slate-900">EUID:</strong>{" "}
                <span className="font-mono text-slate-900 font-semibold">
                  {company.euid}
                </span>
              </div>
              <div>
                <strong className="text-slate-900">Α.Φ.Μ.:</strong>{" "}
                <span className="font-mono text-slate-900 font-semibold">
                  {company.afm}
                </span>
              </div>
              <div>
                <strong className="text-slate-900">Υπηρεσία Γ.Ε.ΜΗ.:</strong>{" "}
                {company.gemiOffice}
              </div>
            </div>
            <div className="mt-3">
              <Link
                href="/gemi"
                className="inline-flex items-center gap-1.5 text-xs font-bold underline underline-offset-4 hover:brightness-90 transition"
                style={{ color: BRAND_THEME.accentHex }}
              >
                <FileText className="w-3.5 h-3.5" />
                Σελίδα Δημοσιότητας Γ.Ε.ΜΗ. →
              </Link>
            </div>
          </div>

          {/* Col 4: Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-4">
              Επικοινωνία
            </h3>
            <ul className="space-y-3 text-xs text-slate-600">
              <li className="flex items-start gap-2">
                <MapPin
                  className="w-3.5 h-3.5 shrink-0 mt-0.5"
                  style={{ color: BRAND_THEME.accentHex }}
                />
                <span>{company.shortAddress}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone
                  className="w-3.5 h-3.5 shrink-0"
                  style={{ color: BRAND_THEME.accentHex }}
                />
                <a
                  href={company.phoneHref}
                  className="text-slate-900 font-bold hover:underline"
                >
                  {company.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail
                  className="w-3.5 h-3.5 shrink-0"
                  style={{ color: BRAND_THEME.accentHex }}
                />
                <a
                  href={`mailto:${company.email}`}
                  className="break-all hover:text-slate-950 hover:underline"
                >
                  {company.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
            <div>
              © {new Date().getFullYear()} {company.companyName} | Με επιφύλαξη
              παντός δικαιώματος.
            </div>
            <div>
              Δημιουργήθηκε από{" "}
              <a
                href="https://www.sgk.gr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#3b5bdb] font-bold underline underline-offset-2 hover:text-[#2f4ac2] transition"
              >
                sgk.gr
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
