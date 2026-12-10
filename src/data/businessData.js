export const businessData = {
  name: 'Cummins Corner Café',
  tagline: 'Dine • Eat • Relax',
  supportingTagline: 'Fresh Food • Great Coffee • Friendly Service',
  industry: 'Café, Restaurant, Bakery, Pizza and Takeaway Food',
  address: {
    street: '62 Bruce Terrace',
    suburb: 'Cummins',
    state: 'SA',
    postcode: '5631',
    country: 'Australia',
    short: '62 Bruce Terrace, Cummins SA 5631',
    full: '62 Bruce Terrace, Cummins SA 5631, South Australia, Australia',
  },
  phone: {
    display: '08 8676 2011',
    international: '+61 8 8676 2011',
    href: 'tel:+61886762011',
  },
  email: {
    display: 'cumminscafe9@gmail.com',
    href: 'mailto:cumminscafe9@gmail.com',
  },
  region: 'Eyre Peninsula, South Australia',
  currency: 'AUD',
  timezone: 'Australia/Adelaide',
  siteUrl: 'https://cumminscafe.com.au',
  maps: {
    embedUrl:
      'https://maps.google.com/maps?q=62%20Bruce%20Terrace%2C%20Cummins%20SA%205631%2C%20Australia&t=&z=16&ie=UTF8&iwloc=&output=embed',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=62+Bruce+Terrace,+Cummins+SA+5631,+Australia',
  },
  // Populate with verified links once supplied by the client
  socialLinks: [],
  notices: {
    pricingAndAvailability:
      'All prices are in AUD and are subject to change without notice. Some menu items are subject to availability. Daily specials and seasonal items may vary.',
    allergens:
      'If you have a food allergy or dietary requirement, please speak with our team before ordering.',
  },
  // Contact form backend endpoint: leave empty until a real endpoint (e.g. Formspree/API) is connected
  contactFormEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
};
