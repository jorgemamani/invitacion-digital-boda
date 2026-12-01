/**
 * Archivo centralizador de datos de la boda.
 * Editá este archivo para personalizar toda la invitación.
 */
export const wedding = {
  couple: {
    bride: 'Eliana',
    groom: 'Daniel',
    displayName: 'Eli & Dany',
  },

  /** Fecha del evento (ISO). Se usa para el countdown. */
  date: '2027-01-09T11:00:00-03:00',
  dateLabel: '9 DE ENERO 2027',
  /** Cambiá esta fecha si tienen un límite concreto de confirmación */
  rsvpDeadline: '10 DE DICIEMBRE 2026',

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
      id: 'misa',
      title: 'MISA',
      time: '11:00 HS',
      icon: 'church' as const,
      address: 'Iglesia San Alfonso, Leguizamón 812',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Iglesia+San+Alfonso+Leguizamon+812',
    },
    {
      id: 'civil',
      title: 'CIVIL',
      time: '13:20 HS',
      icon: 'rings' as const,
      address: 'Salón Pantoja — Ruta 51, km 7.75 (a 400 m de la ruta)',
      mapsUrl: 'https://maps.google.com/?q=-24.872572,-65.542953',
    },
    {
      id: 'fiesta',
      title: 'FIESTA',
      time: 'DESPUÉS DEL CIVIL',
      icon: 'party' as const,
      address: 'Salón Pantoja — Ruta 51, km 7.75 (a 400 m de la ruta)',
      mapsUrl: 'https://maps.google.com/?q=-24.872572,-65.542953',
    },
  ],

  dressCode: {
    title: 'CASUAL ELEGANTE',
    note: 'EN LO POSIBLE EVITAR EL TRAJE AZUL',
    hint: 'Y el blanco, reservado para la novia',
  },

  gifts: {
    message:
      'Nuestro mejor regalo es que estés con nosotros en este día tan especial, pero si deseás hacernos un obsequio, aquí está nuestra cuenta.',
    holder: 'Saracho Eliana del Rosario',
    alias: 'esaracho.nx',
    cbu: '4530000800013190287445',
    bank: 'Naranja X',
  },

  playlist: {
    enabled: false,
    /** Pegá el link de tu Google Form / Spotify / YouTube Music */
    formUrl: 'https://forms.gle/ejemplo',
  },

  album: {
    enabled: true,
    url: 'https://drive.google.com/drive/folders/1pAqJKonqskdq0SRqgAK042q2p9QYzTz_?usp=drive_link',
  },

  rsvp: {
    /**
     * URL de la Web App de Apps Script (termina en /exec).
     * Guía: docs/google-sheets-rsvp.md
     * Dejá vacío hasta publicar el script.
     */
    sheetsUrl:
      'https://script.google.com/macros/s/AKfycbytSWONaHRjSvJhHmfKKlXqqIGG_UeRXttQ0tVQXD5uQxCzKplMVOgTwfCTVIlMxeE/exec',
    /** Si true, además abre WhatsApp con el resumen */
    alsoWhatsApp: false,
    /** WhatsApp al que se envía (solo números, con código de país) */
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

  /** Crédito discreto al final de la invitación */
  credit: {
    enabled: true,
    company: 'JLM Global Software',
    label: 'Invitación digital',
    whatsapp: 'https://wa.me/5493874596055',
    linkedin: 'https://www.linkedin.com/in/jorgemamani297/',
  },

  /**
   * Imágenes en /public/images/
   * Reemplazá image1.jpg, image2.jpg, etc. por las fotos reales.
   * BASE_URL asegura que funcionen en GitHub Pages (/invitacion-digital-boda/).
   */
  images: {
    /** Carrusel 1 (hero): image1 → image3 */
    carousel1: [
      `${import.meta.env.BASE_URL}images/image1.jpg`,
      `${import.meta.env.BASE_URL}images/image2.jpg`,
      `${import.meta.env.BASE_URL}images/image3.jpg`,
    ],
    /** Carrusel 2 (dress code): image4 → image6 */
    carousel2: [
      `${import.meta.env.BASE_URL}images/image4.jpg`,
      `${import.meta.env.BASE_URL}images/image5.jpg`,
      `${import.meta.env.BASE_URL}images/image6.jpg`,
    ],
    closing: `${import.meta.env.BASE_URL}images/image7.jpg`,
  },

  /** Música de fondo en /public/audio/ */
  audio: `${import.meta.env.BASE_URL}audio/song.mp3`,

  theme: {
    accent: '#A58DA0',
    accentSoft: '#C4B0BE',
    textMuted: '#747D8A',
  },
} as const

export type WeddingConfig = typeof wedding
