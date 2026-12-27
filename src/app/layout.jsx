import { Mona_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { DEFAULT_THEME, themeInitScript } from "@/lib/theme";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const monaSans = Mona_Sans({
  variable: "--font-mona",
  subsets: ["latin"],
  axes: ["wdth"],
  style: ["normal", "italic"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const description =
  "Ahmed Sayed — Frontend Developer in Cairo building scalable SaaS platforms, dashboards and AI-integrated interfaces with React and Next.js.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Ahmed Sayed — Frontend Developer",
  description,
  openGraph: {
    title: "Ahmed Sayed — Frontend Developer",
    description,
    type: "website",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0e0f11" },
    { media: "(prefers-color-scheme: light)", color: "#e6e7e9" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme={DEFAULT_THEME}
      suppressHydrationWarning
      className={`${monaSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
