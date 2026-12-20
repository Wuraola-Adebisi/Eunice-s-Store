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

const pump: Sample[] = [
  { name: "Chidera N.", location: "Enugu", rating: 5, title: "Scared to pay first, glad I did", body: "With a new baby I did not want to gamble with money. The receipt came to my email as soon as I paid, and the rider only handed over the box when I gave him my code. Sealed Dr Isla box, everything inside.", date: "2026-12-03", variant: "Colour: Pink", photos: ["https://res.cloudinary.com/dnkfg07ov/image/upload/v1797789084/Ad64f9d703ae74d5bbd955a58520bddf3t.jpg_960x960q75.jpg__jmm4tj.avif"] },
  { name: "Funmi A.", location: "Lagos", rating: 5, title: "I pump in traffic now", body: "Third Mainland bridge, an hour each way. I put it in before I leave the house and I get to work with milk in the cup. Nobody in the bus knew.", date: "2026-11-30", variant: "Colour: Blue" },
  { name: "Halima S.", location: "Kaduna", rating: 5, body: "I bought the pair and pump both sides at once. Twenty minutes and I am done. The free storage bags were a nice surprise.", date: "2026-11-27", variant: "Colour: Pink", photos: ["https://res.cloudinary.com/dnkfg07ov/image/upload/v1797789085/Abfae5538717a4438b6b48a1caeb02365P.jpg_960x960q75.jpg__e0e8bp.avif"] },
  { name: "Ijeoma U.", location: "Port Harcourt", rating: 4, title: "Takes a few tries to fit", body: "The first two days I did not get much because the fit was off. I switched to the smaller insert and it sealed properly. Now it works well. Read the guide before you start.", date: "2026-11-24", variant: "Colour: Blue" },
  { name: "Bukola O.", location: "Ibadan", rating: 5, title: "Quiet for real", body: "I pump at my desk in an open office. My colleague sitting next to me only found out when I told her.", date: "2026-11-21", variant: "Colour: Pink" },
  { name: "Aisha M.", location: "Abuja", rating: 5, body: "Back at work after 4 months and I was worried I would have to stop breastfeeding. This pump made it possible. I store the milk and my mum feeds him during the day.", date: "2026-11-18", variant: "Colour: Blue", photos: ["https://res.cloudinary.com/dnkfg07ov/image/upload/v1797789083/A660c2cc98a4b4f9c8c210624451ab74ae.jpg_960x960q75.jpg__vvwc9v.avif"] },
  { name: "Ngozi E.", location: "Enugu", rating: 5, body: "Picked it up at the park in Enugu. The agent asked for my code before releasing it. Box was neat and nothing was missing.", date: "2026-11-15", variant: "Colour: Pink", photos: ["https://res.cloudinary.com/dnkfg07ov/image/upload/v1797789084/A09c26b2a9ada46c9ae8e96ba42d6fa02b.jpg_960x960q75.jpg__kxhpap.avif"] },
  { name: "Tola B.", location: "Lagos", rating: 4, title: "Good battery, charge every night", body: "It lasts me a full day of pumping if I charge it at night. I keep a power bank in my bag for long days. One star off because I wish the cup held a bit more.", date: "2026-11-12", variant: "Colour: Blue" },
  { name: "Zainab Y.", location: "Kano", rating: 5, title: "No light, no problem", body: "We had no light for three days and I charged it from my power bank with the USB-C cable. That alone made it worth it.", date: "2026-11-09", variant: "Colour: Pink" },
  { name: "Esther A.", location: "Benin City", rating: 5, body: "Easy to wash. Only a few parts and they all come apart without a struggle.", date: "2026-11-06", variant: "Colour: Pink", photos: ["https://res.cloudinary.com/dnkfg07ov/image/upload/v1797789084/S99cf5c03fc274578a81663e95ecd0a08Y_tynnvj.avif"] },
  { name: "Damilola K.", location: "Abeokuta", rating: 5, title: "Wore it to church", body: "Long service, baby at home with dad. I pumped during the service with my wrapper on and no one could tell.", date: "2026-11-03", variant: "Colour: Blue" },
  { name: "Grace I.", location: "Uyo", rating: 3, title: "Works, but not as strong as my big pump", body: "It is convenient and I use it every day at work. I still use my old double pump at home in the morning because I get a bit more milk from it. They explained this on WhatsApp before I paid, so no surprise.", date: "2026-10-31", variant: "Colour: Blue" },
  { name: "Ruth O.", location: "Jos", rating: 5, body: "The display is easy to read. I can see which level I am on without taking it out.", date: "2026-10-28", variant: "Colour: Pink", photos: ["https://res.cloudinary.com/dnkfg07ov/image/upload/v1797789083/A9554e51e76594f3eab6f07ca4b8fb0ffZ.jpg_960x960q75.jpg__o6jhfu.avif"] },
  { name: "Amara C.", location: "Owerri", rating: 5, title: "Bought a second one", body: "Started with one, then came back for another so I could do both sides together. Should have bought the pair from the start and got the free bags.", date: "2026-10-25", variant: "Colour: Pink" },
  { name: "Kemi L.", location: "Ibadan", rating: 5, body: "I asked three questions on WhatsApp before I paid and got clear answers each time. That is why I trusted them with this.", date: "2026-10-22", variant: "Colour: Blue", photos: ["https://res.cloudinary.com/dnkfg07ov/image/upload/v1797789083/A18383fa6302f447d8d5f82f3e7b4d7fbc.jpg_960x960q75.jpg__zpk87f.avif"] },
  { name: "Hauwa D.", location: "Abuja", rating: 5, body: "Paid by transfer on the checkout page and got the receipt with the delivery code straight away. Came in four days.", date: "2026-10-19", variant: "Colour: Pink" },
  { name: "Ebere N.", location: "Asaba", rating: 4, body: "Comfortable once you find your level. A little bulky under a fitted dress, fine under a loose top.", date: "2026-10-16", variant: "Colour: Blue" },
  { name: "Folake S.", location: "Lagos", rating: 5, title: "Gift for my sister", body: "Sent it to my sister after her baby came. She calls it the best gift she got, better than the clothes.", date: "2026-10-13", variant: "Colour: Pink", photos: ["https://res.cloudinary.com/dnkfg07ov/image/upload/v1797789085/A815bdc7776c94c928111fb6e9cf36ea58.jpg_960x960q75.jpg__edtgbs.avif"] },
  { name: "Mariam T.", location: "Ilorin", rating: 5, body: "I can hold my baby and pump at the same time. That is all I wanted.", date: "2026-10-10", variant: "Colour: Blue" },
  { name: "Joy E.", location: "Port Harcourt", rating: 5, title: "Exactly as described", body: "The box had the pump, both inserts, spare valves, the cable and the pouch. Same as the list on the website.", date: "2026-10-07", variant: "Colour: Pink", photos: ["https://res.cloudinary.com/dnkfg07ov/image/upload/v1797789084/A065b46d2aa5e4e73b7a38372e05238f6z.jpg_960x960q75.jpg__uo32ac.avif"] },
];

const milkBags: Sample[] = [
  { name: "Bisi F.", location: "Ibadan", rating: 5, title: "No leaks in my freezer", body: "I fill them, press both zips and freeze them flat. Not one has leaked in a month.", date: "2026-12-01", photos: ["https://res.cloudinary.com/dnkfg07ov/image/upload/v1797789085/Abfae5538717a4438b6b48a1caeb02365P.jpg_960x960q75.jpg__e0e8bp.avif"] },
  { name: "Chioma N.", location: "Lagos", rating: 5, body: "The label is big enough to write the date and the amount. My nanny always knows which one to use first.", date: "2026-11-26" },
  { name: "Fatima A.", location: "Abuja", rating: 5, title: "Bought the pack of three", body: "I pump at work every day, so one box goes fast. The pack of three lasts me over a month and saves money.", date: "2026-11-22" },
  { name: "Toyin R.", location: "Lagos", rating: 4, body: "Strong bags, they stand up while I pour. I wish the pen was a marker, it fades a bit in the freezer.", date: "2026-11-18" },
  { name: "Ada O.", location: "Enugu", rating: 5, body: "Came with my pump order, everything packed in one box and picked up at the park in Enugu.", date: "2026-11-14" },
  { name: "Sekinat B.", location: "Ilorin", rating: 5, body: "Pours into the bottle without spilling. I used to lose milk with the cheap ones.", date: "2026-11-10" },
  { name: "Precious E.", location: "Warri", rating: 5, title: "Freezer looks organised now", body: "I lay them flat, then stand them in a box like files. My husband says the freezer has never looked this neat.", date: "2026-11-06" },
  { name: "Nkechi U.", location: "Owerri", rating: 4, body: "Good bags. Fill to 200 ml, not to the top, because milk expands when it freezes.", date: "2026-11-02" },
  { name: "Mercy J.", location: "Kaduna", rating: 5, body: "Ordered twice now. They always arrive sealed in the box.", date: "2026-10-29" },
  { name: "Lola D.", location: "Lagos", rating: 5, body: "I like that they come sterilised. One less thing to worry about at 2am.", date: "2026-10-25" },
  { name: "Habiba S.", location: "Kano", rating: 5, body: "Thick and strong. None split when I thawed them in warm water.", date: "2026-10-21" },
  { name: "Ronke P.", location: "Ibadan", rating: 5, title: "Easy reorder", body: "When I was running low I reordered on WhatsApp and paid on the secure page. Came in three days.", date: "2026-10-17" },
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

const lansinohBags: Sample[] = [
  { name: "Ifeoma C.", location: "Lagos", rating: 5, title: "Sealed Lansinoh box, as promised", body: "I was worried about fakes because I have seen copies at the market. The box came sealed with the proper print and the bags feel exactly like the ones I used with my first child abroad.", date: "2026-12-04" },
  { name: "Sadia M.", location: "Abuja", rating: 5, body: "My midwife told me to use Lansinoh bags. Glad I found them here without asking someone to bring them from the UK.", date: "2026-11-30" },
  { name: "Yemisi O.", location: "Ibadan", rating: 5, title: "They really freeze flat", body: "I lay them flat in the freezer and stand them up like files. My freezer has space for food again.", date: "2026-11-26" },
  { name: "Nneka A.", location: "Enugu", rating: 4, body: "Good bags, but 180 ml is small for me on a good morning. I sometimes use two bags for one session.", date: "2026-11-22" },
  { name: "Hadiza B.", location: "Kano", rating: 5, body: "The pour spout is the best part. No spilling when I fill the bottle for the nanny.", date: "2026-11-18" },
  { name: "Bolanle T.", location: "Abeokuta", rating: 5, title: "Bought two boxes", body: "The 10% off on two boxes made sense since I use them every day. 100 bags lasts me a good while.", date: "2026-11-14" },
  { name: "Chinwe E.", location: "Port Harcourt", rating: 5, body: "Paid on the website and got my delivery code by email. The rider was patient while I found the code on my phone.", date: "2026-11-10" },
  { name: "Ruka S.", location: "Kaduna", rating: 5, body: "No leaks at all with both zips closed. I check every time and they stay dry.", date: "2026-11-06" },
  { name: "Omolara D.", location: "Lagos", rating: 4, title: "Pricey but worth it", body: "More expensive than other bags but I trust the name. I would buy again.", date: "2026-11-02" },
  { name: "Esther U.", location: "Uyo", rating: 5, body: "The label has space for the date, time and amount. Very helpful when you have a freezer full of milk.", date: "2026-10-29" },
  { name: "Fatima G.", location: "Ilorin", rating: 5, body: "They thaw well in warm water and do not split. Very strong bags.", date: "2026-10-25" },
  { name: "Adaeze K.", location: "Abuja", rating: 5, body: "Arrived in four days. Well packed, box not crushed.", date: "2026-10-21" },
];

const mamijoyBags: Sample[] = [
  { name: "Blessing N.", location: "Benin City", rating: 5, title: "Big bags, fair price", body: "250 ml is enough for a full morning session for me. I bought three boxes with the 10% off.", date: "2026-12-02" },
  { name: "Kafayat A.", location: "Lagos", rating: 5, body: "No leaks so far. I like that a pen comes in the box.", date: "2026-11-28" },
  { name: "Chidinma O.", location: "Owerri", rating: 4, body: "Good for the price. The seal needs a firm press, then it holds well.", date: "2026-11-24" },
  { name: "Amina Y.", location: "Kano", rating: 5, body: "I pump a lot, so I needed something I can buy often without spending too much. These do the job.", date: "2026-11-20" },
  { name: "Toyin F.", location: "Ibadan", rating: 5, title: "Arrived quickly", body: "Ordered on Monday, picked up on Wednesday. Box sealed and complete.", date: "2026-11-16" },
  { name: "Grace O.", location: "Jos", rating: 5, body: "The measuring lines are clear, so I know how much I pumped at a glance.", date: "2026-11-12" },
  { name: "Mariam L.", location: "Abuja", rating: 4, body: "Fine bags. I wish the box had more than 30 for this price, but they are strong.", date: "2026-11-08" },
  { name: "Joy A.", location: "Port Harcourt", rating: 5, body: "I was nervous to pay first but the receipt and code came straight away. Everything went as they said.", date: "2026-11-04" },
  { name: "Halima U.", location: "Sokoto", rating: 5, body: "Freezes well and thaws without splitting.", date: "2026-10-31" },
  { name: "Ngozi P.", location: "Onitsha", rating: 5, body: "Second order already. Quick reply on WhatsApp when I asked about delivery to Onitsha.", date: "2026-10-27" },
  { name: "Ronke B.", location: "Lagos", rating: 5, body: "Thick enough that I do not worry about leaks in the freezer.", date: "2026-10-23" },
  { name: "Zainab T.", location: "Kaduna", rating: 4, body: "Good bags. Leave space at the top because milk grows when it freezes.", date: "2026-10-19" },
];

export const sampleReviews: Record<string, Review[]> = Object.fromEntries(
  Object.entries({ "cherry-shoulder-bag": bag, "dr-isla-wearable-breast-pump": pump, "dr-isla-milk-storage-bags": milkBags, "lansinoh-milk-storage-bags": lansinohBags, "mamijoy-milk-storage-bags": mamijoyBags, "lug-sole-mules": mules, "glow-table-lamp": lamp })
    .map(([id, list]) => [id, list.map((review) => ({ ...review, sample: true }))]),
);
