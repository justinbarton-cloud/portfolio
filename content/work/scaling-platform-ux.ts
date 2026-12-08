import type { Case } from '../types'

// HPE GreenLake, 2022 to 2025. Screens use sample data (Acme Co.).
const work: Case = {
  id: 'scaling-platform-ux',
  title: 'Making acquired products work together in HPE GreenLake',
  summary:
    'Acquired products brought their own navigation, settings and onboarding. I grew the GreenLake design team to 20 and led shared patterns with Product and Engineering. OpsRamp was the test: could customers use it inside GreenLake without learning a second platform?',
  chapter: 'hpe',
  company: 'Hewlett Packard Enterprise',
  role: 'Head of Product Design, a director-scope role reporting to HPE GreenLake’s Senior Director of UX',
  timeframe: '2022 to 2025',
  date: '2025-01',
  tags: ['design-leadership', 'systems', 'ux-architecture'],
  share: 'public',
  deep: true,
  cover: {
    src: '/work/scaling-platform-ux/observability-dashboard.png',
    w: 2400,
    h: 2170,
    alt: 'A grid of observability cards: system capacity and performance, workloads, protection, subscription overview, device inventory, device summary, servers health status and latency.',
  },

  body: [
    { kind: 'h', text: 'Customers had to relearn the platform with every acquisition' },
    {
      kind: 'p',
      text: 'GreenLake offered more services with each acquisition. For customers, that often meant another interface to learn. For our teams, it meant rebuilding navigation, settings and onboarding. Each company HPE bought came with its own UI, information architecture, data model, auth patterns and workflows. Customers wanted one experience for the basics: user management, subscriptions and onboarding.',
    },
    {
      kind: 'stats',
      items: [
        { value: '27+', label: 'Companies HPE acquired since 2017' },
        { value: '20', label: 'Designers on my team at its peak, across Galway, Bangalore and the Americas' },
        { value: '17', label: 'When I left: 6 in Galway, 5 in Bangalore and 6 in the Americas' },
      ],
    },
    {
      kind: 'p',
      text: 'I led product design for the GreenLake platform foundation services: the parts every product has to share. We worked alongside UX Research and the Design System team.',
    },

    { kind: 'h', text: 'The cost of getting a new service running' },
    {
      kind: 'p',
      text: 'The question we kept asking was simple. How do we onboard any newly acquired product quickly and consistently, and still give customers a good experience across products, account types and user roles?',
    },
    {
      kind: 'list',
      items: [
        { lead: 'What users felt', text: 'Poor onboarding and unexpected complexity in common tasks.' },
        { lead: 'What it cost the business', text: 'NSAT was declining, and teams were seeing slow time to value and rising support costs.' },
        { lead: 'What the market expected', text: 'Customers expect the ease they get from Google Cloud, Azure and AWS.' },
      ],
    },

    { kind: 'h', text: 'What the platform should provide once' },
    {
      kind: 'p',
      text: 'We made three jobs the platform’s responsibility: help users find their services, let them set preferences once, and show useful data where they already work. Teams kept the workflows specific to their products.',
    },
    {
      kind: 'list',
      items: [
        { lead: 'Before, in 2022', text: 'Fragmented patterns, inconsistent onboarding, no unified observability and no personalization.' },
        { lead: 'After, by 2025', text: 'A consistent shell, standard onboarding flows, multi-product observability and personalization for critical tasks, in the products that adopted them.' },
      ],
    },

    { kind: 'h', text: 'One header and navigation across services' },
    {
      kind: 'p',
      text: 'Each product handled loading states, templates and navigation its own way, so products felt disconnected, most of all when a task crossed from one to another. We unified the shell so every product loads with the same skeleton.',
    },
    {
      kind: 'list',
      items: [
        { lead: 'Global header', text: 'On top, with controls and preferences in the same place everywhere.' },
        { lead: 'Service navigation', text: 'On the left.' },
        { lead: 'Content', text: 'In the middle.' },
        { lead: 'Contextual panel', text: 'On the right.' },
      ],
    },
    {
      kind: 'p',
      text: 'Most platform products now have the global header, navigation and user preferences, or have them on the roadmap.',
    },
    {
      kind: 'figure',
      picture: {
        src: '/work/scaling-with-the-hpe-design-system/global-header-template.png',
        w: 2106,
        h: 447,
        alt: 'The GreenLake global header component in the design system’s Figma library: the HPE GreenLake logo, Home, Services and Devices, and notification, help, app and account controls.',
        caption: 'The global header, as a design system component every product drops in.',
      },
    },

    { kind: 'h', text: 'Personal settings that follow the user' },
    {
      kind: 'p',
      text: 'A broad set of products brings a broad set of users, roles and use cases. The platform was one size fits all, and it wasn’t holding up as the customer base got more varied.',
    },
    {
      kind: 'list',
      items: [
        { lead: 'Small options did a lot', text: 'A preferred workspace and a preferred landing page cut the number of steps across top tasks.' },
        { lead: 'One panel for formats', text: 'Global preferences carry language, date and time format, units, currency and temperature.' },
        { lead: 'Real signals behind it', text: 'They came from UX research, support tickets and customer conversations.' },
      ],
    },

    { kind: 'h', text: 'Operational data where decisions happen' },
    {
      kind: 'p',
      text: 'Observability matters to most GreenLake personas, and siloed products made it hard to find data in context.',
    },
    {
      kind: 'list',
      items: [
        { lead: 'One set of data tools', text: 'Tables, maps, topologies and charts.' },
        { lead: 'Wherever you are', text: 'They sit in dashboards, modals and panels.' },
        { lead: 'A growing catalog', text: 'Contextual observability data covers dozens of use cases and lives on the dashboard, inside the platform shell.' },
      ],
    },
    {
      kind: 'figure',
      picture: {
        src: '/work/scaling-platform-ux/observability-dashboard.png',
        w: 2400,
        h: 2170,
        alt: 'A grid of observability cards: system capacity and performance, workloads, protection, subscription overview, device inventory, device summary, servers health status and latency.',
        caption: 'Cards from Compute Ops Management, Data Ops Manager and Block on one dashboard, in the platform shell.',
      },
    },

    { kind: 'h', text: 'How product work changed the shared patterns' },
    {
      kind: 'p',
      text: 'Patterns follow the normal product lifecycle, and they don’t fit cleanly in a delivery, discovery or R&D track. Some of the best came out of rapid feature delivery. Others came from innovation work. Our job was to listen for them and make them reusable.',
    },
    {
      kind: 'list',
      ordered: true,
      items: [
        { lead: 'Ideation', text: 'Where a need first shows up.' },
        { lead: 'Planning', text: 'Where it gets scoped against the roadmap.' },
        { lead: 'Design', text: 'Where it takes shape.' },
        { lead: 'Development', text: 'Where it meets the code.' },
        { lead: 'Deployment', text: 'Where customers first use it.' },
        { lead: 'Scaling', text: 'Where we refine the design system components and templates, so the next product gets it for free.' },
      ],
    },

    { kind: 'h', text: 'Putting OpsRamp inside GreenLake' },
    {
      kind: 'p',
      text: 'OpsRamp is SaaS full-stack observability, predictive insights and intelligent automation for IT operations. Its onboarding began in late 2023, and it shows how our patterns grew up and how our platform strategy moved toward observability. We worked in three phases.',
    },
    {
      kind: 'list',
      ordered: true,
      items: [
        { lead: 'Get it live', text: 'We met the teams and stakeholders, then started ideation and planning. We set the MVP as integrating essential services such as identity and access management, then ran QA and launched.' },
        { lead: 'Achieve alignment (just beginning when I left)', text: 'Adopt our tokens and components, reach full accessibility compliance, and deliver the MVP cross-product features and a clear integration roadmap, despite resource constraints. OpsRamp was just starting this phase when I left HPE in January 2026.' },
        { lead: 'Become fully integrated (planned)', text: 'Refactor the UI and UX with every pattern that applies: shell, navigation, personalization and the rest. OpsRamp capabilities would then reach across the portfolio through the platform.' },
      ],
    },
    {
      kind: 'p',
      text: 'To see where a product stood, we scored it in six categories: brand alignment, global header, tokens, components, accessibility readiness and how engaged the team was. OpsRamp’s initial design system audit score was 20%, an F. Its team was fully engaged and its accessibility readiness was two thirds of the way there. Everything else was at zero. The plan set a target for each phase: 90%, a B, at the end of phase 2, and 95%, an A, once OpsRamp was fully integrated.',
    },
    {
      kind: 'figure',
      picture: {
        src: '/work/scaling-platform-ux/opsramp-audit.png',
        w: 1330,
        h: 1220,
        alt: 'An alignment scorecard for OpsRamp. Brand alignment, global header usage, token usage and component usage score 0.0, accessibility readiness 0.66 and engagement level 1.0, for an overall score of 20%, an F.',
        caption: 'OpsRamp’s initial design system audit, scored across six categories. It showed which piece to fix next.',
      },
    },

    { kind: 'h', text: 'OpsRamp before and inside GreenLake' },
    {
      kind: 'figure',
      picture: {
        src: '/work/scaling-platform-ux/opsramp-before.png',
        w: 2560,
        h: 1230,
        alt: 'The original OpsRamp topology view with its own header and a narrow icon rail on the left, showing a dense web of cloud resources.',
        caption: 'OpsRamp before (2023). A standalone brand and its own UX patterns.',
      },
    },
    {
      kind: 'figure',
      picture: {
        src: '/work/scaling-platform-ux/opsramp-after.png',
        w: 2400,
        h: 1390,
        alt: 'OpsRamp topology maps inside the GreenLake shell, with a full service navigation on the left and a cleaner topology diagram in the content region.',
        caption: 'OpsRamp inside the platform shell, as we designed it.',
      },
    },
    {
      kind: 'list',
      items: [
        { lead: 'Before', text: 'A standalone brand and UX patterns, an ad hoc integration into GreenLake products, a complex onboarding experience, and limited accessibility compliance and scalability.' },
        { lead: 'The target', text: 'Brand and UX patterns that match the platform shell, OpsRamp observability reachable from anywhere in the UI, fast onboarding into the customer’s environment, and full accessibility with more room to scale.' },
      ],
    },

    { kind: 'h', text: 'What changed' },
    {
      kind: 'stats',
      items: [
        { value: '+14', label: 'Points of platform UX satisfaction (NSAT), in the 2025 voice of customer survey against 2024' },
        { value: 'About half', label: 'The time OpsRamp’s platform onboarding took, against before' },
        { value: '11 of 15', label: 'Eligible products that committed to a design-system adoption roadmap' },
      ],
    },
    {
      kind: 'p',
      text: 'Product teams could plan around the same navigation, preferences and component patterns. The adoption roadmaps show where teams committed to using them. They don’t count finished migrations.',
    },

    { kind: 'h', text: 'How I led the team and the partners around it' },
    {
      kind: 'p',
      text: 'At peak I led 20 designers across Galway, Bangalore and the Americas. I worked with Product on roadmap scope, with Engineering on how each product could adopt the patterns, and with the design system team on the components we could reuse. Designers brought patterns back from delivery work. The system team helped make them usable elsewhere.',
    },
    {
      kind: 'stats',
      items: [
        { value: '98%', label: 'Favorable on people leader effectiveness, from my team, in HPE’s 2025 survey, my last before I left' },
        { value: '89%', label: 'Favorable on team engagement in the same survey' },
      ],
    },
    {
      kind: 'list',
      items: [
        { lead: 'OKRs', text: 'They keep the team on outcomes, tie to core skill development, and we revisit them every quarter or sooner.' },
        { lead: 'Mentorship', text: 'I act as a player coach with 1:1 trust. We hold design critique with discipline and grow leadership inside the team.' },
        { lead: 'Training', text: 'Training is part of the OKRs: Coursera and HPE trainings, plus internal and external knowledge sharing.' },
      ],
    },
    {
      kind: 'p',
      text: 'Patterns only stick when product management and engineering use them, so we worked on all three sides.',
    },
    {
      kind: 'list',
      items: [
        { lead: 'Product management', text: 'We co-led ideation workshops, planned scope together for roadmap alignment, and worked through tradeoffs to build empathy.' },
        { lead: 'Engineering', text: 'Better annotations and implementation guides, close through design, development and deployment. Tokenized components made the system easier to use across tech stacks.' },
        { lead: 'Design', text: 'A complete Figma component library, pattern designs contributed to the Design System team, and coaching across teams.' },
      ],
    },

    { kind: 'h', text: 'What I took from it' },
    {
      kind: 'list',
      ordered: true,
      items: [
        { lead: 'Look for patterns across the whole lifecycle', text: 'The best ones started in delivery, discovery and innovation work, so we listened in all three.' },
        { lead: 'Align people before screens', text: 'Product management, engineering and design lined up from the start.' },
        { lead: 'Coach continuously', text: 'Enablement never stopped, and the design culture stayed resilient and biased toward action.' },
      ],
    },
    {
      kind: 'p',
      text: 'I’d start the next integration by agreeing which parts of the experience the platform owns. Then I’d run one real workflow, and name who will bring the shared pattern into the next product.',
    },
  ],

  walkthrough: {
    device: 'browser',
    intro: 'Follow OpsRamp from a standalone product into the GreenLake platform.',
    steps: [
      {
        screen: {
          src: '/work/scaling-platform-ux/opsramp-before.png',
          w: 2560,
          h: 1230,
          alt: 'The original OpsRamp topology view with its own header and a narrow icon rail on the left, showing a dense web of cloud resources.',
        },
        url: 'opsramp.com/infrastructure/topology',
        title: 'OpsRamp before',
        caption:
          'A standalone brand with its own UX patterns, and an ad hoc link into GreenLake products.',
        hotspot: { x: 30, y: 25, w: 40, h: 45, label: 'See it inside GreenLake' },
      },
      {
        screen: {
          src: '/work/scaling-platform-ux/opsramp-after.png',
          w: 2400,
          h: 1390,
          alt: 'OpsRamp topology maps inside the GreenLake shell, with a full service navigation on the left and a cleaner topology diagram in the content region.',
        },
        url: 'greenlake.hpe.com/opsramp/infrastructure/topology-maps',
        title: 'Inside the platform shell',
        caption:
          'The design for OpsRamp with the shared header, service navigation and content region. Its observability is reachable from anywhere in the UI.',
        hotspot: { x: 93, y: 0.5, w: 6, h: 6, label: 'Open account preferences' },
      },
      {
        screen: {
          src: '/work/scaling-platform-ux/global-preferences.png',
          w: 2400,
          h: 1403,
          alt: 'The Edit preferences panel open beside OpsRamp topology maps, listing default workspace, theme, language, date and time format, unit of measure, currency, temperature unit, session timeout and preferred landing page.',
        },
        url: 'greenlake.hpe.com/opsramp/infrastructure/topology-maps',
        title: 'Global preferences in context',
        caption:
          'Preferences open from the shell header. A preferred workspace and landing page cut steps across top tasks.',
        hotspot: { x: 79, y: 76, w: 20, h: 5, label: 'See the platform dashboard' },
      },
      {
        screen: {
          src: '/work/scaling-platform-ux/observability-dashboard.png',
          w: 2400,
          h: 2170,
          alt: 'A grid of observability cards: system capacity and performance, workloads, protection, subscription overview, device inventory, device summary, servers health status and latency.',
        },
        url: 'greenlake.hpe.com/home',
        title: 'Observability on the dashboard',
        caption:
          'Cards from Compute Ops Management, Data Ops Manager and Block sit on one dashboard. It is on your dashboard, in your platform shell.',
      },
    ],
  },

  impact: [
    {
      kind: 'measured',
      text: 'NSAT for platform UX rose 14 points in the 2025 voice of customer survey, against 2024.',
      source: 'HPE voice of customer survey, 2025 against 2024',
    },
    {
      kind: 'measured',
      text: '11 of 15 eligible products committed to a roadmap for adopting the design system.',
      source: 'GreenLake product integration roadmaps, 2025',
    },
    {
      kind: 'measured',
      text: 'My team rated me 98% favorable on people leader effectiveness, 11 points above HPE overall, with 89% favorable engagement.',
      source: 'HPE annual survey, 2025, the last before I left',
    },
    {
      kind: 'qualitative',
      text: 'The global header, navigation and user preferences are implemented or on the roadmap for the majority of platform products.',
    },
    {
      kind: 'qualitative',
      text: 'Product teams could plan around the same navigation, preferences and component patterns.',
    },
  ],
}

export default work
