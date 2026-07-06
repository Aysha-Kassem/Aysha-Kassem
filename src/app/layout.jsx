import "./globals.css";
import Providers from "./providers";
import RootShell from "./root-shell";
import {
  buildMetadata,
  getSeoJsonLd,
  siteDescription,
  siteTitle,
} from "../lib/seo";

const seoJsonLd = getSeoJsonLd();
const rootSeoMetadata = buildMetadata({
  title: siteTitle,
  description: siteDescription,
  path: "/",
  keywords: ["Portfolio Website", "Frontend Portfolio", "React Portfolio"],
});

export const metadata = {
  metadataBase: new URL("https://aysha-kassem.vercel.app"),
  ...rootSeoMetadata,
  title: {
    default: siteTitle,
    template: "%s | Aysha Kassem",
  },
  applicationName: "Aysha Kassem Portfolio",
  authors: [{ name: "Aysha Kassem", url: "https://aysha-kassem.vercel.app" }],
  creator: "Aysha Kassem",
  publisher: "Aysha Kassem",
  category: "technology",
  icons: {
    icon: "/favicon.ico",
    apple: "/icon.png",
  },
  manifest: "/manifest.json",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {seoJsonLd.map((entry, index) => (
          <script
            key={`seo-jsonld-${index}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(entry) }}
          />
        ))}
        <Providers>
          <RootShell>{children}</RootShell>
        </Providers>
      </body>
    </html>
  );
}
