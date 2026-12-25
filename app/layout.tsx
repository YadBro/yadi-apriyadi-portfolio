import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import MotionProvider from "@/components/providers/MotionProvider";
import { profile } from "@/data/profile";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

const SITE_URL = profile.siteUrl;
const TITLE = `${profile.name} - Full-Stack & Mobile Developer`;
const DESCRIPTION =
  "Portfolio of Yadi Apriyadi, a Full-Stack & Mobile Developer from Cimahi, Indonesia with 3+ years of commercial experience in React, Next.js, React Native, Vue, Laravel, Node.js, and AWS AI-assisted development.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: `%s | ${profile.name}`,
  },
  description: DESCRIPTION,
  applicationName: `${profile.name} Portfolio`,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  keywords: [
    "Yadi Apriyadi",
    "Full-Stack Developer",
    "Mobile Developer",
    "React Native",
    "Next.js",
    "React",
    "Vue.js",
    "Laravel",
    "Node.js",
    "AWS AI Academy",
    "Cimahi",
    "Indonesia",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/maskot.ico",
    shortcut: "/maskot.ico",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: `${profile.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Full-Stack Developer",
  description: DESCRIPTION,
  url: SITE_URL,
  email: `mailto:${profile.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cimahi",
    addressRegion: "West Java",
    addressCountry: "ID",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: profile.education.school,
  },
  knowsAbout: [
    "React",
    "Next.js",
    "React Native",
    "Flutter",
    "Vue.js",
    "Laravel",
    "Node.js",
    "Python",
    "AWS",
  ],
  sameAs: profile.socials
    .filter((social) => social.icon !== "mail")
    .map((social) => social.href),
};

/**
 * Applies the persisted theme before first paint (dark by default) to avoid a flash.
 */
const themeScript = `(function(){try{var t=localStorage.getItem('theme');document.documentElement.classList.toggle('dark',t!=='light');}catch(e){document.documentElement.classList.add('dark');}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground"
        >
          Skip to content
        </a>
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 bg-dot-grid"
        />
        <div
          aria-hidden="true"
          className="grain pointer-events-none fixed inset-0 z-[60]"
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
