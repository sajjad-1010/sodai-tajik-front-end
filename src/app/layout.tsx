import type { Metadata } from "next";
import { Inter, Vazirmatn } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/providers/app-providers";
import { defaultLocale, getDirectionFromLocale } from "@/lib/i18n";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
});

export const metadata: Metadata = {
  title: {
    default: "sodai tajik",
    template: "%s | sodai tajik",
  },
  description: "Premium audiobook platform frontend scaffold for sodai tajik.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={defaultLocale}
      dir={getDirectionFromLocale(defaultLocale)}
      suppressHydrationWarning
      className={`${inter.variable} ${vazirmatn.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
