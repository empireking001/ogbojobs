import { Helmet } from 'react-helmet-async'

export default function SEOHead({
  title = 'NaijaPortal — Nigeria\'s #1 News, Loans & Scholarships Hub',
  description = 'NaijaPortal brings you the latest Nigerian news, loan comparisons, and scholarship opportunities all in one place.',
  keywords = 'Nigeria news, Nigerian loans, Nigerian scholarships, naija portal',
  canonical,
  image = 'https://naijaPortal.com/og-image.jpg',
  type = 'website',
  schema
}) {
  const fullTitle = title.includes('NaijaPortal') ? title : `${title} | NaijaPortal`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      {canonical && <link rel="canonical" href={canonical} />}

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:type" content={type} />
      {canonical && <meta property="og:url" content={canonical} />}
      <meta property="og:site_name" content="NaijaPortal" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* JSON-LD Schema */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  )
}
