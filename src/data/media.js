// ─────────────────────────────────────────────────────────────
// MEDIA
// Every image and video on the site, with true sizes so photos keep
// their shape while loading. All files live in public/media/.
// The stills are frames taken from the landing video. Swap in proper
// photos when you have them: drop the file in public/media/ and update
// src, width and height here.
// ─────────────────────────────────────────────────────────────
const m = (file) => `./media/${file}`

export const logos = {
  wordmark: { src: m('wordmark.png'), width: 900, height: 423, alt: 'Ceekeybee’s Kattans, love your food every day' },
  circle: { src: m('logo-256.png'), width: 256, height: 256, alt: 'Ceekeybee’s Kattans' },
}

export const video = {
  landing: { src: m('landing.mp4'), poster: m('poster.jpg') },
  cafe: { src: m('cafe.mp4'), poster: m('cafe-poster-frame.jpg'), width: 1280, height: 720 },
}

export const photos = {
  front:   { src: m('restaurant-front.jpg'), width: 1000, height: 1255, alt: 'CKB Kattans restaurant at night, the sign lit up' },
  fire:    { src: m('still-0.jpg'),  width: 720, height: 1080, alt: 'Wood fire under the biryani pot' },
  pot:     { src: m('still-11.jpg'), width: 720, height: 1080, alt: 'A big pot of biryani, layered and ready for dum' },
  rice:    { src: m('still-13.jpg'), width: 720, height: 1080, alt: 'Biryani rice lifted from the pot, steam rising' },
  chicken: { src: m('still-20.jpg'), width: 720, height: 1080, alt: 'Chicken biryani, served' },
}
