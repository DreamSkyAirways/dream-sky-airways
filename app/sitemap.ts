import { MetadataRoute } from "next";

const baseUrl = "https://www.dreamskyairways.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    // 1. HOME - Google isko sabse pehle crawl karega
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    
    // 2. PACKAGES - Ranking ke liye sabse important
    { url: `${baseUrl}/packages`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    
    // 3. FLIGHTS
    { url: `${baseUrl}/flights`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    
    // 4. HOTELS
    { url: `${baseUrl}/hotels`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    
    // 5. ABOUT
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    
    // 6. CONTACT
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    
    // 7. LEGAL - Inko Google ko bolo ye important nahi hai
    { url: `${baseUrl}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/disclaimer`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}