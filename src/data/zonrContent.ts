export const LINKS = {
  playStore: 'https://play.google.com/store/apps/details?id=com.parkspace.parkspace',
  platform: 'https://zonr-admin.netlify.app/app/',
  wildarion: 'https://wildarion.netlify.app/',
} as const;

export const NAV_ITEMS = [
  { label: 'The Problem', href: '#problem' },
  { label: 'The Solution', href: '#solution' },
  { label: 'Product', href: '#product' },
  { label: 'Business', href: '#business' },
  { label: 'Progress', href: '#progress' },
  { label: 'Opportunity', href: '#partnership' },
  { label: 'Contact', href: '#contact' },
] as const;

export const PRESENTATION_SECTIONS = [
  { id: 'hero', number: '00', title: 'ZONR — Smart Parking. Seamless Journeys.' },
  { id: 'problem', number: '01', title: 'The Problem' },
  { id: 'solution', number: '02', title: 'Introducing ZONR' },
  { id: 'product', number: '03', title: 'Meet PlatzZonr' },
  { id: 'experience', number: '04', title: 'How It Works' },
  { id: 'marketplace', number: '05', title: 'The Marketplace Opportunity' },
  { id: 'business', number: '06', title: 'Business Model' },
  { id: 'progress', number: '07', title: 'Current Progress' },
  { id: 'expansion', number: '08', title: 'Market Entry Strategy' },
  { id: 'partnership', number: '09', title: 'Partnership Opportunity' },
  { id: 'founder', number: '10', title: 'Founder & Company' },
  { id: 'closing', number: '11', title: 'The Future of Parking' },
  { id: 'contact', number: '12', title: 'Connect With Us' },
] as const;

export interface ProductCapability {
  num: string;
  title: string;
  description: string;
  screenshot: string;
  caption: string;
}

export const PRODUCT_CAPABILITIES: ProductCapability[] = [
  {
    num: '01',
    title: 'Smart Parking Discovery',
    description: 'Discover nearby parking options using a map-based experience.',
    screenshot: './app-assets/screen-01.png',
    caption: 'Explore map & nearby parking listings in PlatzZonr',
  },
  {
    num: '02',
    title: 'Flexible Booking',
    description: 'Explore hourly, daily, weekly and monthly booking options where offered.',
    screenshot: './app-assets/screen-03.png',
    caption: 'Choose hourly or daily plans with custom arrival windows',
  },
  {
    num: '03',
    title: 'EV Charging Discovery',
    description: 'Discover EV charging facilities and view associated charging prices where available.',
    screenshot: './app-assets/screen-06.png',
    caption: 'ZONR AI & EV Charging discovery inside PlatzZonr',
  },
  {
    num: '04',
    title: 'Space Listing',
    description: 'Parking owners can list their available spaces and manage bookings.',
    screenshot: './app-assets/screen-02.png',
    caption: 'Listed spaces showing capacity, vehicle types & rates',
  },
  {
    num: '05',
    title: 'Booking Management',
    description: 'Users and space owners can access booking information and manage booking workflows.',
    screenshot: './app-assets/screen-05.png',
    caption: 'Confirmed booking card with arrival, departure & host contact',
  },
  {
    num: '06',
    title: 'QR Booking Access',
    description: 'Booking QR codes support the arrival process when the host confirms the booking.',
    screenshot: './app-assets/screen-07.png',
    caption: 'QR arrival verification workflow for host confirmation',
  },
  {
    num: '07',
    title: 'Vehicle Management',
    description: 'Maintain vehicle information for supported vehicle types.',
    screenshot: './app-assets/screen-10.png',
    caption: 'Select or add approved vehicles before confirming a request',
  },
  {
    num: '08',
    title: 'Find My Vehicle',
    description:
      'Keep private parking notes such as floor, section, bay number, parking photos and GPS location where supported.',
    screenshot: './app-assets/screen-12.png',
    caption: 'Profile & personal parking utilities in PlatzZonr',
  },
  {
    num: '09',
    title: 'Navigation',
    description: 'Navigate towards selected parking locations.',
    screenshot: './app-assets/screen-04.png',
    caption: 'Interactive parking map with pin selection',
  },
  {
    num: '10',
    title: 'Ratings and Reviews',
    description: 'Support feedback about parking experiences.',
    screenshot: './app-assets/screen-05.png',
    caption: 'Post-parking feedback and star rating prompt',
  },
  {
    num: '11',
    title: 'Payment Options',
    description:
      'The platform supports UPI payment with bank review and eligible cash-booking workflows.',
    screenshot: './app-assets/screen-10.png',
    caption: 'Transparent price estimate and payment workflow',
  },
  {
    num: '12',
    title: 'Charging Sessions',
    description: 'View recorded energy usage where supported.',
    screenshot: './app-assets/screen-08.png',
    caption: 'Voice & smart assistant access for parking and EV queries',
  },
];
