import "./globals.css";
import Providers from "./providers";
import RootShell from "./root-shell";

export const metadata = {
  metadataBase: new URL("https://aysha-kassem.vercel.app"),
  title: {
    default: "Aysha Kassem | Portfolio",
    template: "%s | Aysha Kassem",
  },
  description:
    "Portfolio of Aysha Kassem, a Full Stack Web Developer building modern, reliable web experiences.",
  openGraph: {
    title: "Aysha Kassem | Portfolio",
    description:
      "Full Stack Web Developer building end-to-end web apps with modern UI and reliable APIs.",
    url: "https://aysha-kassem.vercel.app",
    siteName: "Aysha Kassem Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Aysha Kassem Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aysha Kassem | Portfolio",
    description:
      "Full Stack Web Developer building end-to-end web apps with modern UI and reliable APIs.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <RootShell>{children}</RootShell>
        </Providers>
      </body>
    </html>
  );
}
