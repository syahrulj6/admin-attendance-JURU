import { Helmet } from 'react-helmet-async';
import { siteDescription, siteLocale, siteName, siteThemeColor } from '../lib/site';

interface PageMetaProps {
  title?: string;
  description?: string;
  noIndex?: boolean;
}

function buildTitle(title?: string) {
  return title ? `${title} | ${siteName}` : siteName;
}

export default function PageMeta({ title, description = siteDescription, noIndex = true }: PageMetaProps) {
  const pageTitle = buildTitle(title);

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noIndex ? 'noindex, nofollow' : 'index, follow'} />
      <meta name="theme-color" content={siteThemeColor} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content={siteLocale} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}
