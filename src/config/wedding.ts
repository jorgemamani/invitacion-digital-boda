/**
 * Archivo centralizador de datos de la boda.
 * Editá este archivo para personalizar toda la invitación.
 */
export const wedding = {
  couple: {
    bride: 'María',
    groom: 'Leandro',
    displayName: 'Maria & Leandro',
  },

  /** Fecha del evento (ISO). Se usa para el countdown. */
  date: '2027-12-18T21:00:00-03:00',
  dateLabel: '18 DE DICIEMBRE 2027',
  rsvpDeadline: '18 DE NOVIEMBRE 2027',

  welcome: {
    headline: 'Todo empieza con un sí.',
    subtitle: 'Acompañanos a comenzar una nueva aventura.',
  },

  hero: {
    tagline: '¡NOS CASAMOS!',
    approaching: '¡SE ACERCA NUESTRO GRAN DÍA!',
  },

  quote:
    'Mientras te abrazaba supe, que el mejor lugar del mundo, es en ti.',

  itinerary: [
    {
      id: 'ceremony',
      title: 'CEREMONIA',
      time: '21:00 HS',
      icon: 'rings' as const,
      address: 'Iglesia Nuestra Señora, Av. Ejemplo 123',
      mapsUrl: 'https://maps.google.com/?q=-34.6037,-58.3816',
    },
    {
      id: 'celebration',
      title: 'CELEBRACIÓN',
      time: '22:00 HS',
      icon: 'party' as const,
      address: 'Salón Las Palmas, Calle Falsa 456',
      mapsUrl: 'https://maps.google.com/?q=-34.6158,-58.4333',
    },
  ],

  dressCode: {
    title: 'FORMAL ELEGANTE',
    note: '¡ANÍMATE AL COLOR!',
    hint: 'Reservá el blanco para la novia',
  },

  gifts: {
    message:
      'Nuestro mejor regalo es que estés con nosotros en este día tan especial, pero si deseás hacernos un obsequio, aquí está nuestra cuenta.',
    alias: 'MARIA.LEANDRO.BODA',
    cbu: '0000003100010000000001',
    bank: 'Mercado Pago',
  },

  playlist: {
    enabled: true,
    /** Pegá el link de tu Google Form / Spotify collaborative playlist */
    formUrl: 'https://forms.gle/ejemplo',
  },

  album: {
    enabled: true,
    url: 'https://photos.app.goo.gl/ejemplo',
  },

  rsvp: {
    /** WhatsApp al que se envía la confirmación (solo números, con código de país) */
    whatsapp: '5491112345678',
    dietaryOptions: [
      'Ninguno',
      'Celíaco/a',
      'Vegetariano/a',
      'Vegano/a',
      'Sin lactosa',
      'Diabético/a',
      'Otro',
    ],
  },

  social: {
    instagram: 'https://instagram.com/',
    whatsapp: 'https://wa.me/5491112345678',
  },

  /**
   * Imágenes en /public/images/
   * Reemplazá image1.jpg, image2.jpg, etc. por las fotos reales.
   */
  images: {
    hero: '/images/image1.svg',
    gallery: [
      '/images/image2.svg',
      '/images/image3.svg',
      '/images/image4.svg',
      '/images/image5.svg',
      '/images/image6.svg',
    ],
    closing: '/images/image7.svg',
  },

  /** Música de fondo en /public/audio/ (reemplazá por tu .mp3) */
  audio: '/audio/song.wav',

  theme: {
    accent: '#A58DA0',
    accentSoft: '#C4B0BE',
    textMuted: '#747D8A',
  },
} as const

export type WeddingConfig = typeof wedding
