/* data/items.js
 *
 * Every product name, price, size, measurement, condition note, owner story and timeline in this
 * file is illustrative content written for a student campaign concept. None of it describes a real
 * listing, a real customer or a verified store practice. Replace all of it with real, authorised
 * content before the site is used outside the classroom.
 *
 * Photographs are AI-generated stand-ins for the group's own shoot, not real listings. Each piece has a main photograph, three styling photographs (one for each way of wearing it) and two detail photographs (a condition close-up and the size label). The user approved the stand-ins on 2026-12-09, and each one was generated from the piece's own main photograph so that the garment stays the same. The group's own photographs replace them file for file, under the same names; the shoot list is in ASSETS.md.
 */
/* Which part of the main photograph to keep.
 *
 * `focus` is a number from 0 (the top) to 100 (the bottom). A phone browser is too short to show a whole 3:4
 * photograph on Swipe, Stories and Reveal, so the top and the bottom are cut off; `focus` picks what stays. Choose it
 * so that no phone size cuts through the face. It has no effect on computers. Check it again when a photograph is replaced.
 */
/* Optional styling photographs.
 *
 * Each way may carry `image`, a path to a photograph of that way of wearing the piece. Reveal shows it
 * beside the styling notes; when `image` is empty the notes stand on their own.
 * File names follow `assets/img/item-<item id>-<work|weekend|everyday>.jpg` (for example item-blazer-work.jpg),
 * the same rule as ASSETS.md and README.md; the shoot list is in ASSETS.md.
 *
 * Optional detail photographs.
 *
 * Each piece has `gallery`, a list of close-up photographs of the piece itself, each one written as
 *   { src: "assets/img/item-blazer-detail-1.jpg", alt: "Close-up of the left cuff.", caption: "The left cuff." }
 * `src` is the file, `alt` describes what the photograph shows, `caption` is the line printed under it.
 * Every photograph here must show this piece: the group's own shot or, until then, an AI stand-in generated from this piece's main photograph. Never fill it with the piece's own main photograph or another piece's picture. With nothing to show, the detail leaves out "More photos" altogether. */
(function () {
  "use strict";

  var ITEMS = [
    {
      id: "blazer",
      name: "Oat Linen Blazer",
      occasion: "Work",
      image: "assets/img/item-blazer.jpg",
      alt: "A woman walks through a sunlit office lobby in an oat linen blazer, white t-shirt and charcoal trousers, carrying a brown leather tote.",
      focus: 34,
      price: 48,
      size: "UK 10",
      fit: "Relaxed through the body; takes a knit underneath.",
      fabric: "55% linen, 45% cotton",
      measurements: [
        { label: "Chest", value: "98 cm" },
        { label: "Shoulder", value: "41 cm" },
        { label: "Sleeve", value: "60 cm" },
        { label: "Length", value: "71 cm" }
      ],
      condition: "Very good",
      conditionNote: "Soft creasing at the elbows and a faint mark on the left cuff.",
      gallery: [
        { src: "assets/img/item-blazer-detail-1.jpg", alt: "Close-up of the left cuff of the oat linen blazer, with a faint pale mark on the linen.", caption: "The faint mark on the left cuff." },
        { src: "assets/img/item-blazer-detail-2.jpg", alt: "The size label inside the back neck of the blazer, reading UK 10.", caption: "The size label: UK 10." }
      ],
      ways: [
        {
          key: "work",
          label: "Work",
          title: "Over a white tee, with tailored trousers",
          image: "assets/img/item-blazer-work.jpg",
          note: "Linen reads relaxed, so keep everything else sharp: a tucked tee, pressed trousers, leather loafers.",
          pair: ["wide-trousers"]
        },
        {
          key: "weekend",
          label: "Weekend",
          title: "With a pleated skirt and flat sandals",
          image: "assets/img/item-blazer-weekend.jpg",
          note: "Push the sleeves up and wear it like a cardigan. The contrast with a soft skirt is the whole point.",
          pair: ["pleated-skirt"]
        },
        {
          key: "everyday",
          label: "Everyday",
          title: "Buttoned up, as a top",
          image: "assets/img/item-blazer-everyday.jpg",
          note: "Belt it over wide-leg trousers and skip the layer underneath. It works as a shirt on days when the air-conditioning is on full.",
          pair: ["wide-trousers", "cardigan"]
        }
      ],
      story: {
        owner: "Mei Ling",
        role: "architect, Queenstown",
        quote: "I wore it to every client presentation for two years. It still looks like the first day.",
        body: [
          "Mei Ling bought this blazer in the spring of 2023, when her practice moved into a shophouse office and the dress code loosened. It became the piece she reached for whenever a meeting mattered.",
          "She had it cleaned twice a year and kept it on a wide wooden hanger. When she moved house this year she let it go rather than pack it. The elbows have softened, which she says is the part she likes best."
        ],
        timeline: [
          { label: "Bought", when: "March 2023", text: "Picked up from a small boutique on a work trip." },
          { label: "Worn to work", when: "2023 to 2025", text: "Two years of client presentations, site visits and one very long tender." },
          { label: "Sold to the store", when: "August 2026", text: "Handed in when she moved house and cut her wardrobe in half." },
          { label: "Waiting for its next wear", when: "Now", text: "On the rail, tagged UK 10, ready for a Monday." }
        ]
      }
    },
    {
      id: "slip-dress",
      name: "Forest Silk Slip Dress",
      occasion: "Weekend",
      image: "assets/img/item-slip-dress.jpg",
      alt: "A woman in a forest-green silk slip dress with a cream cardigan over her shoulders stands on a shophouse terrace under string lights.",
      focus: 56,
      price: 42,
      size: "UK 8",
      fit: "Bias cut, skims the body. Straps adjust with a slider.",
      fabric: "100% silk",
      measurements: [
        { label: "Bust", value: "88 cm" },
        { label: "Waist", value: "76 cm" },
        { label: "Hip", value: "96 cm" },
        { label: "Length", value: "118 cm" }
      ],
      condition: "Excellent",
      conditionNote: "The bias has kept its shape. A few fine pulls near the hem.",
      gallery: [
        { src: "assets/img/item-slip-dress-detail-1.jpg", alt: "Close-up of the hem of the forest-green silk slip dress, with a few fine pulls in the silk.", caption: "Fine pulls near the hem." },
        { src: "assets/img/item-slip-dress-detail-2.jpg", alt: "The size label inside the back of the slip dress, reading UK 8.", caption: "The size label: UK 8." }
      ],
      ways: [
        {
          key: "work",
          label: "Work",
          title: "Under a blazer, with loafers",
          image: "assets/img/item-slip-dress-work.jpg",
          note: "A blazer turns a slip dress into office wear. Keep the hem below the knee and the neckline where the lapels sit.",
          pair: ["blazer"]
        },
        {
          key: "weekend",
          label: "Weekend",
          title: "Cardigan over the shoulders",
          image: "assets/img/item-slip-dress-weekend.jpg",
          note: "For dinner outdoors, drape the cardigan rather than wear it. It keeps the silk moving and covers your shoulders when the breeze picks up.",
          pair: ["cardigan"]
        },
        {
          key: "everyday",
          label: "Everyday",
          title: "Over a white tee, with flat sandals",
          image: "assets/img/item-slip-dress-everyday.jpg",
          note: "A t-shirt underneath is the easiest way to wear silk on a Tuesday. Add a denim jacket if the afternoon turns windy.",
          pair: ["denim-jacket"]
        }
      ],
      story: {
        owner: "Priya",
        role: "marketing manager, Tampines",
        quote: "It's the only dress I've owned that works for a client dinner and a wedding.",
        body: [
          "Priya bought the dress for a friend's wedding and wore it, with a cardigan over her shoulders, to dinner the week after. The bias cut skims rather than clings, which is why it stayed in rotation.",
          "She kept it in a garment bag and washed it by hand. After three years she passed it on, hoping it would go somewhere with more dinners than hers."
        ],
        timeline: [
          { label: "Bought", when: "June 2023", text: "For a wedding at Chijmes, bought two weeks early and worn three times before the day." },
          { label: "Worn to work", when: "2024", text: "Layered over a white tee for client dinners, and to two weddings after." },
          { label: "Sold to the store", when: "September 2026", text: "Handed in during a wardrobe clear-out." },
          { label: "Waiting for its next wear", when: "Now", text: "On the rail, tagged UK 8, waiting for an invitation." }
        ]
      }
    },
    {
      id: "pleated-skirt",
      name: "Clay Pleated Midi Skirt",
      occasion: "Everyday",
      image: "assets/img/item-pleated-skirt.jpg",
      alt: "A woman sits at a marble kopitiam table with a cup of kopi, wearing a clay pleated midi skirt and a white linen shirt.",
      focus: 58,
      price: 36,
      size: "UK 12",
      fit: "Sits at the waist. The pleats open up when you walk.",
      fabric: "100% polyester crepe",
      measurements: [
        { label: "Waist", value: "74 cm" },
        { label: "Hip", value: "100 cm" },
        { label: "Length", value: "78 cm" }
      ],
      condition: "Very good",
      conditionNote: "The pleats are crisp. There is a little wear at the waistband.",
      gallery: [
        { src: "assets/img/item-pleated-skirt-detail-1.jpg", alt: "Close-up of the waistband of the clay pleated skirt, with light wear along its edge and the pleats below.", caption: "A little wear at the waistband." },
        { src: "assets/img/item-pleated-skirt-detail-2.jpg", alt: "The size label inside the waistband of the pleated skirt, reading UK 12.", caption: "The size label: UK 12." }
      ],
      ways: [
        {
          key: "work",
          label: "Work",
          title: "With a silk blouse and low heels",
          image: "assets/img/item-pleated-skirt-work.jpg",
          note: "The blouse tucks in cleanly, so the waistband does the work. Keep the shoes low and the bag structured.",
          pair: ["silk-blouse"]
        },
        {
          key: "weekend",
          label: "Weekend",
          title: "With a cardigan and sneakers",
          image: "assets/img/item-pleated-skirt-weekend.jpg",
          note: "A soft knit over the waistband makes the skirt feel like weekend wear without losing the pleats.",
          pair: ["cardigan"]
        },
        {
          key: "everyday",
          label: "Everyday",
          title: "With a denim jacket and a tee",
          image: "assets/img/item-pleated-skirt-everyday.jpg",
          note: "For the school run or the market, throw the jacket on and let the skirt move. Crepe doesn't mind a fold.",
          pair: ["denim-jacket"]
        }
      ],
      story: {
        owner: "Nurul",
        role: "teacher, Woodlands",
        quote: "The pleats still fall exactly the way they did. I just don't need three of them.",
        body: [
          "Nurul wears skirts to school because they are easier than trousers on a bus. This one survived three years of staff rooms, rainy mornings and the occasional paint spill.",
          "She had two others in the same shade and decided one was enough. The waistband shows a little wear; the pleats, she insists, are as crisp as the day she bought it."
        ],
        timeline: [
          { label: "Bought", when: "January 2023", text: "A sale purchase that became the most-worn thing in her wardrobe." },
          { label: "Worn to work", when: "2023 to 2025", text: "Three years of school days, parent evenings and one trip to the museum with her class." },
          { label: "Sold to the store", when: "July 2026", text: "Handed in when she cut back to one skirt in this shade." },
          { label: "Waiting for its next wear", when: "Now", text: "On the rail, tagged UK 12, ready for a busy week." }
        ]
      }
    },
    {
      id: "cardigan",
      name: "Cream Cashmere Cardigan",
      occasion: "Everyday",
      image: "assets/img/item-cardigan.jpg",
      alt: "A woman stands in a corridor beside potted plants, wearing a cream cashmere cardigan, white tank top and light blue jeans.",
      focus: 3,
      price: 55,
      size: "UK 10",
      fit: "Slightly cropped. The buttons are small and close together.",
      fabric: "100% cashmere",
      measurements: [
        { label: "Chest", value: "100 cm" },
        { label: "Sleeve", value: "58 cm" },
        { label: "Length", value: "58 cm" }
      ],
      condition: "Good",
      conditionNote: "Light pilling at the cuffs. One replacement button sits a shade darker.",
      gallery: [
        { src: "assets/img/item-cardigan-detail-1.jpg", alt: "Close-up of the cardigan's button band, where one replacement button is a shade darker than the others.", caption: "The replacement button, a shade darker." },
        { src: "assets/img/item-cardigan-detail-2.jpg", alt: "The size label inside the back neck of the cardigan, reading UK 10.", caption: "The size label: UK 10." }
      ],
      ways: [
        {
          key: "work",
          label: "Work",
          title: "Over a dress, at your desk",
          image: "assets/img/item-cardigan-work.jpg",
          note: "Air-conditioning is the reason this exists. Keep it on the chair back and put it on when the meeting starts.",
          pair: ["slip-dress"]
        },
        {
          key: "weekend",
          label: "Weekend",
          title: "With a pleated skirt",
          image: "assets/img/item-cardigan-weekend.jpg",
          note: "Leave it half-buttoned so the knit sits high on the waist. It reads like a set, even when the two pieces met on the rail.",
          pair: ["pleated-skirt"]
        },
        {
          key: "everyday",
          label: "Everyday",
          title: "With jeans and a tank",
          image: "assets/img/item-cardigan-everyday.jpg",
          note: "The simplest version. Roll the cuffs once and let the cream do the work against blue denim.",
          pair: ["denim-jacket"]
        }
      ],
      story: {
        owner: "Hui Min",
        role: "cabin crew, Bishan",
        quote: "Cashmere this soft doesn't happen twice in a decade. I hope someone notices.",
        body: [
          "Hui Min kept this cardigan in her crew bag for the cabin air-conditioning. It went over a dress on a night flight and over pyjamas at home.",
          "It has light pilling at the cuffs and one replacement button that sits a shade darker. She had it for six years and says it owes her nothing."
        ],
        timeline: [
          { label: "Bought", when: "November 2020", text: "A birthday present to herself, chosen for the weight of the knit." },
          { label: "Worn to work", when: "2020 to 2025", text: "Five years in a crew bag and in every airport lounge." },
          { label: "Sold to the store", when: "October 2026", text: "Handed in when she moved to a smaller flat." },
          { label: "Waiting for its next wear", when: "Now", text: "On the rail, tagged UK 10, waiting for a cold office." }
        ]
      }
    },
    {
      id: "denim-jacket",
      name: "Vintage Denim Jacket",
      occasion: "Weekend",
      image: "assets/img/item-denim-jacket.jpg",
      alt: "A woman walks along a sandy shoreline in a vintage denim jacket, white t-shirt and cream midi skirt, carrying a woven bag.",
      focus: 22,
      price: 38,
      size: "UK 12",
      fit: "Boxy and cropped. The shoulders are straight.",
      fabric: "100% cotton denim",
      measurements: [
        { label: "Chest", value: "106 cm" },
        { label: "Sleeve", value: "61 cm" },
        { label: "Length", value: "60 cm" }
      ],
      condition: "Good",
      conditionNote: "Fading at the seams and a softened collar. All the buttons are there.",
      gallery: [
        { src: "assets/img/item-denim-jacket-detail-1.jpg", alt: "Close-up of the denim jacket's collar and shoulder seam, faded to a paler blue.", caption: "Faded seams and a softened collar." },
        { src: "assets/img/item-denim-jacket-detail-2.jpg", alt: "The size label inside the back neck of the denim jacket, reading UK 12.", caption: "The size label: UK 12." }
      ],
      ways: [
        {
          key: "work",
          label: "Work",
          title: "Over a white tee, with wide-leg trousers",
          image: "assets/img/item-denim-jacket-work.jpg",
          note: "For the days with no dress code. The trousers keep it tailored; the jacket keeps it from looking like a uniform.",
          pair: ["wide-trousers"]
        },
        {
          key: "weekend",
          label: "Weekend",
          title: "With a midi skirt and sandals",
          image: "assets/img/item-denim-jacket-weekend.jpg",
          note: "Denim and a soft skirt is a pairing that never dates. Push the sleeves up to show the fade at the cuffs.",
          pair: ["pleated-skirt"]
        },
        {
          key: "everyday",
          label: "Everyday",
          title: "Over a slip dress",
          image: "assets/img/item-denim-jacket-everyday.jpg",
          note: "The boxy cut sits away from the body, so it works over something fluid. Add sandals and a tote.",
          pair: ["slip-dress"]
        }
      ],
      story: {
        owner: "Rachel",
        role: "florist, River Valley",
        quote: "It's older than my career and it has better stories.",
        body: [
          "Rachel found the jacket at a flea market in 2019 and wore it to the shop, on holidays and on every flight. The collar has softened and the seams have faded to a pale blue.",
          "She closed her flower shop this year to take a desk job, and the jacket was the piece she was most reluctant to part with. She still checks the site to see whether it has sold."
        ],
        timeline: [
          { label: "Bought", when: "May 2019", text: "Found at a flea market, tried on over what she was wearing." },
          { label: "Worn to work", when: "2019 to 2025", text: "Every early start at the flower market, plus a few weddings she would rather not discuss." },
          { label: "Sold to the store", when: "June 2026", text: "Handed in when she closed the shop and took a desk job." },
          { label: "Waiting for its next wear", when: "Now", text: "On the rail, tagged UK 12, ready for a weekend." }
        ]
      }
    },
    {
      id: "wide-trousers",
      name: "Ivory Wide-Leg Trousers",
      occasion: "Work",
      image: "assets/img/item-wide-trousers.jpg",
      alt: "A woman stands in a bright office pantry holding a coffee cup, wearing ivory wide-leg trousers, a black knit top and a thin belt.",
      focus: 20,
      price: 40,
      size: "UK 10",
      fit: "High-waisted with a full leg. Hems are finished, not cuffed.",
      fabric: "68% polyester, 29% viscose, 3% elastane",
      measurements: [
        { label: "Waist", value: "76 cm" },
        { label: "Hip", value: "100 cm" },
        { label: "Inseam", value: "76 cm" },
        { label: "Length", value: "104 cm" }
      ],
      condition: "Excellent",
      conditionNote: "The crease is clean and the hem is intact.",
      gallery: [
        { src: "assets/img/item-wide-trousers-detail-1.jpg", alt: "Close-up of the lower leg of the ivory trousers, with a pressed crease and a clean hem.", caption: "The pressed crease and the hem." },
        { src: "assets/img/item-wide-trousers-detail-2.jpg", alt: "The size label inside the waistband of the ivory trousers, reading UK 10.", caption: "The size label: UK 10." }
      ],
      ways: [
        {
          key: "work",
          label: "Work",
          title: "With a black knit and a belt",
          image: "assets/img/item-wide-trousers-work.jpg",
          note: "The full leg does the talking, so keep the top close-fitting and the belt thin. Ivory is fine in an office when the rest is dark.",
          pair: ["blazer"]
        },
        {
          key: "weekend",
          label: "Weekend",
          title: "With a silk blouse, sleeves rolled",
          image: "assets/img/item-wide-trousers-weekend.jpg",
          note: "Tuck the blouse in loosely and roll the sleeves. The drape of both pieces is what makes it feel like a weekend.",
          pair: ["silk-blouse"]
        },
        {
          key: "everyday",
          label: "Everyday",
          title: "With a cardigan and sneakers",
          image: "assets/img/item-wide-trousers-everyday.jpg",
          note: "A cardigan and white sneakers make the trousers casual without making them sloppy. Add a tote.",
          pair: ["cardigan"]
        }
      ],
      story: {
        owner: "Cheryl",
        role: "tour guide, Toa Payoh",
        quote: "I can sit through a nine-hour flight in these. That is the whole review.",
        body: [
          "Cheryl bought the trousers for a week of walking tours and wore them three days a week afterwards. The wide leg keeps them cool on the MRT and they do not crease in a seat.",
          "She sold them when she moved to a desk at the agency and realised she only wore them on tour. The crease is still clean and the hem is intact."
        ],
        timeline: [
          { label: "Bought", when: "August 2024", text: "Bought for a week of walking tours, worn on the flight there and back." },
          { label: "Worn to work", when: "2024 to 2026", text: "Two years of walking tours, group dinners and one very long monsoon week." },
          { label: "Sold to the store", when: "September 2026", text: "Handed in after a year behind a desk at the agency." },
          { label: "Waiting for its next wear", when: "Now", text: "On the rail, tagged UK 10, ready for a nine-hour flight." }
        ]
      }
    },
    {
      id: "trench",
      name: "Camel Trench Coat",
      occasion: "Work",
      image: "assets/img/item-trench.jpg",
      alt: "A woman walks along a wet shophouse street in a belted camel trench coat over a cream turtleneck, carrying a beige tote.",
      focus: 18,
      price: 68,
      size: "UK 12",
      fit: "Long and straight. The belt cinches it or ties behind.",
      fabric: "65% cotton, 35% polyester gabardine",
      measurements: [
        { label: "Chest", value: "108 cm" },
        { label: "Shoulder", value: "44 cm" },
        { label: "Sleeve", value: "61 cm" },
        { label: "Length", value: "112 cm" }
      ],
      condition: "Very good",
      conditionNote: "Light wear at the collar and cuffs. The belt is present; the buckle is slightly tarnished.",
      gallery: [
        { src: "assets/img/item-trench-detail-1.jpg", alt: "Close-up of the trench coat's belt and its slightly tarnished metal buckle, with the cuff beside it.", caption: "The buckle, slightly tarnished." },
        { src: "assets/img/item-trench-detail-2.jpg", alt: "The size label inside the back neck of the trench coat, reading UK 12.", caption: "The size label: UK 12." }
      ],
      ways: [
        {
          key: "work",
          label: "Work",
          title: "Over a turtleneck and trousers",
          image: "assets/img/item-trench-work.jpg",
          note: "Belted, with the collar turned up. It is the coat that makes a plain outfit look considered.",
          pair: ["wide-trousers"]
        },
        {
          key: "weekend",
          label: "Weekend",
          title: "Open, over a denim jacket",
          image: "assets/img/item-trench-weekend.jpg",
          note: "Wear it open with a jacket underneath and the trench becomes a shell rather than a coat. Good for rain that stops and starts.",
          pair: ["denim-jacket"]
        },
        {
          key: "everyday",
          label: "Everyday",
          title: "Over a pleated skirt",
          image: "assets/img/item-trench-everyday.jpg",
          note: "Unbelted, so the coat falls straight over the pleats. Flat shoes keep the length from overwhelming you.",
          pair: ["pleated-skirt"]
        }
      ],
      story: {
        owner: "Farah",
        role: "nurse, Novena",
        quote: "It has seen two monsoons, one promotion and a lot of night shifts. It deserves a day job.",
        body: [
          "Farah wore the coat over scrubs on the walk home and over a turtleneck to every meeting in between. The gabardine has held its shape through two monsoons of rain.",
          "A move to a smaller flat meant a smaller wardrobe. She handed it in with the belt still attached and the collar slightly worn."
        ],
        timeline: [
          { label: "Bought", when: "October 2022", text: "Bought before her first night-shift posting, for the walk home at four in the morning and the ward's air-conditioning." },
          { label: "Worn to work", when: "2022 to 2026", text: "Four years of ward rounds, night shifts and the walk home in the rain." },
          { label: "Sold to the store", when: "August 2026", text: "Handed in after a move to a smaller flat." },
          { label: "Waiting for its next wear", when: "Now", text: "On the rail, tagged UK 12, ready for a wet morning." }
        ]
      }
    },
    {
      id: "silk-blouse",
      name: "Dusty Rose Silk Blouse",
      occasion: "Weekend",
      image: "assets/img/item-silk-blouse.jpg",
      alt: "A woman sits at a cafe window table in a dusty-rose silk wrap blouse and cream trousers, with a cup of coffee beside her.",
      focus: 40,
      price: 34,
      size: "UK 8",
      fit: "Wrap front, so it adjusts at the waist.",
      fabric: "100% silk",
      measurements: [
        { label: "Chest", value: "92 cm" },
        { label: "Sleeve", value: "57 cm" },
        { label: "Length", value: "62 cm" }
      ],
      condition: "Very good",
      conditionNote: "One small pull near the collar. The buttons are original.",
      gallery: [
        { src: "assets/img/item-silk-blouse-detail-1.jpg", alt: "Close-up of the collar of the dusty-rose silk blouse, with one small pull in the silk.", caption: "The small pull near the collar." },
        { src: "assets/img/item-silk-blouse-detail-2.jpg", alt: "The size label inside the back neck of the silk blouse, reading UK 8.", caption: "The size label: UK 8." }
      ],
      ways: [
        {
          key: "work",
          label: "Work",
          title: "Tucked into wide-leg trousers",
          image: "assets/img/item-silk-blouse-work.jpg",
          note: "The wrap front gives a clean line at the waist, which is what keeps silk looking deliberate rather than soft.",
          pair: ["wide-trousers"]
        },
        {
          key: "weekend",
          label: "Weekend",
          title: "With a pleated skirt",
          image: "assets/img/item-silk-blouse-weekend.jpg",
          note: "Two fluid pieces together. Keep the colours close and let the texture do the work.",
          pair: ["pleated-skirt"]
        },
        {
          key: "everyday",
          label: "Everyday",
          title: "Under a blazer, with jeans",
          image: "assets/img/item-silk-blouse-everyday.jpg",
          note: "A blazer takes the sheen down a notch, so the blouse works for a weekday lunch without looking dressed up.",
          pair: ["blazer"]
        }
      ],
      story: {
        owner: "Siew Hoon",
        role: "editor, Katong",
        quote: "Silk this weight is hard to find now. I've worn it so it knows where it's going.",
        body: [
          "Siew Hoon wore the blouse to press days, to dinner and, once, to a job interview. The wrap front means it fits a little differently every time, which she liked.",
          "There is one small pull near the collar that she never had mended. The buttons are original and the colour has not shifted."
        ],
        timeline: [
          { label: "Bought", when: "February 2023", text: "Bought for a press day, kept because it packed into nothing." },
          { label: "Worn to work", when: "2023 to 2025", text: "Press days, launches and one interview she got." },
          { label: "Sold to the store", when: "July 2026", text: "Handed in when she moved her wardrobe to a smaller room." },
          { label: "Waiting for its next wear", when: "Now", text: "On the rail, tagged UK 8, waiting for a good table." }
        ]
      }
    }
  ];

  /* The poster challenge: two near-identical looks, one of them pre-loved. */
  var LOOKS = {
    a: {
      label: "Look A",
      image: "assets/img/look-a.jpg",
      alt: "A woman stands on a shophouse street with green shutters, wearing a camel blazer, white t-shirt, blue jeans and white sneakers.",
      preloved: false
    },
    b: {
      label: "Look B",
      image: "assets/img/look-b.jpg",
      alt: "A woman stands on the same shophouse street, wearing a camel blazer, white t-shirt, blue jeans and white sneakers.",
      preloved: true,
      /* Sample tag for the answer. The blazer in Look B is not one of the eight pieces on the rail, so these
         values are illustrative only; replace them with the real piece once the poster shoot is done. */
      name: "Camel Wool Blazer",
      size: "UK 10",
      condition: "Very good",
      price: 52
    }
  };

  window.ITEMS = ITEMS;
  window.LOOKS = LOOKS;

  window.itemById = function (id) {
    for (var i = 0; i < ITEMS.length; i++) {
      if (ITEMS[i].id === id) return ITEMS[i];
    }
    return null;
  };
})();
