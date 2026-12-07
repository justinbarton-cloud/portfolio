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
      text: 'The Act covers consumer services, and enterprise software usually sits outside it. GreenLake sat close to the line, because anyone could go to HPE’s website, create a personal account and start using it. A government customer also needed a full accessibility audit before it would sign. Accessibility was already affecting a sale.',
    },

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
    {
      kind: 'list',
      items: [
        { lead: 'Aruba Central', text: 'Its existing regions' },
        { lead: 'Compute Ops Management', text: 'EU Central' },
        { lead: 'OpsRamp', text: 'Germany' },
        { lead: 'Sustainability Insight Center', text: 'EU Central' },
        { lead: 'GreenLake Flex', text: 'US West' },
      ],
    },

    { kind: 'h', text: 'What the workshop changed in the design' },
    {
      kind: 'list',
      items: [
        { lead: 'Explain what choosing a region changes', text: 'Nothing told you why you’d pick one region over another.' },
        { lead: 'Explain the wait', text: 'A new service sat empty for a day, with nothing saying it was still collecting data.' },
        { lead: 'Tell people where to go', text: 'Their engineers lived in Aruba Central and their admins in OpsRamp. The question they kept coming back to was which tool to open, and when.' },
      ],
    },
    {
      kind: 'p',
      text: 'The workshop changed what I asked Product to prioritize. The North Star dashboard I’d shown our team the day before had to tell users which tool to open, why a service was still empty and where its data lived. A common workspace helped only when people knew what to do once they got there.',
    },
    {
      kind: 'figure',
      picture: {
        src: '/work/services-centric-ux-architecture/675c59557e121927424df91c_n-star-glp-dashboard.jpeg',
        w: 1920,
        h: 1080,
        alt: 'The GreenLake North Star home for a Greater Europe IT Ops workspace: pinned services for Morpheus, OpsRamp and Aruba Central, a private cloud summary, VM charts from OpsRamp and quick actions that say which product each one opens.',
        caption: 'The North Star home: one workspace, every product’s signal on one page, and each action labeled with the product it opens.',
      },
    },

    { kind: 'h', text: 'Engineering wanted OpsRamp in front of customers fast. Europe needed it built right.' },
    {
      kind: 'p',
      text: 'Engineering proposed sending customers from GreenLake into OpsRamp’s existing interface. That was the shortest route for the US launch. For Europe, it would leave each product team solving accessibility and localization on its own. I put those two costs side by side for Product and Engineering, and Product helped us weigh them. We kept the faster US path and made the shared interface, with its accessibility and localization work, the plan for Europe.',
    },
    {
      kind: 'list',
      ordered: true,
      items: [
        { lead: 'We split the launch', text: 'US customers got OpsRamp fast, through the API, without the shell.' },
        { lead: 'Europe waited', text: 'For the shell, and the full accessibility and localization work.' },
        { lead: 'Where it stood', text: 'Under way when I left in January 2026, with Henkel waiting.' },
      ],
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
        src: '/work/global-accessibility-hpe/a11y-principles.png',
        w: 1123,
        h: 546,
        alt: 'The four accessibility principles from the HPE Design System: perceivable, operable, understandable and robust',
        caption: 'The design system’s four accessibility principles, the same four WCAG is built on.',
      },
    },

    { kind: 'h', text: 'The people who carried it' },
    {
      kind: 'list',
      items: [
        { lead: 'Two accessibility consultants', text: 'They ran the audits customers needed for contracts. They also sat with product designers, so accessibility got fixed at design time, before a feature reached an auditor.' },
        { lead: 'Lauren and Marina', text: 'Lauren, a senior UX researcher, and Marina, a senior product designer on the team I started in Galway, led the design team’s accessibility work. Marina is one of the strongest accessibility advocates I know. The two of them spoke about it at CSUN, the assistive technology conference.' },
      ],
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

    { kind: 'h', text: 'How we tested language and formats in market' },
    {
      kind: 'list',
      items: [
        { lead: 'Translation', text: 'A mature translation team worked with in-country consultancies to get the language right.' },
        { lead: 'Testing in market', text: 'Support staff, salespeople and consultants tested what we shipped from HPE’s hubs and offices around the world, and told us fast when it didn’t land.' },
        { lead: 'Adopt first', text: 'When a region needed a language or a capability quickly, the fix was usually helping that product team adopt the design system and Global Preferences. Each team still had to adopt the pattern and check it with its own users.' },
      ],
    },

    { kind: 'h', text: 'The European markets GreenLake served' },
    {
      kind: 'p',
      text: 'Henkel was the customer my team met. Here are five more that HPE named in public between 2024 and January 2026, when I left. Each one’s on GreenLake or HPE Aruba Networking.',
    },
    {
      kind: 'logos',
      title: 'European customers HPE named in public announcements',
      caption: 'Each logo links to where the customer was named. The announcements show HPE’s European reach. They say nothing about which accessibility features each customer used.',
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
