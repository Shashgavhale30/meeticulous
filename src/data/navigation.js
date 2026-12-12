const BASE_URL = 'https://meeticulous.com';

export const NAV_MENUS = [
  {
    id: 'features',
    label: 'Features',
    groups: [
      {
        title: 'Products',
        items: [
          { label: 'Online scheduling', href: `${BASE_URL}/features/online-scheduling` },
          { label: 'Booking pages', href: `${BASE_URL}/features/booking-pages` },
          { label: 'Payments', href: `${BASE_URL}/features/payments` },
          { label: 'Client management', href: `${BASE_URL}/features/client-management` },
          { label: 'Digital products', href: `${BASE_URL}/features/digital-products` },
        ],
      },
      {
        title: 'Platform',
        items: [
          { label: 'Google Calendar', href: `${BASE_URL}/features/google-calendar` },
          { label: 'Notifications', href: `${BASE_URL}/features/notifications` },
          { label: 'Availability', href: `${BASE_URL}/features/availability` },
          { label: 'Reviews & ratings', href: `${BASE_URL}/features/reviews` },
          { label: 'Explore marketplace', href: `${BASE_URL}/explore` },
        ],
      },
    ],
  },
  {
    id: 'industries',
    label: 'Industries',
    groups: [
      {
        title: 'Creators & Coaches',
        items: [
          { label: 'Coaches', href: `${BASE_URL}/for/coaches` },
          { label: 'Life Coaches', href: `${BASE_URL}/for/life-coaches` },
          { label: 'Educators', href: `${BASE_URL}/for/educators` },
          { label: 'Business Consultants', href: `${BASE_URL}/for/business-consultant` },
          { label: 'Freelancers', href: `${BASE_URL}/for/freelancers` },
        ],
      },
      {
        title: 'Healthcare & Services',
        items: [
          { label: 'Dentists', href: `${BASE_URL}/for/dentists` },
          { label: 'Physiotherapists', href: `${BASE_URL}/for/physiotherapists` },
          { label: 'Spas', href: `${BASE_URL}/for/spas` },
          { label: 'Chartered Accountants', href: `${BASE_URL}/for/chartered-accountants` },
          { label: 'Sports Arenas', href: `${BASE_URL}/for/sports-turf` },
        ],
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    groups: [
      {
        title: 'Free Tools',
        items: [
          { label: 'No-Show Cost Calculator', href: '#top', isCurrent: true },
          { label: 'GST Calculator', href: `${BASE_URL}/tools/gst-calculator` },
          { label: 'Earnings Calculator', href: `${BASE_URL}/earnings-calculator` },
          { label: 'How it works', href: `${BASE_URL}/how-it-works` },
        ],
      },
      {
        title: 'Discover',
        items: [
          { label: 'Wall of Love', href: `${BASE_URL}/wall-of-love` },
          { label: 'Blog', href: `${BASE_URL}/blog` },
          { label: 'Help center', href: `${BASE_URL}/help` },
          { label: 'Contact', href: `${BASE_URL}/contact` },
        ],
      },
    ],
  },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Online scheduling', href: `${BASE_URL}/features/online-scheduling` },
      { label: 'Booking pages', href: `${BASE_URL}/features/booking-pages` },
      { label: 'Payments', href: `${BASE_URL}/features/payments` },
      { label: 'Reminders', href: `${BASE_URL}/features/notifications` },
      { label: 'Google Calendar', href: `${BASE_URL}/features/google-calendar` },
      { label: 'Pricing', href: `${BASE_URL}/pricing` },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: `${BASE_URL}/about` },
      { label: 'Careers', href: `${BASE_URL}/careers` },
      { label: 'Blog', href: `${BASE_URL}/blog` },
      { label: 'Press', href: `${BASE_URL}/press` },
      { label: 'Contact', href: `${BASE_URL}/contact` },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Help Center', href: `${BASE_URL}/help` },
      { label: 'Documentation', href: `${BASE_URL}/help/docs` },
      { label: 'FAQ', href: `${BASE_URL}/#faq` },
      { label: 'Solutions', href: `${BASE_URL}/solutions` },
      { label: 'Compare', href: `${BASE_URL}/compare` },
      { label: 'Changelog', href: `${BASE_URL}/changelog` },
      { label: 'Report a bug', href: `${BASE_URL}/report-a-bug` },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms', href: `${BASE_URL}/terms` },
      { label: 'Privacy', href: `${BASE_URL}/privacy` },
      { label: 'Refund', href: `${BASE_URL}/refund` },
      { label: 'Guest Booking Terms', href: `${BASE_URL}/guest-terms` },
      { label: 'Host Agreement', href: `${BASE_URL}/host-agreement` },
      { label: 'Host Fee Schedule', href: `${BASE_URL}/host-fees` },
    ],
  },
];

export const MARQUEE_ITEMS = [
  'Online scheduling',
  'Booking pages',
  'UPI payments',
  'WhatsApp reminders',
  'Google Calendar sync',
  'One booking link',
  'For creators',
  'For coaches',
  'For consultants',
  'Free forever plan',
  'Live in minutes',
];
