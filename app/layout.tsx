import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/context/language-context";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import FloatingButtons from "@/components/floating-buttons";
import CookieBanner from "@/components/cookie-banner";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EduFounder India — Your School. Your Legacy.",
  description:
    "India's #1 comprehensive guide for opening an English medium school from scratch. Step-by-step roadmap, board comparison, legal guide, finance calculator, and more.",
  keywords:
    "how to open school india, school affiliation cbse, school registration india, rte compliance, school investment calculator",
  authors: [{ name: "EduFounder India" }],
  openGraph: {
    title: "EduFounder India — Your School. Your Legacy.",
    description: "India's #1 guide for opening an English medium school",
    type: "website",
    locale: "en_IN",
    siteName: "EduFounder India",
  },
  twitter: {
    card: "summary_large_image",
    title: "EduFounder India",
    description: "India's #1 guide for opening an English medium school",
  },
  robots: { index: true, follow: true },
  metadataBase: new URL("https://edufounderindia.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google Analytics placeholder */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-XXXXXXXXXX');`,
          }}
        />
      </head>
      <body className={`${playfair.variable} ${dmSans.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange={false}
        >
          <LanguageProvider>
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <FloatingButtons />
            <CookieBanner />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
