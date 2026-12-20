import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "greek"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://biniakos-techniki.vercel.app"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Μπινιάκος Τεχνική Κατασκευαστική Μ.Ι.Κ.Ε. | Κατασκευαστική Εταιρεία στον Βόλο",
    template: "%s | Μπινιάκος Τεχνική Κατασκευαστική Μ.Ι.Κ.Ε.",
  },
  description:
    "Επίσημη ιστοσελίδα της ΜΠΙΝΙΑΚΟΣ ΤΕΧΝΙΚΗ ΚΑΤΑΣΚΕΥΑΣΤΙΚΗ ΜΟΝΟΠΡΟΣΩΠΗ Ι.Κ.Ε. (Αρ. Γ.Ε.ΜΗ. 193540144000, Α.Φ.Μ. 803272824). Κατασκευές κτιρίων, οδοποιία, εκσκαφές, υδραυλικές εγκαταστάσεις και αποκατάσταση πολιτιστικής κληρονομιάς στον Βόλο. Τηλ. 697 438 3994.",
  applicationName: "Μπινιάκος Τεχνική Κατασκευαστική Μ.Ι.Κ.Ε.",
  authors: [{ name: "ΜΠΙΝΙΑΚΟΣ ΤΕΧΝΙΚΗ ΚΑΤΑΣΚΕΥΑΣΤΙΚΗ ΜΟΝΟΠΡΟΣΩΠΗ Ι.Κ.Ε." }],
  creator: "SGK Digital (sgk.gr)",
  keywords: [
    "Μπινιάκος Τεχνική Κατασκευαστική",
    "ΜΠΙΝΙΑΚΟΣ ΤΕΧΝΙΚΗ ΚΑΤΑΣΚΕΥΑΣΤΙΚΗ ΜΟΝΟΠΡΟΣΩΠΗ Ι.Κ.Ε.",
    "BINIAKOS TECHNIKI KATASKEVASTIKI",
    "κατασκευαστική εταιρεία Βόλος",
    "κατασκευή κτιρίων Βόλος",
    "οδοποιία Μαγνησία",
    "εκσκαφές Βόλος",
    "υδραυλικές εγκαταστάσεις Βόλος",
    "αποκατάσταση διατηρητέων Βόλος",
    "193540144000",
    "803272824",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/icon-512.png",
  },
  openGraph: {
    title: "Μπινιάκος Τεχνική Κατασκευαστική Μ.Ι.Κ.Ε. | Βόλος",
    description:
      "Κατασκευές κτιρίων & κατοικιών, οδοποιία, εκσκαφές, υδραυλικές εγκαταστάσεις & αποκαταστάσεις στον Βόλο. Τηλ. 697 438 3994 | Αρ. Γ.Ε.ΜΗ. 193540144000.",
    url: SITE_URL,
    siteName: "Μπινιάκος Τεχνική Κατασκευαστική Μ.Ι.Κ.Ε.",
    locale: "el_GR",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        secureUrl: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Μπινιάκος Τεχνική Κατασκευαστική Μ.Ι.Κ.Ε. - Κατασκευές Κτιρίων, Οδοποιία & Αποκαταστάσεις στον Βόλο",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Μπινιάκος Τεχνική Κατασκευαστική Μ.Ι.Κ.Ε. | Βόλος",
    description:
      "Κατασκευές κτιρίων, οδοποιία, εκσκαφές, υδραυλικές εγκαταστάσεις & αποκαταστάσεις στον Βόλο. Τηλ. 697 438 3994.",
    images: [`${SITE_URL}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="el" className={inter.variable}>
      <body className="font-sans antialiased bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
