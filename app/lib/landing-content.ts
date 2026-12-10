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
  options: { name: string; values: string[] }[];
  gift?: { name: string; image?: string };
  benefitsTitle: string;
  benefits: { title: string; body: string; icon: "sparkle" | "heart" | "truck" | "shield" | "sun" | "layers" }[];
  story: { title: string; body: string; image?: string };
  stepsTitle: string;
  steps: { title: string; body: string }[];
  reviews: { name: string; location?: string; rating: number; body: string }[];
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
    options: [{ name: "Style", values: ["Rust and blush stripe", "Rust and sky stripe", "Teal colour block", "Olive colour block"] }],
    gift: { name: "Mini accent cushion" },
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
    options: [{ name: "Size (EU)", values: sizes }],
    gift: { name: "Pair of crew socks" },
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
    options: [
      { name: "Colour", values: ["Tan", "Brown croc"] },
      { name: "Size (EU)", values: ["36", "37", "38", "39", "40", "41", "42", "43"] },
    ],
    gift: { name: "Shoe care cloth" },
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
    options: [{ name: "Style", values: ["Cream", "Amber"] }],
    gift: { name: "Spare bulb" },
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
