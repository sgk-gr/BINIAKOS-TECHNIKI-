import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  Calendar,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  BRAND_THEME,
  formatEur,
  formatGreekDate,
  getCompanyProfile,
} from "@/lib/company";
import LogoMark from "@/components/LogoMark";

export const revalidate = 10800;

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://biniakos-techniki.vercel.app"
).replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Δημοσιότητα Γ.Ε.ΜΗ.",
  description:
    "Επίσημα στοιχεία εταιρικής δημοσιότητας και διαφάνειας Γ.Ε.ΜΗ. για την ΜΠΙΝΙΑΚΟΣ ΤΕΧΝΙΚΗ ΚΑΤΑΣΚΕΥΑΣΤΙΚΗ ΜΟΝΟΠΡΟΣΩΠΗ Ι.Κ.Ε. (Αρ. Γ.Ε.ΜΗ. 193540144000, Α.Φ.Μ. 803272824, Κεφάλαιο 80.000,00 €).",
  alternates: {
    canonical: "/gemi",
  },
  openGraph: {
    title: "Δημοσιότητα Γ.Ε.ΜΗ. | Μπινιάκος Τεχνική Κατασκευαστική Μ.Ι.Κ.Ε.",
    description:
      "Επίσημα στοιχεία Γ.Ε.ΜΗ., κεφάλαιο 80.000,00 €, 7 ΚΑΔ και δημοσιεύσεις PDF (Αρ. Γ.Ε.ΜΗ. 193540144000, Α.Φ.Μ. 803272824).",
    url: `${SITE_URL}/gemi`,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Μπινιάκος Τεχνική Κατασκευαστική Μ.Ι.Κ.Ε. - Δημοσιότητα Γ.Ε.ΜΗ.",
      },
    ],
  },
};

export default async function GemiPage() {
  const company = await getCompanyProfile();
  const formattedIncDate = formatGreekDate(company.incorporationDate);
  const formattedCertifiedDate = formatGreekDate(company.capitalCertifiedDate);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-3 min-w-0">
            <LogoMark size="sm" />
            <div className="min-w-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-black text-base sm:text-lg tracking-tight leading-none truncate">
                  <span className="text-slate-950">{company.brandFirst}</span>{" "}
                  <span style={{ color: BRAND_THEME.accentHex }}>
                    {company.brandRest}
                  </span>
                </span>
                <span
                  style={{
                    backgroundColor: BRAND_THEME.accentSoftBg,
                    color: BRAND_THEME.accentSoftText,
                    borderColor: BRAND_THEME.accentSoftBorder,
                  }}
                  className="hidden md:inline-flex text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded border shrink-0"
                >
                  {company.legalBadge}
                </span>
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 mt-1 truncate">
                {company.companyName}
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Αρχική Σελίδα</span>
            </Link>

            <span
              title={
                company.isLiveSynced
                  ? `Τελευταίος έλεγχος Γ.Ε.ΜΗ.: ${company.lastSyncedDateLabel} στις ${company.lastSyncedTimeLabel} (ώρα Ελλάδας). Αυτόματη ενημέρωση κάθε 3 ώρες.`
                  : "Επαληθευμένα στοιχεία Γ.Ε.ΜΗ."
              }
              style={{
                backgroundColor: company.isLiveSynced
                  ? "#ecfdf5"
                  : BRAND_THEME.accentSoftBg,
                color: company.isLiveSynced
                  ? "#047857"
                  : BRAND_THEME.accentSoftText,
                borderColor: company.isLiveSynced
                  ? "#a7f3d0"
                  : BRAND_THEME.accentSoftBorder,
              }}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-bold shrink-0"
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  company.isLiveSynced ? "bg-emerald-500 animate-pulse" : ""
                }`}
                style={
                  company.isLiveSynced
                    ? undefined
                    : { backgroundColor: BRAND_THEME.accentHex }
                }
              />
              <span>
                {company.isLiveSynced
                  ? `Ενημέρωση Γ.Ε.ΜΗ.: ${company.lastSyncedDateLabel}, ${company.lastSyncedTimeLabel}`
                  : "Στοιχεία Γ.Ε.ΜΗ."}
              </span>
              <RefreshCw className="w-3 h-3 opacity-70" />
            </span>

            <a
              href={company.phoneHref}
              style={{ backgroundColor: BRAND_THEME.accentHex }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-white font-extrabold text-xs shadow-xs hover:brightness-110 transition"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{company.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Clean Light Gradient Hero + 4 Crisp White Metric Cards */}
      <section
        style={{
          background: `linear-gradient(135deg, #f8fafc 0%, ${BRAND_THEME.accentSoftBg} 55%, #ffffff 100%)`,
        }}
        className="text-slate-900 border-b border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 mb-4">
            <ShieldCheck
              className="w-4 h-4 shrink-0"
              style={{ color: BRAND_THEME.accentHex }}
            />
            Νομική Δημοσιότητα &amp; Εταιρική Διαφάνεια (Ν. 4072/2012 &amp; Ν.
            4919/2022)
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-slate-950">
            Εταιρικά Στοιχεία &amp; Δημοσιότητα Γ.Ε.ΜΗ.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Επίσημη σελίδα εταιρικής διαφάνειας της{" "}
            <strong className="text-slate-900">{company.companyName}</strong>
          </p>
          <div className="mt-4 inline-flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-700 bg-white/90 border border-slate-200 rounded-lg px-3.5 py-2 shadow-xs">
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                company.isLiveSynced ? "bg-emerald-500" : "bg-amber-500"
              }`}
            />
            <span>
              {company.isLiveSynced
                ? "Αυτόματος συγχρονισμός Γ.Ε.ΜΗ. ενεργός"
                : "Επαληθευμένα στοιχεία Γ.Ε.ΜΗ."}
            </span>
            <span className="text-slate-300">|</span>
            <span className="font-mono text-slate-900">
              {company.lastSyncedDateLabel}, {company.lastSyncedTimeLabel}
            </span>
            <span className="text-slate-500">(ώρα Ελλάδας)</span>
          </div>

          {/* 4 Metric Cards */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                Αριθμός Γ.Ε.ΜΗ.
              </div>
              <div className="mt-1.5 text-lg font-black font-mono text-slate-950">
                {company.gemiNo}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                Α.Φ.Μ.
              </div>
              <div className="mt-1.5 text-lg font-black font-mono text-slate-950">
                {company.afm}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                Εταιρικό Κεφάλαιο
              </div>
              <div
                className="mt-1.5 text-lg font-black"
                style={{ color: BRAND_THEME.accentHex }}
              >
                {formatEur(company.capitalTotal)}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                Κατάσταση
              </div>
              <div className="mt-1.5 text-lg font-black text-emerald-600 inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                {company.statusDescr}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main White Structured Registry Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-12 space-y-8">
        {/* Card 1: Basic Company Info Table */}
        <section className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2.5">
            <Building2
              className="w-5 h-5"
              style={{ color: BRAND_THEME.accentHex }}
            />
            <h2 className="text-base font-extrabold text-slate-950">
              Βασικά Στοιχεία Επιχείρησης
            </h2>
          </div>

          <div className="divide-y divide-slate-100 text-sm">
            <Row label="Εταιρική Επωνυμία">
              <strong className="text-slate-950">{company.companyName}</strong>
            </Row>
            <Row label="Επωνυμία (Λατινικά)">{company.companyNameEn}</Row>
            <Row label="Διακριτικός Τίτλος">
              <span
                className="font-extrabold"
                style={{ color: BRAND_THEME.accentHex }}
              >
                {company.tradeName}
              </span>
              <span className="text-xs text-slate-500 ml-2">
                (Λατινικά: {company.tradeNameEn})
              </span>
            </Row>
            <Row label="Αριθμός Γ.Ε.ΜΗ. & EUID">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono font-bold text-slate-950">
                  {company.gemiNo}
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-xs font-mono text-slate-600">
                  EUID: {company.euid}
                </span>
              </div>
            </Row>
            <Row label="Αρμόδια Υπηρεσία Γ.Ε.ΜΗ.">{company.gemiOffice}</Row>
            <Row label="Α.Φ.Μ.">
              <span className="font-mono font-bold text-slate-950">
                {company.afm}
              </span>
            </Row>
            <Row label="Νομική Μορφή / Κατάσταση">
              <div className="space-y-1">
                <div className="font-semibold text-slate-900">
                  {company.legalType}
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold">
                    <CheckCircle2 className="w-3 h-3" />
                    {company.statusDescr}
                  </span>
                  <span className="text-slate-500">
                    από {formattedIncDate}
                  </span>
                </div>
              </div>
            </Row>
            <Row label="Ημερομηνία Σύστασης & Διάρκεια">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-slate-400" />
                <strong className="text-slate-950">{formattedIncDate}</strong>{" "}
                (Αορίστου Χρόνου)
              </span>
            </Row>
            <Row label="Έδρα Επιχείρησης">
              <span className="inline-flex items-start gap-1.5">
                <MapPin
                  className="w-4 h-4 shrink-0 mt-0.5"
                  style={{ color: BRAND_THEME.accentHex }}
                />
                <span>{company.fullAddress}</span>
              </span>
            </Row>
            <Row label="Στοιχεία Επικοινωνίας">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-sm">
                <a
                  href={company.phoneHref}
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  <Phone
                    className="w-3.5 h-3.5"
                    style={{ color: BRAND_THEME.accentHex }}
                  />
                  Τηλέφωνο:{" "}
                  <strong className="text-slate-950">
                    {company.phoneDisplay}
                  </strong>
                </a>
                <a
                  href={`mailto:${company.email}`}
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  <Mail
                    className="w-3.5 h-3.5"
                    style={{ color: BRAND_THEME.accentHex }}
                  />
                  Email:{" "}
                  <strong className="text-slate-950">{company.email}</strong>
                </a>
              </div>
            </Row>
          </div>
        </section>

        {/* 2-Column Cards: Capital + Management */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Capital Card */}
          <section className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden flex flex-col">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2.5">
              <CreditCard
                className="w-5 h-5"
                style={{ color: BRAND_THEME.accentHex }}
              />
              <h2 className="text-base font-extrabold text-slate-950">
                Εταιρικό Κεφάλαιο &amp; Μερίδια
              </h2>
            </div>
            <div className="p-6 space-y-3 text-sm flex-1">
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Συνολικό Κεφάλαιο:</span>
                <strong className="text-slate-950 font-mono">
                  {formatEur(company.capitalTotal)}
                </strong>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Είδος Εισφορών:</span>
                <strong className="text-slate-900">{company.stockType}</strong>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100 gap-2">
                <span className="text-slate-500">Αριθμός Μεριδίων:</span>
                <strong className="text-slate-900 text-right">
                  {new Intl.NumberFormat("el-GR").format(company.stockAmount)}{" "}
                  μερίδια ({formatEur(company.stockNominal)} / μερίδιο)
                </strong>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">
                  Εξωκεφαλαιακές / Εγγυητικές:
                </span>
                <span className="text-slate-700 font-mono text-xs">
                  {formatEur(company.capitalEcsokefalaiikes)} /{" "}
                  {formatEur(company.capitalEggiitikes)}
                </span>
              </div>
              <div className="flex items-center justify-between py-2 gap-2">
                <span className="text-slate-500">Κατάσταση Καταβολής:</span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold text-right">
                  Πιστοποιημένη ({formattedCertifiedDate})
                </span>
              </div>
            </div>
          </section>

          {/* Management & Partners Card */}
          <section className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden flex flex-col">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2.5">
              <Users
                className="w-5 h-5"
                style={{ color: BRAND_THEME.accentHex }}
              />
              <h2 className="text-base font-extrabold text-slate-950">
                Διοίκηση, Διαχείριση &amp; Εταίροι
              </h2>
            </div>
            <div className="p-6 space-y-3 flex-1">
              {company.persons.map((p, idx) => (
                <div
                  key={idx}
                  style={{
                    borderColor: BRAND_THEME.accentSoftBorder,
                    backgroundColor: `${BRAND_THEME.accentSoftBg}88`,
                  }}
                  className="border rounded-xl p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="font-extrabold text-slate-950 text-sm">
                      {p.name}
                    </div>
                    {p.percentage && (
                      <span
                        style={{ backgroundColor: BRAND_THEME.accentHex }}
                        className="text-white text-[11px] font-black px-2.5 py-0.5 rounded-full shrink-0"
                      >
                        {p.percentage}
                      </span>
                    )}
                  </div>
                  <div
                    className="text-xs font-bold mt-1.5"
                    style={{ color: BRAND_THEME.accentHex }}
                  >
                    {p.role}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1 space-x-2">
                    {p.category && <span>Κατηγορία: {p.category}</span>}
                    {p.dtFrom && <span>(από {formatGreekDate(p.dtFrom)})</span>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Full KAD Activities Card */}
        <section className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <FileText
                className="w-5 h-5"
                style={{ color: BRAND_THEME.accentHex }}
              />
              <h2 className="text-base font-extrabold text-slate-950">
                Επιχειρηματικές Δραστηριότητες (ΚΑΔ)
              </h2>
            </div>
            <span className="text-xs font-bold text-slate-600 bg-white border border-slate-200 px-3 py-1 rounded-full">
              Σύνολο: {company.activities.length} Δραστηριότητες
            </span>
          </div>
          <div className="divide-y divide-slate-100">
            {company.activities.map((a, idx) => (
              <div
                key={`${a.code}-${idx}`}
                className="px-6 py-3.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm"
              >
                <div className="flex items-center gap-2 shrink-0 sm:w-52">
                  <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded text-xs">
                    {a.code}
                  </span>
                  <span
                    className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                      a.isMain
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-slate-50 text-slate-500 border border-slate-200"
                    }`}
                  >
                    {a.isMain ? "Κύρια" : "Δευτερεύουσα"}
                  </span>
                </div>
                <div className="text-slate-700">{a.descr}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Official Publications & Decisions (PDF) Card */}
        <section className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <FileText
                className="w-5 h-5"
                style={{ color: BRAND_THEME.accentHex }}
              />
              <h2 className="text-base font-extrabold text-slate-950">
                Ισολογισμοί, Αποφάσεις &amp; Δημοσιεύσεις (PDF)
              </h2>
            </div>
            <span className="text-[11px] font-bold text-slate-600 bg-white border border-slate-200 px-3 py-1 rounded-full">
              {company.documents.length} Έγγραφα
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {company.documents.map((doc, idx) => (
              <div
                key={`${doc.title}-${idx}`}
                className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div
                    style={{
                      backgroundColor: BRAND_THEME.accentSoftBg,
                      borderColor: BRAND_THEME.accentSoftBorder,
                      color: BRAND_THEME.accentHex,
                    }}
                    className="w-9 h-9 rounded-lg border flex items-center justify-center shrink-0"
                  >
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-900">
                      {doc.title}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        Ημερομηνία ανάρτησης:{" "}
                        {formatGreekDate(doc.datePosted)}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-[10px] font-bold text-slate-600">
                        {doc.category}
                      </span>
                      {doc.referenceCode && (
                        <span className="font-mono text-[10px] font-bold text-slate-600 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded">
                          {doc.referenceCode}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {doc.url ? (
                  <a
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      borderColor: BRAND_THEME.accentSoftBorder,
                      color: BRAND_THEME.accentSoftText,
                      backgroundColor: BRAND_THEME.accentSoftBg,
                    }}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-bold hover:brightness-95 transition shrink-0"
                  >
                    Άνοιγμα PDF
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex items-center justify-center px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-bold text-slate-500 shrink-0">
                    Καταχωρημένο
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="px-6 py-3.5 bg-slate-50/70 border-t border-slate-100 text-xs text-slate-500 leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>
              Τα επίσημα έγγραφα (ισολογισμοί, αποφάσεις, δημοσιεύσεις και
              καταστατικά PDF) αντλούνται αυτόματα από το Γενικό Εμπορικό Μητρώο
              (Γ.Ε.ΜΗ.) με την ημερομηνία ανάρτησής τους.
            </span>
            <span className="font-mono font-semibold text-slate-600 shrink-0">
              Έλεγχος: {company.lastSyncedDateLabel}, {company.lastSyncedTimeLabel}
            </span>
          </div>
        </section>

        {/* Branches Card (auto-appears if the company registers a branch in GEMI) */}
        {company.branches.length > 0 && (
          <section className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Building2
                  className="w-5 h-5"
                  style={{ color: BRAND_THEME.accentHex }}
                />
                <h2 className="text-base font-extrabold text-slate-950">
                  Υποκαταστήματα
                </h2>
              </div>
              <span className="text-xs font-bold text-slate-600 bg-white border border-slate-200 px-3 py-1 rounded-full">
                {company.branches.length}
              </span>
            </div>
            <div className="divide-y divide-slate-100 text-sm">
              {company.branches.map((branch, idx) => (
                <div
                  key={`${branch.gemiNo}-${idx}`}
                  className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <div className="font-bold text-slate-900">{branch.name}</div>
                    {branch.address && (
                      <div className="text-xs text-slate-500 mt-0.5">
                        {branch.address}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    {branch.gemiNo && (
                      <span className="font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-700">
                        {branch.gemiNo}
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold">
                      {branch.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Clean Light Footer */}
      <footer className="bg-white text-slate-500 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px]">
          <div>
            © {new Date().getFullYear()} {company.companyName} | Αρ. Γ.Ε.ΜΗ.{" "}
            {company.gemiNo} | Α.Φ.Μ. {company.afm}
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
      </footer>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="px-6 py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-start">
      <div className="sm:col-span-4 text-xs sm:text-sm font-medium text-slate-500">
        {label}
      </div>
      <div className="sm:col-span-8 text-slate-800">{children}</div>
    </div>
  );
}
