import Home from "../sections/Home";
import { buildMetadata } from "../lib/seo";

export const metadata = buildMetadata({
  title: "Frontend & Full Stack Web Developer Portfolio",
  description:
    "Frontend and Full Stack Web Developer portfolio of Aysha Kassem, featuring React, Next.js, responsive UI work, APIs, and full product case studies.",
  path: "/",
  keywords: [
    "Frontend Developer Portfolio",
    "React Developer Portfolio",
    "Next.js Portfolio",
    "Full Stack Developer Portfolio",
  ],
});

export const revalidate = 60;

export default function Page() {
  return <Home />;
}
