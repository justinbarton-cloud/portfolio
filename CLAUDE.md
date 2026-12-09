# Justin Barton's portfolio

Justin's design portfolio: his Toast work and his earlier work (HPE and
before), built from the POS Design showcase's template. Next.js 16, static.
It lives on his personal github.com account (justinbarton-cloud/portfolio),
never on a Toast org, and publishes to public GitHub Pages at
https://justinbarton-cloud.github.io/portfolio/ on every push to main.

## Content

- `content/work/<id>.ts`, one case per file, named for its id. The shape is
  `Case` in `content/types.ts`; its doc comments say why each field exists.
- `content/about.ts`: bio, experience, education, testimonials, chapters.
- `public/work/<id>/`: a case's pictures. `public/people/justin.jpg` is
  Justin's portrait (from ~/Documents/Personal/photos/profile-photo.jpg),
  which replaced the older selfie on his Webflow home page. Family photos in
  `public/people/family/` come from his Webflow About section and are fine.
- `npm run import-webflow` re-imports cases from justinbarton.webflow.io. It
  won't overwrite an edited file without `--force`.
- A case's cover is one of its own screens, never a stock photo. The
  Webflow site used stock art, so a re-import brings it back; swap the
  cover for a figure from the same case, and keep no two cards alike.

## Themes

`content/themes.ts` holds the design tokens. Every theme answers the same
semantic questions (color, the main button, headline face and weight, label
style, corner radius, what a press does, a background motif, and how the page
is lit) in a light and a dark mode, and components only ask for the semantic
name. The build checks every text color against its page, so a new theme
that fails contrast fails `npm run check`.

Every theme starts in dark mode. A dark page is never near-black, and no two
themes share a palette: Studio is navy and cobalt, Showroom blue
steel graphite, Field dark petrol, Paper charcoal, Season (see below) and Deck
aubergine, with light modes just as distinct. A new theme needs its own hue,
not another tint of one already here.

Each theme lights its page its own way (the `light` token, in its `glow`
color, drawn in the lights section of `src/app/globals.css`): Studio a
softbox, Showroom a 3D room of ceiling fixtures that scrolling walks you
through (CSS scroll-driven animation, static where unsupported), Field a 16 step
sequencer, Paper window light, Season whatever the time of year gives it,
Deck two stage beams. Light stays faint where the words are, dims in light mode, and stops
moving under reduced motion. Paper's window is light and shade, never a
glow, because e-paper doesn't glow. Light mode draws each room as it looks by
day rather than dimming the night: a glow can't show on a lit page, only its
blurred edge, which reads as a smudge. So Showroom by day is a white gallery
with crisp fixture housings overhead and nothing behind the words, and Deck
has the house lights up, its beams off and the cyc washed in its two colours.

Season turns with the year. The browser picks it from today's date
(`seasonOf` in themes.ts, northern dates: winter from Dec 21, spring Mar 20,
summer Jun 21, fall Sep 22) and sets `data-season` on `<html>`; `?season=`
overrides it, and the picker in Customize lasts until a reload. Each season
has its own colours, light and motif (`SEASON_LOOKS`), and the contrast check
covers all four in both modes:

Each season draws its sky (the light) and something in the air (the
motif's elements, and spring's sheet of rain in the motif's `::before`).
Winter and summer by night also draw a ground, a short strip fixed along
the bottom edge behind the page (the motif's `::after`).
Keep each one strong enough to read at a glance; a portfolio that hides its
own detail is a design problem. The ground is the exception: only soft
drifts and a dark meadow, a shade off the page, earn their place. Spring's
shoots and fall's fallen leaves were tried and taken out, in both modes,
because anything standing at the bottom edge pulls the eye off the work.

- Winter: bare birches at dusk. Muted grey with a cold violet cast and dried
  bracken, and white kept for what should be sharp: thick snow, the main
  button, and a moon in the right margin behind drifting cloud, over
  moonlit drifts. By day, a heavy grey snow sky with big white flakes and
  white drifts along the bottom.
- Spring: just after rain. The ground still dark from winter by night and a
  clean near white by day, with green kept small: the main button, the
  labels. A sheet of fine rain at two depths in both; by night mist drifts
  low down.
- Summer: a hot day and a warm evening, fully saturated. By day, a warm
  white page with the sun's glow in the top right, sea blue and a net of
  light off a pool. By night, the dusk: indigo sky, the first stars, a hot
  horizon, a dark meadow of grass against it and fireflies over it.
- Fall: walnut, rust and moss in a low sun, with leaves coming down. By
  day, the low sun only: dappled light smudges a lit page.

A theme id of `fall` in an old link or in storage becomes `season`.

Showroom (after Tesla), Field (after Teenage Engineering's OP-1 field) and
Paper (after reMarkable) borrow a feeling from a product, never a logo or an
asset. They come from the looks in the POS design system's Lab, but the
fonts were downloaded fresh from Google Fonts and no Toast code is copied.

Body text is always Atkinson Hyperlegible Next. A theme may set headlines
and labels in a face from `faces` in themes.ts, and only faces that read well
big go on that list. Keep pages quiet: one idea per section, space between
sections rather than rules, and motion only in the motifs, the page entrance,
presses and the theme switch. The fonts are OFL and listed in
`src/app/fonts/LICENSES.md`.

## Rules

- Write in Justin's voice (the justin-voice skill). No em dashes or en dashes
  anywhere; `npm run check` fails on them.
- Never invent a number, a quote or an outcome. Measured impact carries its
  source and date; otherwise label it expected or qualitative.
- This repo and its site are public-safe. Nothing confidential to Toast goes
  in it readable: no unshipped roadmap, customer research or internal
  metrics, not even as `share: 'internal'`. Toast work only goes in once it's
  public or cleared, or sealed into the vault.
- The Pages build keeps only `share: 'public'` cases and fails if anything
  points inside Toast (`scripts/check-public.mjs`).
- Toast customers go by first name and a description of the business only.
  HPE customers may be named (Justin, 2026-11-20).

## The vault

Private work (`/private/`) holds Toast cases behind one password, the same
for everyone, so Justin can put it on a résumé or in any message without
setting anything up per person. The cases live in the private drafts repo
(`~/Repos/portfolio-drafts`, on Toast's GitHub Enterprise), marked
`share: 'protected'` once Justin clears them.

The open site says plainly that the work exists: Private in the nav (a lock
on phones), a band on the home page, and locked cards in Work's Toast
chapter. A locked card shows only the case's `teaser`, a title and one line
Justin writes to be public; a protected case without one stays hidden. Every
lock leads to `/private/#<id>`, which asks for the password with that case
named, and offers to ask him on LinkedIn.

`npm run seal` asks for the password twice, encrypts each protected case and
picture into `public/vault/`, writes the teasers to `teasers.json` (the only
plain text), and prints the link that opens it: `/private/#pass=<password>`.
The password rides after the #, so it never reaches the server, and the vault
wipes it from the address bar once it's open. `#<id>&pass=` lands on a case.
A browser that opened it once stays open (the key is kept on the device, and
the salt carries over between seals). A new password locks everyone out,
which is how access is taken back.

Re-run seal after any change to a protected case, with the same password,
then commit and push. It refuses a password under 12 characters, any dash,
the preview password, and any name in the drafts repo's `deny.txt`. Only
Justin runs it: never seal the real vault with a password he didn't type.

A talk can be sealed too, with its own password, for an audience the vault's
shared password shouldn't reach (a role's panel, say). `npm run seal:talk
<reel id>` seals a talk from the drafts repo's `reels/` into
`public/vault/talks/<id>/`, slides, pictures, films and prototypes all
encrypted, and prints its link: `/private/?talk=<id>#pass=<password>`. A talk
can draw on any case, public, protected or internal, so internal drafts stay
out of the vault and live only in the talk. It refuses the vault's password,
the id comes from the talk and its password (a reseal with the same password
keeps the link), and resealing the vault leaves the talks alone. The presenter
view and reloads open without asking, from a key kept apart from the vault's.
Notes are visible to anyone with the link, so they hold the talk track only.

A sealed talk's link lands on a page to read (`src/components/vault/TalkPage.tsx`),
built from the same slides, with Present it for the slides themselves. Each
case cover opens a chapter, and sections read from their case's own
paragraphs (a slide's `prose`), never the talk's notes. Title and context
slides show their notes as text, so write those notes to read on a page as
well as aloud, and `page: false` keeps a slide (a closing "Questions?") off
the page. A picture the talk shows twice shows once, beside its words.

`npm run preview` seals the same drafts, and every talk, into `public/vault-preview/` with the
preview password ("preview the vault here", shown on the preview's locked
page), so the whole locked, unlock and link experience can be tried before
the real seal. That folder is gitignored, and the public build fails if it
ever reaches `out/`.

## Before pushing

`npm run check` (registry, build, types, dashes), then `npm run build:public`
(the Pages build plus the leak check), and look at it with `npm run dev`.

## Talks

Every case is also a talk at `/reel/case-<id>/`, and every talk is listed,
grouped, at `/reel/` (Talks in the nav). `content/slides.ts` turns a case
into slides (cover, walkthrough, one per section, figure, list, quote and
live prototype, then team and what changed), and a section's paragraphs
become its presenter notes, so editing the case edits the talk.

A talk file (`content/reels/<id>.ts`, or `reels/` in the drafts repo for a
talk built on drafts) picks slides by key, `<case id>/<part>`, and can add
its own title and context slides. Keys name a heading or a picture, never a
position, and the build fails if a talk points at a slide its case no
longer has. A talk that sets `case` is offered first on that case's page.

A talk plays in the chosen theme: slides sit on the theme's own light and
motif, and T and M change theme and mode live, in both windows. Arrows,
Space or a clicker move; F is full screen; P opens the presenter view.
Arrange (`/reel/<id>/arrange/`) reorders, hides (H) and removes slides and
adds any slide from the library. Changes save in the browser and the talk
plays them as "your arrangement" until Reset; Copy as code gives the talk
file, which makes an arrangement the saved talk for everyone.

## Case pages

Nothing on a case page is only text. `src/components/CaseBody.tsx` picks a
layout from what each section holds: a run of one-paragraph sections sits
side by side as cards, a section with one picture puts its words beside it
(text left, picture right, every time), and pictures, films and live
prototypes run the full width. Every word starts on one left edge, the title's,
and nothing in a case is centered; About runs on one grid the same way. Write
the body to suit it:

- Prefer a list to a paragraph of three things. Give every item a lead and
  the list renders as cards; set `ordered` and it renders as big numbered
  steps.
- Put headline numbers in a `stats` block, never inside a sentence.
- A heading that starts "1. " shows its number as a step. A heading with
  nothing under it ("Approach") becomes a divider for the steps after it.
- A film is a `video` block (mp4 plus a poster). A prototype that runs on its
  own is an `embed`, never a screenshot of it.
- Pick a different kind of picture for each section: the real screen, the
  workshop board, the before and after, the people.

The talk follows the same blocks, so a list becomes a slide's points and a
`stats` block its big numbers.

## Live prototypes

A case can run a prototype live with an `embed` block: a self-contained web
page beside the case's pictures, at its own size, scaled to fit, with a
poster for thumbnails. A draft's prototype lives in the drafts repo's media
folder, so it's exactly as private as the draft, and `npm run seal` writes
its stylesheets and scripts into one encrypted page for the vault. Built for
busy runs this way in the design systems case. It sits on Toast's CDS, so it
never goes in this repo.

## Previewing drafts

`npm run preview` copies the private drafts (cases and pictures) into the
gitignored `content/drafts/` and `public/media/`, then starts the dev server,
so a draft reads exactly as it will on the site, labelled "Draft, not
public." `npm run preview:clean` takes them out again. Run it before
`npm run build:public`, which refuses to build while draft pictures are in
`public/media/`.
