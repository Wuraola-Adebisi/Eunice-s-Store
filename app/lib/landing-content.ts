export type Review = {
  name: string; location?: string; rating: number; body: string;
  title?: string;
  /** ISO date, for example 2026-11-14. */
  date?: string;
  /** True for a buyer whose order is on record. Set by the review form, never by hand. */
  verified?: boolean;
  /** The option they bought, for example "Size (EU): 42". */
  variant?: string;
  /** Photo paths, for example /uploads/review-1.jpg. */
  photos?: string[];
  /** A placeholder written by us for design and testing. Never shown as verified and never sent to Google. */
  sample?: boolean;
};

/** The sections down a product page that show a picture beside their text. */
export const MEDIA_SLOTS = ["features", "how", "different", "know", "faq", "promise", "chat"] as const;
export type MediaSlot = (typeof MEDIA_SLOTS)[number];

/**
 * A picture, GIF or video chosen for one place on the page.
 * `fit` "fill" crops it to the frame like a photo. "whole" shows all of it at its own shape, for designed graphics with words on them.
 */
export type SectionMedia = { src: string; fit?: "fill" | "whole"; alt?: string };

/** A full width designed graphic or video between two sections. `phoneSrc` is an optional tall version for phones. */
export type PageBanner = { src: string; phoneSrc?: string; alt?: string; after: string; link?: "buy" | "none" };

export type LandingContent = {
  /** Pictures or videos chosen for sections. Sections without one use the product photos in turn. */
  media?: Partial<Record<MediaSlot, SectionMedia>>;
  /** Designed graphics or videos shown full width between sections. */
  banners?: PageBanner[];
  /** What Google shows for this page. Empty uses a title and description made from the product's details. */
  seo?: { title?: string; description?: string };
  /** Optional extra rows for the Details table, for example ["Material", "Velvet"]. */
  specs?: [string, string][];
  headline: string;
  /** Two short words for the hero sticker, for example "Soft landing". */
  sticker: string;
  /** Which line drawing to use in the page graphics. */
  art: "cushion" | "shoe" | "mule" | "lamp";
  subheadline: string;
  highlights: string[];
  /** Two or three word product strengths for the moving strip under the buy box. */
  strip?: string[];
  options: { name: string; values: string[] }[];
  /** worthKobo is what the gift would cost on its own. Only fill it with a real price. */
  gift?: { name: string; image?: string; worthKobo?: number };
  /** A full-width line in the brand colour after the reviews, about how the buyer feels. highlight is part of text shown in the accent colour. */
  statement?: { text: string; highlight?: string };
  /** Short opening section: a question, two plain lines and one highlighted sentence. */
  intro?: { title: string; lines: string[]; highlight: string };
  /** The everyday problem, as three numbered points. */
  problem?: { title: string; points: { title: string; body: string }[] };
  /** What makes this product different, as a short checklist. */
  different?: { title: string; intro: string; points: { title: string; body: string }[] };
  /** Four close-up details shown around a product photo. */
  callouts?: { title: string; subtitle: string; items: { title: string; body: string }[] };
  /**
   * The written description under the buy box. Paragraphs are separated by a blank line.
   * `note` is small print (for example "Colour may vary slightly"), `fit` is a sizing line, and `details` and `care` are bullet points.
   */
  about?: { body: string; note?: string; fit?: string; details?: string[]; care?: string[] };
  benefitsTitle: string;
  benefits: { title: string; body: string; icon: "palette" | "footprints" | "eye" | "heart" | "truck" | "shield" | "sun" | "layers" }[];
  story: { title: string; body: string; image?: string };
  stepsTitle: string;
  steps: { title: string; body: string }[];
  reviews: Review[];
  faqs: [string, string][];
};

export const landingContent: Record<string, LandingContent> = {
  "cherry-shoulder-bag": {
    headline: "The small bag that makes the outfit.",
    sticker: "Cherry red",
    art: "lamp",
    subheadline: "A compact shoulder bag in deep cherry red. It sits neatly under your arm, holds the everyday things and lifts a plain outfit straight away.",
    highlights: ["Deep cherry colour", "Zip top", "Sits under the arm"],
    strip: ["Cherry red", "Zip top", "Cherry charm", "Under-arm fit", "Goes with denim", "Easy to wipe clean"],
    options: [],
    different: { title: "Why this bag is different", intro: "Small enough to carry all day, bold enough to be the one thing people notice.", points: [
      { title: "A colour that works hard", body: "Deep cherry red goes with black, white, denim and neutrals, so one bag covers most of your wardrobe." },
      { title: "Fits close to the body", body: "The short strap keeps it snug under your arm, out of the way in a crowd." },
      { title: "Zip, not a flap", body: "A full zip top keeps your phone, keys and cards secure." },
      { title: "A little detail", body: "The cherry charm adds a playful touch without making the bag look busy." },
    ] },
    // Sample values. Replace them with the real measurements and materials in admin.
    specs: [["Material", "Faux leather (PU)"], ["Colour", "Cherry red"], ["Closure", "Zip top"], ["Strap", "Short shoulder strap"], ["Size", "About 25 x 14 x 8 cm"], ["Fits", "Phone, keys, cards, lip balm and sunglasses"], ["Care", "Wipe clean with a soft, damp cloth"]],
    callouts: { title: "A closer look", subtitle: "What you will notice the first time you carry it.", items: [
      { title: "Glossy cherry finish", body: "A rich red that catches the light." },
      { title: "Full zip top", body: "Keeps the everyday things secure." },
      { title: "Short shoulder strap", body: "Sits snug under your arm." },
      { title: "Cherry charm", body: "A small detail that finishes it." },
    ] },
    benefitsTitle: "What you get",
    benefits: [
      { title: "Goes with most outfits", body: "Red works as a neutral with black, white, denim and beige.", icon: "palette" },
      { title: "Holds the essentials", body: "Phone, keys, cards and the small things you reach for.", icon: "layers" },
      { title: "Secure on the move", body: "The zip and close fit keep things in place in busy places.", icon: "shield" },
      { title: "Day to evening", body: "Smart enough for dinner, easy enough for errands.", icon: "sun" },
    ],
    story: { title: "One bag, many outfits", body: "A small bag in a strong colour does more for an outfit than a big one in a safe colour." },
    stepsTitle: "Style it three ways",
    steps: [
      { title: "With denim", body: "Jeans and a white tee. The red does all the work." },
      { title: "With black", body: "An all-black outfit with one red bag looks put together straight away." },
      { title: "With neutrals", body: "Beige, cream or brown, with the bag as the one pop of colour." },
    ],
    reviews: [],
    faqs: [
      ["Will my phone fit inside?", "Most phones fit. The bag is about 25 by 14 by 8 cm, so it takes your phone, keys, cards, lip balm and sunglasses. If your phone is very big, send us the model on WhatsApp and we will measure it for you before you pay."],
      ["Is the red the same as in the photos?", "Yes, it is a deep cherry red. Phone screens show colour a little differently, so it can look slightly brighter or darker in your hand. If the colour is clearly not what you saw, our return promise covers you."],
      ["Is it real leather?", "No. It is faux leather (PU), which is why the price is fair. It is soft, holds its shape and wipes clean with a damp cloth."],
      ["Will it peel or fade quickly?", "Not with normal use. Keep it out of long direct sun, do not soak it, and wipe it clean instead of washing it. If it arrives with any fault, we replace it."],
      ["Can I wear it to work and to owambe?", "Yes. It is small enough for an evening out and neat enough for work. Red goes with black, white, denim and most neutral colours."],
    ],
  },
  "dr-isla-wearable-breast-pump": {
    statement: { text: "Feeding your baby shouldn't put the rest of your life on hold. Pump on the way to work, at your desk or at a party. We'll handle the rest.", highlight: "We'll handle the rest." },
    banners: [
      { src: "/products/banners/pump-on-the-move.jpg", phoneSrc: "/products/banners/pump-on-the-move-phone.jpg", alt: "Pump on the way. Nobody will know. A mum walking with her pram while the pump works under her top.", after: "details", link: "buy" },
      { src: "/products/banners/pump-the-pair.jpg", phoneSrc: "/products/banners/pump-the-pair-phone.jpg", alt: "Both sides at once. Half the time. Buy the pair and get a free box of 30 storage bags.", after: "how", link: "buy" },
      { src: "/products/banners/pump-paying-first.jpg", phoneSrc: "/products/banners/pump-paying-first-phone.jpg", alt: "Paying first? Your parcel only comes out with your 4-digit delivery code.", after: "know", link: "none" },
    ],
    seo: {
      title: "Wearable Breast Pump: price in Nigeria | Hands free, quiet, cordless",
      description: "Buy the Dr Isla wearable breast pump online in Nigeria. Cordless, fits in your bra, 4 modes, 12 levels, USB-C charging. Free delivery to Lagos, Abuja, Ibadan and every state.",
    },
    headline: "Pump while you live your life.",
    sticker: "Hands free",
    art: "cushion",
    subheadline: "A quiet, cordless pump that sits inside your bra. No tubes, no wires, no sitting still for 30 minutes. Pump at your desk, in the car or while you rock the baby.",
    highlights: ["Fits inside your bra", "Quiet enough for the office", "Charges by USB-C"],
    strip: ["Hands free", "Cordless", "Quiet", "4 modes", "12 levels", "USB-C charging", "BPA free", "Easy to clean"],
    options: [{ name: "Colour", values: ["Pink", "Blue"] }],
    gift: { name: "Box of 30 Dr Isla milk storage bags", image: "/products/milk-bags/1.jpg", worthKobo: 600000 },
    different: { title: "Why mums choose this pump", intro: "Pumping should fit around your day. You should not have to plan your day around pumping.", points: [
      { title: "Nothing to hold, nothing to plug in", body: "The pump and the milk cup sit together inside your bra. Your hands stay free for the baby, the laptop or the steering wheel." },
      { title: "Quiet", body: "It runs at 40 dB or less, about as loud as a quiet room, so you can pump in a meeting or next to a sleeping baby." },
      { title: "Settings for your body", body: "4 modes and 12 suction levels. Start gentle to get the milk flowing, then move up to what feels right for you." },
      { title: "A fit that seals", body: "19 mm and 24 mm inserts come in the box, so you can get a comfortable fit without buying extra parts." },
    ] },
    specs: [["Modes", "4"], ["Suction levels", "12"], ["Battery", "1600mAh, rechargeable"], ["Charging", "USB-C, 100 cm cable in the box"], ["Noise", "40 dB or less"], ["Display", "Digital, shows mode, level and time"], ["Material", "BPA free, food-safe plastic and silicone"], ["Fit inserts", "19 mm and 24 mm in the box"], ["Colours", "Pink, blue"], ["In the box", "Pump, 2 fit inserts, 2 duckbill valves, USB-C cable, storage pouch, manual"]],
    callouts: { title: "A closer look", subtitle: "What you will notice the first time you use it.", items: [
      { title: "Digital display", body: "See your mode, level and time at a glance." },
      { title: "One-piece cup", body: "Milk collects in the cup inside your bra." },
      { title: "USB-C charging", body: "Charge from a socket, a laptop or a power bank." },
      { title: "Comes apart easily", body: "A few parts to wash, all easy to reach." },
    ] },
    about: {
      body: "The Dr Isla wearable pump is a cordless electric breast pump that fits inside a normal nursing bra. The motor and the milk cup are one unit, so there are no tubes hanging out and nothing to hold.\n\nChoose from 4 modes and 12 suction levels on the touch buttons, and watch your settings on the digital display. It charges by USB-C, so you can top it up from a socket, a laptop or a power bank when there is no light.\n\nOne pump does one side. Buy the pair to pump both sides at once and finish in half the time.",
      note: "Every body is different. If pumping hurts, lower the level or try the other insert size, and talk to your midwife or doctor if the pain continues.",
      fit: "Comes with 19 mm and 24 mm inserts. 24 mm is the most common size. If it rubs or the milk is slow, try the 19 mm insert.",
      details: ["4 modes and 12 suction levels", "1600mAh rechargeable battery", "USB-C charging, cable included", "40 dB or less", "BPA free parts", "Fits inside a nursing bra"],
      care: ["Wash the parts that touch milk in warm soapy water after every use", "Sterilise those parts before the first use", "Never put the motor unit in water", "Let the parts dry fully before you put it back together"],
    },
    benefitsTitle: "What it changes",
    benefits: [
      { title: "Back to work, still giving breast milk", body: "Pump at your desk or in the car between meetings, and bring the milk home.", icon: "heart" },
      { title: "Light can go, you can still pump", body: "Charge it by USB-C from a power bank, so NEPA does not decide when you pump.", icon: "sun" },
      { title: "Someone else can do a feed", body: "Store what you pump, so dad, grandma or the nanny can feed the baby while you rest.", icon: "layers" },
      { title: "Discreet", body: "It sits under your top, so you can pump at church, at an event or with visitors around.", icon: "eye" },
    ],
    story: { title: "You should not have to choose between your baby and your day", body: "Most pumps keep you stuck in one chair, holding bottles, with a cable running to the wall. This one goes where you go. Put it in, press start and carry on. Buy the pair to pump both sides together, and you get a free box of 30 storage bags to keep every drop.", image: "https://res.cloudinary.com/dnkfg07ov/image/upload/v1797789084/A065b46d2aa5e4e73b7a38372e05238f6z.jpg_960x960q75.jpg__uo32ac.avif" },
    stepsTitle: "How to use it",
    steps: [
      { title: "Charge and wash", body: "Charge it fully with the USB-C cable. Wash and sterilise the parts that touch milk before the first use." },
      { title: "Fit it in your bra", body: "Put in the insert that fits, place the cup over your nipple and close your bra over it." },
      { title: "Press start and carry on", body: "Start on massage mode, then move to suction at a level that feels comfortable. Pour the milk into a storage bag when you are done." },
    ],
    reviews: [],
    faqs: [
      ["Does it hurt?", "It should not. Start on the lowest level and go up slowly until it feels firm but comfortable. If it pinches, try the other insert size. Pain that does not go away is a reason to talk to your midwife or doctor."],
      ["Can people hear it?", "It runs at 40 dB or less, which is about as loud as a quiet room. Most people near you will not notice, especially with your top over it."],
      ["Is one pump enough?", "One pump does one side at a time. Many mums buy two so they can pump both sides at once and finish faster. The pair also saves you money and comes with a free box of storage bags."],
      ["What if there is no light?", "The battery is rechargeable and charges by USB-C, so you can charge it from a power bank, a laptop or a car charger. Charge it fully before the first use."],
      ["Will it fit me?", "It comes with 19 mm and 24 mm inserts, and 24 mm is the most common size. If you are not sure, send us a message on WhatsApp and we will help you choose before you pay."],
      ["Is it safe for my milk?", "The parts that touch milk are BPA free. Wash them in warm soapy water after each use and sterilise them before the first use, like you would a feeding bottle."],
      ["Is it original?", "It is the Dr Isla wearable pump, in the Dr Isla box, with the parts listed on this page. If what arrives is not what we listed, you get your money back."],
    ],
  },
  "dr-isla-milk-storage-bags": {
    statement: { text: "Feeding your baby shouldn't put the rest of your life on hold. Pump on the way to work, at your desk or at a party. We'll handle the rest.", highlight: "We'll handle the rest." },
    banners: [
      { src: "/products/banners/bags-every-drop.jpg", phoneSrc: "/products/banners/bags-every-drop-phone.jpg", alt: "Every drop. Sealed and dated. Breast milk storage bags with two zips and a write-on label.", after: "details", link: "buy" },
    ],
    seo: {
      title: "Breast Milk Storage Bags: price in Nigeria | 30 bags, 250 ml",
      description: "Buy Dr Isla breast milk storage bags online in Nigeria. 30 pre-sterilised 250 ml bags with double zip seal and write-on label. Free delivery across Nigeria.",
    },
    headline: "Every drop you pumped, kept safe.",
    sticker: "Leak proof",
    art: "cushion",
    subheadline: "Pre-sterilised 250 ml bags with a double zip seal. Write the date, freeze them flat and pour without spilling when it is time to feed.",
    highlights: ["Double zip seal", "Write-on label", "Freezes flat"],
    strip: ["30 bags", "250 ml each", "Pre-sterilised", "Double zip", "Write-on label", "Pen in the box", "BPA free"],
    options: [],
    gift: { name: "Pack of baby tongue cleaners" },
    different: { title: "Why these bags", intro: "Spilled breast milk is the one thing every mum wants to cry over. These bags are made so it does not happen.", points: [
      { title: "Two zips", body: "A double zip seal keeps milk in and air out, in the fridge or in the freezer." },
      { title: "Thick enough to trust", body: "Strong, food-grade bags that do not split when frozen or warmed." },
      { title: "Know what is oldest", body: "Write the date and amount on the label with the pen in the box, and use the oldest milk first." },
      { title: "Stands up to fill", body: "The bag stands on its own while you pour, and the spout pours cleanly into a bottle." },
    ] },
    specs: [["In the box", "30 bags and a pen"], ["Size", "250 ml per bag"], ["Material", "Food-grade PE and PET, BPA free"], ["Seal", "Double zip"], ["Sterilised", "Yes, before packing"], ["Use", "Fridge and freezer"]],
    callouts: { title: "A closer look", subtitle: "Made for the way you actually store milk.", items: [
      { title: "Double zip", body: "Two seals, so nothing leaks." },
      { title: "Write-on label", body: "Date, time and amount." },
      { title: "Measuring scale", body: "See how much you pumped." },
      { title: "Pour spout", body: "Clean pouring into a bottle." },
    ] },
    about: {
      body: "A box of 30 pre-sterilised breast milk storage bags, each holding up to 250 ml. The double zip seal keeps milk fresh in the fridge and the freezer, and the bag stands up on its own while you fill it.\n\nWrite the date and amount on the label with the pen in the box, lay the bags flat to freeze, and they stack neatly to save space.",
      details: ["30 bags per box", "250 ml each", "Double zip seal", "Write-on label and measuring scale", "Pen included", "BPA free"],
      care: ["Single use only", "Leave a little space at the top, as milk expands when frozen", "Thaw in the fridge or in a bowl of warm water, never in the microwave"],
    },
    benefitsTitle: "What you get",
    benefits: [
      { title: "No more wasted milk", body: "Two zips mean no leaks in the fridge or freezer.", icon: "shield" },
      { title: "Freezer space saved", body: "Freeze them flat and stack them like files.", icon: "layers" },
      { title: "Always know the oldest", body: "Date and amount on every bag.", icon: "eye" },
      { title: "Ready for the nanny", body: "Anyone can thaw a bag and feed the baby.", icon: "heart" },
    ],
    story: { title: "The milk you pumped is precious", body: "You worked for every millilitre. Store it in a bag you can trust, labelled and sealed. Stock up with the pack of three, save a little and get a pack of baby tongue cleaners for keeping little gums clean after feeds.", image: "/products/milk-bags/3.jpg" },
    stepsTitle: "How to use them",
    steps: [
      { title: "Fill", body: "Stand the bag up, pour in your milk and leave a little space at the top." },
      { title: "Seal and label", body: "Press both zips closed and write the date and amount on the label." },
      { title: "Freeze flat", body: "Lay the bag flat in the freezer. Once frozen, stack them upright to save space." },
    ],
    reviews: [],
    faqs: [
      ["How many bags are in a box?", "30 bags of 250 ml each, plus a pen for the labels. Most mums who pump every day use a box in about two to four weeks, so the pack of three is the better buy."],
      ["Will they leak?", "Each bag has two zips. Press both closed from one end to the other. If a bag from us leaks when sealed properly, send us a photo on WhatsApp and we replace the box."],
      ["How long can I keep breast milk?", "General guidance is about 4 hours at room temperature, up to 4 days in the fridge and about 6 months in a freezer. Ask your doctor or midwife for advice for your baby."],
      ["Can I reuse a bag?", "No. They are pre-sterilised for one use. Reusing them can let germs in."],
    ],
  },
  "lansinoh-wearable-breast-pump": {
    statement: { text: "Feeding your baby shouldn't put the rest of your life on hold. Pump on the way to work, at your desk or at a party. We'll handle the rest.", highlight: "We'll handle the rest." },
    seo: {
      title: "Lansinoh Wearable Breast Pump: price in Nigeria | Double, hands free",
      description: "Buy the original Lansinoh wearable double breast pump online in Nigeria. Hands free, cordless, 8 suction levels, 4 flange sizes. Free delivery across Nigeria.",
    },
    headline: "Both sides. No wires. A name you know.",
    sticker: "Original",
    art: "cushion",
    subheadline: "Lansinoh's double wearable pump. Two cordless pumps sit in your bra, so you finish both sides at once and keep your hands free.",
    highlights: ["Pumps both sides at once", "4 flange sizes in the box", "Only 3 parts to wash"],
    strip: ["Lansinoh", "Double", "Hands free", "Cordless", "8 levels", "4 flange sizes", "3 parts to clean", "BPA free"],
    options: [],
    different: { title: "Why mums choose Lansinoh", intro: "For the mum who wants the brand her midwife knows, and a pump for both sides in one box.", points: [
      { title: "Two pumps in the box", body: "Both sides at once, so a session takes about half the time." },
      { title: "A fit for more bodies", body: "21, 25, 28 and 30.5 mm flanges come in the box, so most mums find their size without buying extras." },
      { title: "Settings that copy your baby", body: "3 pumping styles and 8 suction levels, with a gentle start that helps milk flow before stronger pumping." },
      { title: "Less washing", body: "Only 3 parts to clean, and they are dishwasher safe." },
    ] },
    specs: [["Brand", "Lansinoh"], ["Type", "Double wearable electric pump"], ["Pumping styles", "3"], ["Suction levels", "8, up to 280 mmHg"], ["Battery", "Rechargeable, up to 8 sessions per charge"], ["Cups", "2 x 8 oz (about 240 ml)"], ["Flanges", "21, 25, 28 and 30.5 mm, two of each"], ["Cleaning", "3 parts, dishwasher safe"], ["In the box", "2 pump hubs, 2 cups, 8 flanges, 2 diaphragms, 2 charging cords, carry bag"]],
    about: {
      body: "The Lansinoh wearable double pump is two cordless electric pumps that sit inside your bra, one for each side. There are no tubes and nothing to hold.\n\nChoose from 3 pumping styles and 8 suction levels. Four flange sizes come in the box, so you can find a comfortable fit from day one. A full charge lasts up to 8 sessions.",
      note: "Every body is different. If pumping hurts, lower the level or try another flange size, and talk to your midwife or doctor if the pain continues.",
      details: ["2 wearable pumps", "8 oz cups", "3 pumping styles", "8 suction levels", "4 flange sizes", "Up to 8 sessions per charge", "BPA free"],
      care: ["Wash the parts that touch milk after every use, by hand or in the dishwasher", "Sterilise those parts before the first use", "Never put the pump hub in water"],
    },
    benefitsTitle: "What it changes",
    benefits: [
      { title: "Half the time", body: "Both sides at once, every session.", icon: "sun" },
      { title: "A fit that works", body: "Four flange sizes, so the fit is right for you.", icon: "heart" },
      { title: "Back to work ready", body: "Pump at your desk with nothing on show.", icon: "eye" },
      { title: "Easy to keep clean", body: "Three parts, dishwasher safe.", icon: "shield" },
    ],
    story: { title: "The premium choice", body: "If you want a pump from a name mums have trusted for decades, this is it. Add Lansinoh storage bags and you are set.", image: "/products/lansinoh-bags/6.jpg" },
    stepsTitle: "How to use it",
    steps: [
      { title: "Charge and wash", body: "Charge both pumps fully, then wash and sterilise the parts that touch milk." },
      { title: "Find your flange", body: "Try the sizes in the box. Your nipple should move freely without rubbing." },
      { title: "Pump both sides", body: "Fit one in each side of your bra, start gently and adjust the level." },
    ],
    reviews: [],
    faqs: [
      ["Is it original Lansinoh?", "Yes. It comes in the sealed Lansinoh box with every part on this page. If what arrives is not original, you get your money back."],
      ["Why does it cost more than the Dr Isla pump?", "This is two pumps from Lansinoh, with 4 flange sizes and bigger cups. The Dr Isla pump is one pump at a lower price. Both pump hands free. Pick the one that fits your budget and your comfort."],
      ["Which flange size do I need?", "Four sizes come in the box. Your nipple should move freely in the tunnel without rubbing. If you are not sure, send us a message on WhatsApp and we will walk you through it."],
      ["Does it hurt?", "It should not. Start on a low level and go up slowly. If it pinches, try another flange size. Pain that does not go away is a reason to talk to your midwife or doctor."],
    ],
  },
  "lansinoh-milk-storage-bags": {
    statement: { text: "Feeding your baby shouldn't put the rest of your life on hold. Pump on the way to work, at your desk or at a party. We'll handle the rest.", highlight: "We'll handle the rest." },
    seo: {
      title: "Lansinoh Breastmilk Storage Bags: price in Nigeria | 50 bags",
      description: "Buy original Lansinoh breastmilk storage bags online in Nigeria. 50 pre-sterilised 180 ml bags with double zip seal. Free delivery across Nigeria.",
    },
    headline: "The name you already trust.",
    sticker: "Original",
    art: "cushion",
    subheadline: "Lansinoh's pre-sterilised 180 ml bags with a double zip seal, a write-on label and a spout that pours like a teapot.",
    highlights: ["50 bags in a box", "Double zip seal", "Pours without spilling"],
    strip: ["50 bags", "180 ml each", "Pre-sterilised", "Double zip", "Freezes flat", "Pour spout", "BPA free"],
    options: [],
    different: { title: "Why mums pay a little more for Lansinoh", intro: "If you want the bag your midwife has probably seen before, this is it.", points: [
      { title: "A known name", body: "Lansinoh is one of the best known breastfeeding brands in the world, and these bags are their bestseller." },
      { title: "Double zip", body: "Two seals keep milk in and air out, in the fridge and in the freezer." },
      { title: "Freezes flat", body: "Lay them flat to freeze, then stand them up like files to save space." },
      { title: "Teapot pour", body: "A spout at the corner lets you pour into a bottle with one hand." },
    ] },
    specs: [["Brand", "Lansinoh"], ["In the box", "50 bags"], ["Size", "180 ml (6 oz) per bag"], ["Sterilised", "Yes, pre-sterilised"], ["Seal", "Double zip"], ["Material", "BPA free"]],
    callouts: { title: "A closer look", subtitle: "Small details that save milk.", items: [
      { title: "Double zip", body: "Two seals, no leaks." },
      { title: "Write-on label", body: "Date, time and amount." },
      { title: "Freezes flat", body: "Stacks neatly in the freezer." },
      { title: "Pour spout", body: "One-hand pouring." },
    ] },
    about: {
      body: "A box of 50 Lansinoh breastmilk storage bags. Each one holds up to 180 ml and comes pre-sterilised, so you can fill it straight away.\n\nPress both zips closed, write the date on the label and lay it flat in the freezer. When it is time to feed, thaw it and pour from the corner spout.",
      details: ["50 bags per box", "180 ml each", "Pre-sterilised", "Double zip seal", "Write-on label", "BPA free"],
      care: ["Single use only", "Leave a little space at the top, as milk expands when frozen", "Thaw in the fridge or in a bowl of warm water, never in the microwave"],
    },
    benefitsTitle: "What you get",
    benefits: [
      { title: "Peace of mind", body: "A brand mums around the world already use.", icon: "shield" },
      { title: "More bags per box", body: "50 bags, so you reorder less often.", icon: "layers" },
      { title: "Freezer space saved", body: "Flat-frozen bags stack like files.", icon: "eye" },
      { title: "Easy for helpers", body: "Anyone can thaw and pour a feed.", icon: "heart" },
    ],
    story: { title: "For the milk you worked hard for", body: "Use a bag you already trust. Buy two boxes and save 10%.", image: "/products/lansinoh-bags/3.jpg" },
    stepsTitle: "How to use them",
    steps: [
      { title: "Fill", body: "Pour in your milk, leaving a little space at the top." },
      { title: "Seal and label", body: "Press both zips closed and write the date and amount." },
      { title: "Freeze flat", body: "Lay it flat to freeze, then stack upright." },
    ],
    reviews: [],
    faqs: [
      ["Is it original Lansinoh?", "Yes. It comes in the sealed Lansinoh box. If what arrives is not original Lansinoh, you get your money back."],
      ["Why is it more than the Dr Isla bags?", "You are paying for the Lansinoh name and 50 bags instead of 30. The Dr Isla bags hold more milk each (250 ml) and cost less. Both do the job well, so pick the one you are most comfortable with."],
      ["How long can I keep breast milk?", "General guidance is about 4 hours at room temperature, up to 4 days in the fridge and about 6 months in a freezer. Ask your doctor or midwife for advice for your baby."],
    ],
  },
  "mamijoy-milk-storage-bags": {
    statement: { text: "Feeding your baby shouldn't put the rest of your life on hold. Pump on the way to work, at your desk or at a party. We'll handle the rest.", highlight: "We'll handle the rest." },
    seo: {
      title: "Mamijoy Breast Milk Storage Bags: price in Nigeria | 250 ml",
      description: "Buy Mamijoy breast milk storage bags online in Nigeria. 30 sterilised 250 ml bags, BPA free, leak-proof, pen included. Free delivery across Nigeria.",
    },
    headline: "More room for every pump.",
    sticker: "250 ml",
    art: "cushion",
    subheadline: "Large 250 ml bags with a leak-proof seal and a pen in the box, at a price that makes stocking up easy.",
    highlights: ["250 ml bags", "Leak-proof seal", "Pen in the box"],
    strip: ["30 bags", "250 ml each", "Sterilised", "Leak proof", "BPA free", "Pen included"],
    options: [],
    specs: [["Brand", "Mamijoy"], ["In the box", "30 bags and a pen"], ["Size", "250 ml per bag"], ["Material", "Food-grade, BPA free"], ["Sterilised", "Yes"], ["Seal", "Leak-proof zip"]],
    about: {
      body: "A box of 30 Mamijoy breast milk storage bags. Each one holds up to 250 ml, so one bag takes a full session for most mums.\n\nThe bags are sterilised before packing, BPA free and close with a leak-proof seal. Write the date with the pen in the box.",
      details: ["30 bags per box", "250 ml each", "Sterilised", "Leak-proof seal", "Pen included", "BPA free"],
      care: ["Single use only", "Leave a little space at the top, as milk expands when frozen", "Thaw in the fridge or in a bowl of warm water, never in the microwave"],
    },
    benefitsTitle: "What you get",
    benefits: [
      { title: "Big bags", body: "250 ml, so a full session fits in one bag.", icon: "layers" },
      { title: "Easy on the pocket", body: "Stock up with the pack of three for 10% off.", icon: "heart" },
    ],
    story: { title: "Stock up without stress", body: "Bags run out faster than you think. Buy three boxes and save 10%.", image: "/products/mamijoy-bags/1.jpg" },
    stepsTitle: "How to use them",
    steps: [
      { title: "Fill", body: "Pour in your milk, leaving a little space at the top." },
      { title: "Seal and label", body: "Close the seal and write the date with the pen." },
      { title: "Freeze flat", body: "Lay it flat to freeze, then stack upright." },
    ],
    reviews: [],
    faqs: [
      ["How is this different from the Dr Isla bags?", "Both hold 250 ml. The Dr Isla bags have a double zip and a stand-up base. The Mamijoy bags are a simple, lower priced option for mums who use a lot of bags."],
      ["How long can I keep breast milk?", "General guidance is about 4 hours at room temperature, up to 4 days in the fridge and about 6 months in a freezer. Ask your doctor or midwife for advice for your baby."],
    ],
  },
  "baby-pacifier": {
    seo: { title: "Baby Pacifier: price in Nigeria", description: "Buy a soft silicone baby pacifier online in Nigeria. Comes with a cover. Free delivery across Nigeria." },
    headline: "A little calm, when you need it.",
    sticker: "Soft",
    art: "cushion",
    subheadline: "A soft silicone pacifier with a breathable shield and a cover for your bag.",
    highlights: ["Soft silicone", "Breathable shield", "Comes with a cover"],
    options: [],
    benefitsTitle: "What you get",
    benefits: [
      { title: "Gentle on gums", body: "Soft, food-grade silicone.", icon: "heart" },
      { title: "Clean in your bag", body: "A cover keeps the teat clean when you are out.", icon: "shield" },
    ],
    story: { title: "", body: "" },
    stepsTitle: "How to use it",
    steps: [],
    reviews: [],
    faqs: [],
  },
  "glass-feeding-bottle": {
    seo: { title: "Glass Baby Feeding Bottle: price in Nigeria", description: "Buy a glass baby feeding bottle online in Nigeria. Soft silicone teat, easy to sterilise. Free delivery across Nigeria." },
    headline: "Feed from glass. Clean it with ease.",
    sticker: "Glass",
    art: "cushion",
    subheadline: "A glass feeding bottle with a soft silicone teat, for expressed milk or formula. Glass does not hold smells and is easy to sterilise.",
    highlights: ["Glass body", "Soft silicone teat", "Easy to sterilise"],
    options: [],
    benefitsTitle: "What you get",
    benefits: [
      { title: "Easy to keep clean", body: "Glass does not hold smells or stains.", icon: "shield" },
      { title: "Gentle teat", body: "Soft silicone that is kind to small mouths.", icon: "heart" },
    ],
    story: { title: "", body: "" },
    stepsTitle: "How to use it",
    steps: [],
    reviews: [],
    faqs: [],
  },
  "lug-sole-mules": {
    headline: "Slip in. Step out. Look done.",
    sticker: "Slip in",
    art: "mule",
    subheadline: "A closed-toe mule with a glossy finish and a chunky lug sole. One step to put on, no laces to deal with.",
    highlights: ["Glossy finish", "Chunky lug sole", "Slip-on"],
    strip: ["Slip-on ease", "Lug sole grip", "Glossy finish", "Two colours", "Dress up or down", "Looks great"],
    options: [
      { name: "Colour", values: ["Tan", "Brown croc"] },
      { name: "Size (EU)", values: ["36", "37", "38", "39", "40", "41", "42", "43"] },
    ],
    gift: { name: "Shoe care cloth" },
    intro: { title: "Why is it so hard to find a shoe that is quick and still looks good?", lines: ["Laces and buckles slow down a busy morning.", "These slip on in one move and still look put together."], highlight: "Easy to put on. Easy to dress up." },
    problem: { title: "The shoe problems on busy mornings", points: [
      { title: "Too many steps", body: "Laces, straps and buckles all take time you do not have before you leave the house." },
      { title: "Flat shoes with no presence", body: "A thin flat sole can make a good outfit look unfinished." },
      { title: "Slippery soles", body: "Smooth soles slide on tiles and wet floors. A lug sole gives your step more grip." },
    ] },
    different: { title: "Why these are different", intro: "A mule that is as quick as a slipper and sharper than a sneaker.", points: [
      { title: "One step on", body: "Slip your foot in and go. There is nothing to tie or fasten." },
      { title: "A chunky lug sole", body: "It adds height, grip and a bit of weight to a plain outfit." },
      { title: "A glossy finish", body: "It catches the light and looks neat with jeans or tailored trousers." },
      { title: "Two colours", body: "Tan for warm outfits, brown croc for darker ones." },
    ] },
    // Sample values. Replace them with the real measurements and materials in admin.
    specs: [["Upper", "Polished leather"], ["Lining", "Soft leather"], ["Sole", "Rubber lug sole"], ["Sole height", "4 cm"], ["Fit", "True to size"]],
    callouts: { title: "Small details. Big difference.", subtitle: "What you will notice when you try them on.", items: [
      { title: "Lug sole", body: "Chunky tread for height and grip." },
      { title: "Glossy finish", body: "A polished look that wipes clean." },
      { title: "Closed toe", body: "Covered at the front for a fuller look." },
      { title: "Two colours", body: "Tan or brown croc." },
    ] },
    benefitsTitle: "Why they win mornings",
    benefits: [
      { title: "One step on", body: "No laces and no buckles. Your foot goes in and you are out of the door.", icon: "footprints" },
      { title: "A sole with presence", body: "The lug sole adds height and grip, and gives a plain outfit some weight.", icon: "layers" },
      { title: "Two moods", body: "Tan is warm and bright. Brown croc is darker and sharper.", icon: "heart" },
      { title: "Dress up or down", body: "Wear them with tailored trousers on Monday and denim on Saturday.", icon: "sun" },
    ],
    story: { title: "The shoe you reach for first", body: "On a busy morning you want something that goes on in one move and still looks put together. The glossy upper picks up light and the thick sole does the rest. Delivery is free, and a shoe care cloth comes in the box to keep the finish glossy.", image: "/products/mules/4.jpg" },
    stepsTitle: "Choose your pair",
    steps: [
      { title: "Pick a colour", body: "Tan for warm outfits, brown croc for dark ones." },
      { title: "Pick a size", body: "The toe is closed, so if you are between sizes, go up." },
      { title: "Add a second pair", body: "Every pair comes with a free shoe care cloth, so a second pair for a friend costs only the shoes." },
    ],
    reviews: [],
    faqs: [
      ["Do they run true to size?", "Yes, order your usual size. If you are between two sizes, pick the bigger one, because the toe is closed. Not sure? Send us your usual size on WhatsApp and we will tell you which to pick."],
      ["What if they do not fit?", "Send them back unworn within the return window and we will swap the size or refund you. Message us first so we can sort it quickly."],
      ["Are they real leather?", "Yes. The upper is polished leather and the lining is soft leather, so they get more comfortable the more you wear them."],
      ["Are they comfortable for a long day?", "Yes. The rubber lug sole is 4 cm high, so you get some height without the pain of heels, and it grips well on tiles and rough roads."],
      ["How do I keep them looking new?", "Wipe them with a soft dry cloth after wearing, and use the free shoe care cloth that comes with every pair. Keep them out of the rain where you can."],
    ],
  },
  "glow-table-lamp": {
    headline: "Switch off the big light. Switch on this one.",
    sticker: "Lights on",
    art: "lamp",
    subheadline: "A sculpted table lamp with a warm, soft glow for bedside tables, shelves and desks.",
    highlights: ["Warm, soft light", "Sculpted shape", "Small footprint"],
    strip: ["Warm soft light", "Sculpted shape", "Space saving", "Looks great by day", "Easy gift", "Two styles"],
    options: [{ name: "Style", values: ["Cream", "Amber"] }],
    gift: { name: "Spare bulb" },
    intro: { title: "Why does your room feel harsh at night?", lines: ["A bright ceiling bulb lights everything evenly and can make a living room feel like an office.", "A lamp at eye level gives a warm, soft glow you actually want to sit in."], highlight: "Turn off the big light. Feel the difference." },
    problem: { title: "What a bright ceiling bulb does", points: [
      { title: "It flattens the room", body: "Light from straight above removes the shadows that make a room feel cosy and finished." },
      { title: "It feels sharp in the evening", body: "Strong overhead light can feel too bright when you want to wind down." },
      { title: "Most lamps look like an afterthought", body: "Plain lamps get hidden in corners. A good one is decor you want on show." },
    ] },
    different: { title: "Why this lamp is different", intro: "A sculpted lamp that looks good switched off and feels good switched on.", points: [
      { title: "A warm, soft glow", body: "Gentle light at eye level warms the walls and softens the shadows." },
      { title: "A sculpted shape", body: "It works as a piece of decor in daylight, not just at night." },
      { title: "A small footprint", body: "It fits a bedside table, shelf, desk or a stack of books." },
      { title: "Two styles", body: "Cream for a calm, light look. Amber for a warmer one." },
    ] },
    // Sample values. Replace them with the real measurements and materials in admin.
    specs: [["Shade", "Ribbed glass"], ["Height", "30 cm"], ["Base width", "18 cm"], ["Bulb", "E27 warm white LED, included"], ["Cable", "1.5 m with an inline switch"], ["Plug", "UK 3-pin"]],
    callouts: { title: "Small details. Big difference.", subtitle: "What you will notice when you switch it on.", items: [
      { title: "Sculpted body", body: "A shape worth looking at." },
      { title: "Warm glow", body: "Soft light that is easy to sit in." },
      { title: "Two styles", body: "Cream or amber." },
      { title: "Small base", body: "Fits where bigger lamps cannot." },
    ] },
    benefitsTitle: "What it does for a room",
    benefits: [
      { title: "A glow that is kind to eyes", body: "Soft light at eye level is easier to sit in than a bright ceiling bulb.", icon: "sun" },
      { title: "Good looking in daylight", body: "The sculpted shape works as decor even when it is switched off.", icon: "eye" },
      { title: "Fits small spaces", body: "It sits on a bedside table, a shelf, a desk or a stack of books.", icon: "layers" },
      { title: "An easy gift", body: "Hard to dislike and simple to wrap.", icon: "heart" },
    ],
    story: { title: "Bright overhead light flattens everything", body: "A lamp at eye level warms the walls, softens the shadows and makes a room look finished. Put one by the bed, turn off the main light and notice how fast the room slows down. Buy two, save, and put one in the room you read in and one by the bed.", image: "/products/lamp/3.jpg" },
    stepsTitle: "Set it up",
    steps: [
      { title: "Choose a spot", body: "A flat surface within reach of a socket." },
      { title: "Plug in", body: "Place the lamp, connect it and switch it on." },
      { title: "Turn off the big light", body: "Give it a minute. The room changes." },
    ],
    reviews: [],
    faqs: [
      ["Does it come with a bulb?", "Yes. It comes with a warm white E27 LED bulb, so it works as soon as you plug it in. You can buy the same E27 bulb in any market when it needs replacing."],
      ["Will the plug fit my socket?", "It has a UK 3-pin plug, the same as most sockets in Nigerian homes. If your socket is a different type, a cheap adapter sorts it."],
      ["Will the glass arrive broken?", "If the glass arrives cracked or broken, send us a photo on WhatsApp and we replace it at no cost to you. You do not carry that risk."],
      ["Will it run on my inverter or solar?", "Yes. The LED bulb uses very little power, so it is good for inverter, solar and generator use."],
      ["How big is it?", "It is 30 cm tall with an 18 cm base, so it fits on a bedside table, a desk or a side table. The cable is 1.5 m long and has an on and off switch."],
    ],
  },
};

/** Product questions from before the December 2026 rewrite. A saved list made only of these is replaced by the new defaults. */
const OLD_PRODUCT_QUESTIONS = new Set([
  "Will my phone fit?", "Is the colour the same as the photos?", "Does it work with Nigerian power?", "Do I need Wi-Fi?", "Is it good with pet hair?",
  "What is the upper made of?", "Do they run true to size?", "What bulb does it take?", "Will the plug fit my socket?",
]);

/** True when saved product questions are untouched old defaults, so the newer defaults in this file should show instead. */
export const isOldDefaultFaqs = (faqs: unknown) =>
  Array.isArray(faqs) && faqs.length > 0 && faqs.every((f) => Array.isArray(f) && OLD_PRODUCT_QUESTIONS.has(String(f[0])));

export function defaultLanding(): LandingContent {
  return {
    headline: "Your headline here",
    sticker: "New in",
    art: "cushion",
    subheadline: "A short line that sells the product.",
    highlights: [],
    options: [],
    benefitsTitle: "Why people pick it",
    benefits: [],
    story: { title: "", body: "" },
    stepsTitle: "How it works",
    steps: [],
    reviews: [],
    faqs: [],
  };
}

