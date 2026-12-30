export const socials = {
  instagram: 'https://www.instagram.com/suresh_palliyaguruge/',
  facebook: 'https://www.facebook.com/suresh.palliyaguruge/',
  youtube: 'https://www.youtube.com/channel/UCAlCTDVNKTtLQ6FdEd_tR4g',
};

/** Fill these in when the real details are available. Empty values are never shown as if real. */
export const contact = { email: '', phone: '' };

/** Add real YouTube video IDs (the part after v=) to show thumbnails on the Media page. */
export const videos: { id: string; title: string }[] = [];

export const nav = [
  ['/', 'Home'], ['/about', 'About'], ['/portfolio', 'Portfolio'], ['/acting', 'Acting'],
  ['/achievements', 'Achievements'], ['/media', 'Media'], ['/contact', 'Contact'],
] as const;
