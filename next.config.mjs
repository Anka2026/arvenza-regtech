import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/:locale(en|tr|nl)/platform", destination: "/:locale/solutions", permanent: true },
      { source: "/platform", destination: "/en/solutions", permanent: true },
      {
        source: "/:locale(en|tr|nl)/platform/:slug(supplier-evidence|esg-workspace)",
        destination: "/:locale/solutions",
        permanent: true,
      },
      {
        source: "/platform/:slug(supplier-evidence|esg-workspace)",
        destination: "/en/solutions",
        permanent: true,
      },
      {
        source: "/:locale(en|tr|nl)/platform/cbam-console",
        destination: "/:locale/platform/cbam-atlas",
        permanent: true,
      },
      { source: "/platform/cbam-console", destination: "/en/platform/cbam-atlas", permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
