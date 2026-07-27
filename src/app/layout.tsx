import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { I18nProvider } from "@/lib/i18n";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CityConnect — Trusted Home Services, On Demand",
  description:
    "Book verified professionals for electrical, plumbing, cleaning, painting, AC repair, salon, and more in Belagavi. Fast, reliable, affordable home services marketplace.",
  keywords: [
    "home services",
    "Belagavi",
    "electrician",
    "plumber",
    "cleaning",
    "salon at home",
    "AC repair",
    "verified professionals",
    "book services online",
  ],
  openGraph: {
    title: "CityConnect — Trusted Home Services, On Demand",
    description:
      "Book verified professionals for any home service in Belagavi. Fast, reliable, and affordable.",
    type: "website",
    locale: "en_IN",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("h-full antialiased", inter.variable, outfit.variable)}
    >
      <head>
        {/* Inline script to prevent theme flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('cityconnect-theme');
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <ThemeProvider>
          <I18nProvider>{children}</I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
