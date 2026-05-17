import { Helmet } from "react-helmet-async";

interface SEOHeadProps {
  title?: string;
  description?: string;
  path?: string;
}

const BASE_URL = "https://aktas-grup.com";

export default function SEOHead({
  title = "Aktaş Grup | MAN & VW Stratejik Test Ortağı",
  description = "Türkiye'nin tek MAN onaylı otomotiv test partneri. Ankara Akyurt'ta 1.4 km dayanıklılık pistinde MAN ve Volkswagen standartlarında saha validasyonu.",
  path = "",
}: SEOHeadProps) {
  const fullTitle = title.includes("Aktaş Grup")
    ? title
    : `${title} | Aktaş Grup`;
  const url = `${BASE_URL}${path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {/* Open Graph / Facebook / WhatsApp / LinkedIn */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:locale" content="tr_TR" />
      <meta property="og:locale:alternate" content="en_US" />
      <meta property="og:locale:alternate" content="de_DE" />
      <meta property="og:site_name" content="Aktaş Grup" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}
