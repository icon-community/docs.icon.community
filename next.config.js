const withNextra = require("nextra")({
  theme: "nextra-theme-docs",
  themeConfig: "./theme.config.tsx",
  latex: true
});

module.exports = withNextra({
  output: "export",
  images: { unoptimized: true },
  webpack: (config, { isServer, dev }) => {
    if (isServer && !dev) {
      require("./scripts/generate-sitemap");
    }
    return config;
  }
});
