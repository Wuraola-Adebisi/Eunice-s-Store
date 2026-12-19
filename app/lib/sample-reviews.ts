import type { Review } from "./landing-content";

/**
 * Placeholder reviews so the page can be designed and tested before real buyers have written any.
 * They are written by us, not by customers, so they never get the Verified buyer badge and never go into
 * Google's star ratings. Switch them off in Admin > Settings before launch. They also switch off by
 * themselves for any product that has a real review.
 */
type Sample = Omit<Review, "verified">;

const bag: Sample[] = [
  { name: "Temi O.", location: "Lagos", rating: 5, title: "I was scared to pay first", body: "I have been burnt by Instagram vendors before, so paying upfront made me nervous. The receipt came to my email straight away and the rider would not hand over the bag until I gave him my code. The bag is exactly what I saw in the pictures.", date: "2026-12-02" },
  { name: "Amaka U.", location: "Abuja", rating: 5, title: "Fits my everyday things", body: "Phone, power bank, keys, cards and lip gloss all fit with the zip closed. I was worried it would be too small but it is the right size for running around.", date: "2026-11-28" },
  { name: "Bisi F.", location: "Ibadan", rating: 4, body: "Smaller than my old bag, which is what I wanted. Sits well under my arm. One star off because I wish the strap was a little longer.", date: "2026-11-24" },
  { name: "Zainab M.", location: "Kano", rating: 5, title: "What I ordered is what came", body: "Same colour, same finish as the photos. No cheap smell, no loose threads. It came in a dust bag inside a proper box.", date: "2026-11-21" },
  { name: "Ngozi E.", location: "Enugu", rating: 5, body: "I ordered on Monday and picked it up at the park in Enugu on Thursday. The park agent asked for my code before releasing it, which I liked.", date: "2026-11-18" },
  { name: "Halima S.", location: "Kaduna", rating: 5, title: "The colour is rich", body: "Deep cherry, not the bright red I was worried about. It goes with black, cream and denim.", date: "2026-11-15" },
  { name: "Funke A.", location: "Lagos", rating: 5, body: "Second bag I have bought here. First one was a gift for my sister. Both arrived well and on time.", date: "2026-11-12" },
  { name: "Chioma N.", location: "Port Harcourt", rating: 4, title: "Good, delivery took a bit", body: "Took six working days to reach PH, which was within what they said. They answered on WhatsApp each time I asked where it was. The bag itself is lovely.", date: "2026-11-09" },
  { name: "Ruth O.", location: "Benin City", rating: 5, body: "The zip is smooth and the inside lining is neat. It feels like it will last.", date: "2026-11-06" },
  { name: "Aisha B.", location: "Abuja", rating: 5, title: "Gift that impressed", body: "Sent it straight to my friend's office. She called me to ask where I bought it.", date: "2026-11-03" },
  { name: "Kemi L.", location: "Ibadan", rating: 5, body: "I only ordered because of the delivery code. If it had been pay on delivery from a page I did not know, I would not have risked it. Glad I did.", date: "2026-10-30" },
  { name: "Ebere C.", location: "Owerri", rating: 4, body: "Holds its shape well. I would like one more inner pocket for cards.", date: "2026-10-27" },
  { name: "Tosin W.", location: "Lagos", rating: 5, title: "Neat and solid", body: "Stitching is straight and the hardware does not feel light. Looks more expensive than what I paid.", date: "2026-10-24" },
  { name: "Mary J.", location: "Jos", rating: 5, body: "Delivered to Jos with no wahala. The box was taped well and nothing was crushed.", date: "2026-10-20" },
  { name: "Grace I.", location: "Uyo", rating: 3, title: "Nice bag, smaller than I thought", body: "Quality is good but I should have checked the measurements. It does not take my big phone and a water bottle together. Customer service offered an exchange.", date: "2026-10-17" },
  { name: "Lola D.", location: "Lagos", rating: 5, body: "Wore it to a wedding and two people asked for the link.", date: "2026-10-13" },
  { name: "Hauwa Y.", location: "Kano", rating: 5, body: "I paid with transfer on the checkout page and got my email receipt in seconds. Everything was clear from start to finish.", date: "2026-10-09" },
  { name: "Joy E.", location: "Asaba", rating: 5, title: "Light on the shoulder", body: "I carry it all day at work and my shoulder does not hurt like with my bigger bag.", date: "2026-10-05" },
  { name: "Simi A.", location: "Abeokuta", rating: 4, body: "Pretty and well made. I wish it came in more colours.", date: "2026-10-01" },
  { name: "Patience O.", location: "Ilorin", rating: 5, body: "They are registered with CAC and the number is on the page. That is what made me trust them enough to order.", date: "2026-09-27" },
];

const vacuum: Sample[] = [
  { name: "Chidera N.", location: "Enugu", rating: 5, title: "Paid upfront and it came sealed", body: "A big purchase like this from a website I had never used made me nervous. It came in the original sealed box, the rider waited while I gave him the code, and the receipt matched what I paid.", date: "2026-12-01" },
  { name: "Dayo K.", location: "Lagos", rating: 5, title: "Handles the dog hair", body: "Two dogs and no more hair balls in the corners. It goes around the cables under my desk without getting stuck.", date: "2026-11-27" },
  { name: "Blessing I.", location: "Port Harcourt", rating: 4, body: "Setup took about 30 minutes because it maps the house first. After that it just works. Read the guide before you start.", date: "2026-11-24" },
  { name: "Segun A.", location: "Ibadan", rating: 5, title: "Works around NEPA", body: "I schedule it for when there is light. If power goes it stops, and when it comes back the dock charges it and it carries on.", date: "2026-11-20" },
  { name: "Ifeanyi O.", location: "Abuja", rating: 5, body: "The dust in Abuja during harmattan is serious. This runs every morning and my floors stay clean even with the windows open.", date: "2026-11-17" },
  { name: "Ronke F.", location: "Lagos", rating: 5, title: "Gave me back my Saturdays", body: "I used to spend Saturday morning sweeping. Now I press one button in the app and go and do something else.", date: "2026-11-14" },
  { name: "Musa T.", location: "Kaduna", rating: 4, body: "Very good on tiles. On my thick rug it is slower and I go over it twice.", date: "2026-11-11" },
  { name: "Adaeze P.", location: "Onitsha", rating: 5, body: "I asked a lot of questions on WhatsApp before buying and they answered every one honestly, including what it cannot do.", date: "2026-11-08" },
  { name: "Olumide S.", location: "Lagos", rating: 5, title: "Genuine product", body: "I checked the serial number with the brand and it is original. That was my main worry with buying online here.", date: "2026-11-05" },
  { name: "Bukola E.", location: "Ibadan", rating: 5, body: "Quiet enough to run while I am on calls in the next room.", date: "2026-11-02" },
  { name: "Hassan G.", location: "Kano", rating: 5, body: "Delivered to Kano in five days. Box was in perfect condition.", date: "2026-10-29" },
  { name: "Ijeoma R.", location: "Owerri", rating: 3, title: "Good, but mind your cables", body: "It works well, but it chewed a phone charger cable on the first day. Now I pick things off the floor before it runs. They helped me set no-go zones in the app.", date: "2026-10-26" },
  { name: "Yemi B.", location: "Lagos", rating: 5, body: "My mum has bad knees, so I bought this for her flat. She calls it her house help.", date: "2026-10-23" },
  { name: "Sandra U.", location: "Calabar", rating: 5, title: "Easy to empty", body: "The dock empties the bin by itself. I have only changed the bag once in two months.", date: "2026-10-20" },
  { name: "Tunde M.", location: "Abuja", rating: 4, body: "Does a great job. The app took a while to connect to my WiFi the first time.", date: "2026-10-16" },
  { name: "Esther A.", location: "Benin City", rating: 5, body: "I was afraid it would come damaged because of the roads. It was packed with extra foam and arrived without a scratch.", date: "2026-10-12" },
  { name: "Kelechi O.", location: "Aba", rating: 5, body: "Worth the money. Cleaner floors and less dust on the furniture too.", date: "2026-10-08" },
  { name: "Nike J.", location: "Lagos", rating: 5, title: "Clear about delivery", body: "They told me the exact day the rider would come and he came that day.", date: "2026-10-04" },
  { name: "Abdul R.", location: "Ilorin", rating: 5, body: "It finds its way back to the dock on its own every time. Even under the bed it gets out.", date: "2026-09-30" },
  { name: "Gloria C.", location: "Port Harcourt", rating: 5, body: "Paying with my card on their checkout felt safe, and the email receipt had everything I needed for my records.", date: "2026-09-26" },
];

const mules: Sample[] = [
  { name: "Tolu S.", location: "Lagos", rating: 5, title: "Easy to wear all day", body: "The leather is soft already and the lug sole gives a bit of height without being heavy. I wear them to work and on weekends.", date: "2026-12-03", variant: "Size (EU): 40", photos: ["/products/mules/2.jpg"] },
  { name: "Amaka C.", location: "Awka", rating: 5, title: "Arrived exactly as pictured", body: "I have ordered shoes online that looked nothing like the pictures. These are the same tan, the same sole, the same shape.", date: "2026-11-30", variant: "Size (EU): 38" },
  { name: "Folake J.", location: "Ibadan", rating: 4, title: "Order your usual size", body: "Fits true to size and the back is easy to slip on. A little stiff in the first week, then they soften.", date: "2026-11-27", variant: "Size (EU): 39" },
  { name: "Ifeoma U.", location: "Owerri", rating: 5, body: "Well finished. No glue marks, and the stitching is neat.", date: "2026-11-24", variant: "Size (EU): 37", photos: ["/products/mules/3.jpg"] },
  { name: "Kemi D.", location: "Abeokuta", rating: 5, body: "I have worn them nearly every day since they arrived and they still look new.", date: "2026-11-21", variant: "Size (EU): 40" },
  { name: "Bola A.", location: "Lagos", rating: 5, title: "The code made me trust them", body: "I paid first, which I never do, but the rider could only release the box when I told him my 4-digit code. That is how it should be.", date: "2026-11-18", variant: "Size (EU): 41" },
  { name: "Nneka O.", location: "Abuja", rating: 5, body: "Comfortable for long days. I walked around a whole event in them and my feet were fine.", date: "2026-11-15", variant: "Size (EU): 39", photos: ["/products/mules/4.jpg"] },
  { name: "Rukayat L.", location: "Ilorin", rating: 4, body: "Nice and sturdy. I went half a size down and they are slightly snug, so stay with your normal size.", date: "2026-11-12", variant: "Size (EU): 38" },
  { name: "Ada E.", location: "Enugu", rating: 5, body: "Real leather, you can smell it when you open the box. Nothing plasticky.", date: "2026-11-09", variant: "Size (EU): 37" },
  { name: "Tope F.", location: "Ibadan", rating: 5, title: "No slipping", body: "The lug sole grips even on wet tiles at the office. My old mules used to slide.", date: "2026-11-06", variant: "Size (EU): 40" },
  { name: "Chinwe K.", location: "Port Harcourt", rating: 3, title: "Good shoes, size was off for me", body: "My feet are wide and the 39 was tight. I sent a message on WhatsApp and they sorted an exchange for a 40 within the week.", date: "2026-11-03", variant: "Size (EU): 39" },
  { name: "Yewande O.", location: "Lagos", rating: 5, body: "Picked them up at Ojota park two days after ordering. Box was clean and taped.", date: "2026-10-31", variant: "Size (EU): 38" },
  { name: "Maryam I.", location: "Kano", rating: 5, body: "Goes with my abayas and with jeans. I am thinking of getting the brown too.", date: "2026-10-28", variant: "Size (EU): 39" },
  { name: "Ebun S.", location: "Akure", rating: 5, title: "Worth the price", body: "I paid more than I usually would for slip-ons, but you can see the difference in the finishing.", date: "2026-10-25", variant: "Size (EU): 41" },
  { name: "Precious N.", location: "Asaba", rating: 4, body: "Love them. The first two days the back rubbed a little, then it was fine.", date: "2026-10-22", variant: "Size (EU): 38" },
  { name: "Fatima A.", location: "Abuja", rating: 5, body: "They sent a size guide on WhatsApp before I ordered and it was spot on.", date: "2026-10-19", variant: "Size (EU): 40", photos: ["/products/mules/5.jpg"] },
  { name: "Ngozi B.", location: "Lagos", rating: 5, body: "Second pair. Bought the first for myself and this one for my mum.", date: "2026-10-16", variant: "Size (EU): 39" },
  { name: "Damilola T.", location: "Osogbo", rating: 5, title: "Delivered when they said", body: "They said 3 to 5 days and it came on day 4. I got an email when it left and when it arrived.", date: "2026-10-12", variant: "Size (EU): 37" },
  { name: "Oluchi M.", location: "Enugu", rating: 5, body: "Easy to clean. A damp cloth takes off the dust from the road.", date: "2026-10-08", variant: "Size (EU): 38" },
  { name: "Sade P.", location: "Lagos", rating: 5, body: "The receipt and order number came to my email immediately, so I knew my money was not just gone into someone's account.", date: "2026-10-04", variant: "Size (EU): 40" },
];

const lamp: Sample[] = [
  { name: "Yetunde F.", location: "Lagos", rating: 5, title: "The glow is lovely", body: "Warm light, not harsh. It sits on my bedside table and I use it instead of the big light every evening.", date: "2026-12-02", variant: "Style: Cream", photos: ["/products/lamp/2.jpg"] },
  { name: "Chuka P.", location: "Abuja", rating: 5, title: "Arrived in one piece", body: "I was sure something this delicate would break on the way. It came double boxed with foam all around, and the rider checked my code before handing it over.", date: "2026-11-29", variant: "Style: Amber" },
  { name: "Mariam B.", location: "Kano", rating: 4, body: "Pretty and well packed. The cable is a bit short, so check where your socket is.", date: "2026-11-26", variant: "Style: Cream" },
  { name: "Seyi L.", location: "Ibadan", rating: 5, title: "Gift that landed", body: "Bought it for my sister's flat. She sent a photo the same day.", date: "2026-11-23", variant: "Style: Amber", photos: ["/products/lamp/3.jpg"] },
  { name: "Ada R.", location: "Port Harcourt", rating: 5, body: "Small footprint and it fits on a narrow shelf.", date: "2026-11-20", variant: "Style: Cream" },
  { name: "Kunle O.", location: "Lagos", rating: 5, title: "Works on my inverter", body: "Low power, so I leave it on at night on the inverter without worrying about the battery.", date: "2026-11-17", variant: "Style: Amber" },
  { name: "Amina D.", location: "Abuja", rating: 5, body: "Looks more expensive than it is. The shape is interesting in daylight too.", date: "2026-11-14", variant: "Style: Cream", photos: ["/products/lamp/4.jpg"] },
  { name: "Obinna E.", location: "Enugu", rating: 4, title: "Nice, bulb is warm white only", body: "Lovely lamp. If you want bright white light for reading, this is more for mood. I knew from the description so no complaints.", date: "2026-11-11", variant: "Style: Cream" },
  { name: "Tolani A.", location: "Ibadan", rating: 5, body: "I was worried about paying before seeing it, but the CAC number and the delivery code made me comfortable. Everything went as promised.", date: "2026-11-08", variant: "Style: Amber" },
  { name: "Ese G.", location: "Warri", rating: 5, body: "My living room feels cosy now. Visitors always ask about it.", date: "2026-11-05", variant: "Style: Amber" },
  { name: "Halima K.", location: "Kaduna", rating: 5, title: "Matches the pictures", body: "Same colour and size as on the website. Sometimes online pictures lie, these did not.", date: "2026-11-02", variant: "Style: Cream" },
  { name: "Femi B.", location: "Lagos", rating: 3, title: "Pretty, but the switch is on the cable", body: "I would have liked the switch on the lamp. It works fine, it just took getting used to. They replied quickly when I asked about it.", date: "2026-10-30", variant: "Style: Cream" },
  { name: "Uche N.", location: "Owerri", rating: 5, body: "Ordered two for both sides of the bed. Both came well packed and matching.", date: "2026-10-27", variant: "Style: Cream", photos: ["/products/lamp/5.jpg"] },
  { name: "Bimpe S.", location: "Abeokuta", rating: 5, body: "The base is heavy enough that it does not tip when my toddler pulls the cable.", date: "2026-10-24", variant: "Style: Amber" },
  { name: "Rita O.", location: "Benin City", rating: 5, title: "Delivery was smooth", body: "I picked it up at the park in Benin. The agent called me on arrival and asked for my code. Easy.", date: "2026-10-21", variant: "Style: Cream" },
  { name: "Ahmed L.", location: "Abuja", rating: 4, body: "Good lamp. Wish there was a dimmer.", date: "2026-10-18", variant: "Style: Amber" },
  { name: "Ifeoluwa T.", location: "Lagos", rating: 5, body: "Bought it as a housewarming gift. Wrapped neatly and arrived the day before the party.", date: "2026-10-14", variant: "Style: Amber" },
  { name: "Chiamaka V.", location: "Enugu", rating: 5, body: "The light is soft on the eyes. I read with it at night and do not get a headache.", date: "2026-10-10", variant: "Style: Cream" },
  { name: "Dapo R.", location: "Ibadan", rating: 5, title: "They answer on WhatsApp", body: "I asked about the plug type before ordering and got a clear answer in minutes. That made me trust them.", date: "2026-10-06", variant: "Style: Cream" },
  { name: "Joke M.", location: "Lagos", rating: 5, body: "Sturdy and well made. No wobble, no cheap feel.", date: "2026-10-02", variant: "Style: Amber" },
];

export const sampleReviews: Record<string, Review[]> = Object.fromEntries(
  Object.entries({ "cherry-shoulder-bag": bag, "roomba-robot-vacuum": vacuum, "lug-sole-mules": mules, "glow-table-lamp": lamp })
    .map(([id, list]) => [id, list.map((review) => ({ ...review, sample: true }))]),
);
