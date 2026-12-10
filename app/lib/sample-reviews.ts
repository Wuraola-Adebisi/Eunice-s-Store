import type { Review } from "./landing-content";

/**
 * Placeholder reviews so the page can be designed and tested before real buyers have written any.
 * They are written by us, not by customers. Switch them off in Admin > Settings before launch.
 * They also switch off by themselves for any product that has a real review.
 */
export const sampleReviews: Record<string, Review[]> = {
  "velvet-cushion": [
    { name: "Adaeze O.", location: "Lagos", rating: 5, title: "Instantly fixed my sofa", body: "I bought the rust and blush stripe for a grey sofa that looked tired. It was the cheapest fix and the room looks planned now. The velvet is soft and the colour matches the photos.", date: "2026-11-21", verified: true, variant: "Style: Rust and blush stripe", photos: ["/products/cushion/2.jpg"] },
    { name: "Funke A.", location: "Ibadan", rating: 5, title: "Colours work together", body: "Ordered two different styles and they sit well side by side. Delivery took three days.", date: "2026-11-09", verified: true, variant: "Style: Teal colour block" },
    { name: "Ngozi E.", location: "Abuja", rating: 4, title: "Lovely, a little firm", body: "Beautiful colour and good stitching. It is filled quite firmly, so I added a softer insert for the bed. Still happy with it.", date: "2026-10-30", verified: true, variant: "Style: Olive colour block" },
    { name: "Tomi B.", location: "Lagos", rating: 5, body: "Bought three for the living room. The free mini cushion was a nice surprise.", date: "2026-10-18", verified: true, variant: "Style: Rust and sky stripe", photos: ["/products/cushion/3.jpg"] },
    { name: "Hauwa M.", location: "Kaduna", rating: 5, body: "Good quality for the price. The cover zips off and the velvet did not shed.", date: "2026-10-04", verified: true },
  ],
  "retro-runner-sneakers": [
    { name: "Chidera N.", location: "Enugu", rating: 5, title: "Comfortable from day one", body: "No break-in period at all. I wore them for a full day of walking on the first day and my feet were fine. They go with jeans and with dresses.", date: "2026-11-24", verified: true, variant: "Size (EU): 42", photos: ["/products/sneakers/2.jpg", "/products/sneakers/3.jpg"] },
    { name: "Dayo K.", location: "Lagos", rating: 5, title: "True to size", body: "I normally wear a 43 and the 43 fits exactly. The grey and white look cleaner in person.", date: "2026-11-15", verified: true, variant: "Size (EU): 43" },
    { name: "Blessing I.", location: "Port Harcourt", rating: 4, body: "Light and well made. The sole is a bit stiff for the first two wears, then it loosens up.", date: "2026-11-02", verified: true, variant: "Size (EU): 39" },
    { name: "Segun A.", location: "Ibadan", rating: 5, body: "Second pair I am buying. People keep asking where I got them.", date: "2026-10-22", verified: true, variant: "Size (EU): 44", photos: ["/products/sneakers/4.jpg"] },
    { name: "Zainab Y.", location: "Abuja", rating: 5, body: "Arrived in two days with the box intact. Comfortable and easy to clean.", date: "2026-10-09", verified: true, variant: "Size (EU): 38" },
    { name: "Emeka O.", location: "Benin City", rating: 4, body: "Good value. I would have liked one more colour.", date: "2026-09-28", verified: true, variant: "Size (EU): 42" },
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
