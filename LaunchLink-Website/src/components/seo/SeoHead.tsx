import { Helmet } from 'react-helmet-async';
import { siteConfig } from '../../config/siteConfig';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  schema?: Record<string, unknown>;
}

export function SeoHead({ title, description, path, schema }: SeoHeadProps) {
  const hasDomain = Boolean(siteConfig.siteUrl);
  const canonical = hasDomain ? `${siteConfig.siteUrl}${path}` : '';

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {canonical && <link rel="canonical" href={canonical} />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      {canonical && <meta property="og:url" content={canonical} />}
      {schema && (
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      )}
    </Helmet>
  );
}
