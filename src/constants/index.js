// Application constants
export const APP_CONFIG = {
  NAME: 'NAMS',
  FULL_NAME: 'Namma Sristi - Zero Utilization',
  WEBSITE: 'namspro.com',
  PHONE: '+91 6366354532',
  EMAIL: 'shristiawarness@gmail.com',
  WHATSAPP: '6366354532',
  SHOP_URL: 'https://vyaparapp.in/store/nammasristiallinone2',
  MAPS_URL: 'https://www.google.com/maps/d/u/0/viewer?mid=1Ey-H0bb24IAPYX-Ef9tA2OnGJ3LgLZY&ll=14.185056921840825%2C76.16503359999999&z=7'
};

export const LOCATIONS = [
  'Kunnur, Hubli - 581193',
  'ISKCON Temple, Rayapur, Hubli - 580009',
  'Seshadripuram, Shimoga - 577201',
  'ISKCON Temple, Shimoga - 577204',
  'Athradi, Manipal Udupi - 576102',
  'Nagasandra, Bangalore - 560073'
];

export const NAVIGATION_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/info-page', label: 'About NAMS' },
  { path: APP_CONFIG.SHOP_URL, label: 'Products', external: true },
  { path: '/join', label: 'Join NAMS' },
  { path: `tel:${APP_CONFIG.PHONE}`, label: 'Support', external: true }
];

export const SCROLL_THRESHOLD = 300;