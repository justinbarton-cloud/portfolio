/**
 * The shape of every record in the portfolio. One case per file in
 * content/work/<id>.ts, named for its id.
 */

/**
 * Who may see it. Everything is internal until Justin marks it public. The
 * internal site sits behind Toast sign-in; a public cut, built later, keeps
 * only what's marked public and fails if any of it would leak.
 */
/**
 * Who can see a case. internal: only in the private drafts repo. protected:
 * sealed into the site's vault, readable with the password. public: on the
 * open site.
 */
export type Share = 'internal' | 'protected' | 'public'

/** Where in the career it happened. Chapters run newest first on the page. */
export type ChapterId = 'toast' | 'hpe' | 'earlier'

/** What kind of work it shows, for the index's filters. */
export type Tag =
  | 'design-leadership'
  | 'product-design'
  | 'systems'
  | 'ux-architecture'
  | 'innovation'
  | 'accessibility'
  | 'ai'
  | 'strategy'

/** A picture with its real size, so the page never shifts as it loads. */
export type Picture = { src: string; w: number; h: number; alt: string; caption?: string }

export type Link = { label: string; href: string }

/**
 * A piece of work you can click through, played in a device frame on the
 * case page. Each step is one real screen, what to notice on it, and the
 * spot to press to go on, so a reader moves through the work the way its
 * user would. Hotspots are percentages of the screen, so they land on the
 * same place at any size.
 */
export type Walkthrough = {
  device: 'browser'
  /** One line over the stage on the home page. */
  intro: string
  steps: {
    screen: Picture
    /** The address bar, as the product would show it. */
    url?: string
    /** What this screen shows, in a few words. */
    title: string
    /** What to notice, and why it matters. One or two sentences. */
    caption: string
    /** Where to press to go to the next step. The last step has none. */
    hotspot?: { x: number; y: number; w: number; h: number; label: string }
  }[]
}

/**
 * Impact is a union, never a bare string, so a projection can't read as a
 * measurement. Measured numbers carry where they came from and when.
 */
export type Impact =
  | { kind: 'measured'; text: string; source: string }
  | { kind: 'expected'; text: string }
  | { kind: 'qualitative'; text: string }

/**
 * One customer on a logo wall. `src` is a logo with a transparent background
 * (SVG best) that's free to use, from the customer's own kit or a public
 * domain file. Without one, the tile sets the name in type rather than borrow
 * a logo that isn't free. `note` is a few words, like "Spain, 2024".
 */
export type Logo = { name: string; src?: string; source: string; note?: string }

/**
 * The body of a case, in reading order. Imported cases arrive as these; new
 * ones can be written the same way. A list item's `lead` is its short label,
 * like "Ongoing advocacy".
 */
export type Block =
  | { kind: 'h'; text: string }
  | { kind: 'p'; text: string }
  | { kind: 'list'; ordered?: true; items: { lead?: string; text: string }[] }
  | { kind: 'figure'; picture: Picture }
  | { kind: 'quote'; text: string; attribution: string }
  /**
   * A working prototype, live in the page: a self-contained web page that
   * runs at w by h and is scaled to fit. The poster stands in for it in
   * thumbnails. It lives beside the case's pictures, so a draft's prototype
   * stays as private as the draft.
   */
  | { kind: 'embed'; src: string; w: number; h: number; title: string; caption?: string; poster?: Picture }
  /** A few real numbers, set large so they read at a glance. Never an estimate: each one comes from the case's own sources. */
  | { kind: 'stats'; items: { value: string; label: string }[] }
  /** A short film: plays in the page with its controls, muted until you ask, with a still for the first frame and for thumbnails. */
  | { kind: 'video'; src: string; w: number; h: number; title: string; caption?: string; poster: Picture }
  /**
   * A wall of logos: the customers the work reached. Every logo links to the
   * public page that names that customer, because a logo wall is a claim and
   * each one needs its source. Each logo sits on a white tile in its own
   * colors, never recolored, so crests and brand colors read as their owners
   * drew them in every theme. One logo alone sits small, as the mark of the
   * customer a section is about.
   */
  | { kind: 'logos'; title: string; caption?: string; items: Logo[] }

export type Case = {
  id: string
  /**
   * The people who did the work, by name, with what each did. A leader's
   * case says what he set up and who carried it, so the credit sits here
   * beside the story rather than buried in it.
   */
  team?: { name: string; role: string; did: string }[]
  /** The work, playable. Shown in place of the cover on the case page, and on the home page. */
  walkthrough?: Walkthrough
  /** Names the problem or the outcome, so it reads to someone with no context. */
  title: string
  /** One line, about twenty words: what changed, for whom. */
  summary: string
  chapter: ChapterId
  company: string
  /** Justin's role on this work, in his words. */
  role: string
  /** As written, like "2022 to 2025" or "Ongoing". */
  timeframe: string
  /** YYYY-MM of the most recent work, for ordering. */
  date: string
  tags: Tag[]
  share: Share
  /**
   * What a protected case shows on the open site while it's locked: a title
   * and one line, written to be read by anyone. Seal publishes only this,
   * never the real title or summary, and a protected case without one stays
   * out of sight.
   */
  teaser?: { title: string; line: string }
  /** Leads the home page and gets the full case page treatment. */
  deep?: true
  cover?: Picture
  body?: Block[]
  impact?: Impact[]
  links?: Link[]
  /** Where it came from, when it was imported. Kept so it can be re-imported. */
  source?: string
}

/**
 * A slide in a reel. Most slides are drawn from a case by key (see
 * content/slides.ts), so editing the case edits its slide, and the case's own
 * words become the presenter's notes. A title or context slide is written
 * here, for the parts of a talk no case covers.
 */
export type ReelSlide =
  | { kind: 'title'; headline: string; deck?: string; notes?: string; page?: false }
  | { kind: 'context'; eyebrow?: string; headline: string; points?: string[]; notes?: string; page?: false }
  /*
   * A sealed talk also reads as a page, where a title or context slide shows
   * its headline, deck, points and notes. page: false keeps one off the page
   * (a closing "Questions?" belongs in the room, not in the reading).
   */
  /** A slide from a case: `<case id>/<part>`, like `scaling-platform-ux/cover`. Notes here replace the case's own. */
  | { kind: 'from'; key: string; notes?: string }

/** A talk: slides in running order. One file per reel in content/reels/. */
export type Reel = {
  id: string
  /** What the talk is for, shown in the list of reels. */
  title: string
  /** The case this talk presents. Its page offers the talk first, ahead of the case's own slides. */
  case?: string
  slides: ReelSlide[]
}
