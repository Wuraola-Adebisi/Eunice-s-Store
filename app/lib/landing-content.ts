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
};

export type LandingContent = {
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
  gift?: { name: string; image?: string };
  /** Short opening section: a question, two plain lines and one highlighted sentence. */
  intro?: { title: string; lines: string[]; highlight: string };
  /** The everyday problem, as three numbered points. */
  problem?: { title: string; points: { title: string; body: string }[] };
  /** What makes this product different, as a short checklist. */
  different?: { title: string; intro: string; points: { title: string; body: string }[] };
  /** Four close-up details shown around a product photo. */
  callouts?: { title: string; subtitle: string; items: { title: string; body: string }[] };
  benefitsTitle: string;
  benefits: { title: string; body: string; icon: "sparkle" | "heart" | "truck" | "shield" | "sun" | "layers" }[];
  story: { title: string; body: string; image?: string };
  stepsTitle: string;
  steps: { title: string; body: string }[];
  reviews: Review[];
  faqs: [string, string][];
};

const sizes = ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45"];

export const landingContent: Record<string, LandingContent> = {
  "velvet-cushion": {
    headline: "Your sofa called. It wants stripes.",
    sticker: "Soft landing",
    art: "cushion",
    subheadline: "Velvet cushions in bold stripes and colour blocks. Pick one for a pop of colour or stack three for a statement.",
    highlights: ["Soft velvet", "Stripes and colour blocks", "Four styles"],
    strip: ["Soft velvet", "Four styles", "Colours that agree", "Fits any sofa", "Stripes and blocks", "Looks styled"],
    options: [{ name: "Style", values: ["Rust and blush stripe", "Rust and sky stripe", "Teal colour block", "Olive colour block"] }],
    gift: { name: "Mini accent cushion" },
    intro: { title: "Why does a good sofa still look unfinished?", lines: ["The sofa is fine. The room just has nothing for the eye to land on.", "A few velvet cushions in the right colours fix that in one afternoon."], highlight: "No new furniture. No paint. Just cushions." },
    problem: { title: "Why your sofa looks flat", points: [
      { title: "Everything is one colour", body: "A sofa and a wall in similar shades blend into one big block. Nothing stands out, so the room feels plain." },
      { title: "Cushions that match nothing", body: "Odd cushions bought one at a time rarely go together. The sofa ends up looking messy instead of styled." },
      { title: "Redecorating costs a lot", body: "New paint or new furniture can cost many times more than a stack of cushions, and it is hard to undo." },
    ] },
    different: { title: "Why these cushions are different", intro: "Velvet cushions in colours chosen to sit well together, so any mix you pick looks planned.", points: [
      { title: "Velvet you want to touch", body: "The pile catches the light, so the colours look rich and deep instead of flat." },
      { title: "Colours that already agree", body: "Rust, blush, sky, teal and olive work as a set. You cannot pick a bad pair." },
      { title: "Stripes and blocks together", body: "A stripe next to a colour block gives you pattern without the chaos." },
      { title: "Buy more, pay less", body: "Order two or more together and the saving comes off at checkout automatically." },
    ] },
    callouts: { title: "Small details. Big difference.", subtitle: "What you will notice when it arrives.", items: [
      { title: "Velvet finish", body: "Soft to touch and rich in colour." },
      { title: "Two designs", body: "Bold stripes or clean colour blocks." },
      { title: "Four styles", body: "Rust, blush, sky, teal and olive tones." },
      { title: "Fits anywhere", body: "Sofa, bed, reading chair or window seat." },
    ] },
    benefitsTitle: "What you get",
    benefits: [
      { title: "Velvet you want to touch", body: "The pile catches the light and feels soft the second you pick one up.", icon: "heart" },
      { title: "Colour with a plan", body: "Rust, blush, sky, teal and olive sit well together, so mixing styles looks chosen.", icon: "sparkle" },
      { title: "A faster refresh", body: "A new cushion changes a sofa quicker than a new paint colour and costs a fraction of it.", icon: "layers" },
      { title: "Fits every corner", body: "Sofa, bed, reading chair or the window seat nobody uses.", icon: "sun" },
    ],
    story: { title: "Cheaper than repainting. Quicker than rearranging.", body: "Most rooms do not need new furniture. They need one thing that gives the eye somewhere to land. A striped cushion does that. Buy two and save, and build a stack that looks like you planned it for weeks.", image: "/products/cushion/1.jpg" },
    stepsTitle: "Build your stack",
    steps: [
      { title: "Start with an anchor", body: "Choose the colour you want the room to lean towards. Rust works on most sofas." },
      { title: "Add one pattern", body: "Put a stripe next to a colour block. Two patterns look intentional, four look busy." },
      { title: "Step back and swap", body: "Rearrange until the stack looks right from the door." },
    ],
    reviews: [],
    faqs: [
      ["Can I mix styles in one order?", "Yes. Choose a style for each cushion on the page and mix as many as you like. The saving on two or more applies whichever styles you pick."],
      ["Does the cover come off?", "Message us on WhatsApp before you order and we will confirm the cover type for the style you want."],
    ],
  },
  "retro-runner-sneakers": {
    headline: "The pair your outfit has been missing.",
    sticker: "Fresh pair",
    art: "shoe",
    subheadline: "White and silver with a thick, cushioned sole. Wear them with jeans, a skirt or whatever you were going to wear anyway.",
    highlights: ["Chunky cushioned sole", "Mesh panels", "Unisex sizing"],
    strip: ["Cushioned sole", "Breathable mesh", "Goes with everything", "Sizes 36 to 45", "Retro runner look", "Easy to style"],
    options: [{ name: "Size (EU)", values: sizes }],
    gift: { name: "Pair of crew socks" },
    intro: { title: "Why do good-looking sneakers end up in the cupboard?", lines: ["Many pairs look great in the photo, then feel hard on the foot or clash with half your clothes.", "These combine a thick, cushioned sole with breathable mesh, in a colour that goes with most things."], highlight: "One pair that works with most of your wardrobe." },
    problem: { title: "Why your current pair stays at home", points: [
      { title: "They only suit one outfit", body: "A loud colour or a very narrow style means you leave them behind half the time." },
      { title: "Thin soles, tired feet", body: "A flat sole gives little cushioning on a long day of walking and standing." },
      { title: "Hot by the afternoon", body: "Solid, closed uppers hold in heat, and you feel it as the day warms up." },
    ] },
    different: { title: "Why these are different", intro: "A retro runner shape with the comfort and the colours you actually wear.", points: [
      { title: "White and silver", body: "A quiet colour pairing that sits next to almost everything you own." },
      { title: "A thick, cushioned sole", body: "Extra padding under your foot takes the edge off long days." },
      { title: "Mesh that lets air through", body: "Breathable panels keep your feet from feeling shut in." },
      { title: "Sizes 36 to 45", body: "Unisex sizing across ten EU sizes, so most feet are covered." },
    ] },
    callouts: { title: "Small details. Big difference.", subtitle: "What you will notice when you open the box.", items: [
      { title: "Chunky sole", body: "Cushioned and layered for the retro look." },
      { title: "Mesh panels", body: "Let air in and add texture." },
      { title: "White and silver", body: "Clean, bright and easy to match." },
      { title: "Ten sizes", body: "EU 36 to 45 in one style." },
    ] },
    benefitsTitle: "Why they work",
    benefits: [
      { title: "Goes with your wardrobe", body: "White and silver sits quietly next to almost every colour you own.", icon: "sparkle" },
      { title: "Soft where it counts", body: "A thick sole takes the edge off long days on your feet.", icon: "heart" },
      { title: "Room to breathe", body: "Mesh panels let air through when the afternoon heats up.", icon: "sun" },
      { title: "A shape people notice", body: "The layered retro runner look catches the eye without shouting.", icon: "layers" },
    ],
    story: { title: "One pair. Every outfit you have left.", body: "Plenty of shoes only suit one look. These go with an oversized tee, tailored trousers and slouchy socks. They look at home on the street and the treadmill. Delivery is free, and a pair of crew socks comes in the box.", image: "/products/sneakers/2.jpg" },
    stepsTitle: "Get your size right",
    steps: [
      { title: "Measure your foot", body: "Stand on a sheet of paper. Mark your longest toe and your heel." },
      { title: "Match it to the size list", body: "Between two sizes? Go up. A thick sole needs a little room." },
      { title: "Ask us", body: "Message us your usual size on WhatsApp and we will tell you what to pick." },
    ],
    reviews: [],
    faqs: [
      ["Are these the real brand?", "Ask us on WhatsApp before you order and we will answer you directly about the product."],
      ["What if the size is wrong?", "Send them back unused and in the original box within 7 days of delivery and we will sort it out."],
    ],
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
    callouts: { title: "Small details. Big difference.", subtitle: "What you will notice when you try them on.", items: [
      { title: "Lug sole", body: "Chunky tread for height and grip." },
      { title: "Glossy finish", body: "A polished look that wipes clean." },
      { title: "Closed toe", body: "Covered at the front for a fuller look." },
      { title: "Two colours", body: "Tan or brown croc." },
    ] },
    benefitsTitle: "Why they win mornings",
    benefits: [
      { title: "One step on", body: "No laces and no buckles. Your foot goes in and you are out of the door.", icon: "sparkle" },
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
      ["What is the upper made of?", "Message us before you order and we will confirm the material for the colour you want."],
      ["Do they run true to size?", "If you are between sizes, go up. Send us your usual size on WhatsApp and we will advise."],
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
    callouts: { title: "Small details. Big difference.", subtitle: "What you will notice when you switch it on.", items: [
      { title: "Sculpted body", body: "A shape worth looking at." },
      { title: "Warm glow", body: "Soft light that is easy to sit in." },
      { title: "Two styles", body: "Cream or amber." },
      { title: "Small base", body: "Fits where bigger lamps cannot." },
    ] },
    benefitsTitle: "What it does for a room",
    benefits: [
      { title: "A glow that is kind to eyes", body: "Soft light at eye level is easier to sit in than a bright ceiling bulb.", icon: "sun" },
      { title: "Good looking in daylight", body: "The sculpted shape works as decor even when it is switched off.", icon: "sparkle" },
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
      ["What bulb does it take?", "Message us before you order and we will confirm the bulb type and wattage."],
      ["Will the plug fit my socket?", "Send us a photo of your socket on WhatsApp and we will confirm."],
    ],
  },
};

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

/** Questions every product page answers. The offer answer is built from that product's own offers. */
export function commonFaqs(settings: { returnDays: number }, offerLines: string[]): [string, string][] {
  return [
    ["How does delivery work?", "At checkout you choose park pickup or home delivery. For park pickup you collect your order at the motor park you pick. For home delivery a rider brings it to your address."],
    ["What is the delivery code?", "After you pay we send you a 4-digit code by email and show it on your confirmation page. We give the same code to the rider or park agent. When they arrive, say your code to them. They only hand the parcel over if it matches, so it cannot go to the wrong person."],
    ["What offers does this product have?", offerLines.length ? `${offerLines.join(". ")}. Offers are applied automatically at checkout.` : "There is no special offer on this product right now. Check the homepage for others."],
    ["Can I return it?", `If you change your mind, contact us within ${settings.returnDays} days of delivery. Items must be unused and in their original packaging. Faulty or wrong items are covered separately. The returns page has the full policy.`],
    ["How do I pay?", "You pay online on a secure Bachs page after you fill in your delivery details. We never see or store your card details."],
    ["Why can't I pay on delivery?", "We only dispatch orders that are already paid for. Riders and park agents carry parcels, not cash, and unpaid orders are the main reason parcels get refused at the door and sent back at our cost. Paying first keeps prices low and means your order leaves as soon as it is packed. Your 4-digit code and the returns policy protect you: the rider only releases the parcel to the person who knows your code, and unused items can be returned."],
    ["Is it safe to pay before I receive it?", "Yes. Payment goes through Bachs, not to a personal account. We are a registered business and our certificate is on this page. If something is wrong with your order, contact us and we will fix it or refund you under the returns policy."],
    ["Can I change or cancel my order?", "Message us as soon as you can after paying. If your order has not been dispatched we can change the details or cancel it. Once it is on the way we cannot cancel it, but you can still return it under the returns policy."],
    ["How do I track my order?", "Open the track order page and enter your order number and the email you used. Your confirmation email also has the link. We email you again when it is dispatched and when it arrives."],
    ["What if my parcel arrives damaged or wrong?", "Check the parcel while the rider is with you. If something is off, take a photo and contact us straight away. We will replace it or refund you."],
  ];
}
