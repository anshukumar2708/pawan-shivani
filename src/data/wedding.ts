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
 *                  groom*.jpg / bride*.jpg are solo crops cut from image1.jpeg
 *   ceremonies/  - one image per ceremony card (`events`). sangeet.png and
 *                  reception.png are AI-generated; the other six (.jpg) are
 *                  DUMMY vector illustrations - swap in real ones when ready.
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
    name: "Pawan Saidawat",
    shortName: "Pawan",
    title: "The Groom",
    father: "Gopal Chand Saidawat",
    mother: "Usha Saidawat",
    // "स्व." on the printed card is rendered as "Late".
    grandparents: "Late Shri Awadhbihari Ji & Late Smt. Dulari Devi Saidawat",
    address: "Parshuram Chowk, Bazar Para, Newra-Tilda, Dist. Raipur, Chhattisgarh – 493114",
    bio: "Pawan, the only son of the Saidawat family of Tilda Newra, is the pride of his parents and the whole world of his three sisters.",
    // Solo crops cut from image1.jpeg: a square headshot for the round
    // portrait, and a 3:4 portrait for the large frame of his collage.
    image: photo("couple/groom-portrait.jpg"),
    alt: "Portrait of Pawan Saidawat in a white shirt with a red tilak",
    focus: "50% 50%",
    gallery: [
      {
        src: photo("couple/groom.jpg"),
        alt: "Pawan Saidawat in a white shirt, smiling",
        caption: "The Groom",
        focus: "50% 30%",
      },
      {
        src: photo("couple/image5.jpeg"),
        alt: "Black-and-white portrait of Pawan smiling down as he holds Shivani's hand",
        caption: "Hand in Hand",
        focus: "40% 30%",
      },
      {
        src: photo("couple/image3.jpeg"),
        alt: "Pawan and Shivani seated together on a sofa",
        caption: "Side by Side",
        focus: "57% 30%",
      },
      {
        src: photo("couple/image2.jpeg"),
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
    bio: "Shivani, daughter of the Purohit family of Bhatapara, brings her warm smile and gentle grace into the Saidawat home.",
    // Solo crops cut from image1.jpeg, like the groom's.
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
        src: photo("couple/image6.jpeg"),
        alt: "Black-and-white portrait of Shivani smiling up at Pawan as they hold hands",
        caption: "Hand in Hand",
        focus: "70% 30%",
      },
      {
        src: photo("couple/image4.jpeg"),
        alt: "Shivani and Pawan seated together on a sofa",
        caption: "Quiet Moments",
        focus: "30% 30%",
      },
      {
        src: photo("couple/image1.jpeg"),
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
      alt: "A brass Ganesha idol on a marigold-decked chowki with a kalash and lit diyas as the family performs the puja",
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
      image: photo("ceremonies/sakdi-rakhi.jpg"),
      alt: "Women of the family in bandhej sarees tying a sacred red and yellow thread around a brass thali of offerings",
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
      image: photo("ceremonies/chaak.jpg"),
      alt: "Women in colourful attire worshipping a decorated potter's wheel and carrying painted kalash pots",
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
      image: photo("ceremonies/bhaat.jpg"),
      alt: "The groom's mother welcoming her brothers' family with an aarti thali as they arrive carrying trays of gifts",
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
      image: photo("ceremonies/sangeet.png"),
      alt: "Family dancing together under fairy lights at the sangeet",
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
      image: photo("ceremonies/tilak.jpg"),
      alt: "The groom in a safa receiving a red tilak on his forehead beside a puja thali and trays of gifts",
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
      image: photo("ceremonies/shubh-vivah.jpg"),
      alt: "A bride and groom taking the pheras around the sacred fire under a marigold mandap",
      focus: "50% 45%",
      calendar: true,
    },
    {
      id: "ashirwad-samaroh",
      name: "Ashirwad Samaroh & Dinner",
      date: "19 January 2027",
      start: "2027-01-19T20:00:00+05:30",
      end: "2027-01-19T23:59:00+05:30",
      time: "8:00 PM onwards",
      venue: VENUE_NAME,
      address: VENUE_ADDRESS,
      mapQuery: VENUE_MAP_QUERY,
      description:
        "Bless the newlyweds and join us for dinner, from 8 PM until you arrive.",
      theme: "reception",
      icon: "✨",
      image: photo("ceremonies/reception.png"),
      alt: "Family laughing over dinner in a chandelier-lit hall",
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
        "With the blessings of the Kuldevi and our ancestors, the Saidawat and Purohit families came together.",
      icon: "🏡",
      image: photo("couple/image1.jpeg"),
      alt: "Pawan and Shivani holding a basket of chocolates together",
      focus: "50% 30%",
    },
    {
      id: "roses",
      title: "Roses & Promises",
      date: "2026",
      description: "A bouquet of red roses and two smiles that said everything.",
      icon: "🌹",
      image: photo("couple/image2.jpeg"),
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
    subtitle: "The Saidawat family of Tilda Newra welcomes you with folded hands",
    parents: [
      {
        name: "Gopal Chand Saidawat",
        role: "Father of the Groom",
        image: PLACEHOLDER,
        alt: "Portrait of Gopal Chand Saidawat, father of the groom",
      },
      {
        name: "Usha Saidawat",
        role: "Mother of the Groom",
        image: PLACEHOLDER,
        alt: "Portrait of Usha Saidawat, mother of the groom",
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
        name: "Sonali & Vipin Ji",
        role: "Sister & Brother-in-law",
        image: PLACEHOLDER,
        alt: "Portrait of Sonali and Vipin Ji",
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
        name: "Sunita & Ramesh Sharma",
        role: "Bua & Fufa",
        image: PLACEHOLDER,
        alt: "Portrait of Sunita and Ramesh Sharma",
      },
      {
        name: "Kavita & Mahesh Joshi",
        role: "Mami & Mama",
        image: PLACEHOLDER,
        alt: "Portrait of Kavita and Mahesh Joshi",
      },
    ],
  },

  // Every couple photo, shown whole (never cropped). Four are landscape (about
  // 5:3) and image5/image6 are near-square studio portraits. `focusMobile`
  // lifts each one on phones so the title sits below it.
  banner: [
    {
      src: photo("couple/image5.jpeg"),
      alt: "Black-and-white portrait of Pawan and Shivani holding hands",
      focus: "50% 50%",
      focusMobile: "50% 35%",
    },
    {
      src: photo("couple/image2.jpeg"),
      alt: "Pawan Saidawat handing Shivani Purohit a bouquet of red roses",
      focus: "50% 50%",
      focusMobile: "50% 35%",
    },
    {
      src: photo("couple/image6.jpeg"),
      alt: "Black-and-white portrait of Shivani smiling up at Pawan",
      focus: "50% 50%",
      focusMobile: "50% 35%",
    },
    {
      src: photo("couple/image1.jpeg"),
      alt: "Pawan and Shivani holding a basket of chocolates together",
      focus: "50% 50%",
      focusMobile: "50% 35%",
    },
    {
      src: photo("couple/image3.jpeg"),
      alt: "Pawan and Shivani seated together on a sofa",
      focus: "50% 50%",
      focusMobile: "50% 35%",
    },
    {
      src: photo("couple/image4.jpeg"),
      alt: "Shivani and Pawan seated together on a sofa",
      focus: "50% 50%",
      focusMobile: "50% 35%",
    },
  ],

  gallery: [
    {
      src: photo("couple/image5.jpeg"),
      alt: "Black-and-white portrait of Pawan and Shivani holding hands",
      caption: "Hand in Hand",
      tall: true,
      focus: "50% 30%",
    },
    {
      src: photo("couple/image2.jpeg"),
      alt: "Pawan Saidawat handing Shivani Purohit a bouquet of red roses",
      caption: "Roses & Promises",
      focus: "50% 30%",
    },
    {
      src: photo("couple/image6.jpeg"),
      alt: "Black-and-white portrait of Shivani smiling up at Pawan",
      caption: "Forever Yours",
      tall: true,
      focus: "50% 30%",
    },
    {
      src: photo("couple/image1.jpeg"),
      alt: "Pawan and Shivani holding a basket of chocolates together",
      caption: "Sweet Beginnings",
      focus: "50% 30%",
    },
    {
      src: photo("couple/image3.jpeg"),
      alt: "Pawan and Shivani seated together on a sofa",
      caption: "Side by Side",
      focus: "50% 30%",
    },
    {
      src: photo("couple/image4.jpeg"),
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
      "Every ceremony, from the Ganesh Sthapana to the Ashirwad Samaroh, is held here.",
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
    { label: "Call Gopal Chand Saidawat", value: "+91 98271 57482", href: "tel:+919827157482" },
    { label: "Call Saidawat Family", value: "+91 88719 43141", href: "tel:+918871943141" },
  ],
};

export default weddingData;
