import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "greek"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Μπινιάκος Τεχνική Κατασκευαστική Μ.Ι.Κ.Ε. | Κατασκευαστική Εταιρεία στον Βόλο",
  description:
    "Επίσημη ιστοσελίδα της ΜΠΙΝΙΑΚΟΣ ΤΕΧΝΙΚΗ ΚΑΤΑΣΚΕΥΑΣΤΙΚΗ ΜΟΝΟΠΡΟΣΩΠΗ Ι.Κ.Ε. (Αρ. Γ.Ε.ΜΗ. 193540144000, Α.Φ.Μ. 803272824). Κατασκευές κτιρίων, οδικά έργα, εκσκαφές, υδραυλικές εγκαταστάσεις και αποκατάσταση πολιτιστικής κληρονομιάς στον Βόλο.",
  keywords: [
    "Μπινιάκος Τεχνική Κατασκευαστική",
    "ΜΠΙΝΙΑΚΟΣ ΤΕΧΝΙΚΗ ΚΑΤΑΣΚΕΥΑΣΤΙΚΗ ΜΟΝΟΠΡΟΣΩΠΗ Ι.Κ.Ε.",
    "BINIAKOS TECHNIKI KATASKEVASTIKI",
    "κατασκευαστική εταιρεία Βόλος",
    "κατασκευή κτιρίων Βόλος",
    "οδοποιία Μαγνησία",
    "εκσκαφές Βόλος",
    "ανακαινίσεις Βόλος",
    "193540144000",
    "803272824",
  ],
  openGraph: {
    title: "Μπινιάκος Τεχνική Κατασκευαστική Μ.Ι.Κ.Ε.",
    description:
      "Σύγχρονες κατασκευές κτιρίων, οδικά έργα, εκσκαφές, υδραυλικές εγκαταστάσεις και αποκατάσταση πολιτιστικής κληρονομιάς στον Βόλο.",
    locale: "el_GR",
    type: "website",
    images: ["/images/hero-buildings.jpg"],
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
