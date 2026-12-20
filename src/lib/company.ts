export interface GemiPerson {
  name: string;
  role: string;
  percentage: string;
  category: string;
  dtFrom?: string;
}

export interface GemiActivity {
  code: string;
  descr: string;
  isMain: boolean;
}

export interface GemiDocument {
  title: string;
  category: string;
  datePosted: string;
  dateDecided?: string;
  referenceCode?: string;
  url?: string;
}

export interface CompanyProfile {
  companyName: string;
  companyNameEn: string;
  tradeName: string;
  tradeNameEn: string;
  brandFirst: string;
  brandRest: string;
  subtitleTag: string;
  legalBadge: string;
  legalType: string;
  gemiNo: string;
  euid: string;
  afm: string;
  gemiOffice: string;
  statusDescr: string;
  isActive: boolean;
  incorporationDate: string;
  lastStatusChange: string;
  streetAddress: string;
  city: string;
  zipCode: string;
  municipality: string;
  shortAddress: string;
  fullAddress: string;
  phoneRaw: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  objectiveSummary: string;
  capitalTotal: number;
  capitalEcsokefalaiikes: number;
  capitalEggiitikes: number;
  stockAmount: number;
  stockNominal: number;
  stockType: string;
  capitalCertifiedDate: string;
  capitalCertifiedKak: string;
  persons: GemiPerson[];
  activities: GemiActivity[];
  documents: GemiDocument[];
  isLiveSynced: boolean;
  lastSyncedLabel: string;
}

export const BRAND_THEME = {
  accentHex: "#ea580c",
  accentHoverHex: "#c2410c",
  accentSoftBg: "#fff7ed",
  accentSoftBorder: "#fed7aa",
  accentSoftText: "#c2410c",
};

export const HERO_SLIDES = [
  {
    image: "/images/hero-buildings.jpg",
    headline: "Σύγχρονες Κατασκευές Κτιρίων & Κατοικιών",
    sub: "Ολοκληρωμένες κατασκευαστικές εργασίες υψηλών προδιαγραφών για κατοικίες και επαγγελματικούς χώρους στον Βόλο και τη Μαγνησία.",
    alt: "Μπινιάκος Τεχνική Κατασκευαστική, σύγχρονες κατασκευές κατοικιών και κτιρίων",
  },
  {
    image: "/images/hero-infrastructure.jpg",
    headline: "Οδοποιία, Εκσκαφές & Εξειδικευμένα Έργα",
    sub: "Κατασκευή και αποκατάσταση οδικών επιφανειών με άσφαλτο ή σκυρόδεμα, χωματουργικές εργασίες, υδραυλικές εγκαταστάσεις και αποχετευτικά δίκτυα.",
    alt: "Μπινιάκος Τεχνική Κατασκευαστική, τεχνικά έργα υποδομής και σκυροδέματος",
  },
  {
    image: "/images/hero-renovation.jpg",
    headline: "Ανακαινίσεις & Πολιτιστική Κληρονομιά",
    sub: "Τοποθέτηση κινητών χωρισμάτων και ψευδοροφών, ειδικές κατασκευαστικές εργασίες και υπηρεσίες διατήρησης και αποκατάστασης κτιρίων.",
    alt: "Μπινιάκος Τεχνική Κατασκευαστική, αποκατάσταση και διατήρηση νεοκλασικού κτιρίου πολιτιστικής κληρονομιάς",
  },
];

const GEMI_API_BASE = "https://opendata-api.businessportal.gr/api/opendata/v1";
const GEMI_NO = "193540144000";

export const VERIFIED_COMPANY_DATA: CompanyProfile = {
  companyName: "ΜΠΙΝΙΑΚΟΣ ΤΕΧΝΙΚΗ ΚΑΤΑΣΚΕΥΑΣΤΙΚΗ ΜΟΝΟΠΡΟΣΩΠΗ Ι.Κ.Ε.",
  companyNameEn: "BINIAKOS TECHNIKI KATASKEVASTIKI SINGLE MEMBER P.C.",
  tradeName: "ΜΠΙΝΙΑΚΟΣ ΤΕΧΝΙΚΗ ΚΑΤΑΣΚΕΥΑΣΤΙΚΗ",
  tradeNameEn: "BINIAKOS TECHNIKI KATASKEVASTIKI",
  brandFirst: "ΜΠΙΝΙΑΚΟΣ",
  brandRest: "ΤΕΧΝΙΚΗ ΚΑΤΑΣΚΕΥΑΣΤΙΚΗ",
  subtitleTag: "ΚΑΤΑΣΚΕΥΑΣΤΙΚΗ",
  legalBadge: "ΜΟΝΟΠΡΟΣΩΠΗ Ι.Κ.Ε.",
  legalType: "Μονοπρόσωπη Ιδιωτική Κεφαλαιουχική Εταιρεία (Μονοπρόσωπη Ι.Κ.Ε.)",
  gemiNo: "193540144000",
  euid: "ELGEMI.193540144000",
  afm: "803272824",
  gemiOffice: "ΕΠΙΜΕΛΗΤΗΡΙΟ ΜΑΓΝΗΣΙΑΣ",
  statusDescr: "Ενεργή",
  isActive: true,
  incorporationDate: "2026-05-05",
  lastStatusChange: "2026-05-05",
  streetAddress: "Φιλίππου Ιωάννου 33",
  city: "Βόλος",
  zipCode: "38222",
  municipality: "ΒΟΛΟΥ / ΜΑΓΝΗΣΙΑΣ",
  shortAddress: "Φιλίππου Ιωάννου 33, Τ.Κ. 38222, Βόλος",
  fullAddress: "Φιλίππου Ιωάννου 33, Τ.Κ. 38222, Βόλος (Δήμος Βόλου / Μαγνησίας)",
  phoneRaw: "6974383994",
  phoneDisplay: "697 438 3994",
  phoneHref: "tel:+306974383994",
  email: "biniakos@outlook.com",
  objectiveSummary:
    "Κατασκευή κτιρίων για κατοικίες και μη, αποκατάσταση οδικών επιφανειών, εκσκαφές, υδραυλικές εγκαταστάσεις, χωρίσματα, ψευδοροφές και υπηρεσίες αποκατάστασης πολιτιστικής κληρονομιάς.",
  capitalTotal: 80000,
  capitalEcsokefalaiikes: 0,
  capitalEggiitikes: 0,
  stockAmount: 80000,
  stockNominal: 1,
  stockType: "Κεφαλαιακές",
  capitalCertifiedDate: "2026-06-09",
  capitalCertifiedKak: "6075933",
  persons: [
    {
      name: "ΜΠΙΝΙΑΚΟΥ ΕΡΝΕΣΤ ΛΕΩΝΙΔΑΣ",
      role: "Μοναδικός Εταίρος και Διαχειριστής",
      percentage: "100%",
      category: "Εταίροι",
      dtFrom: "2026-05-05",
    },
  ],
  activities: [
    {
      code: "41000000",
      descr: "Κατασκευή κτιρίων για κατοικίες και μη",
      isMain: true,
    },
    {
      code: "42112005",
      descr: "Κατασκευή ή αποκατάσταση οδικών επιφανειών με άσφαλτο ή σκυρόδεμα κλπ",
      isMain: false,
    },
    {
      code: "43120200",
      descr: "Εργασίες εκσκαφών και μετακίνησης γαιών",
      isMain: false,
    },
    {
      code: "43221100",
      descr: "Εργασίες υδραυλικών εγκαταστάσεων και αποχετευτικών αγωγών",
      isMain: false,
    },
    {
      code: "43320901",
      descr: "Εργασίες τοποθέτησης κινητών χωρισμάτων και ψευδοροφών σε κατασκευές",
      isMain: false,
    },
    {
      code: "43990000",
      descr: "Άλλες εξειδικευμένες κατασκευαστικές δραστηριότητες π.δ.κ.α.",
      isMain: false,
    },
    {
      code: "91300000",
      descr:
        "Υπηρεσίες διατήρησης, αποκατάστασης και άλλες υποστηρικτικές υπηρεσίες για την πολιτιστική κληρονομιά",
      isMain: false,
    },
  ],
  documents: [
    {
      title: "Πιστοποίηση Καταβολής Αρχικού Εταιρικού Κεφαλαίου",
      category: "Απόφαση Διαχειριστή",
      datePosted: "2026-06-09",
      dateDecided: "2026-05-25",
      referenceCode: "ΚΑΚ 6075933",
      url: "https://opendata-api.businessportal.gr/api/opendata/v1/downloadFile?key=assemblyDecision&elementId=6075933",
    },
    {
      title: "Ανακοίνωση Σύστασης Εταιρείας (e-ΥΜΣ)",
      category: "Δημοσίευση Σύστασης",
      datePosted: "2026-05-05",
      url: "https://eyms.businessportal.gr/preview/6c187ad9a2f848980334e75df53ca4f9/announcement-certificate/print",
    },
  ],
  isLiveSynced: false,
  lastSyncedLabel: "20/12/2026",
};

export function formatEur(amount: number): string {
  return (
    new Intl.NumberFormat("el-GR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount || 0) + " €"
  );
}

export function formatGreekDate(raw?: string): string {
  if (!raw) return "-";
  const clean = raw.split("T")[0];
  const parts = clean.split("-");
  if (parts.length === 3) return `${parts[2]}/${parts[1]}/${parts[0]}`;
  return clean;
}

export function formatGreekPhone(raw: string): string {
  const digits = (raw || "").replace(/[^0-9]/g, "");
  if (digits.length === 10) {
    return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
  }
  return raw;
}

function toSentenceCase(text: string): string {
  const clean = (text || "").replace(/\s+/g, " ").trim();
  if (!clean) return "";
  if (clean !== clean.toUpperCase()) return clean;
  const lower = clean.toLocaleLowerCase("el-GR");
  return lower.charAt(0).toLocaleUpperCase("el-GR") + lower.slice(1);
}

/**
 * Fetches live company data and publications from the official GEMI OpenData API
 * when GEMI_API_KEY is configured in the environment. Falls back cleanly to the
 * verified official snapshot if the API key is missing or temporarily unreachable.
 */
export async function getCompanyProfile(): Promise<CompanyProfile> {
  const apiKey = process.env.GEMI_API_KEY?.trim();
  if (!apiKey) {
    return VERIFIED_COMPANY_DATA;
  }

  try {
    const [coRes, docsRes] = await Promise.all([
      fetch(`${GEMI_API_BASE}/companies?arGemi=${GEMI_NO}`, {
        headers: {
          api_key: apiKey,
          Accept: "application/json",
        },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(7000),
      }),
      fetch(`${GEMI_API_BASE}/companies/${GEMI_NO}/documents`, {
        headers: {
          api_key: apiKey,
          Accept: "application/json",
        },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(7000),
      }).catch(() => null),
    ]);

    if (!coRes.ok) return VERIFIED_COMPANY_DATA;
    const coJson = await coRes.json();
    const co = coJson?.searchResults?.[0];
    if (!co) return VERIFIED_COMPANY_DATA;

    const rawPhone = String(co.phone || VERIFIED_COMPANY_DATA.phoneRaw).replace(/\s+/g, "");
    const phoneDigits = rawPhone.replace(/[^0-9]/g, "");
    const street = String(co.street || "").trim();
    const streetNo = String(co.streetNumber || "").trim();
    const zipCode = String(co.zipCode || VERIFIED_COMPANY_DATA.zipCode).trim();
    const city = String(co.city || VERIFIED_COMPANY_DATA.city).trim();
    const streetFormatted = street
      ? `${toSentenceCase(street)}${streetNo ? " " + streetNo : ""}`
      : VERIFIED_COMPANY_DATA.streetAddress;
    const cityFormatted = toSentenceCase(city) || VERIFIED_COMPANY_DATA.city;
    const municipality = String(co.municipality?.descr || VERIFIED_COMPANY_DATA.municipality).trim();
    const shortAddress = `${streetFormatted}, Τ.Κ. ${zipCode}, ${cityFormatted}`;
    const fullAddress = `${shortAddress} (Δήμος ${toSentenceCase(municipality.replace(/\s*\/\s*/g, " / "))})`;

    const capitalRow = Array.isArray(co.capital) ? co.capital[0] : null;
    const stockRow = Array.isArray(co.stocks) ? co.stocks[0] : null;

    const liveActivities: GemiActivity[] = (Array.isArray(co.activities) ? co.activities : [])
      .map((a: Record<string, unknown>) => {
        const act = (a.activity as Record<string, unknown>) || {};
        return {
          code: String(act.id || a.id || "").trim(),
          descr: toSentenceCase(String(act.descr || a.descr || "")),
          isMain: String(a.type || "").includes("Κύρια"),
        };
      })
      .filter((a: GemiActivity) => a.code || a.descr)
      .sort((a: GemiActivity, b: GemiActivity) => (a.isMain === b.isMain ? 0 : a.isMain ? -1 : 1));

    const livePersons: GemiPerson[] = (Array.isArray(co.persons) ? co.persons : [])
      .map((p: Record<string, unknown>) => ({
        name: String(p.personName || p.businessName || "").replace(/\s+/g, " ").trim(),
        role: String(p.role || "").trim(),
        percentage: String(p.percentage || "").trim(),
        category: String(p.category || "").trim(),
        dtFrom: String(p.dtFrom || "").trim(),
      }))
      .filter((p: GemiPerson) => Boolean(p.name));

    let liveDocuments: GemiDocument[] = VERIFIED_COMPANY_DATA.documents;
    if (docsRes && docsRes.ok) {
      const docsJson = await docsRes.json();
      const parsedDocs: GemiDocument[] = [];

      if (Array.isArray(docsJson?.decision)) {
        for (const d of docsJson.decision as Record<string, unknown>[]) {
          const rawSummary = String(d.summary || d.decisionSubject || "Απόφαση Γ.Ε.ΜΗ.")
            .replace(/^ΙΚΕ\s*-\s*\(Αυτοματοποιημένη Καταχώριση\)\s*/i, "")
            .trim();
          parsedDocs.push({
            title: rawSummary,
            category: d.assembly ? `Απόφαση (${String(d.assembly)})` : "Απόφαση Γ.Ε.ΜΗ.",
            datePosted: String(d.dateAnnounced || d.dateRegistrated || ""),
            dateDecided: d.dateAssemblyDecided ? String(d.dateAssemblyDecided) : undefined,
            referenceCode: d.kak ? `ΚΑΚ ${String(d.kak)}` : undefined,
            url: d.assemblyDecisionUrl ? String(d.assemblyDecisionUrl) : undefined,
          });
        }
      }

      if (Array.isArray(docsJson?.publication)) {
        for (const p of docsJson.publication as Record<string, unknown>[]) {
          const url = p.url ? String(p.url) : undefined;
          const isEyms = Boolean(url && url.includes("announcement-certificate"));
          parsedDocs.push({
            title: isEyms
              ? "Ανακοίνωση Σύστασης Εταιρείας (e-ΥΜΣ)"
              : "Δημοσίευση Μητρώου Γ.Ε.ΜΗ.",
            category: isEyms ? "Δημοσίευση Σύστασης" : "Δημοσίευση",
            datePosted: String(co.incorporationDate || ""),
            url,
          });
        }
      }

      if (parsedDocs.length > 0) {
        liveDocuments = parsedDocs.sort((a, b) =>
          (b.datePosted || "").localeCompare(a.datePosted || "")
        );
      }
    }

    const now = new Date();
    const lastSyncedLabel = new Intl.DateTimeFormat("el-GR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(now);

    const statusDescr = String(co.status?.descr || VERIFIED_COMPANY_DATA.statusDescr).trim();

    return {
      ...VERIFIED_COMPANY_DATA,
      companyName: String(co.coNameEl || VERIFIED_COMPANY_DATA.companyName).replace(/\s+/g, " ").trim(),
      companyNameEn: String(co.coNamesEn?.[0] || VERIFIED_COMPANY_DATA.companyNameEn).trim(),
      tradeName: String(co.coTitlesEl?.[0] || VERIFIED_COMPANY_DATA.tradeName).trim(),
      tradeNameEn: String(co.coTitlesEn?.[0] || VERIFIED_COMPANY_DATA.tradeNameEn).trim(),
      gemiNo: String(co.arGemi || GEMI_NO),
      euid: `ELGEMI.${String(co.arGemi || GEMI_NO)}`,
      afm: String(co.afm || VERIFIED_COMPANY_DATA.afm),
      gemiOffice: String(co.gemiOffice?.descr || VERIFIED_COMPANY_DATA.gemiOffice).trim(),
      statusDescr,
      isActive: statusDescr.toLocaleLowerCase("el-GR").includes("ενεργ"),
      incorporationDate: String(co.incorporationDate || VERIFIED_COMPANY_DATA.incorporationDate),
      lastStatusChange: String(co.lastStatusChange || VERIFIED_COMPANY_DATA.lastStatusChange),
      streetAddress: streetFormatted,
      city: cityFormatted,
      zipCode,
      municipality,
      shortAddress,
      fullAddress,
      phoneRaw: phoneDigits || VERIFIED_COMPANY_DATA.phoneRaw,
      phoneDisplay: formatGreekPhone(phoneDigits || VERIFIED_COMPANY_DATA.phoneRaw),
      phoneHref: `tel:+30${phoneDigits || VERIFIED_COMPANY_DATA.phoneRaw}`,
      email: String(co.email || VERIFIED_COMPANY_DATA.email).trim(),
      capitalTotal:
        typeof capitalRow?.capitalStock === "number"
          ? capitalRow.capitalStock
          : VERIFIED_COMPANY_DATA.capitalTotal,
      capitalEcsokefalaiikes:
        typeof capitalRow?.ecsokefalaiikes === "number"
          ? capitalRow.ecsokefalaiikes
          : VERIFIED_COMPANY_DATA.capitalEcsokefalaiikes,
      capitalEggiitikes:
        typeof capitalRow?.eggiitikes === "number"
          ? capitalRow.eggiitikes
          : VERIFIED_COMPANY_DATA.capitalEggiitikes,
      stockAmount:
        typeof stockRow?.amount === "number"
          ? stockRow.amount
          : VERIFIED_COMPANY_DATA.stockAmount,
      stockNominal:
        typeof stockRow?.nominalPrice === "number"
          ? stockRow.nominalPrice
          : VERIFIED_COMPANY_DATA.stockNominal,
      stockType:
        typeof stockRow?.stockType === "string"
          ? stockRow.stockType === "Κεφαλαιικές"
            ? "Κεφαλαιακές"
            : stockRow.stockType
          : VERIFIED_COMPANY_DATA.stockType,
      persons: livePersons.length > 0 ? livePersons : VERIFIED_COMPANY_DATA.persons,
      activities: liveActivities.length > 0 ? liveActivities : VERIFIED_COMPANY_DATA.activities,
      documents: liveDocuments,
      isLiveSynced: true,
      lastSyncedLabel,
    };
  } catch {
    return VERIFIED_COMPANY_DATA;
  }
}
