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

export interface GemiBranch {
  gemiNo: string;
  name: string;
  address: string;
  status: string;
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
  branches: GemiBranch[];
  isLiveSynced: boolean;
  lastSyncedAtIso: string;
  lastSyncedDateLabel: string;
  lastSyncedTimeLabel: string;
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
    headline: "Σύγχρονες Κατασκευές Κτιρίων, Κατοικιών & Πολυκατοικιών",
    sub: "Ολοκληρωμένες κατασκευαστικές εργασίες υψηλών προδιαγραφών για πολυκατοικίες, κατοικίες και επαγγελματικούς χώρους στον Βόλο και τη Μαγνησία.",
    alt: "Μπινιάκος Τεχνική Κατασκευαστική, σύγχρονες κατασκευές πολυκατοικιών, κατοικιών και κτιρίων",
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

/** Accented Greek descriptions for known KAD codes (avoids unaccented lowercase output). */
const KNOWN_KAD_LABELS: Record<string, string> = {
  "41000000": "Κατασκευή κτιρίων για κατοικίες και μη",
  "42112005": "Κατασκευή ή αποκατάσταση οδικών επιφανειών με άσφαλτο ή σκυρόδεμα κλπ",
  "43120200": "Εργασίες εκσκαφών και μετακίνησης γαιών",
  "43221100": "Εργασίες υδραυλικών εγκαταστάσεων και αποχετευτικών αγωγών",
  "43320901": "Εργασίες τοποθέτησης κινητών χωρισμάτων και ψευδοροφών σε κατασκευές",
  "43990000": "Άλλες εξειδικευμένες κατασκευαστικές δραστηριότητες π.δ.κ.α.",
  "91300000":
    "Υπηρεσίες διατήρησης, αποκατάστασης και άλλες υποστηρικτικές υπηρεσίες για την πολιτιστική κληρονομιά",
};

const DOC_SECTION_LABELS: Record<string, string> = {
  decision: "Απόφαση Γ.Ε.ΜΗ.",
  publication: "Δημοσίευση Γ.Ε.ΜΗ.",
  financialStatements: "Οικονομικές Καταστάσεις",
  balanceSheets: "Ισολογισμός",
  annualReports: "Ετήσια Έκθεση",
  minutes: "Πρακτικά",
};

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
  activities: Object.entries(KNOWN_KAD_LABELS).map(([code, descr]) => ({
    code,
    descr,
    isMain: code === "41000000",
  })),
  documents: [
    {
      title: "Πιστοποίηση Καταβολής Αρχικού Εταιρικού Κεφαλαίου",
      category: "Απόφαση (Διαχειριστής)",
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
  branches: [],
  isLiveSynced: false,
  lastSyncedAtIso: "2026-12-20T15:00:00.000Z",
  lastSyncedDateLabel: "20/12/2026",
  lastSyncedTimeLabel: "17:00",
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

function formatAthensTimestamp(date: Date): { dateLabel: string; timeLabel: string } {
  const dateLabel = new Intl.DateTimeFormat("el-GR", {
    timeZone: "Europe/Athens",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);

  const timeLabel = new Intl.DateTimeFormat("el-GR", {
    timeZone: "Europe/Athens",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);

  return { dateLabel, timeLabel };
}

function extractDocumentUrl(item: Record<string, unknown>): string | undefined {
  for (const key of [
    "assemblyDecisionUrl",
    "url",
    "fileUrl",
    "documentUrl",
    "pdfUrl",
    "balanceSheetUrl",
    "downloadUrl",
  ]) {
    const val = item[key];
    if (typeof val === "string" && val.trim().startsWith("http")) {
      return val.trim();
    }
  }
  return undefined;
}

function extractDocumentDate(
  item: Record<string, unknown>,
  fallbackDate: string
): string {
  for (const key of [
    "dateAnnounced",
    "dateRegistrated",
    "datePublished",
    "publicationDate",
    "dateAssemblyDecided",
    "date",
  ]) {
    const val = item[key];
    if (typeof val === "string" && val.trim()) {
      return val.trim();
    }
  }
  return fallbackDate;
}

/**
 * Keeps known addresses cleanly accented in Greek, and preserves official uppercase
 * Greek from GEMI for any newly changed address (avoiding unaccented lowercase).
 */
function formatAddressDisplay(
  street: string,
  streetNo: string,
  zipCode: string,
  city: string,
  municipality: string
): { streetFormatted: string; cityFormatted: string; shortAddress: string; fullAddress: string } {
  const cleanStreet = street.replace(/\s+/g, " ").trim().toUpperCase();
  const cleanNo = streetNo.trim();
  const cleanCity = city.replace(/\s+/g, " ").trim().toUpperCase();
  const cleanMun = municipality.replace(/\s+/g, " ").trim().toUpperCase();

  const isOriginalStreet = cleanStreet === "ΦΙΛΙΠΠΟΥ ΙΩΑΝΝΟΥ" && cleanNo === "33";
  const isOriginalCity = cleanCity === "ΒΟΛΟΣ";
  const isOriginalMun = cleanMun === "ΒΟΛΟΥ / ΜΑΓΝΗΣΙΑΣ";

  const streetFormatted = isOriginalStreet
    ? "Φιλίππου Ιωάννου 33"
    : [cleanStreet, cleanNo].filter(Boolean).join(" ") || VERIFIED_COMPANY_DATA.streetAddress;
  const cityFormatted = isOriginalCity
    ? "Βόλος"
    : cleanCity || VERIFIED_COMPANY_DATA.city;
  const munFormatted = isOriginalMun ? "Βόλου / Μαγνησίας" : cleanMun;

  const shortAddress = `${streetFormatted}, Τ.Κ. ${zipCode}, ${cityFormatted}`;
  const fullAddress = munFormatted ? `${shortAddress} (Δήμος ${munFormatted})` : shortAddress;

  return { streetFormatted, cityFormatted, shortAddress, fullAddress };
}

/**
 * Fetches live company data, KADs, partners, capital, branches, and all PDF
 * publications/decisions from the official GEMI OpenData API every 3 hours
 * when GEMI_API_KEY is configured in the hosting environment.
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
        next: { revalidate: 10800 },
        signal: AbortSignal.timeout(8000),
      }),
      fetch(`${GEMI_API_BASE}/companies/${GEMI_NO}/documents`, {
        headers: {
          api_key: apiKey,
          Accept: "application/json",
        },
        next: { revalidate: 10800 },
        signal: AbortSignal.timeout(8000),
      }).catch(() => null),
    ]);

    if (!coRes.ok) return VERIFIED_COMPANY_DATA;
    const coJson = await coRes.json();
    const co = coJson?.searchResults?.[0];
    if (!co) return VERIFIED_COMPANY_DATA;

    const rawPhone = String(co.phone || VERIFIED_COMPANY_DATA.phoneRaw).replace(/\s+/g, "");
    const phoneDigits = rawPhone.replace(/[^0-9]/g, "");
    const zipCode = String(co.zipCode || VERIFIED_COMPANY_DATA.zipCode).trim();
    const incDate = String(co.incorporationDate || VERIFIED_COMPANY_DATA.incorporationDate);

    const { streetFormatted, cityFormatted, shortAddress, fullAddress } =
      formatAddressDisplay(
        String(co.street || ""),
        String(co.streetNumber || ""),
        zipCode,
        String(co.city || ""),
        String(co.municipality?.descr || "")
      );

    const capitalRow = Array.isArray(co.capital) ? co.capital[0] : null;
    const stockRow = Array.isArray(co.stocks) ? co.stocks[0] : null;

    const liveActivities: GemiActivity[] = (Array.isArray(co.activities) ? co.activities : [])
      .map((a: Record<string, unknown>) => {
        const act = (a.activity as Record<string, unknown>) || {};
        const code = String(act.id || a.id || "").trim();
        const rawDescr = String(act.descr || a.descr || "").replace(/\s+/g, " ").trim();
        return {
          code,
          // Use properly accented Greek label for known KADs; preserve official GEMI uppercase for any new KAD
          descr: KNOWN_KAD_LABELS[code] || rawDescr,
          isMain: String(a.type || "").includes("Κύρια"),
        };
      })
      .filter((a: GemiActivity) => a.code || a.descr)
      .sort((a: GemiActivity, b: GemiActivity) =>
        a.isMain === b.isMain ? a.code.localeCompare(b.code) : a.isMain ? -1 : 1
      );

    const livePersons: GemiPerson[] = (Array.isArray(co.persons) ? co.persons : [])
      .map((p: Record<string, unknown>) => ({
        name: String(p.personName || p.businessName || "").replace(/\s+/g, " ").trim(),
        role: String(p.role || "").trim(),
        percentage: String(p.percentage || "").trim(),
        category: String(p.category || "").trim(),
        dtFrom: String(p.dtFrom || "").trim(),
      }))
      .filter((p: GemiPerson) => Boolean(p.name));

    const liveBranches: GemiBranch[] = (Array.isArray(co.branch) ? co.branch : [])
      .map((b: Record<string, unknown>) => ({
        gemiNo: String(b.arGemi || b.id || "").trim(),
        name: String(b.coNameEl || b.name || "Υποκατάστημα").trim(),
        address: [b.street, b.streetNumber, b.city, b.zipCode]
          .filter(Boolean)
          .join(" ")
          .trim(),
        status: String((b.status as Record<string, unknown> | undefined)?.descr || "Ενεργό").trim(),
      }))
      .filter((b: GemiBranch) => Boolean(b.gemiNo || b.address));

    let liveDocuments: GemiDocument[] = VERIFIED_COMPANY_DATA.documents;
    let capitalCertifiedDate = VERIFIED_COMPANY_DATA.capitalCertifiedDate;
    let capitalCertifiedKak = VERIFIED_COMPANY_DATA.capitalCertifiedKak;

    if (docsRes && docsRes.ok) {
      const docsJson = (await docsRes.json()) as Record<string, unknown>;
      const parsedDocs: GemiDocument[] = [];
      const seenKeys = new Set<string>();

      for (const [sectionKey, sectionValue] of Object.entries(docsJson)) {
        if (!Array.isArray(sectionValue)) continue;

        for (const rawItem of sectionValue) {
          if (!rawItem || typeof rawItem !== "object") continue;
          const item = rawItem as Record<string, unknown>;
          const url = extractDocumentUrl(item);
          const datePosted = extractDocumentDate(item, incDate);
          const kak = item.kak ? String(item.kak).trim() : "";

          let title = "";
          let category = DOC_SECTION_LABELS[sectionKey] || "Δημοσίευση Γ.Ε.ΜΗ.";

          if (sectionKey === "decision") {
            const rawSummary = String(
              item.summary || item.decisionSubject || item.title || "Απόφαση Γ.Ε.ΜΗ."
            )
              .replace(/^ΙΚΕ\s*-\s*\(Αυτοματοποιημένη Καταχώριση\)\s*/i, "")
              .trim();
            title = rawSummary;
            if (item.assembly) {
              category = `Απόφαση (${String(item.assembly).trim()})`;
            }
            if (rawSummary.toLocaleLowerCase("el-GR").includes("πιστοποίηση καταβολής")) {
              capitalCertifiedDate = datePosted || capitalCertifiedDate;
              capitalCertifiedKak = kak || capitalCertifiedKak;
            }
          } else if (sectionKey === "publication") {
            const isEyms = Boolean(url && url.includes("announcement-certificate"));
            title = String(
              item.title ||
                item.summary ||
                item.description ||
                (isEyms
                  ? "Ανακοίνωση Σύστασης Εταιρείας (e-ΥΜΣ)"
                  : "Δημοσίευση Μητρώου Γ.Ε.ΜΗ.")
            ).trim();
            if (isEyms) {
              category = "Δημοσίευση Σύστασης";
            }
          } else {
            title = String(
              item.title || item.summary || item.decisionSubject || item.description || category
            ).trim();
          }

          const dedupeKey = `${url || ""}|${kak}|${title}|${datePosted}`;
          if (seenKeys.has(dedupeKey)) continue;
          seenKeys.add(dedupeKey);

          parsedDocs.push({
            title,
            category,
            datePosted,
            dateDecided: item.dateAssemblyDecided
              ? String(item.dateAssemblyDecided).trim()
              : undefined,
            referenceCode: kak ? `ΚΑΚ ${kak}` : undefined,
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
    const { dateLabel, timeLabel } = formatAthensTimestamp(now);
    const statusDescr = String(co.status?.descr || VERIFIED_COMPANY_DATA.statusDescr).trim();

    return {
      ...VERIFIED_COMPANY_DATA,
      companyName: String(co.coNameEl || VERIFIED_COMPANY_DATA.companyName)
        .replace(/\s+/g, " ")
        .trim(),
      companyNameEn: String(co.coNamesEn?.[0] || VERIFIED_COMPANY_DATA.companyNameEn).trim(),
      tradeName: String(co.coTitlesEl?.[0] || VERIFIED_COMPANY_DATA.tradeName).trim(),
      tradeNameEn: String(co.coTitlesEn?.[0] || VERIFIED_COMPANY_DATA.tradeNameEn).trim(),
      gemiNo: String(co.arGemi || GEMI_NO),
      euid: `ELGEMI.${String(co.arGemi || GEMI_NO)}`,
      afm: String(co.afm || VERIFIED_COMPANY_DATA.afm),
      gemiOffice: String(co.gemiOffice?.descr || VERIFIED_COMPANY_DATA.gemiOffice).trim(),
      statusDescr,
      isActive: statusDescr.toLocaleLowerCase("el-GR").includes("ενεργ"),
      incorporationDate: incDate,
      lastStatusChange: String(co.lastStatusChange || VERIFIED_COMPANY_DATA.lastStatusChange),
      streetAddress: streetFormatted,
      city: cityFormatted,
      zipCode,
      municipality: String(co.municipality?.descr || VERIFIED_COMPANY_DATA.municipality).trim(),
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
      capitalCertifiedDate,
      capitalCertifiedKak,
      persons: livePersons.length > 0 ? livePersons : VERIFIED_COMPANY_DATA.persons,
      activities: liveActivities.length > 0 ? liveActivities : VERIFIED_COMPANY_DATA.activities,
      documents: liveDocuments,
      branches: liveBranches,
      isLiveSynced: Boolean(docsRes && docsRes.ok),
      lastSyncedAtIso: now.toISOString(),
      lastSyncedDateLabel: dateLabel,
      lastSyncedTimeLabel: timeLabel,
    };
  } catch {
    return VERIFIED_COMPANY_DATA;
  }
}
