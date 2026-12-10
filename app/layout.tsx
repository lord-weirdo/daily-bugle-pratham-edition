import type { Metadata } from "next";
import { Anton, Libre_Franklin, Newsreader, Oswald } from "next/font/google";
import localFont from "next/font/local";
import { SiteAnalytics } from "./_components/analytics";
import { edition } from "./_data/edition";
import "./_styles/globals.css";
import "./_styles/bugle.css";

const blackletter = localFont({
  src: "./fonts/blackletter.woff2",
  variable: "--blackletter",
  display: "swap",
});
const display = localFont({
  src: [
    { path: "./fonts/playfair.woff2", weight: "400 900", style: "normal" },
    {
      path: "./fonts/playfair-italic.woff2",
      weight: "400 900",
      style: "italic",
    },
  ],
  variable: "--display",
  display: "swap",
});
const body = localFont({
  src: "./fonts/source-serif.woff2",
  variable: "--body",
  weight: "400 700",
  display: "swap",
});
const neoContact = localFont({
  src: "./fonts/Neo-Contact-W01-Regular.ttf",
  variable: "--neo-contact",
  display: "swap",
});
const bugleImpact = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--bugle-impact",
  display: "swap",
});
const innerDisplay = Oswald({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--inner-display",
  display: "swap",
});
const innerBody = Newsreader({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--inner-body",
  display: "swap",
});
const innerSans = Libre_Franklin({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--inner-sans",
  display: "swap",
});

const { description, socialImage } = edition.seo;
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const publicUrl = process.env.SITE_URL || (vercelHost ? `https://${vercelHost}` : undefined);
const siteUrl = publicUrl ? URL.parse(publicUrl) : null;
if (publicUrl && (!siteUrl || !["https:", "http:"].includes(siteUrl.protocol) || siteUrl.username || siteUrl.password)) {
  throw new Error("SITE_URL must be an HTTP(S) URL without credentials.");
}
const socialUrl = siteUrl ? new URL(socialImage.src, siteUrl).href : socialImage.src;
export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: `${edition.name} - Portfolio`,
  description,
  robots: { index: true, follow: true },
  openGraph: { title: edition.paper, description, type: "website" },
  twitter: { card: "summary_large_image", title: edition.paper, description },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${blackletter.variable} ${display.variable} ${body.variable} ${neoContact.variable} ${bugleImpact.variable} ${innerDisplay.variable} ${innerBody.variable} ${innerSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta property="og:image" content={socialUrl} />
        <meta property="og:image:width" content={String(socialImage.width)} />
        <meta property="og:image:height" content={String(socialImage.height)} />
        <meta property="og:image:alt" content={socialImage.alt} />
        <meta name="twitter:image" content={socialUrl} />
        <meta name="twitter:image:alt" content={socialImage.alt} />
      </head>
      <body>
        {children}
        <SiteAnalytics />
      </body>
    </html>
  );
}
