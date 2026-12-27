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
}

export const BRAND_THEME = {
  accentHex: "#ea580c",
  accentHoverHex: "#c2410c",
  accentSoftBg: "#fff7ed",
  accentSoftBorder: "#fed7aa",
  accentSoftText: "#c2410c",
};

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

/** Static frozen snapshot — never calls external GEMI API. */
export function getCompanyProfile(): CompanyProfile {
  return VERIFIED_COMPANY_DATA;
}
