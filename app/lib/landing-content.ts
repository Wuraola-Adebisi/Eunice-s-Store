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

const sizes = ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45"];

export const landingContent: Record<string, LandingContent> = {
  "cold-press-juicer": {
    headline: "Fresh juice. No clogged filter.",
    sticker: "Cold pressed",
    art: "lamp",
    subheadline: "A slow, cold press juicer that squeezes fruit and vegetables instead of shredding them. Juice, wellness shots and drinks in three steps.",
    highlights: ["Anti-clog filter", "Two pulp settings", "Dishwasher-safe parts"],
    strip: ["Cold pressed", "Anti-clog filter", "Less foam", "Two pulp settings", "Easy to clean", "Wellness shots"],
    options: [],
    intro: { title: "Why does home juicing stop after a week?", lines: ["Most juicers clog, foam and take longer to clean than to use.", "A cold press juicer keeps going and rinses clean."], highlight: "Fresh juice you will actually keep making." },
    different: { title: "Why this juicer is different", intro: "It presses slowly instead of spinning fast, so you get more juice, less foam and a filter that keeps going.", points: [
      { title: "Presses, does not shred", body: "A 9-segment auger crushes and squeezes, so the juice comes out smooth with less froth." },
      { title: "Keeps going without clogging", body: "The anti-clog filter pushes pulp out of the way, so you can juice a full batch without stopping to scrape." },
      { title: "Your pulp, your choice", body: "Two filters in the box: one for clear juice, one for juice with more body." },
      { title: "Rinses clean fast", body: "The removable parts are dishwasher safe, and a cleaning brush comes in the box." },
    ] },
    specs: [["Model", "Ninja JC151"], ["Motor", "150 W, low-speed cold press"], ["Juice jug", "700 ml"], ["Pulp container", "1.1 litres"], ["Filters", "2, for less pulp or more pulp"], ["Size", "40.5 x 18.2 x 30.8 cm (H x W x D)"], ["Weight", "3.6 kg"], ["Power", "230 V, UK 3-pin plug"], ["In the box", "Motor base, juice jug, pulp container, tamper, 2 pulp filters, cleaning brush, recipe guide"]],
    callouts: { title: "A closer look", subtitle: "What you will notice the first time you use it.", items: [
      { title: "9-segment auger", body: "Crushes and presses slowly for smooth juice." },
      { title: "Anti-clog filter", body: "Keeps pulp moving so you do not have to stop." },
      { title: "Two pulp filters", body: "Clear juice or juice with more body." },
      { title: "Dishwasher-safe parts", body: "Take it apart, load it, done." },
    ] },
    benefitsTitle: "What you get",
    benefits: [
      { title: "Juice with less foam", body: "Slow pressing keeps air out, so the glass is juice, not froth.", icon: "layers" },
      { title: "Wellness shots at home", body: "Ginger, lemon and turmeric shots for less than you pay outside.", icon: "heart" },
      { title: "Works through a full batch", body: "The anti-clog filter keeps pulp moving while you feed it.", icon: "shield" },
      { title: "Easy mornings", body: "Assemble, juice and rinse before the kettle boils.", icon: "sun" },
    ],
    story: { title: "Fresh juice, made at home", body: "Cold pressing squeezes juice out slowly instead of spinning it fast, so you get a smoother glass with less foam." },
    stepsTitle: "Juice in three steps",
    steps: [
      { title: "Prep your produce", body: "Wash and cut fruit and vegetables to fit the chute. Remove hard stones and thick rinds." },
      { title: "Pick your pulp", body: "Fit the less-pulp filter for clear juice or the more-pulp filter for a thicker glass." },
      { title: "Press and pour", body: "Switch on, feed the chute, use the tamper if needed, and pour from the 700 ml jug." },
    ],
    reviews: [],
    faqs: [
      ["Does it work with Nigerian sockets?", "Yes. It runs on 230 V and comes with a UK 3-pin plug, the same as most sockets in Nigeria."],
      ["Can it juice leafy greens and ginger?", "Yes. Cut ginger into small pieces and roll leafy greens before feeding them in. Harder produce goes through best in small batches."],
      ["Is there a warranty?", "Message us on WhatsApp before you order and we will confirm the warranty that comes with your unit."],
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
    // Sample values. Replace them with the real measurements and materials in admin.
    specs: [["Upper", "Mesh with synthetic leather overlays"], ["Lining", "Breathable textile"], ["Sole", "Layered rubber, about 4 cm"], ["Fastening", "Laces"], ["Fit", "True to size"]],
    callouts: { title: "Small details. Big difference.", subtitle: "What you will notice when you open the box.", items: [
      { title: "Chunky sole", body: "Cushioned and layered for the retro look." },
      { title: "Mesh panels", body: "Let air in and add texture." },
      { title: "White and silver", body: "Clean, bright and easy to match." },
      { title: "Ten sizes", body: "EU 36 to 45 in one style." },
    ] },
    benefitsTitle: "Why they work",
    benefits: [
      { title: "Goes with your wardrobe", body: "White and silver sits quietly next to almost every colour you own.", icon: "palette" },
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

