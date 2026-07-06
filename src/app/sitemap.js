import { getEducation, getPosts, getProjects } from "../lib/data";
import { slugify } from "../lib/slugify";
import { siteUrl } from "../lib/seo";
import { getProjectSlug } from "../lib/project-details";

export default async function sitemap() {
  const now = new Date();
  const staticRoutes = [
    {
      url: siteUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/projectes`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/posts`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/education`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const [projects, posts, education] = await Promise.all([
    getProjects(),
    getPosts(),
    getEducation(),
  ]);

  const projectRoutes = projects.map((project) => ({
    url: `${siteUrl}/projectes/${getProjectSlug(project)}`,
    lastModified: project.updated_at || project.created_at || now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const postRoutes = posts
    .filter((post) => post.slug)
    .map((post) => ({
      url: `${siteUrl}/posts/${post.slug}`,
      lastModified: post.updated_at || post.published_at || post.created_at || now,
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  const educationRoutes = education.map((item) => ({
    url: `${siteUrl}/education/${item.slug || slugify(item.title || "")}`,
    lastModified: item.updated_at || item.created_at || now,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  return [...staticRoutes, ...projectRoutes, ...postRoutes, ...educationRoutes];
}
