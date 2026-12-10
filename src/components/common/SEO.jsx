import { Helmet } from 'react-helmet-async';
import { businessData } from '../../data/businessData';
import { menuCategories } from '../../data/menuData';
import { pizzaItems } from '../../data/pizzaData';

export default function SEO({
  title,
  description,
  path = '/',
  breadcrumbs = [],
  includeMenuSchema = false,
}) {
  const canonicalUrl = `${businessData.siteUrl}${path}`;
  const fullTitle = title || 'Cummins Corner Café | Breakfast, Coffee, Pizza & Takeaway in Cummins SA';
  const metaDesc =
    description ||
    'Visit Cummins Corner Café at 62 Bruce Terrace, Cummins SA. Enjoy all day breakfast, burgers, bakery favourites, coffee, hot meals and freshly made pizzas.';

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': ['CafeOrCoffeeShop', 'Restaurant'],
    name: businessData.name,
    url: businessData.siteUrl,
    telephone: businessData.phone.international,
    email: businessData.email.display,
    priceRange: '$$',
    servesCuisine: ['Australian', 'Café', 'Bakery', 'Pizza', 'Seafood'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: businessData.address.street,
      addressLocality: businessData.address.suburb,
      addressRegion: businessData.address.state,
      postalCode: businessData.address.postcode,
      addressCountry: 'AU',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '07:00',
        closes: '20:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday', 'Sunday'],
        opens: '08:00',
        closes: '20:00',
      },
    ],
    hasMenu: `${businessData.siteUrl}/menu`,
  };

  const breadcrumbSchema =
    breadcrumbs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs.map((crumb, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: crumb.name,
            item: `${businessData.siteUrl}${crumb.path}`,
          })),
        }
      : null;

  const menuSchema = includeMenuSchema
    ? {
        '@context': 'https://schema.org',
        '@type': 'Menu',
        name: 'Cummins Corner Café Menu',
        url: `${businessData.siteUrl}/menu`,
        hasMenuSection: [
          ...menuCategories.map((cat) => ({
            '@type': 'MenuSection',
            name: cat.name,
            hasMenuItem: cat.items.map((item) => ({
              '@type': 'MenuItem',
              name: item.name,
              offers: {
                '@type': 'Offer',
                priceCurrency: 'AUD',
                price: item.price ?? item.regularPrice,
              },
            })),
          })),
          {
            '@type': 'MenuSection',
            name: 'Pizza Menu',
            hasMenuItem: pizzaItems.map((item) => ({
              '@type': 'MenuItem',
              name: item.name,
              offers: {
                '@type': 'Offer',
                priceCurrency: 'AUD',
                price: item.mediumPrice,
              },
            })),
          },
        ],
      }
    : null;

  return (
    <Helmet>
      <html lang="en-AU" />
      <title>{fullTitle}</title>
      <meta name="description" content={metaDesc} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_AU" />
      <meta property="og:site_name" content={businessData.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:url" content={canonicalUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDesc} />

      <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
      {breadcrumbSchema && (
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      )}
      {menuSchema && <script type="application/ld+json">{JSON.stringify(menuSchema)}</script>}
    </Helmet>
  );
}
