import type { Case } from '../types'

// Imported from https://justinbarton.webflow.io/projects/hpe-greenlake-north-star-vision by npm run import-webflow.
// Edit freely: the importer won't overwrite this file without --force.
const work: Case = {
  "id": "hpe-greenlake-north-star-vision",
  "title": "A workspace for customers using several GreenLake services",
  "summary": "Customers wanted a dashboard they could customize, and search as their way to find things. I led a prototype that brought the dashboard, search, and onboarding into one workflow.",
  "chapter": "hpe",
  "company": "Hewlett Packard Enterprise",
  "role": "Head of Product Design, a director-scope role reporting to HPE GreenLake’s Senior Director of UX",
  "timeframe": "June 2023 to May 2024",
  "date": "2025-01",
  "tags": [
    "product-design"
  ],
  "share": "public",
  "walkthrough": {
    "device": "browser",
    "intro": "I led the North Star vision for GreenLake: a home you arrange yourself instead of a page of launch buttons. Press the ring to step through it.",
    "steps": [
      {
        "screen": { "src": "/work/services-centric-ux-architecture/675c587905fc6c2f822148d1_old-glp-dashboard.png", "w": 1920, "h": 1459, "alt": "The original GreenLake home: a grid of applications, each with its own Launch button" },
        "url": "greenlake.hpe.com",
        "title": "Where it started",
        "caption": "The original platform was link and launch. Every service was a separate application, so the home page was a row of Launch buttons and customers had to know where to go.",
        "hotspot": { "x": 12.5, "y": 26, "w": 50, "h": 29, "label": "See what replaced the launch grid" }
      },
      {
        "screen": { "src": "/work/services-centric-ux-architecture/675c59557e121927424df91c_n-star-glp-dashboard.jpeg", "w": 1920, "h": 1080, "alt": "The North Star home: pinned services, a private cloud summary and usage charts on one dashboard" },
        "url": "greenlake.hpe.com/home",
        "title": "A home you arrange",
        "caption": "Research told us customers wanted a dashboard they could fully customize. North Star brings every service onto one page of widgets, with Edit dashboard at the top.",
        "hotspot": { "x": 23, "y": 1.2, "w": 23.6, "h": 4, "label": "Open search" }
      },
      {
        "screen": { "src": "/work/hpe-greenlake-north-star-vision/67587d3490ce0f87525195c8_n-star-global-search.jpeg", "w": 1920, "h": 1080, "alt": "Global search answering a question about running instances, with an AI summary above the results" },
        "url": "greenlake.hpe.com/morpheus/dashboard",
        "title": "Search that answers",
        "caption": "Search was the way customers said they preferred to navigate. In the prototype, you ask a question and it answers first, with an AI summary over the top hits.",
        "hotspot": { "x": 24.4, "y": 8.6, "w": 31.8, "h": 6.6, "label": "See how a new customer gets started" }
      },
      {
        "screen": { "src": "/work/hpe-greenlake-north-star-vision/675875eb0f8bddecbdd09adb_n-star-onboarding.png", "w": 1920, "h": 1080, "alt": "A welcome tour for a new private cloud, beside a getting started checklist" },
        "url": "greenlake.hpe.com/morpheus/welcome",
        "title": "Guided from day one",
        "caption": "Guided onboarding turned out to be a good way to prompt personalization. North Star shaped it, and we built it with the teams that already had mature tours in production."
      }
    ]
  },
  "cover": {
    "src": "/work/hpe-greenlake-north-star-vision/67587d3490ce0f87525195c8_n-star-global-search.jpeg",
    "w": 1920,
    "h": 1080,
    "alt": ""
  },
  "body": [
    {
      "kind": "h",
      "text": "The home page was built for launching applications"
    },
    {
      "kind": "p",
      "text": "The home page was built for launching separate applications, and product teams worked in silos. We didn't have one design strategy across the suite. Our research pointed to a different starting point: a dashboard people could fully customize, and search as their preferred way to navigate."
    },
    {
      "kind": "h",
      "text": "A prototype to debate"
    },
    {
      "kind": "p",
      "text": "I led the North Star vision for GreenLake Platform product design. The prototype gave teams something specific to debate. I took it to engineering, product, and executive stakeholders so we could talk through what to build first."
    },
    {
      "kind": "list",
      "ordered": true,
      "items": [
        {
          "lead": "Start from customer pain points",
          "text": "I worked with researchers, design system team members, and product designers on disjointed navigation, inconsistent workflows, and siloed application features."
        },
        {
          "lead": "Tie the features together",
          "text": "The prototype joined global search, customizable dashboards, and a new navigation model in one workflow."
        },
        {
          "lead": "Widen the dashboard",
          "text": "We expanded the widget library with features for storage and support, so people had more control over their workspace."
        },
        {
          "lead": "Move toward one navigation",
          "text": "We progressed toward a single service navigation menu to reduce fragmentation across applications."
        },
        {
          "lead": "Show AI in search",
          "text": "The prototype put AI-driven search and recommendations in front of leaders, and we explored where else AI could add value."
        },
        {
          "lead": "Present the vision",
          "text": "I presented it to L1 and L2 leadership several times, and at HPE Discover Las Vegas '24."
        }
      ]
    },
    {
      "kind": "figure",
      "picture": {
        "src": "/work/hpe-greenlake-north-star-vision/67587d3490ce0f87525195c8_n-star-global-search.jpeg",
        "w": 1920,
        "h": 1080,
        "alt": "",
        "caption": "In the prototype, search puts a suggested answer above the results."
      }
    },
    {
      "kind": "h",
      "text": "What came of it"
    },
    {
      "kind": "list",
      "items": [
        {
          "lead": "Roadmap input",
          "text": "The vision informed work on widget-based dashboards, a central navigation menu, and search."
        },
        {
          "lead": "Guided onboarding",
          "text": "A concrete follow-on. We built it with teams that already ran tours in production."
        }
      ]
    },
    {
      "kind": "figure",
      "picture": {
        "src": "/work/hpe-greenlake-north-star-vision/675875eb0f8bddecbdd09adb_n-star-onboarding.png",
        "w": 1920,
        "h": 1080,
        "alt": "",
        "caption": "Guided onboarding: a welcome tour for a new private cloud beside a getting started checklist."
      }
    },
    {
      "kind": "h",
      "text": "What I took from it"
    },
    {
      "kind": "list",
      "items": [
        {
          "text": "A prototype of the real workflow gave stakeholders something to react to, which moved alignment faster than a description did."
        },
        {
          "text": "A clear vision gave siloed teams one reference point."
        },
        {
          "text": "Design's place in the product development lifecycle needs steady advocacy."
        }
      ]
    },
    {
      "kind": "p",
      "text": "The useful part of the vision was seeing the jobs together. We could discuss which part to build without losing the rest of the workflow."
    }
  ],
  "source": "https://justinbarton.webflow.io/projects/hpe-greenlake-north-star-vision"
}

export default work
