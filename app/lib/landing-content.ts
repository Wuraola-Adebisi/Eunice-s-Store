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
      ["Will my phone fit?", "Most phones fit. If yours is very large, message us with the model and we will measure it for you."],
      ["Is the colour the same as the photos?", "It is a deep cherry red. Screens show colour differently, so it may look a little brighter or darker in person."],
    ],
  },
  "roomba-robot-vacuum": {
    headline: "Clean floors. You did not lift a finger.",
    sticker: "Hands free",
    art: "lamp",
    subheadline: "A robot vacuum that maps your home, steers around clutter and empties itself into its dock. Set a schedule and come back to clean floors.",
    highlights: ["Empties itself", "Maps every room", "Avoids cords and clutter"],
    strip: ["Self-emptying", "LiDAR mapping", "Avoids obstacles", "Pet hair", "Carpets and hard floors", "App control"],
    options: [],
    different: { title: "Why this robot is different", intro: "It finds its way, keeps out of trouble and does not need you to empty it after every run.", points: [
      { title: "Empties itself", body: "After each clean it empties into the AutoEmpty dock, which holds up to 75 days of dirt in a sealed bag." },
      { title: "Knows your layout", body: "LiDAR maps your home room by room, so it cleans in neat lines instead of bumping around." },
      { title: "Steers around clutter", body: "It recognises cords, socks and pet mess and goes around them instead of getting stuck." },
      { title: "Brushes that do not tangle", body: "Two rubber brushes pull up hair and dust from carpet and hard floors without wrapping." },
    ] },
    specs: [["Model", "iRobot Roomba Plus 504 Vac (K151020)"], ["Navigation", "ClearView Pro LiDAR mapping"], ["Obstacle avoidance", "PrecisionVision AI"], ["Brushes", "Dual rubber, anti-tangle"], ["Dock", "AutoEmpty, up to 75 days of debris per bag"], ["Floors", "Carpets and hard floors"], ["Control", "Wi-Fi, Roomba Home app"], ["In the box", "Roomba Plus 504 robot, AutoEmpty dock"]],
    callouts: { title: "A closer look", subtitle: "What you will notice after the first clean.", items: [
      { title: "AutoEmpty dock", body: "Up to 75 days before you change the bag." },
      { title: "LiDAR mapping", body: "Learns each room and cleans in tidy rows." },
      { title: "Obstacle avoidance", body: "Goes around cords, socks and clutter." },
      { title: "Dual rubber brushes", body: "Lifts hair without tangling." },
    ] },
    benefitsTitle: "What you get",
    benefits: [
      { title: "Floors done while you are out", body: "Schedule a clean from the app and come home to clean floors.", icon: "sun" },
      { title: "Less dust, less sneezing", body: "Daily runs keep dust and pet hair down between deep cleans.", icon: "heart" },
      { title: "Hands off the bin", body: "The dock empties the robot for you, so there is no daily emptying.", icon: "layers" },
      { title: "Safe on stairs", body: "Sensors stop it before edges, so it will not tumble down the steps.", icon: "shield" },
    ],
    story: { title: "Clean floors on autopilot", body: "Set it once and the robot handles the daily dust." },
    stepsTitle: "Set up in three steps",
    steps: [
      { title: "Place the dock", body: "Put the AutoEmpty dock against a wall near a socket, with some open floor in front." },
      { title: "Connect the app", body: "Download the Roomba Home app and connect the robot to your Wi-Fi." },
      { title: "Map and schedule", body: "Let it run a mapping clean, name your rooms, then set the days and times you want." },
    ],
    reviews: [],
    faqs: [
      ["Does it work with Nigerian power?", "Message us on WhatsApp before you order and we will confirm the plug and voltage of the unit we send."],
      ["Do I need Wi-Fi?", "Yes. It is set up and controlled through the Roomba Home app over Wi-Fi, and it needs to map your home before its first scheduled clean."],
      ["Is it good with pet hair?", "Yes. The rubber brushes resist tangling, and the dock empties the hair so it does not fill the robot."],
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

