export const email = 'sssmovies.in@gmail.com'
export const instagram = 'https://www.instagram.com/sss_movies__/'
export const mail = (subject: string, body = '') =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}${body && `&body=${encodeURIComponent(body)}`}`

export const pages = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/productions', 'Films & Series'],
  ['/distribution', 'Distribution'],
  ['/contact', 'Contact'],
] as const
