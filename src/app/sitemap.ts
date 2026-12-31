import { MetadataRoute } from "next";
import { getPublishedPostsAdmin } from "@/lib/firestore/posts-admin";
export const revalidate = 604800; // 1 semana (2 artículos/mes no justifican revisión más frecuente)
const baseUrl = "https://www.institutomexcolusa.com";

// Course slugs for each country
const coursesByCountry = {
  usa: [
    "master-class-facial-harmonization",
    "intravenous-therapy-chelation",
    "phlebotomy-course",
    "mini-lifting-usa",
    "3d-gluteal-remodeling-course",
    "advanced-regenerative-medicine-course",
  ],
  mexico: [
    "facial-harmonization-course",
    "intravenous-therapy-mexico",
    "mini-lifting-techniques",
    "3d-gluteal-remodeling-course",
    "advanced-regenerative-medicine-course",
  ],
  colombia: [
    "master-class-facial-modeling",
    "intravenous-therapy-online",
    "mini-lifting-colombia",
    "advanced-regenerative-medicine-course",
  ],
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Main pages
  const mainPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/academic-programs/`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/online-training/`,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/congress/`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/staff/`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/about/`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contact/`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/privacy/`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms/`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  // Course pages for USA
  const usaCourses: MetadataRoute.Sitemap = coursesByCountry.usa.map(
    (slug) => ({
      url: `${baseUrl}/academic-programs/usa/${slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })
  );

  // Course pages for Mexico
  const mexicoCourses: MetadataRoute.Sitemap = coursesByCountry.mexico.map(
    (slug) => ({
      url: `${baseUrl}/academic-programs/mexico/${slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })
  );

  // Course pages for Colombia
  const colombiaCourses: MetadataRoute.Sitemap = coursesByCountry.colombia.map(
    (slug) => ({
      url: `${baseUrl}/academic-programs/colombia/${slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })
  );

  // Blog listing page
  const blogListingPage: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/blog/`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  // Blog post pages
  const posts = await getPublishedPostsAdmin();
  const blogPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}/`,
    lastModified: post.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [
    ...mainPages,
    ...usaCourses,
    ...mexicoCourses,
    ...colombiaCourses,
    // El listado del blog solo entra al sitemap cuando hay artículos publicados.
    ...(posts.length > 0 ? blogListingPage : []),
    ...blogPages,
  ];
}
