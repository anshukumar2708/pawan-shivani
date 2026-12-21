/**
 * Domain types for the wedding invitation.
 * Everything the site renders is described here and filled in from `src/data/wedding.ts`.
 */

export interface Person {
  name: string;
  /** Relationship label, e.g. "Father of the Bride". */
  role: string;
  image: string;
  alt: string;
  /**
   * CSS `object-position` for the crop, e.g. "50% 32%".
   * Real photographs are mostly tall, and the layout crops them to circles,
   * 16:10 cards and masonry cells — this keeps faces inside the crop.
   * Omit for the default `50% 50%`.
   */
  focus?: string;
  /** Optional one-line note shown on family cards. */
  note?: string;
}

export interface Partner {
  name: string;
  shortName: string;
  /** "Groom" | "Bride" — used for headings and aria labels. */
  title: string;
  father: string;
  mother: string;
  /**
   * Grandparents as printed on the invitation card, honorifics included
   * (e.g. "Late Smt. … & Late Shri …"). Omit to leave the line out.
   */
  grandparents?: string;
  bio: string;
  /** Home address, shown on the couple card. Omit to leave the row out. */
  address?: string;
  image: string;
  alt: string;
  /**
   * CSS `object-position` for the crop, e.g. "50% 32%".
   * Real photographs are mostly tall, and the layout crops them to circles,
   * 16:10 cards and masonry cells — this keeps faces inside the crop.
   * Omit for the default `50% 50%`.
   */
  focus?: string;
  /** 3–5 extra portraits used by the couple showcase. */
  gallery: GalleryImage[];
}

export type EventTheme = "mehendi" | "haldi" | "sangeet" | "barat" | "reception";

export interface WeddingEvent {
  id: string;
  name: string;
  /** Human readable date, e.g. "23 November 2026". */
  date: string;
  /** ISO start used for calendar links and the countdown. */
  start: string;
  /** ISO end used for calendar links. */
  end: string;
  time: string;
  venue: string;
  address: string;
  /**
   * What "Get Directions" searches Google Maps for. Omit to use
   * `venue, address`; set it when the venue name is not a findable place
   * (e.g. "At Home").
   */
  mapQuery?: string;
  description: string;
  theme: EventTheme;
  icon: string;
  image: string;
  alt: string;
  /**
   * CSS `object-position` for the crop, e.g. "50% 32%".
   * Real photographs are mostly tall, and the layout crops them to circles,
   * 16:10 cards and masonry cells — this keeps faces inside the crop.
   * Omit for the default `50% 50%`.
   */
  focus?: string;
  /** Whether this event gets an "Add to calendar" card. */
  calendar: boolean;
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  /**
   * CSS `object-position` for the crop, e.g. "50% 32%".
   * Real photographs are mostly tall, and the layout crops them to circles,
   * 16:10 cards and masonry cells — this keeps faces inside the crop.
   * Omit for the default `50% 50%`.
   */
  focus?: string;
  /** Tall images span two rows in the masonry grid. */
  tall?: boolean;
}

export interface StoryMoment {
  id: string;
  title: string;
  date: string;
  description: string;
  icon: string;
  /** Optional photograph for the moment. Supply `alt` whenever this is set. */
  image?: string;
  alt?: string;
  /**
   * CSS `object-position` for the crop, e.g. "50% 32%".
   * Real photographs are mostly tall, and the layout crops them to circles,
   * 16:10 cards and masonry cells — this keeps faces inside the crop.
   * Omit for the default `50% 50%`.
   */
  focus?: string;
}

export interface VenuePhoto {
  src: string;
  alt: string;
  /** Short label shown in the full-screen viewer, e.g. "Mandap stage". */
  caption: string;
  /** CSS `object-position` for the cropped frames. Omit for the centre. */
  focus?: string;
}

export interface Venue {
  /** Which celebration is held here, e.g. "Wedding" or "Reception". */
  label: string;
  icon: string;
  name: string;
  address: string;
  city: string;
  description: string;
  /** Photographs of the venue itself, shown in the card's gallery. First is the cover. */
  photos: VenuePhoto[];
  date: string;
  time: string;
  /** Replace with a real Google Maps link when the venue is confirmed. */
  mapsUrl: string;
}

export interface BannerSlide {
  src: string;
  alt: string;
  /**
   * CSS `object-position` placing the whole (uncropped) photo on wide screens,
   * where it may leave a gap at the sides. Omit for the centre.
   */
  focus?: string;
  /**
   * `object-position` for portrait screens (phones), where the uncropped photo
   * leaves room above and below it. Lift it (e.g. `"50% 35%"`) so the title
   * sits beneath the couple rather than across them. Falls back to `focus`.
   */
  focusMobile?: string;
}

export interface FamilyGroup {
  /** e.g. "Groom's Family" */
  title: string;
  subtitle: string;
  parents: [Person, Person];
  members: Person[];
}

export interface NavItem {
  label: string;
  href: `#${string}`;
}

export interface WeddingData {
  groom: Partner;
  bride: Partner;
  hashtag: string;
  invitationMessage: string;
  finalInvitationMessage: string;
  dateRange: string;
  /** ISO timestamp the countdown targets (the Barat). */
  countdownTarget: string;
  events: WeddingEvent[];
  story: StoryMoment[];
  groomFamily: FamilyGroup;
  brideFamily: FamilyGroup;
  gallery: GalleryImage[];
  /** Full-screen banner photographs, crossfaded in order. First is shown on load. */
  banner: BannerSlide[];
  venue: Venue;
  receptionVenue: Venue;
  nav: NavItem[];
  music: { src: string; title: string };
  contact: { label: string; value: string; href: string }[];
}
