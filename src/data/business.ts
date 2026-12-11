export const STUDIO_INFO = {
  name: 'KK Design Studio',
  category: 'Interior Designer',
  phoneDisplay: '+91 95588 07736',
  phoneHref: 'tel:+919558807736',
  whatsappNumber: '919558807736',
  googleRating: 5.0,
  googleReviewCount: 1,
  address: {
    line1: 'Trilok Glory, 8, Opp. Manilal Party Plot',
    line2: 'Behind Decathlon, Motera',
    cityStatePin: 'Ahmedabad, Gujarat 380005, India',
    full: 'Trilok Glory, 8, Opp. Manilal Party Plot, Behind Decathlon, Motera, Ahmedabad, Gujarat 380005, India',
  },
  // Coordinates centered on Motera (near Decathlon / Trilok Glory), refined via Google Places Text Search when available
  defaultCoordinates: {
    lat: 23.1056,
    lng: 72.5961,
  },
  googleMapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=KK+Design+Studio+Trilok+Glory+Motera+Ahmedabad+380005',
  hours: [
    { id: 'mon', open: '09:00', close: '19:00', closed: false },
    { id: 'tue', open: '09:00', close: '19:00', closed: false },
    { id: 'wed', open: '09:00', close: '19:00', closed: false },
    { id: 'thu', open: '09:00', close: '19:00', closed: false },
    { id: 'fri', open: '09:00', close: '19:00', closed: false },
    { id: 'sat', open: '09:00', close: '15:00', closed: false },
    { id: 'sun', open: null, close: null, closed: true },
  ],
} as const;

export const HERO_IMAGE = '/src/assets/images/hero_luxury_living_1797007847445.jpg';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function isStudioOpenNowIST(): { isOpen: boolean; dayIndex: number } {
  const now = new Date();
  const istString = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
  const istDate = new Date(istString);
  const jsDay = istDate.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
  const dayIndex = jsDay === 0 ? 6 : jsDay - 1; // 0 = Mon ... 6 = Sun
  const minutes = istDate.getHours() * 60 + istDate.getMinutes();

  if (dayIndex === 6) {
    return { isOpen: false, dayIndex };
  }
  if (dayIndex === 5) {
    // Saturday: 9 AM - 3 PM
    return { isOpen: minutes >= 9 * 60 && minutes < 15 * 60, dayIndex };
  }
  // Mon-Fri: 9 AM - 7 PM
  return { isOpen: minutes >= 9 * 60 && minutes < 19 * 60, dayIndex };
}
