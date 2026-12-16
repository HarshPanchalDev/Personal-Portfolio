import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { PROFILE, SITE_URL, SOCIALS } from "@/lib/constants";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { SmoothScroll } from "@/components/animations/SmoothScroll";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });

const title = `${PROFILE.name} | ${PROFILE.title}`;
const description =
  "Harsh Panchal is a Full Stack Developer in Bhopal, India, building responsive web applications with React, Node.js, Express and MongoDB. Explore projects, experience and certifications.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${PROFILE.name}` },
  description,
  applicationName: `${PROFILE.name} Portfolio`,
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  keywords: [
    "Harsh Panchal",
    "Full Stack Developer",
    "MERN Stack Developer",
    "React Developer",
    "Node.js Developer",
    "Web Developer Bhopal",
    "Portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: `${PROFILE.name} Portfolio`,
    title,
    description,
    locale: "en_IN",
    firstName: "Harsh",
    lastName: "Panchal",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@harshpanchal031",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0d12" },
    { media: "(prefers-color-scheme: light)", color: "#f6f7f9" },
  ],
  colorScheme: "dark light",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  url: SITE_URL,
  image: `${SITE_URL}${PROFILE.images.portrait}`,
  jobTitle: PROFILE.title,
  worksFor: { "@type": "Organization", name: "Seagull Venture" },
  description,
  email: `mailto:${PROFILE.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Bhopal", addressRegion: "Madhya Pradesh", addressCountry: "IN" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "SAGE University, Bhopal" },
    { "@type": "CollegeOrUniversity", name: "Technocrats Institute of Commerce & Sciences, Bhopal" },
  ],
  knowsAbout: ["JavaScript", "React", "Redux Toolkit", "Node.js", "Express", "MongoDB", "REST APIs", "Tailwind CSS"],
  sameAs: SOCIALS.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-dvh overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <ThemeProvider>
          <SmoothScroll />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
