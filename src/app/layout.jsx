import "./globals.css";
import Providers from "./providers";
import RootShell from "./root-shell";

export const metadata = {
  title: {
    default: "Aysha Kassem | Portfolio",
    template: "%s | Aysha Kassem",
  },
  description:
    "Portfolio of Aysha Kassem, a web designer and developer focused on modern, accessible interfaces.",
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
