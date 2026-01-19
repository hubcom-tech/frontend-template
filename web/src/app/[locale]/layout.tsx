import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../../styles/globals.css";
import Provider from "./provider";
import {
  NEXT_PUBLIC_REACT_SCAN,
  NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_MICROSOFT_CLARITY_ID,
  NEXT_PUBLIC_SEO_TITLE,
  IS_STAGING,
} from "@/lib/env";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { routing } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import Clarity from "@microsoft/clarity";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: NEXT_PUBLIC_SEO_TITLE,
  description:
    "Template demo.",
  metadataBase: new URL(NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  icons: {
    icon: "favicon.ico",
  },
  // Add noindex, nofollow for staging environment
  ...(IS_STAGING && {
    robots: {
      index: false,
      follow: false,
    },
  }),
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const projectId = NEXT_PUBLIC_MICROSOFT_CLARITY_ID;
  Clarity.init(projectId);

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        {NEXT_PUBLIC_REACT_SCAN && (
          // eslint-disable-next-line @next/next/no-sync-scripts
          <script
            crossOrigin="anonymous"
            src="//unpkg.com/react-scan/dist/auto.global.js"
          />
        )}
        {NEXT_PUBLIC_MICROSOFT_CLARITY_ID && (
          <Script id="microsoft-clarity" type="text/javascript">
            {` (function(c,l,a,r,i,t,y){
    				    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    		            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    		            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "${projectId}");`}
          </Script>
        )}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased no-scrollbar `}
      >
        <NextIntlClientProvider>
          <Provider>{children}</Provider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
