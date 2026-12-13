import type { Review } from "./landing-content";

/**
 * Placeholder reviews so the page can be designed and tested before real buyers have written any.
 * They are written by us, not by customers. Switch them off in Admin > Settings before launch.
 * They also switch off by themselves for any product that has a real review.
 */
export const sampleReviews: Record<string, Review[]> = {
  "cold-press-juicer": [
    { name: "Adaeze O.", location: "Lagos", rating: 5, title: "Juice every morning now", body: "I gave up on my old juicer because it clogged with carrots. This one keeps going and the juice has hardly any foam.", date: "2026-11-21", verified: true },
    { name: "Funke A.", location: "Ibadan", rating: 5, title: "Ginger shots sorted", body: "I make a week of ginger and lemon shots on Sunday. Cleaning takes about five minutes.", date: "2026-11-09", verified: true },
    { name: "Ngozi E.", location: "Abuja", rating: 4, title: "Great, but cut small", body: "Smooth juice and quiet. Cut hard fruit smaller than you think and it never stops.", date: "2026-10-30", verified: true },
    { name: "Tomi B.", location: "Lagos", rating: 5, body: "Plugged straight into my socket. Delivery took three days.", date: "2026-10-18", verified: true },
  ],
  "roomba-robot-vacuum": [
    { name: "Chidera N.", location: "Enugu", rating: 5, title: "Worth it for the dust alone", body: "It runs every morning while I am at work. The floors stay clean and I only changed the dock bag once in two months.", date: "2026-11-20", verified: true },
    { name: "Dayo K.", location: "Lagos", rating: 5, title: "Handles the dog hair", body: "Two dogs and no more hair balls in the corners. It goes around the cables under my desk.", date: "2026-11-15", verified: true },
    { name: "Blessing I.", location: "Port Harcourt", rating: 4, body: "Setup took a while because it has to map the house first. After that it just works.", date: "2026-11-02", verified: true },
    { name: "Segun A.", location: "Ibadan", rating: 5, body: "I schedule it for when NEPA is steady. It finds its way back to the dock on its own.", date: "2026-10-22", verified: true },
  ],
  "lug-sole-mules": [
    { name: "Tolu S.", location: "Lagos", rating: 5, title: "Easy to wear all day", body: "The leather is soft already and the lug sole gives a bit of height without being heavy. I wear them to work and on weekends.", date: "2026-11-19", verified: true, variant: "Size (EU): 40", photos: ["/products/mules/2.jpg"] },
    { name: "Amaka C.", location: "Awka", rating: 5, body: "Exactly like the pictures. The tan colour goes with everything in my wardrobe.", date: "2026-11-05", verified: true, variant: "Size (EU): 38" },
    { name: "Folake J.", location: "Ibadan", rating: 4, title: "Order your usual size", body: "Fits true to size and the back is easy to slip on. They are a little stiff in the first week.", date: "2026-10-26", verified: true, variant: "Size (EU): 39" },
    { name: "Ifeoma U.", location: "Owerri", rating: 5, body: "Well finished. No glue marks, and the stitching is neat.", date: "2026-10-12", verified: true, variant: "Size (EU): 37", photos: ["/products/mules/3.jpg"] },
    { name: "Kemi D.", location: "Abeokuta", rating: 5, body: "Worth the money. I have worn them nearly every day since they arrived.", date: "2026-09-30", verified: true, variant: "Size (EU): 40" },
  ],
  "glow-table-lamp": [
    { name: "Yetunde F.", location: "Lagos", rating: 5, title: "The glow is lovely", body: "Warm light, not harsh. It sits on my bedside table and I use it instead of the big light every evening.", date: "2026-11-23", verified: true, variant: "Style: Cream", photos: ["/products/lamp/2.jpg"] },
    { name: "Chuka P.", location: "Abuja", rating: 5, body: "Looks more expensive than it is. The shape is interesting in daylight too.", date: "2026-11-11", verified: true, variant: "Style: Amber" },
    { name: "Mariam B.", location: "Kano", rating: 4, body: "Pretty and well packed. The cable is a bit short, so check where your socket is.", date: "2026-10-27", verified: true, variant: "Style: Cream" },
    { name: "Seyi L.", location: "Ibadan", rating: 5, title: "Gift that landed", body: "Bought it for my sister's flat. She sent a photo the same day.", date: "2026-10-14", verified: true, variant: "Style: Amber", photos: ["/products/lamp/3.jpg"] },
    { name: "Ada R.", location: "Port Harcourt", rating: 5, body: "Small footprint and it fits on a narrow shelf.", date: "2026-10-01", verified: true, variant: "Style: Cream" },
  ],
};
