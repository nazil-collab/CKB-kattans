import { photos, logos, video } from './media'

// Navigation: the navbar and the footer show exactly these links.
export const nav = [
  { label: 'Home', to: '' },
  { label: 'About', to: 'about' },
  { label: 'Outlets', to: 'outlets' },
  { label: 'Cafe', to: 'cafe' },
  { label: 'Contact', to: 'contact' },
]

export const brand = {
  name: 'CKB Kattans',
  fullName: 'Ceekeybee’s Kattans',
  tagline: 'Love your food every day',
  logos,
}

export const home = {
  landing: {
    video: video.landing,
    caption: 'Love your food every day',
    subtitle: 'Kondotty · Feroke',
  },
}

export const about = {
  label: 'About us',
  title: 'Our story',
  photo: photos.front,
  pagePhoto: photos.rice,
  paragraphs: [
    'CKB Kattans is a restaurant under the Ceekeybee Group of Companies, a regional transportation and hospitality group working across Malappuram, Kozhikode and Palakkad.',
    'Our first restaurant opened in Kondotty on 15 December 2022, and Feroke followed in 2024. On 26 November 2026 we opened C&K Cafe, our own café in Feroke.',
  ],
  timeline: [
    { year: '2022', text: 'CKB Kattans opens in Kondotty on 15 December' },
    { year: '2024', text: 'Our second restaurant opens in Feroke' },
    { year: '2026', text: 'C&K Cafe opens in Feroke on 26 November' },
  ],
  button: { label: 'Read our story', to: 'about' },
}

// "Why choose us" on the home page. Edit freely.
export const why = {
  label: 'Why us',
  title: 'Why choose us',
  items: [
    { icon: 'menu', title: 'Menu variety', text: 'From slow-cooked biryani at Kattans to espresso, burgers, pasta and steaks at C&K Cafe.' },
    { icon: 'ambience', title: 'Ambience', text: 'Warm, relaxed rooms in Kondotty and Feroke, made for families, friends and long conversations.' },
    { icon: 'slow', title: 'Cooked the slow way', text: 'Our biryani is layered and cooked in big pots over the fire, the way it should be.' },
    { icon: 'pin', title: 'Close to you', text: 'Two restaurants and a café across Malappuram and Kozhikode, from the Ceekeybee Group.' },
  ],
}

export const outlets = {
  label: 'Find us',
  title: 'Our outlets',
  list: [
    { name: 'Kondotty', district: 'Malappuram', mapQuery: 'CKB Kattans Kondotty, Malappuram, Kerala' },
    { name: 'Feroke', district: 'Kozhikode', mapQuery: 'CKB Kattans Feroke, Kozhikode, Kerala' },
  ],
}

export const cafe = {
  label: 'Our own café',
  name: 'C&K Cafe',
  tagline: 'Eat. Love every bite.',
  video: video.cafe,
  homeTeaser: {
    label: 'Our café',
    title: 'C&K Cafe',
    text: [
      'Our own café, opened on 26 November 2026 in Feroke, right near Kattans Restaurant.',
      'Classic brews, signature beverages and gourmet plates, from espresso and cappuccino to steaks, pasta, burgers, salads and BBQ chicken.',
    ],
    button: { label: 'Visit our cafe', to: 'cafe' },
  },
  intro: 'Classic brews, signature beverages, gourmet plates: from espresso and cappuccino to steaks, pasta, burgers, salads, BBQ chicken and more.',
  menu: [
    { group: 'Brews & beverages', items: ['Espresso', 'Cappuccino', 'Classic brews', 'Signature beverages'] },
    { group: 'Gourmet plates', items: ['Steaks', 'Pasta', 'Burgers', 'Salads', 'BBQ chicken'] },
  ],
  menuNote: 'And more on the counter every day.',
  address: ['Near Kattans Restaurant', 'Feroke Petta, Chandakkadavu', 'PIN 673 631'],
  mapQuery: 'C&K Cafe, Feroke Petta, Chandakkadavu, Kerala 673631',
  phone: { display: '+91 9882 202 505', tel: '+919882202505' },
  opened: '26 November 2026',
}

// Leave instagram / phone empty to hide that column. Add them when ready.
export const contact = {
  label: 'Contact',
  title: 'Get in touch',
  intro: 'Visit either outlet, or send us a message for orders and bookings.',
  // Footer Instagram icon. TO DO: replace with the real profile link.
  instagramUrl: 'https://www.instagram.com/',
  instagram: [], // e.g. [{ handle: '@ckbkattans', url: 'https://www.instagram.com/ckbkattans' }]
  // C&K Cafe's number, from its poster. Add the restaurants' numbers if they differ.
  phone: { display: '+91 9882 202 505', tel: '+919882202505', note: 'C&K Cafe, Feroke' },
  formPhoto: photos.chicken,
}
