import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "FlashAcademy® EAL Intervention Engine",
  description:
    "Generate personalised EAL interventions in seconds. Select your classroom parameters and our engine generates structured intervention plans tailored to your students' specific needs.",
  icons: {
    icon: "https://flashacademy.com/app/uploads/2025/09/cropped-favicon-32x32.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${sora.variable}`}>
      <body className="min-h-screen bg-fa-body font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
