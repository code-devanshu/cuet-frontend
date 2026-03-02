/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: "https://cuet-frontend.vercel.app",
    generateRobotsTxt: true,
    changefreq: "daily",
    // Homepage gets highest priority; other pages inherit 0.7
    transform: async (config, path) => ({
        loc: path,
        changefreq: path === "/" ? "daily" : config.changefreq,
        priority: path === "/" ? 1.0 : 0.7,
        lastmod: new Date().toISOString(),
    }),
    robotsTxtOptions: {
        policies: [
            { userAgent: "*", allow: "/" },
            { userAgent: "Googlebot", allow: "/" },
        ],
        additionalSitemaps: [],
    },
};
