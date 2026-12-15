/**
 * The portfolio's design tokens. Every theme answers the same semantic
 * questions (what's the page, what's ink, what's the accent, what does the
 * main button look like, which face sets a headline, how round is a card,
 * what happens when you press something, what moves in the background) in
 * both a light and a dark mode. Components only ever ask for the semantic
 * name, so a theme is a set of answers and nothing else.
 *
 * Three themes borrow from products whose design systems say something
 * clear: Showroom from Tesla, Field from Teenage Engineering's OP-1 field,
 * Paper from reMarkable. They borrow the feeling, never a logo or an asset.
 *
 * Reading comes first in all of them. Body text is always Atkinson
 * Hyperlegible Next, drawn by the Braille Institute for low-vision readers.
 * A theme may set headlines and labels in another face, but only one from
 * the short list in `faces` below, each picked because it reads well big.
 *
 * Themes and modes are independent: any theme in either mode. The build
 * turns these into CSS variables on <html data-theme data-mode>, and checks
 * every text colour against the page it sits on.
 */

export type Mode = 'light' | 'dark'

export type ColorTokens = {
  /** The page. */
  surface: string
  /** Cards, panels and figure frames that sit on the page. */
  raised: string
  /** Headlines and body text. 7:1 on surface and raised. */
  ink: string
  /** Secondary text. 4.5:1 on surface and raised. */
  inkMuted: string
  /** Captions and meta. 3:1 on surface. */
  inkSubtle: string
  /** Hairlines and borders. */
  line: string
  /** Kickers, links and focus rings. 4.5:1 on surface, since kickers are small. */
  accent: string
  /** A second colour, for gradients, motifs and big numbers set large (a talk's figures, a grade). 3:1 on surface, enough for large type only. */
  accentAlt: string
  /** Text set on the accent. 4.5:1 on accent. */
  onAccent: string
  /** The one main button on a page. */
  action: string
  /** Text on the main button. 4.5:1 on action. */
  onAction: string
  /** The colour of the theme's light (see `light` below). Never text, so it has no contrast rule. */
  glow: string
}

/** The faces a theme may use for headlines and labels. Body text is always Atkinson. */
export const faces = {
  atkinson: { var: '--ff-sans', family: 'Atkinson Hyperlegible Next' },
  atkinsonMono: { var: '--ff-mono', family: 'Atkinson Hyperlegible Mono' },
  jost: { var: '--ff-jost', family: 'Jost' },
  literata: { var: '--ff-literata', family: 'Literata' },
  martian: { var: '--ff-martian', family: 'Martian Mono' },
} as const
export type Face = keyof typeof faces

/** What a button does under your finger. Drawn in themeCss() below. */
export type Press = 'lift' | 'dim' | 'sink' | 'invert'

/**
 * How the page is lit. Each theme lights its page its own way, in its glow
 * colour, drawn in src/app/globals.css. Light falls on the page and never on
 * the reading column's text: it stays faint where the words are.
 *   softbox    a photographer's softbox above left, a warm fill and a curved backdrop
 *   strips     a real 3D room: rows of linear fixtures on the ceiling, a polished
 *              floor, warm wall washers, and scrolling walks you in under them
 *   sequencer  a 16 step LED row, one step lit at a time, at 120 bpm
 *   window     daylight through a four pane window, moving with the sun. No glow
 *   low-sun    a low sun from the right, and light dappled through leaves (Season, in fall)
 *   moon       a white moon behind thin cloud at night; flat overcast and low fog by day (Season, in winter)
 *   mist       mist low down after rain at night; clean sun through new leaves by day (Season, in spring)
 *   dusk       an indigo sky over a hot horizon, the first stars out, at night; light off a pool by day (Season, in summer)
 *   beams      two stage beams in the theme's two colours, sweeping, in haze
 */
export type Light = 'softbox' | 'strips' | 'sequencer' | 'window' | 'low-sun' | 'moon' | 'mist' | 'dusk' | 'beams'

/** The four seasons, in the order the year runs. */
export const SEASONS = ['winter', 'spring', 'summer', 'fall'] as const
export type Season = (typeof SEASONS)[number]

/**
 * The season on a date, by the northern sky: winter from December 21, spring
 * from March 20, summer from June 21, fall from September 22. The page asks
 * this in the browser on every visit (see ThemeScript), so a static site
 * still turns with the year.
 */
export const seasonOf = (d: Date): Season => {
  const k = (d.getMonth() + 1) * 100 + d.getDate()
  return k >= 1221 || k < 320 ? 'winter' : k < 621 ? 'spring' : k < 922 ? 'summer' : 'fall'
}
/** The same rule as plain JS, for the script that runs before first paint. Kept beside seasonOf so the two can't drift. */
export const seasonJs = `function(d){var k=(d.getMonth()+1)*100+d.getDate();return k>=1221||k<320?'winter':k<621?'spring':k<922?'summer':'fall'}`

/** What changes from one season to the next. Type, shape and press stay, so it's still one theme. */
export type SeasonLook = { name: string; mood: string; color: Record<Mode, ColorTokens>; motif: Theme['motif']; light: Light }

export type Theme = {
  id: string
  name: string
  /** One line, under the theme in Customize. */
  mood: string
  /** The product the look borrows from, if it borrows from one. */
  inspiredBy?: string
  /**
   * The mode a first-time visitor gets in this theme. Every theme starts dark
   * (Justin, 2026-11-18); a visitor's own choice in the mode toggle or
   * Customize wins after that. A dark page is never near-black, and no two
   * themes share one: each dark surface is its own colour (navy, graphite,
   * petrol, charcoal, aubergine, and Season's pine, wine, meadow and walnut),
   * lit by the theme's own light.
   */
  defaultMode: Mode
  color: Record<Mode, ColorTokens>
  type: {
    display: Face
    displayWeight: number
    displayTracking: string
    /** The hero headline's size against the shared fluid size. Wide faces need less. */
    displayScale: number
    /** The hero headline's line height. Mono faces need more room. */
    displayLeading: number
    /** Kickers and small labels. */
    label: Face
    labelCaps: boolean
  }
  shape: { radius: string }
  press: Press
  /** The background decoration, drawn in src/app/globals.css from the tokens above. */
  motif: 'none' | 'grain' | 'leaves' | 'snow' | 'rain' | 'fireflies' | 'stage' | 'floor' | 'panel'
  light: Light
  /**
   * A theme that turns with the year carries a look for each season, and the
   * page wears the one for today (html[data-season]). Its own color, motif
   * and light are fall's, the look a browser without the script gets.
   */
  seasons?: Record<Season, SeasonLook>
}

/*
 * Season: one theme that turns with the year. Each season keeps its own hue,
 * one no other theme uses (birch grey, dark wet earth, dusk, walnut), and its own light and
 * motion, in a dark mode by night and a light mode by day.
 */
const SEASON_LOOKS: Record<Season, SeasonLook> = {
  winter: {
    name: 'Winter',
    mood: 'Bare birches at dusk: muted and still, with the snow and the moon sharp and white against it.',
    color: {
      light: {
        surface: '#e6e5e9',
        raised: '#f5f5f7',
        ink: '#161419',
        inkMuted: '#45414c',
        inkSubtle: '#6c6774',
        line: '#d1ced7',
        accent: '#7a4a26',
        accentAlt: '#4f6475',
        onAccent: '#ffffff',
        action: '#1b1920',
        onAction: '#ffffff',
        glow: '#ffffff',
      },
      dark: {
        surface: '#1e1c22',
        raised: '#27242c',
        ink: '#f6f6f8',
        inkMuted: '#c3bfca',
        inkSubtle: '#8f8a98',
        line: '#363240',
        accent: '#d2a67e',
        accentAlt: '#b4c4d4',
        onAccent: '#1e1c22',
        action: '#f4f5f7',
        onAction: '#1e1c22',
        glow: '#eef2f8',
      },
    },
    motif: 'snow',
    light: 'moon',
  },
  spring: {
    name: 'Spring',
    mood: 'Just after rain: the ground still dark from winter, a little new green coming through, clean light and a little mist.',
    color: {
      light: {
        surface: '#f3f5f0',
        raised: '#fcfdfa',
        ink: '#1a1e18',
        inkMuted: '#454b40',
        inkSubtle: '#6b7263',
        line: '#dde2d6',
        accent: '#3c7a14',
        accentAlt: '#3e7591',
        onAccent: '#ffffff',
        action: '#8fcc4a',
        onAction: '#1a1e18',
        glow: '#ffffff',
      },
      dark: {
        surface: '#1d1f1b',
        raised: '#262923',
        ink: '#f2f5ef',
        inkMuted: '#c6cbc0',
        inkSubtle: '#91988a',
        line: '#34382f',
        accent: '#a9dc6c',
        accentAlt: '#a9cfe0',
        onAccent: '#1d1f1b',
        action: '#a9dc6c',
        onAction: '#1d1f1b',
        glow: '#e9eee8',
      },
    },
    motif: 'rain',
    light: 'mist',
  },
  summer: {
    name: 'Summer',
    mood: 'Hot sun and the sea by day. By night a warm dusk, the first stars and fireflies.',
    color: {
      light: {
        surface: '#fdf5e3',
        raised: '#fffbf2',
        ink: '#1f1405',
        inkMuted: '#54401c',
        inkSubtle: '#7a6236',
        line: '#eedcb2',
        accent: '#0057a6',
        accentAlt: '#c2331a',
        onAccent: '#ffffff',
        action: '#0057a6',
        onAction: '#ffffff',
        glow: '#ffffff',
      },
      dark: {
        surface: '#2c1223',
        raised: '#38172d',
        ink: '#fff3ef',
        inkMuted: '#ecc6d0',
        inkSubtle: '#bc8fa0',
        line: '#4b2238',
        accent: '#ffc94a',
        accentAlt: '#7fd0ff',
        onAccent: '#2c1223',
        action: '#ffc94a',
        onAction: '#2c1223',
        glow: '#ffd96b',
      },
    },
    motif: 'fireflies',
    light: 'dusk',
  },
  fall: {
    name: 'Fall',
    mood: 'Rust, moss and walnut in a low sun, with a few leaves on their way down.',
    color: {
      light: {
        surface: '#f1dec4',
        raised: '#f9eedc',
        ink: '#2a1a12',
        inkMuted: '#583e2b',
        inkSubtle: '#7a5c44',
        line: '#dbc1a0',
        accent: '#9b3311',
        accentAlt: '#4e5c21',
        onAccent: '#fff8ee',
        action: '#9b3311',
        onAction: '#fff8ee',
        glow: '#ffb257',
      },
      dark: {
        surface: '#2e1b15',
        raised: '#3a251c',
        ink: '#f6e7d5',
        inkMuted: '#d7bda4',
        inkSubtle: '#a98a72',
        line: '#4f3528',
        accent: '#f29c64',
        accentAlt: '#b6c56f',
        onAccent: '#2e1b15',
        action: '#f29c64',
        onAction: '#2e1b15',
        glow: '#ff9a3c',
      },
    },
    motif: 'leaves',
    light: 'low-sun',
  },
}

function seasonTheme(): Theme {
  const fall = SEASON_LOOKS.fall
  return {
    id: 'season',
    name: 'Season',
    mood: 'Turns with the year: its own colours, light and motion for winter, spring, summer and fall.',
    defaultMode: 'dark',
    color: fall.color,
    type: { display: 'atkinson', displayWeight: 650, displayTracking: '-0.025em', displayScale: 1, displayLeading: 1.04, label: 'atkinson', labelCaps: false },
    shape: { radius: '20px' },
    press: 'lift',
    motif: fall.motif,
    light: fall.light,
    seasons: SEASON_LOOKS,
  }
}

/** A theme as it looks in a season. Themes that don't turn with the year look the same in all four. */
export const lookOf = (t: Theme, s: Season): Theme => {
  const l = t.seasons?.[s]
  return l ? { ...t, mood: l.mood, color: l.color, motif: l.motif, light: l.light } : t
}

export const themes: Theme[] = [
  {
    id: 'studio',
    name: 'Studio',
    mood: 'Cobalt all the way down, under a photographer’s softbox. The default.',
    defaultMode: 'dark',
    color: {
      light: {
        surface: '#e8ecf8',
        raised: '#ffffff',
        ink: '#0a1233',
        inkMuted: '#333d68',
        inkSubtle: '#5b648e',
        line: '#cbd3ea',
        accent: '#2440f0',
        accentAlt: '#d3541f',
        onAccent: '#ffffff',
        action: '#2440f0',
        onAction: '#ffffff',
        glow: '#ffffff',
      },
      dark: {
        surface: '#141b3b',
        raised: '#1c2549',
        ink: '#f3f5ff',
        inkMuted: '#bdc5e8',
        inkSubtle: '#8e98c4',
        line: '#2e3869',
        accent: '#a3b4ff',
        accentAlt: '#ffad80',
        onAccent: '#0a1233',
        action: '#f3f5ff',
        onAction: '#141b3b',
        glow: '#8ea6ff',
      },
    },
    type: { display: 'atkinson', displayWeight: 700, displayTracking: '-0.03em', displayScale: 1, displayLeading: 1.02, label: 'atkinson', labelCaps: false },
    shape: { radius: '12px' },
    press: 'lift',
    motif: 'none',
    light: 'softbox',
  },
  {
    id: 'showroom',
    name: 'Showroom',
    mood: 'A gallery, not a dashboard. Cool light overhead, warm light on the far wall, and one blue button.',
    inspiredBy: 'Tesla',
    defaultMode: 'dark',
    color: {
      light: {
        surface: '#f7f8fa',
        raised: '#ffffff',
        ink: '#171a20',
        inkMuted: '#393c41',
        inkSubtle: '#5c5e62',
        line: '#e1e3e7',
        accent: '#393c41',
        accentAlt: '#a65d17',
        onAccent: '#ffffff',
        action: '#3e6ae1',
        onAction: '#ffffff',
        glow: '#ffffff',
      },
      dark: {
        surface: '#1b2029',
        raised: '#242a35',
        ink: '#f3f5f8',
        inkMuted: '#c3c8d1',
        inkSubtle: '#8f96a3',
        line: '#343b48',
        accent: '#d3d8e0',
        accentAlt: '#ffc58a',
        onAccent: '#171a20',
        action: '#3e6ae1',
        onAction: '#ffffff',
        glow: '#eaf1ff',
      },
    },
    type: { display: 'jost', displayWeight: 500, displayTracking: '-0.01em', displayScale: 0.92, displayLeading: 1.06, label: 'jost', labelCaps: true },
    shape: { radius: '4px' },
    press: 'dim',
    motif: 'floor',
    light: 'strips',
  },
  {
    id: 'field',
    name: 'Field',
    mood: 'An instrument, not an app. Aluminium by day, a lit panel by night, and the sequencer always running.',
    inspiredBy: 'Teenage Engineering OP-1 field',
    defaultMode: 'dark',
    color: {
      light: {
        surface: '#d6d7d2',
        raised: '#e9e9e5',
        ink: '#0f0f0f',
        inkMuted: '#3c3d39',
        inkSubtle: '#5a5b56',
        line: '#b5b6b0',
        accent: '#953000',
        accentAlt: '#1d4cc9',
        onAccent: '#ffffff',
        action: '#ff6a13',
        onAction: '#0f0f0f',
        glow: '#ff6a13',
      },
      dark: {
        surface: '#16252a',
        raised: '#1e2f35',
        ink: '#eef4f3',
        inkMuted: '#a8bab9',
        inkSubtle: '#7d9190',
        line: '#2c4046',
        accent: '#ff9050',
        accentAlt: '#5fd6a4',
        onAccent: '#0f0f0f',
        action: '#ff6a13',
        onAction: '#0f0f0f',
        glow: '#ff6a13',
      },
    },
    type: { display: 'martian', displayWeight: 500, displayTracking: '-0.05em', displayScale: 0.7, displayLeading: 1.14, label: 'martian', labelCaps: true },
    shape: { radius: '8px' },
    press: 'sink',
    motif: 'panel',
    light: 'sequencer',
  },
  {
    id: 'paper',
    name: 'Paper',
    mood: 'E-paper: warm stock, black ink, a book face, and only the light from the window.',
    inspiredBy: 'reMarkable',
    defaultMode: 'dark',
    color: {
      light: {
        surface: '#f1eee4',
        raised: '#f9f7f1',
        ink: '#141414',
        inkMuted: '#46453e',
        inkSubtle: '#6c6a63',
        line: '#bdb9ad',
        accent: '#141414',
        accentAlt: '#874630',
        onAccent: '#f1eee4',
        action: '#141414',
        onAction: '#f1eee4',
        glow: '#fffbef',
      },
      dark: {
        surface: '#262624',
        raised: '#2e2e2b',
        ink: '#e8e6df',
        inkMuted: '#b8b6ae',
        inkSubtle: '#8f8e87',
        line: '#4a4a44',
        accent: '#e8e6df',
        accentAlt: '#c98d72',
        onAccent: '#1a1a18',
        action: '#e8e6df',
        onAction: '#1a1a18',
        glow: '#d9e0ee',
      },
    },
    type: { display: 'literata', displayWeight: 500, displayTracking: '-0.015em', displayScale: 0.95, displayLeading: 1.02, label: 'atkinson', labelCaps: false },
    shape: { radius: '2px' },
    press: 'invert',
    motif: 'grain',
    light: 'window',
  },
  seasonTheme(),
  {
    id: 'deck',
    name: 'Deck',
    mood: 'The deck that won me the job: heavy type, two coloured beams and a haze.',
    defaultMode: 'dark',
    color: {
      light: {
        surface: '#eee9fb',
        raised: '#fbfaff',
        ink: '#0d0b17',
        inkMuted: '#413c56',
        inkSubtle: '#686282',
        line: '#d6cdee',
        accent: '#5a3ed5',
        accentAlt: '#c2531a',
        onAccent: '#ffffff',
        action: '#5a3ed5',
        onAction: '#ffffff',
        glow: '#7c5cff',
      },
      dark: {
        surface: '#22163b',
        raised: '#2c1f49',
        ink: '#f7f3ff',
        inkMuted: '#c9c0e4',
        inkSubtle: '#9b90bd',
        line: '#3e305f',
        accent: '#b9a0ff',
        accentAlt: '#ff9f5e',
        onAccent: '#0d0b17',
        action: '#f7f3ff',
        onAction: '#22163b',
        glow: '#9d7bff',
      },
    },
    type: { display: 'atkinson', displayWeight: 800, displayTracking: '-0.04em', displayScale: 1, displayLeading: 1.0, label: 'atkinson', labelCaps: false },
    shape: { radius: '16px' },
    press: 'lift',
    motif: 'stage',
    light: 'beams',
  },
]

export const DEFAULT_THEME = 'studio'
export const themeById: Record<string, Theme> = Object.fromEntries(themes.map((t) => [t.id, t]))

/** The CSS variable each color token writes. Components use these through Tailwind. */
export const colorVars: Record<keyof ColorTokens, string> = {
  surface: '--surface',
  raised: '--raised',
  ink: '--ink',
  inkMuted: '--ink-muted',
  inkSubtle: '--ink-subtle',
  line: '--line',
  accent: '--accent',
  accentAlt: '--accent-alt',
  onAccent: '--on-accent',
  action: '--action',
  onAction: '--on-action',
  glow: '--glow',
}

/** What each press token does to an element marked .press, while it's held down. */
const pressCss: Record<Press, string> = {
  lift: 'transform:translateY(1px) scale(.985)',
  dim: 'filter:brightness(.88)',
  sink: 'transform:translateY(2px);box-shadow:inset 0 2px 0 rgb(0 0 0 / .25)',
  invert: 'filter:invert(1)',
}

/*
 * A band is a stretch of page that always wears its theme's dark palette, so
 * it reads as a different room: a dark wall across a light page, and a step
 * deeper than the page in dark mode. Selected work on the home page sits on
 * one. Every theme keeps its own hue there; only the surface goes deeper.
 */
const deepen = (hex: string, by = 0.26) =>
  '#' +
  [1, 3, 5]
    .map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - by)).toString(16).padStart(2, '0'))
    .join('')
/** The band's surface in dark mode: the dark page, deeper. */
export const bandSurface = (t: Theme) => deepen(t.color.dark.surface)

/** Every theme, in both modes, as one stylesheet. Studio in its default mode is also the fallback. */
export function themeCss() {
  const block = (t: Theme, m: Mode) => {
    const c = t.color[m]
    const vars = [
      ...Object.entries(colorVars).map(([k, v]) => `${v}:${c[k as keyof ColorTokens]}`),
      `--font-display:var(${faces[t.type.display].var})`,
      `--font-label:var(${faces[t.type.label].var})`,
      `--display-weight:${t.type.displayWeight}`,
      `--display-tracking:${t.type.displayTracking}`,
      `--display-scale:${t.type.displayScale}`,
      `--display-leading:${t.type.displayLeading}`,
      `--label-case:${t.type.labelCaps ? 'uppercase' : 'none'}`,
      `--label-tracking:${t.type.labelCaps ? '0.12em' : '0'}`,
      `--label-size:${t.type.labelCaps ? '12.5px' : '15px'}`,
      `--radius:${t.shape.radius}`,
      `color-scheme:${m}`,
    ]
    return vars.join(';')
  }
  const studio = themeById[DEFAULT_THEME]
  // A theme that turns with the year writes one block per season, keyed by html[data-season].
  const looks = (t: Theme): [string, Theme][] =>
    t.seasons ? [['', t], ...SEASONS.map((s) => [`[data-season="${s}"]`, lookOf(t, s)] as [string, Theme])] : [['', t]]
  return [
    `:root{${block(studio, studio.defaultMode)}}`,
    ...themes.flatMap((t) =>
      looks(t).flatMap(([sel, l]) => (['light', 'dark'] as const).map((m) => `html[data-theme="${t.id}"]${sel}[data-mode="${m}"]{${block(l, m)}}`)),
    ),
    ...themes.map((t) => `html[data-theme="${t.id}"] .press:active{${pressCss[t.press]}}`),
    ...themes.flatMap((t) => looks(t).map(([sel, l]) => `html[data-theme="${t.id}"]${sel} .band{${block(l, 'dark')}}`)),
    ...themes.flatMap((t) => looks(t).map(([sel, l]) => `html[data-theme="${t.id}"]${sel}[data-mode="dark"] .band{--surface:${bandSurface(l)}}`)),
  ].join('\n')
}

// --------------------------------------------------------------- contrast
const lum = (hex: string) => {
  const ch = (i: number) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * ch(1) + 0.7152 * ch(3) + 0.0722 * ch(5)
}
export const contrast = (a: string, b: string) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

/** Every readable pair, in every theme, season and mode. Returns the failures. */
export function contrastProblems() {
  const out: string[] = []
  const all = themes.flatMap((t) => (t.seasons ? SEASONS.map((s) => ({ ...lookOf(t, s), name: `${t.name} (${t.seasons![s].name})` })) : [t]))
  for (const t of all)
    for (const m of ['light', 'dark'] as const) {
      const c = t.color[m]
      const need = (fg: keyof ColorTokens, bg: keyof ColorTokens, min: number) => {
        const r = contrast(c[fg], c[bg])
        if (r < min) out.push(`${t.name} ${m}: ${fg} on ${bg} is ${r.toFixed(2)}:1, needs ${min}:1`)
      }
      need('ink', 'surface', 7)
      need('ink', 'raised', 7)
      need('inkMuted', 'surface', 4.5)
      need('inkMuted', 'raised', 4.5)
      need('inkSubtle', 'surface', 3)
      need('accent', 'surface', 4.5)
      need('accentAlt', 'surface', 3)
      need('onAccent', 'accent', 4.5)
      need('onAction', 'action', 4.5)
    }
  // A band in dark mode is the dark palette on a deeper surface.
  for (const t of all) {
    const c = t.color.dark
    const deep = bandSurface(t)
    for (const [fg, min] of [['ink', 7], ['inkMuted', 4.5], ['inkSubtle', 3], ['accent', 4.5]] as const) {
      const r = contrast(c[fg], deep)
      if (r < min) out.push(`${t.name} band: ${fg} on the deeper surface is ${r.toFixed(2)}:1, needs ${min}:1`)
    }
  }
  return out
}
