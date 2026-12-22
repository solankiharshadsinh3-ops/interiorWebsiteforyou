export const STUDIO_INFO = {
  name: 'WOODCAST DESIGN',
  logo: '/assets/aistudio/image_877c730d.png',
  category: 'Interior Designer',
  phoneDisplay: '093758 07378',
  phoneHref: 'tel:+919375807378',
  whatsappNumber: '919375807378',
  googleRating: 5.0,
  googleReviewCount: 177,
  instagramUrl: 'https://www.instagram.com/woodcast_design/',
  instagramHandle: '@woodcast_design',
  address: {
    line1: 'Satya Industrial Park-2, E-93',
    line2: 'Bhuvaladi, Ahmedabad',
    cityStatePin: 'Gujarat 382430, India',
    shortLocation: 'Bhuvaladi, Ahmedabad, Gujarat, India.',
    full: 'Satya Industrial Park-2, E-93, Bhuvaladi, Ahmedabad, Gujarat 382430, India.',
  },
  // Approximate Bhuvaladi (East Ahmedabad) coordinates; refined via Google Places Text Search when Maps loads
  defaultCoordinates: {
    lat: 22.9788,
    lng: 72.7351,
  },
  googleMapsUrl: 'https://maps.app.goo.gl/qzu1emq88BE2Ye857',
} as const;

export const HERO_IMAGE = '/src/assets/images/woodcast_hero_cnc_1797958624501.jpg';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
