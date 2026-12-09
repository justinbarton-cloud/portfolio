import type { Case } from '../types'

// HPE GreenLake, 2021 to 2025. Screens use sample data.
const work: Case = {
  id: 'global-accessibility-hpe',
  title: 'Building accessibility into HPE GreenLake',
  summary:
    'Acquisitions brought different interfaces, and European customers needed accessibility, local formats and control over where data lived. I helped Product and Engineering agree on what GreenLake should solve once and what each product and region still had to check.',
  chapter: 'hpe',
  company: 'Hewlett Packard Enterprise',
  role: 'Head of Product Design, HPE GreenLake',
  timeframe: '2021 to 2025',
  date: '2025-01',
  tags: ['accessibility', 'design-leadership', 'systems'],
  share: 'public',
  deep: true,
  cover: {
    src: '/work/global-accessibility-hpe/global-preferences.png',
    w: 2400,
    h: 1403,
    alt: 'GreenLake with the Edit preferences panel open, showing language, date and time format, unit of measure, currency and temperature unit',
  },
  walkthrough: {
    device: 'browser',
    intro: 'Click through how an acquired product picks up the platform’s language and formats.',
    steps: [
      {
        screen: {
          src: '/work/scaling-platform-ux/opsramp-after.png',
          w: 2400,
          h: 1390,
          alt: 'OpsRamp topology maps inside the GreenLake shell, with the global header on top and service navigation on the left.',
        },
        url: 'greenlake.hpe.com/opsramp/infrastructure/topology-maps',
        title: 'An acquired product, inside the shell',
        caption: 'OpsRamp came to GreenLake through an acquisition. Inside the shared shell it gets the platform’s header, and with it the person’s own preferences.',
        hotspot: { x: 93, y: 0.5, w: 6, h: 6, label: 'Open account preferences' },
      },
      {
        screen: {
          src: '/work/scaling-platform-ux/global-preferences.png',
          w: 2400,
          h: 1403,
          alt: 'The Edit preferences panel open beside OpsRamp, listing language, date and time format, unit of measure, currency and temperature unit.',
        },
        url: 'greenlake.hpe.com/opsramp/infrastructure/topology-maps',
        title: 'Global Preferences, set once',
        caption: 'The preferences GreenLake provides inside OpsRamp: language, date and time format, units, currency and temperature. Global Preferences shipped, and support varied by product and market.',
      },
    ],
  },
  body: [
    { kind: 'h', text: 'The problem' },
    {
      kind: 'p',
      text: 'When HPE acquired a product, GreenLake inherited its interface and its accessibility gaps. Customers worked across several HPE products, but keyboard navigation, screen reader behavior and local formats could change at every boundary. Fixing those differences inside each acquisition meant every product team solving them again.',
    },
    {
      kind: 'figure',
      picture: {
        src: '/work/scaling-platform-ux/opsramp-before.png',
        w: 2560,
        h: 1230,
        alt: 'The original OpsRamp topology view, with its own header and a narrow icon rail, before it joined GreenLake.',
        caption: 'OpsRamp before it joined GreenLake: its own brand, its own patterns, its own accessibility.',
      },
    },

    { kind: 'h', text: 'Why Europe came first' },
    {
      kind: 'p',
      text: 'GreenLake started in the US, and growing it outside the US was the plan. Europe was the biggest part of it. When the European Accessibility Act became law, my team raised what it could mean for us right away. Nobody had to ask.',
    },
    {
      kind: 'p',
      text: 'The Act covers consumer services, and enterprise software usually sits outside it. GreenLake was closer to the line than it looked, for three reasons.',
    },
    {
      kind: 'list',
      items: [
        { icon: 'store', lead: 'Consumer services ran on it', text: 'GreenLake is a cloud platform, and companies ran online stores and financial services on it. The law could reach us through them.' },
        { icon: 'people', lead: 'Anyone could sign up', text: 'A person could create an account on HPE’s website and start using it, so it was mass market too.' },
        { icon: 'receipt', lead: 'Contracts asked for it anyway', text: 'Any customer can write accessibility into a contract to limit its own liability. A government customer needed a full audit before it would sign.' },
      ],
    },
    { kind: 'art', art: 'europe' },

    { kind: 'h', text: 'Henkel wanted every service in one workspace, and its data in Germany' },
    { kind: 'logos', title: 'Henkel', items: [{ name: 'Henkel', src: '/work/global-accessibility-hpe/logos/henkel.svg', source: 'https://www.henkel.com/', note: 'Düsseldorf, Germany' }] },
    {
      kind: 'p',
      text: 'At a workshop with Henkel, we heard three requests.',
    },
    {
      kind: 'list',
      items: [
        { lead: 'One view of everything', text: 'Networking, private cloud and observability, together in one place.' },
        { lead: 'One workspace', text: '“We don’t want multiple workspaces!”' },
        { lead: 'Their data in Frankfurt', text: 'Under the strictest reading of GDPR. Most of our European customers asked for the same.' },
      ],
    },
    {
      kind: 'p',
      text: 'I spent a full day in May 2024 with Henkel, the company behind Loctite, Persil and Schwarzkopf, at its office in Stamford, Connecticut. Most of Henkel’s manufacturing runs across Europe. Product and engineering leads from across GreenLake came too. We walked them through provisioning a service into the region of their choice, without creating a second workspace. By the end they’d agreed to one workspace, with each service in the region its data needed.',
    },
    {
      kind: 'stats',
      items: [
        { value: '1', label: 'Workspace, where they’d had two' },
        { value: '5', label: 'Services in it, each in the region its data needed' },
      ],
    },

    { kind: 'h', text: 'What the workshop changed in the design' },
    {
      kind: 'p',
      text: 'A day on site with a customer shows you what a screen never explained. Henkel’s team kept running into the same thing: the product didn’t say why. Why pick one region over another. Why a new service sat empty for a day while it collected data. Which tool to open, when their engineers lived in Aruba Central and their admins in OpsRamp.',
    },
    {
      kind: 'p',
      text: 'So every screen had to explain itself, and that changed what I asked Product to prioritize. A common workspace helped only when people knew what to do once they got there.',
    },
    {
      kind: 'figure',
      picture: {
        src: '/work/global-accessibility-hpe/morpheus-onboarding.png',
        w: 1920,
        h: 1080,
        alt: 'Morpheus inside GreenLake, in a workspace called Greater Europe IT Ops. A Welcome to Morpheus dialog offers a tour, and a getting started checklist sits beside the dashboard.',
        caption: 'One example: Morpheus joining GreenLake, with a welcome tour and a getting started checklist, so the screen says what to do first.',
      },
    },

    { kind: 'h', text: 'HPE wanted to sell OpsRamp under GreenLake fast. Europe needed the shared interface.' },
    {
      kind: 'p',
      text: 'HPE wanted OpsRamp in front of customers quickly, so it could sell it as part of GreenLake. Engineering had a way to do that without the shared interface. GreenLake’s identity and access management would work in the background through APIs, and customers would keep using OpsRamp’s own interface. It was the shortest route for the US launch. For Europe, it would leave every product team solving accessibility and localization alone. I put the two costs side by side for Product and Engineering, and we agreed to split the launch.',
    },
    {
      kind: 'figure',
      picture: {
        src: '/work/global-accessibility-hpe/shell-structure.png',
        w: 2000,
        h: 1196,
        alt: 'A diagram of the GreenLake shell: a global header across the top, service navigation on the left, the content region in the center and a contextual panel on the right.',
        caption: 'The shell every product joins: a global header, service navigation on the left, the product in the center and a contextual panel on the right.',
      },
    },
    {
      kind: 'list',
      ordered: true,
      items: [
        { lead: 'The US went first', text: 'Customers got OpsRamp fast, in its own interface, with GreenLake’s identity and access behind it.' },
        { lead: 'Europe waited for the shell', text: 'With the accessibility and localization work done once, in the shared interface.' },
      ],
    },
    {
      kind: 'figure',
      picture: {
        src: '/work/global-accessibility-hpe/opsramp-own-interface.png',
        w: 2000,
        h: 1124,
        alt: 'OpsRamp’s Network Performance Management page in its own interface, with OpsRamp’s header and tabs and no GreenLake shell around it.',
        caption: 'OpsRamp in its own interface, without the shell. That’s what the US launch kept.',
      },
    },
    {
      kind: 'p',
      text: 'The Europe work was still under way when I left in January 2026, with Henkel waiting for it.',
    },

    { kind: 'h', text: 'What we built into the shared components' },
    {
      kind: 'p',
      text: 'We audited the shared components for keyboard navigation, contrast and screen reader support. We also gave product teams a shared way to handle longer text and different scripts. Adopting those components gave a team a head start. It still had to check its complete workflow.',
    },
    {
      kind: 'stats',
      items: [
        { value: '2.1 AA', label: 'The WCAG level every component was audited to' },
        { value: '10', label: 'Languages the platform had to handle' },
        { value: '1', label: 'Place for each person to set their language and formats' },
      ],
    },
    {
      kind: 'list',
      items: [
        { lead: 'Accessible components', text: 'Contrast, keyboard navigation and screen reader support, audited component by component. A product that adopts the component inherits the fix.' },
        { lead: 'Languages and scripts', text: 'Text expansion and different script orientations were some of the hardest problems we had. A dedicated part of the design system team solved them inside the components.' },
        { lead: 'Global Preferences', text: 'Language, date and time format, unit of measure, currency and temperature, in one place. It shipped, and it kept growing to cover more product families.' },
        { lead: 'Ten languages', text: 'English, French, German, Italian, Japanese, Korean, Portuguese, Simplified Chinese, Spanish and Traditional Chinese. A product could support fewer, depending on how mature it was in each market.' },
      ],
    },
    {
      kind: 'figure',
      picture: {
        src: '/work/global-accessibility-hpe/design-system-templates.png',
        w: 1591,
        h: 1289,
        alt: 'Cards from the HPE design system’s templates: filtering, selector, popover, wizard, navigation, global header, empty state, global notifications and code blocks, each with a small drawing.',
        caption: 'Templates from the shared design system, from filtering and wizards to the global header and global notifications. A product that adopted them inherited their fixes.',
      },
    },

    { kind: 'h', text: 'Accessible before anyone builds it' },
    {
      kind: 'p',
      text: 'Accessibility only stuck when Product, Design and Engineering all worked from it, from the start. Fixing it after the build is the most expensive way to do it. So we moved it to the front of the work, on all three sides.',
    },
    {
      kind: 'list',
      items: [
        { icon: 'check', lead: 'Product', text: 'Accessibility review became a required step. A feature wasn’t done until it met the criteria.' },
        { icon: 'layers', lead: 'Design', text: 'Checklists in the Figma templates, so a designer checks the work while making it, with two accessibility consultants beside the team.' },
        { icon: 'code', lead: 'Engineering', text: 'Built from designs that were already accessible, with audited components and automated checks that ran early.' },
      ],
    },
    {
      kind: 'p',
      text: 'Designers could find and fix problems before a feature reached production. We didn’t measure the time that saved. We expected fewer problems late in the build, when they cost the most to fix.',
    },
    {
      kind: 'figure',
      picture: {
        src: '/work/global-accessibility-hpe/a11y-checklist.png',
        w: 2231,
        h: 1315,
        alt: 'Accessibility checklists for the design phase and the QA phase, each item linked to its WCAG criterion, beside a list of Figma plugins',
        caption: 'Checklists built into the Figma templates, so a designer checks the work while making it. Each item links to its WCAG criterion.',
      },
    },

    { kind: 'h', text: 'A European market needed more than translation' },
    {
      kind: 'p',
      text: 'Selling a product in a new market takes more than its words in a new language. It has to keep data where the law wants it, meet the region’s standards, and be something HPE could support there.',
    },
    // JUSTIN: add the trade and supportability considerations, in your words, as cards like these.
    {
      kind: 'list',
      items: [
        { icon: 'language', lead: 'Language', text: 'Ten languages, translated with in-country consultancies.' },
        { icon: 'globe', lead: 'Local formats', text: 'Dates, times, units, currency and temperature, set once in Global Preferences.' },
        { icon: 'server', lead: 'Where data lives', text: 'Frankfurt, under the strictest reading of GDPR, for most European customers.' },
        { icon: 'shield', lead: 'Regional standards', text: 'Components audited to WCAG 2.1 AA, and an EN 301 549 conformance report from HPE on request.' },
        { icon: 'support', lead: 'Support in market', text: 'HPE’s support hubs and offices in dozens of countries.' },
        { icon: 'check', lead: 'Tested in market', text: 'Support staff, salespeople and consultants tried what we shipped, and told us fast.' },
      ],
    },
    {
      kind: 'p',
      text: 'When a region needed a language or a capability quickly, the fix was usually helping that product team adopt the design system and Global Preferences. Each team still had to check it with its own users.',
    },

    { kind: 'h', text: 'A fix just for Henkel wouldn’t have sold to anyone else' },
    {
      kind: 'p',
      text: 'Henkel was the customer my team met. We could have patched GreenLake to get Henkel out the door, and then patched it again for every customer after. Accessibility built into the platform was part of how HPE won more of Europe, including these five, named in public between 2024 and January 2026, when I left. That’s why we solved it once, in the shared interface, so the next customer got it too.',
    },
    {
      kind: 'logos',
      title: 'European customers HPE named in public announcements',
      caption: 'Each logo links to where HPE named the customer. Each one’s on GreenLake or HPE Aruba Networking.',
      items: [
        { name: 'Danfoss', src: '/work/global-accessibility-hpe/logos/danfoss.svg', note: 'Denmark, April 2024', source: 'https://e3mag.com/en/danfoss-chooses-hpe-greenlake-for-its-hybrid-cloud-journey/' },
        {
          name: 'FC Barcelona',
          src: '/work/global-accessibility-hpe/logos/fc-barcelona.svg',
          note: 'Spain, June 2024',
          source: 'https://markets.financialcontent.com/prnews/article/bizwire-2024-6-11-fc-barcelona-and-hewlett-packard-enterprise-join-forces-to-offer-fans-the-best-customized-espai-bara-experience',
        },
        { name: 'Everton', note: 'England, June 2024, HPE Aruba Networking', source: 'https://www.evertonfc.com/news/2024/june/17/hpe-aruba-networking-to-help-connect-new-everton-stadium/' },
        { name: 'Barclays', src: '/work/global-accessibility-hpe/logos/barclays.svg', note: 'UK, September 2024', source: 'https://www.datacenterdynamics.com/en/news/barclays-expands-hpe-greenlake-contract/' },
        {
          name: 'Nationwide',
          note: 'UK, November 2024',
          source: 'https://www.intelligentcio.com/eu/2024/11/19/nationwide-building-society-delivers-on-hybrid-cloud-vision-by-migrating-on-premises-it-estate-to-hpe-greenlake-cloud/',
        },
      ],
    },

    { kind: 'h', text: 'What changed' },
    {
      kind: 'p',
      text: 'The design system audit showed, product by product, where each one had drifted, and those gaps doubled as a map of accessibility risk.',
    },
    {
      kind: 'stats',
      items: [
        { value: '6', label: 'Categories in the initial design system audit, accessibility readiness among them' },
        { value: '20%', label: 'OpsRamp’s initial design system audit score, across the six categories' },
      ],
    },
    {
      kind: 'p',
      text: 'OpsRamp’s plan put shared-component adoption and accessibility work in the same phase. That phase was just starting when I left in January 2026, so I don’t have a measured compliance or adoption outcome for it.',
    },
  ],
  team: [
    { name: 'Lauren', role: 'Senior UX Researcher', did: 'Co-led accessibility across the design team, and spoke about it at CSUN.' },
    {
      name: 'Marina',
      role: 'Senior Product Designer, Galway',
      did: 'Co-led accessibility, and spoke about it at CSUN.',
    },
    {
      name: 'The accessibility consultants',
      role: 'Two, on the design team',
      did: 'Ran the audits customers needed before signing, and worked with product designers on accessibility by design.',
    },
    {
      name: 'The HPE Design System team',
      role: 'Component library and tokens',
      did: 'Solved text expansion and script orientation inside the components, so every product inherited the fix.',
    },
  ],
}

export default work
