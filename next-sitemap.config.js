/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: 'https://johnny.mov',
    // The site is a static export: write the sitemap and robots.txt into the
    // exported folder, which next build fills before this runs.
    outDir: 'out',
    trailingSlash: true,
    generateRobotsTxt: true,
    sitemapSize: 7000,
  }