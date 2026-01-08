/**
 * Sitemap generation utilities
 * Supports multi-level sitemap structure with sitemap index
 */

export interface SitemapUrl {
  loc: string;
  lastmod?: string;
}

export interface SitemapIndex {
  loc: string;
  lastmod?: string;
}

/**
 * Generate XML sitemap from array of URLs
 * @param urls - Array of sitemap URL objects
 * @returns XML string for sitemap
 */
export function generateSitemap(urls: SitemapUrl[]): string {
  const urlEntries = urls
    .map((url) => {
      const tags = [
        `    <url>`,
        `      <loc>${escapeXml(url.loc)}</loc>`,
        url.lastmod ? `      <lastmod>${url.lastmod}</lastmod>` : null,
        `    </url>`,
      ];
      return tags.filter(Boolean).join("\n");
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`;
}

/**
 * Generate sitemap index XML from array of sitemap locations
 * @param sitemaps - Array of sitemap index objects
 * @returns XML string for sitemap index
 */
export function generateSitemapIndex(sitemaps: SitemapIndex[]): string {
  const sitemapEntries = sitemaps
    .map((sitemap) => {
      const tags = [
        `  <sitemap>`,
        `    <loc>${escapeXml(sitemap.loc)}</loc>`,
        sitemap.lastmod ? `    <lastmod>${sitemap.lastmod}</lastmod>` : null,
        `  </sitemap>`,
      ];
      return tags.filter(Boolean).join("\n");
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</sitemapindex>`;
}

/**
 * Escape XML special characters
 */
function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Get current date in ISO format (YYYY-MM-DD)
 */
export function getCurrentDate(): string {
  return new Date().toISOString().split("T")[0];
}

/**
 * Build full URL from path
 */
export function buildSitemapUrl(path: string): string {
  const baseUrl = import.meta.env.VITE_BASE_FRONT_ORIGIN || "https://sisedamdang.com";
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl}${cleanPath}`;
}
