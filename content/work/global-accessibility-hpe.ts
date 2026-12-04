import type { Case } from '../types'

// HPE GreenLake, 2021 to 2025. Screens use sample data.
const work: Case = {
  id: 'global-accessibility-hpe',
  title: 'Europe’s accessibility law put every acquired product at risk, so we fixed it in the design system',
  summary:
    'HPE GreenLake was sold worldwide, much of it through acquired products with uneven accessibility. We made compliance and language support part of the design system, so a product became compliant by adopting the components.',
  chapter: 'hpe',
  company: 'Hewlett Packard Enterprise',
  role: 'Head of Product Design, a director-scope role reporting to HPE GreenLake’s Senior Director of UX',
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
        caption: 'Language, date and time format, units, currency and temperature, set once by the person and honored by every product. No product builds its own.',
      },
    ],
  },
  body: [
    { kind: 'h', text: 'The problem' },
    {
      kind: 'p',
      text: 'HPE sells all over the world, and so did GreenLake, the cloud platform my team designed. That reach is the point of a cloud platform. It’s also the risk.',
    },
    {
      kind: 'list',
      items: [
        { lead: 'One gap reaches everyone', text: 'A server sits in a data center and a few people touch it. A SaaS product lands in front of every user at every customer, so one accessibility gap repeats across every account in every country.' },
        { lead: 'Every acquisition brought its own UI', text: 'HPE grew by buying companies. Morpheus Data and Juniper Networks, two of the most recent, had real share in Europe, and each came with its own level of accessibility.' },
        { lead: 'And its own exposure', text: 'When HPE bought a company, it bought that exposure too.' },
      ],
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
      kind: 'list',
      ordered: true,
      items: [
        { lead: 'The Act covers consumer services', text: 'Enterprise software usually sits outside it. GreenLake didn’t, quite.' },
        { lead: 'Anyone could sign up', text: 'Our customers were enterprises, but anyone could go to HPE’s website, create a personal account and start using it. That made GreenLake look a lot more like a mass market service than a contract-only product.' },
        { lead: 'Contracts decided it', text: 'A government customer needed a full accessibility audit before it would sign. Compliance wasn’t a someday problem for us. It decided deals.' },
      ],
    },

    { kind: 'h', text: 'Henkel wanted every service in one workspace, and its data in Germany' },
    { kind: 'logos', title: 'Henkel', items: [{ name: 'Henkel', src: '/work/global-accessibility-hpe/logos/henkel.svg', source: 'https://www.henkel.com/', note: 'Düsseldorf, Germany' }] },
    {
      kind: 'p',
      text: 'I spent a full day in May 2024 with Henkel, the company behind Loctite, Persil and Schwarzkopf, at its office in Stamford, Connecticut. Most of Henkel’s manufacturing runs across Europe. Product and engineering leads from across GreenLake came too. We heard three plain asks.',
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
      text: 'We answered the data question that day. We walked them through provisioning a service into the region of their choice, and that settled it. By the end they’d agreed to one workspace, with each service in the region its data needed.',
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
        { lead: 'Say why a region', text: 'Nothing told you why you’d pick one region over another.' },
        { lead: 'Explain the wait', text: 'A new service sat empty for a day, with nothing saying it was still collecting data.' },
        { lead: 'Tell people where to go', text: 'Their engineers lived in Aruba Central and their admins in OpsRamp. The question they kept coming back to was which tool to open, and when.' },
      ],
    },
    {
      kind: 'p',
      text: 'That last one was the North Star dashboard I’d shown our team the day before, and I argued it deserved a place on the roadmap. It looks small. To a customer running several of our products, it’s the product. I explained the work differently after that day: language and accessibility were the floor, and going international also meant knowing where a customer’s data lives.',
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
      text: 'HPE is an engineering company. Most of what it sells is servers, storage and networking, and the cloud platform raised UI questions the organization hadn’t had to answer before. OpsRamp was the first big test.',
    },
    {
      kind: 'list',
      items: [
        { lead: 'Engineering’s plan', text: 'Skip the UI. Customers would sign in through GreenLake and land in OpsRamp’s own interface, outside the shell. For most OpsRamp customers in the US, that worked fine.' },
        { lead: 'What Europe needed', text: 'To meet the European Accessibility Act and sell to customers like Henkel, OpsRamp needed the accessibility built into the HPE Design System, plus localization for every country Henkel ran in.' },
        { lead: 'The faster fix', text: 'The first proposal was for the OpsRamp team to add accessibility to its own interface. That was faster, and it didn’t scale. Our customers worked across several HPE products, so a separate fix in each one meant inconsistency, friction and legal risk, product by product.' },
      ],
    },
    {
      kind: 'p',
      text: 'The push came from design. Our accessibility consultants kept the Act in front of us, while engineering tended to treat accessibility as a checklist, with the minimum as the acceptance criteria. So we made the case in engineering’s terms: what it would cost to fix accessibility once per product, against once in the platform. Product helped run the conversation and weigh the two costs. The cost was what brought engineering with us.',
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

    { kind: 'h', text: 'We fixed it once, in the design system' },
    {
      kind: 'p',
      text: 'We couldn’t rewrite every acquired product. We could make the components they were adopting compliant. So that’s where we put the work, because it was the part a design org controls.',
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
        { lead: 'Accessible components', text: 'Contrast, keyboard navigation and screen reader support, audited component by component. A product that adopts the component inherits the fix. HPE’s published commitment today names Section 508, WCAG 2.2 and EN 301 549, the European standard.' },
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
        { lead: 'Two accessibility consultants', text: 'They sat on the design team. Audits came first, because contracts depended on them. Their ongoing job was sitting with product designers to get accessibility right at design time, before anything reached an auditor.' },
        { lead: 'Lauren and Marina', text: 'Lauren, a senior UX researcher, and Marina, a senior product designer on the team I started in Galway, led the work. Marina is one of the strongest accessibility advocates I know. The two of them spoke about it at CSUN, the assistive technology conference.' },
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

    { kind: 'h', text: 'How it reached each country' },
    {
      kind: 'list',
      items: [
        { lead: 'Translation', text: 'A mature translation team worked with in-country consultancies to get the language right.' },
        { lead: 'Testing in market', text: 'Support staff, salespeople and consultants tested what we shipped from HPE’s hubs and offices around the world, and told us fast when it didn’t land.' },
        { lead: 'Adoption over new design', text: 'When a region needed a language or a capability quickly, the fix was usually helping that product team adopt the design system and Global Preferences. The system did the work once. Each team’s job was to take it.' },
      ],
    },

    { kind: 'h', text: 'The same fix reached customers all over Europe' },
    {
      kind: 'p',
      text: 'Henkel was one customer of many. Every European customer landed on the same platform and the same design system, so the language and formats we fixed once reached all of them. Here are five that HPE named in public between 2024 and January 2026, when I left. Each one’s on GreenLake or HPE Aruba Networking.',
    },
    {
      kind: 'logos',
      title: 'European customers HPE named while I was there',
      caption: 'Each logo links to where the customer was named. Henkel, above, is the one I met.',
      items: [
        { name: 'Danfoss', src: '/work/global-accessibility-hpe/logos/danfoss.svg', note: 'Denmark, April 2024', source: 'https://e3mag.com/en/danfoss-chooses-hpe-greenlake-for-its-hybrid-cloud-journey/' },
        {
          name: 'FC Barcelona',
          src: '/work/global-accessibility-hpe/logos/fc-barcelona.svg',
          note: 'Spain, June 2024',
          source: 'https://markets.financialcontent.com/prnews/article/bizwire-2024-6-11-fc-barcelona-and-hewlett-packard-enterprise-join-forces-to-offer-fans-the-best-customized-espai-bara-experience',
        },
        { name: 'Everton', note: 'England, June 2024', source: 'https://www.evertonfc.com/news/2024/june/17/hpe-aruba-networking-to-help-connect-new-everton-stadium/' },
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
      text: 'I don’t have a number for this one. Becoming compliant stopped being a project. For an acquired product it became one workflow: adopt the components.',
    },
    {
      kind: 'stats',
      items: [
        { value: '6', label: 'Things the design system audit graded, accessibility readiness among them' },
        { value: '20%', label: 'OpsRamp’s grade on its first audit' },
      ],
    },
    {
      kind: 'list',
      ordered: true,
      items: [
        { lead: 'The audit mapped the risk', text: 'When I left HPE in January 2026, we were in the middle of an extensive design system audit. It showed, product by product, where each one had drifted, and those gaps doubled as a map of accessibility risk.' },
        { lead: 'One fix, two results', text: 'OpsRamp’s plan put token and component adoption in the same phase as full accessibility compliance, so fixing one meant fixing the other.' },
        { lead: 'Where it stood', text: 'That phase was just starting when I left.' },
      ],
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
