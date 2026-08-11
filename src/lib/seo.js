export const siteUrl = "https://aysha-kassem.vercel.app";
export const siteName = "Aysha Kassem Portfolio";
export const siteTitle = "Aysha Kassem | Frontend & Full Stack Web Developer";
export const siteDescription =
  "Aysha Kassem is a Frontend and Full Stack Web Developer building responsive React and Next.js interfaces, reliable APIs, and end-to-end web applications.";

export const defaultKeywords = [
  "Aysha Kassem",
  "Frontend Developer",
  "Front End Developer",
  "Full Stack Web Developer",
  "React Developer",
  "Next.js Developer",
  "JavaScript Developer",
  "Web Developer Portfolio",
  "Responsive Web Development",
  "Tailwind CSS",
  "FastAPI",
  "Node.js",
  "MongoDB",
  "Express.js",
  "Bilingual Web Development",
];

export function absoluteUrl(path = "/") {
  if (!path || path === "/") {
    return siteUrl;
  }

  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildMetadata({
  title,
  description = siteDescription,
  path = "/",
  keywords = [],
  type = "website",
}) {
  const resolvedTitle = title || siteTitle;
  const canonical = absoluteUrl(path);
  const mergedKeywords = [...new Set([...defaultKeywords, ...keywords])];

  return {
    title: resolvedTitle,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical,
    },
    openGraph: {
      title: resolvedTitle,
      description,
      url: canonical,
      siteName,
      type,
      locale: "en_US",
      images: [
        {
          url: absoluteUrl("/og-image.png"),
          width: 1200,
          height: 630,
          alt: "Aysha Kassem Portfolio",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [absoluteUrl("/og-image.png")],
    },
  };
}

export function getSeoJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Aysha Kassem",
      url: siteUrl,
      image: absoluteUrl("/og-image.png"),
      jobTitle: "Frontend & Full Stack Web Developer",
      description: siteDescription,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Alexandria",
        addressCountry: "EG",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Computer Engineering",
      },
      knowsAbout: [
        "Frontend Development",
        "Full Stack Web Development",
        "React",
        "Next.js",
        "JavaScript",
        "Tailwind CSS",
        "Node.js",
        "FastAPI",
        "REST APIs",
      ],
      sameAs: [
        "https://github.com/Aysha-Kassem",
        "https://www.linkedin.com/in/aysha-kassem-111827313/",
        "https://www.instagram.com/aish5.9?igsh=MTRkMXluZGUwOHl3OA==",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: siteName,
      url: siteUrl,
      description: siteDescription,
      inLanguage: "en",
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: siteName,
      url: siteUrl,
      description:
        "Portfolio, case studies, posts, and experience of Aysha Kassem, a Frontend and Full Stack Web Developer.",
      about: {
        "@type": "Person",
        name: "Aysha Kassem",
      },
    },
  ];
}
