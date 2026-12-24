import type { WeddingData } from "@/types/wedding";

/**
 * Every piece of copy, name and image on the site comes from this file.
 * To personalise the invitation, edit here only - no component hardcodes wedding content.
 *
 * ---------------------------------------------------------------------------
 * SOURCE
 * ---------------------------------------------------------------------------
 * All names, dates, times and places are taken from the printed card, whose
 * photographs are in `public/images/cards/`.
 *
 * ---------------------------------------------------------------------------
 * PHOTOGRAPHS
 * ---------------------------------------------------------------------------
 * Photographs live in `public/images/` and are referenced through `photo()`:
 *   couple/      - the couple's real photographs (banner, couple and gallery);
 *                  web/1-6.jpg are 3:4 copies of 1-6.jpeg made by `npm run photos`;
 *                  groom*.jpg / bride*.jpg are solo crops of the chocolate-basket photo
 *   ceremonies/  - one real photograph per ceremony card (`events`), free stock
 *                  photos from Pexels (pexels.com/license: free to use, no credit
 *                  required), cropped to 4:3. Pexels photo ids: ganesh-sthapana
 *                  39646234, sakdi-rakhi 30706027, chaak 12214941, bhaat 40447568,
 *                  sangeet 35328204, tilak 37348779, shubh-vivah 28210860.
 *
 * The hidden sections (story, family, venues) have no photographs of their
 * own yet; they use the couple's photos or the floral placeholder.
 *
 * ---------------------------------------------------------------------------
 * FOCUS POINTS
 * ---------------------------------------------------------------------------
 * Both couple photographs are tall (3:4), and the layout crops photos into
 * wide banners, circles and cards. `focus` is a CSS `object-position` deciding
 * which slice of a tall frame survives that crop - it keeps faces inside the
 * visible band. Omitting it falls back to a plain centre crop.
 *
 * If an image ever fails to load, `WeddingImage` swaps in a local floral
 * placeholder, so the layout never breaks.
 */

/** A photograph from `public/images/`. */
const photo = (name: string) => `/images/${name}`;

/** Used wherever no real photograph exists yet. */
const PLACEHOLDER = photo("placeholder.svg");

// Every ceremony is held at the same venue.
const VENUE_NAME = "Shri Agrasen Bhavan";
const VENUE_ADDRESS = "Kohka, Tilda Newra, Dist. Raipur, Chhattisgarh";
const VENUE_MAP_QUERY = "Agrasen Bhavan, Kohka, Tilda Newra, Raipur, Chhattisgarh";

export const weddingData: WeddingData = {
  hashtag: "#PawanWedsShivani",
  dateRange: "19 January 2027",
  // The Shubh Vivah (Panigrahan), 5:00 PM.
  countdownTarget: "2027-01-19T17:00:00+05:30",

  invitationMessage:
    // `\n` splits it over two lines on the invitation card.
    "invite you and your family to their son's wedding\nYou all are cordially invited",
  finalInvitationMessage:
    "Bound by the thread of trust and affection, Pawan and Shivani begin their new life together. We warmly invite you and your family to bless them.",

  groom: {
    name: "Pawan Sharma",
    shortName: "Pawan",
    title: "The Groom",
    father: "Gopal Chand Sharma",
    mother: "Usha Sharma",
    // "स्व." on the printed card is rendered as "Late".
    grandparents: "Late Shri Awadhbihari Ji & Late Smt. Dulari Devi Sharma",
    address: "Parshuram Chowk, Bazar Para, Newra-Tilda, Dist. Raipur, Chhattisgarh – 493114",
    bio: "Pawan, the only son of the Sharma family of Tilda Newra, is the pride of his parents and the whole world of his two sisters.",
    // Solo crops of the chocolate-basket photo: a square headshot for the round
    // portrait, and a 3:4 portrait for the large frame of his collage.
    image: photo("couple/groom-portrait.jpg"),
    alt: "Portrait of Pawan Sharma in a white shirt with a red tilak",
    focus: "50% 50%",
    gallery: [
      {
        src: photo("couple/groom.jpg"),
        alt: "Pawan Sharma in a white shirt, smiling",
        caption: "The Groom",
        focus: "50% 30%",
      },
      {
        src: photo("couple/web/1.jpg"),
        alt: "Black-and-white portrait of Pawan smiling down as he holds Shivani's hand",
        caption: "Hand in Hand",
        focus: "40% 30%",
      },
      {
        src: photo("couple/web/3.jpg"),
        alt: "Pawan and Shivani seated together on a sofa",
        caption: "Side by Side",
        focus: "57% 30%",
      },
      {
        src: photo("couple/web/6.jpg"),
        alt: "Pawan handing Shivani a bouquet of red roses",
        caption: "Roses & Promises",
        focus: "60% 30%",
      },
    ],
  },

  bride: {
    name: "Shivani Purohit",
    shortName: "Shivani",
    title: "The Bride",
    father: "Santosh Ji Purohit",
    mother: "Seema Purohit",
    grandparents: "Late Shri Rameshwar Lal Ji & Late Smt. Ayodhya Devi Purohit",
    address: "Shankar Ward, Bhatapara, Chhattisgarh",
    bio: "Shivani, daughter of the Purohit family of Bhatapara, brings her warm smile and gentle grace into the Sharma home.",
    // Solo crops of the same photo, like the groom's.
    image: photo("couple/bride-portrait.jpg"),
    alt: "Portrait of Shivani Purohit in a blue saree with her dupatta over her head",
    focus: "50% 50%",
    gallery: [
      {
        src: photo("couple/bride.jpg"),
        alt: "Shivani Purohit in a blue saree, smiling",
        caption: "The Bride",
        focus: "50% 35%",
      },
      {
        src: photo("couple/web/2.jpg"),
        alt: "Black-and-white portrait of Shivani smiling up at Pawan as they hold hands",
        caption: "Hand in Hand",
        focus: "70% 30%",
      },
      {
        src: photo("couple/web/4.jpg"),
        alt: "Shivani and Pawan seated together on a sofa",
        caption: "Quiet Moments",
        focus: "30% 30%",
      },
      {
        src: photo("couple/web/5.jpg"),
        alt: "Shivani in a blue saree holding a basket of chocolates with Pawan",
        caption: "Sweet Beginnings",
        focus: "25% 30%",
      },
    ],
  },

  // In the order printed on the card ("शगुन के पल"). `theme` only picks the
  // card's colour scheme from the five the design has.
  events: [
    {
      id: "ganesh-sthapana",
      name: "Ganesh Sthapana",
      date: "18 January 2027",
      start: "2027-01-18T09:00:00+05:30",
      end: "2027-01-18T10:00:00+05:30",
      time: "9:00 AM",
      venue: VENUE_NAME,
      address: VENUE_ADDRESS,
      mapQuery: VENUE_MAP_QUERY,
      description:
        "The celebrations begin by inviting Lord Ganesha, the remover of obstacles, to bless the wedding.",
      theme: "haldi",
      icon: "🪔",
      image: photo("ceremonies/ganesh-sthapana.jpg"),
      alt: "A Ganesha idol on a decorated puja altar with swastik motifs, flowers, fruit and offerings",
      focus: "50% 50%",
      calendar: true,
    },
    {
      id: "sakdi-rakhi",
      name: "Sakdi Rakhi",
      date: "18 January 2027",
      start: "2027-01-18T10:00:00+05:30",
      end: "2027-01-18T12:00:00+05:30",
      time: "10:00 AM",
      venue: VENUE_NAME,
      address: VENUE_ADDRESS,
      mapQuery: VENUE_MAP_QUERY,
      description:
        "A traditional family ritual of sacred threads, auspicious offerings and folk songs.",
      theme: "mehendi",
      icon: "🧵",
      image: photo("ceremonies/sakdi-rakhi.jpeg"),
      alt: "The bride and groom laughing as the women of the family smear turmeric on their cheeks",
      focus: "50% 50%",
      calendar: true,
    },
    {
      id: "chaak",
      name: "Chaak",
      date: "18 January 2027",
      start: "2027-01-18T15:00:00+05:30",
      end: "2027-01-18T17:00:00+05:30",
      time: "3:00 PM",
      venue: VENUE_NAME,
      address: VENUE_ADDRESS,
      mapQuery: VENUE_MAP_QUERY,
      description:
        "The women of the family worship the potter's wheel and bring home the auspicious kalash with songs.",
      theme: "haldi",
      icon: "🏺",
      image: photo("ceremonies/chak.jpeg"),
      alt: "Women in bright sarees carrying marigold-decked kalash pots topped with coconuts on their heads",
      focus: "50% 50%",
      calendar: true,
    },
    {
      id: "bhaat",
      name: "Bhaat",
      date: "18 January 2027",
      start: "2027-01-18T17:00:00+05:30",
      end: "2027-01-18T19:00:00+05:30",
      time: "5:00 PM",
      venue: VENUE_NAME,
      address: VENUE_ADDRESS,
      mapQuery: VENUE_MAP_QUERY,
      description:
        "The maternal family arrives with gifts and blessings, welcomed at the door with aarti.",
      theme: "mehendi",
      icon: "🎁",
      image: photo("ceremonies/bhaat.jpeg"),
      alt: "The maternal family in turbans presenting trays of gifts, welcomed with an aarti thali",
      focus: "50% 50%",
      calendar: true,
    },
    {
      id: "ladies-sangeet",
      name: "Ladies Sangeet",
      date: "18 January 2027",
      start: "2027-01-18T19:00:00+05:30",
      end: "2027-01-18T22:00:00+05:30",
      time: "7:00 PM",
      venue: VENUE_NAME,
      address: VENUE_ADDRESS,
      mapQuery: VENUE_MAP_QUERY,
      description:
        "An evening of music, dholak, dance and laughter with all the ladies of the family.",
      theme: "sangeet",
      icon: "🎶",
      image: photo("ceremonies/sangeet.jpeg"),
      alt: "The ladies of the family singing and clapping around a dholak at the sangeet",
      focus: "50% 50%",
      calendar: true,
    },
    {
      id: "tilak",
      name: "Tilak Samaroh",
      date: "19 January 2027",
      start: "2027-01-19T10:00:00+05:30",
      end: "2027-01-19T13:00:00+05:30",
      time: "10:00 AM",
      venue: VENUE_NAME,
      address: VENUE_ADDRESS,
      mapQuery: VENUE_MAP_QUERY,
      description:
        "The bride's family honours the groom with the sacred tilak, gifts and blessings.",
      theme: "haldi",
      icon: "🔱",
      image: photo("ceremonies/tilak.jpeg"),
      alt: "An elder applying tilak to the garlanded groom as the family looks on, surrounded by diyas and marigolds",
      focus: "50% 45%",
      calendar: true,
    },
    {
      id: "shubh-vivah",
      name: "Shubh Vivah",
      date: "19 January 2027",
      start: "2027-01-19T17:00:00+05:30",
      end: "2027-01-19T20:00:00+05:30",
      time: "5:00 PM",
      venue: VENUE_NAME,
      address: VENUE_ADDRESS,
      mapQuery: VENUE_MAP_QUERY,
      description:
        "Panigrahan: Pawan and Shivani take the sacred pheras around the holy fire.",
      theme: "barat",
      icon: "🔥",
      image: photo("ceremonies/shubh-vivah-new.jpeg"),
      alt: "The garlanded bride and groom seated by the sacred fire under a Shubh Vivah sign, surrounded by smiling family",
      focus: "50% 45%",
      calendar: true,
    },
  ],

  story: [
    {
      id: "rishta",
      title: "Two Families Meet",
      date: "2026",
      description:
        "With the blessings of the Kuldevi and our ancestors, the Sharma and Purohit families came together.",
      icon: "🏡",
      image: photo("couple/web/5.jpg"),
      alt: "Pawan and Shivani holding a basket of chocolates together",
      focus: "50% 30%",
    },
    {
      id: "roses",
      title: "Roses & Promises",
      date: "2026",
      description: "A bouquet of red roses and two smiles that said everything.",
      icon: "🌹",
      image: photo("couple/web/6.jpg"),
      alt: "Pawan handing Shivani a bouquet of red roses",
      focus: "50% 30%",
    },
    {
      id: "wedding",
      title: "The Wedding Day",
      date: "19 January 2027",
      description:
        "Bound by trust and affection, they set out on a new life together. And you are invited.",
      icon: "🪔",
    },
  ],

  groomFamily: {
    title: "Groom's Family",
    subtitle: "The Sharma family of Tilda Newra welcomes you with folded hands",
    parents: [
      {
        name: "Gopal Chand Sharma",
        role: "Father of the Groom",
        image: PLACEHOLDER,
        alt: "Portrait of Gopal Chand Sharma, father of the groom",
      },
      {
        name: "Usha Sharma",
        role: "Mother of the Groom",
        image: PLACEHOLDER,
        alt: "Portrait of Usha Sharma, mother of the groom",
      },
    ],
    members: [
      {
        name: "Nisha & Lalit Kumar",
        role: "Sister & Brother-in-law",
        image: PLACEHOLDER,
        alt: "Portrait of Nisha and Lalit Kumar",
      },
      {
        name: "Yogeshwari & Manoj Kumar",
        role: "Sister & Brother-in-law",
        image: PLACEHOLDER,
        alt: "Portrait of Yogeshwari and Manoj Kumar",
      },
      {
        name: "Manju Ji",
        role: "Bua",
        image: PLACEHOLDER,
        alt: "Portrait of Manju Ji, bua of the groom",
      },
      {
        name: "Pushpa & Prahlad Bajari",
        role: "Mami & Mama",
        image: PLACEHOLDER,
        alt: "Portrait of Pushpa and Prahlad Bajari",
      },
      {
        name: "Pinki & Omprakash Bajari",
        role: "Mami & Mama",
        image: PLACEHOLDER,
        alt: "Portrait of Pinki and Omprakash Bajari",
      },
      {
        name: "Radhika & Krishna Bajari",
        role: "Mami & Mama",
        image: PLACEHOLDER,
        alt: "Portrait of Radhika and Krishna Bajari",
      },
    ],
  },

  brideFamily: {
    title: "Bride's Family",
    subtitle: "The Purohit family of Bhatapara awaits you with open hearts",
    parents: [
      {
        name: "Santosh Ji Purohit",
        role: "Father of the Bride",
        image: PLACEHOLDER,
        alt: "Portrait of Santosh Ji Purohit, father of the bride",
      },
      {
        name: "Seema Purohit",
        role: "Mother of the Bride",
        image: PLACEHOLDER,
        alt: "Portrait of Seema Purohit, mother of the bride",
      },
    ],
    // DUMMY CONTENT - the printed card lists none of the bride's relatives.
    // Replace these names and roles with the Purohit family's real ones.
    members: [
      {
        name: "Rohit Purohit",
        role: "Brother",
        image: PLACEHOLDER,
        alt: "Portrait of Rohit Purohit, brother of the bride",
      },
      {
        name: "Priya Purohit",
        role: "Sister",
        image: PLACEHOLDER,
        alt: "Portrait of Priya Purohit, sister of the bride",
      },
      {
        name: "Sunita & Ramesh Verma",
        role: "Bua & Fufa",
        image: PLACEHOLDER,
        alt: "Portrait of Sunita and Ramesh Verma",
      },
      {
        name: "Kavita & Mahesh Joshi",
        role: "Mami & Mama",
        image: PLACEHOLDER,
        alt: "Portrait of Kavita and Mahesh Joshi",
      },
    ],
  },

  // All six couple photos: portrait 3:4 for phones, landscape 3:2 (`srcWide`)
  // for wide screens - both made by scripts/couple-photos.mjs. The banner always
  // shows the whole picture: never cropped further, never under the title.
  banner: [
    {
      src: photo("couple/web/1.jpg"),
      srcWide: photo("couple/web/1-wide.jpg"),
      alt: "Black-and-white portrait of Pawan and Shivani holding hands",
    },
    {
      src: photo("couple/web/6.jpg"),
      srcWide: photo("couple/web/6-wide.jpg"),
      alt: "Pawan Sharma handing Shivani Purohit a bouquet of red roses",
    },
    {
      src: photo("couple/web/2.jpg"),
      srcWide: photo("couple/web/2-wide.jpg"),
      alt: "Black-and-white portrait of Shivani smiling up at Pawan",
    },
    {
      src: photo("couple/web/5.jpg"),
      srcWide: photo("couple/web/5-wide.jpg"),
      alt: "Pawan and Shivani holding a basket of chocolates together",
    },
    {
      src: photo("couple/web/3.jpg"),
      srcWide: photo("couple/web/3-wide.jpg"),
      alt: "Pawan and Shivani seated together on a sofa",
    },
    {
      src: photo("couple/web/4.jpg"),
      srcWide: photo("couple/web/4-wide.jpg"),
      alt: "Shivani and Pawan seated together on a sofa",
    },
  ],

  gallery: [
    {
      src: photo("couple/web/1.jpg"),
      alt: "Black-and-white portrait of Pawan and Shivani holding hands",
      caption: "Hand in Hand",
      tall: true,
      focus: "50% 30%",
    },
    {
      src: photo("couple/web/6.jpg"),
      alt: "Pawan Sharma handing Shivani Purohit a bouquet of red roses",
      caption: "Roses & Promises",
      focus: "50% 30%",
    },
    {
      src: photo("couple/web/2.jpg"),
      alt: "Black-and-white portrait of Shivani smiling up at Pawan",
      caption: "Forever Yours",
      tall: true,
      focus: "50% 30%",
    },
    {
      src: photo("couple/web/5.jpg"),
      alt: "Pawan and Shivani holding a basket of chocolates together",
      caption: "Sweet Beginnings",
      focus: "50% 30%",
    },
    {
      src: photo("couple/web/3.jpg"),
      alt: "Pawan and Shivani seated together on a sofa",
      caption: "Side by Side",
      focus: "50% 30%",
    },
    {
      src: photo("couple/web/4.jpg"),
      alt: "Shivani and Pawan seated together on a sofa",
      caption: "Quiet Moments",
      focus: "50% 30%",
    },
  ],

  venue: {
    label: "Wedding",
    icon: "🛕",
    name: VENUE_NAME,
    address: "Kohka, Tilda Newra, Dist. Raipur, Chhattisgarh, India",
    city: "Tilda Newra, Raipur, Chhattisgarh, India",
    description:
      "Every ceremony, from the Ganesh Sthapana to the Shubh Vivah, is held here.",
    photos: [{ src: PLACEHOLDER, alt: "Shri Agrasen Bhavan", caption: "Shri Agrasen Bhavan" }],
    date: "18 – 19 January 2027",
    time: "From 9:00 AM",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Agrasen+Bhavan+Kohka+Tilda+Newra+Raipur+Chhattisgarh",
  },

  receptionVenue: {
    label: "Ashirwad Samaroh",
    icon: "🥂",
    name: VENUE_NAME,
    address: "Kohka, Tilda Newra, Dist. Raipur, Chhattisgarh, India",
    city: "Tilda Newra, Raipur, Chhattisgarh, India",
    description: "Blessings for the newlyweds and dinner, from 8 PM until you arrive.",
    photos: [{ src: PLACEHOLDER, alt: "Shri Agrasen Bhavan", caption: "Shri Agrasen Bhavan" }],
    date: "19 January 2027",
    time: "8:00 PM onwards",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Agrasen+Bhavan+Kohka+Tilda+Newra+Raipur+Chhattisgarh",
  },

  nav: [
    { label: "Home", href: "#home" },
    { label: "Countdown", href: "#countdown" },
    { label: "Invitation", href: "#invitation" },
    { label: "Events", href: "#events" },
    { label: "Blessings", href: "#blessings" },
  ],

  music: {
    // Drop the track at /public/music/wedding-theme.m4a — see the README in
    // that folder. It starts softly on open and loops.
    src: "/music/wedding-theme.m4a",
    title: "Traditional Wedding Shehnai",
  },

  // Both numbers are printed on the card (envelope and inner page).
  contact: [
    { label: "Call Gopal Chand Sharma", value: "+91 98271 57482", href: "tel:+919827157482" },
    { label: "Call Sharma Family", value: "+91 88719 43141", href: "tel:+918871943141" },
  ],
};

export default weddingData;
