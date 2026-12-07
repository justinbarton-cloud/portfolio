import type { Case } from '../types'

// Imported from https://justinbarton.webflow.io/projects/scaling-with-the-hpe-design-system by npm run import-webflow.
// Edit freely: the importer won't overwrite this file without --force.
const work: Case = {
  "id": "scaling-with-the-hpe-design-system",
  "title": "Helping HPE product teams adopt one design system",
  "summary": "Not every acquired product could use the same front-end framework. We offered three ways in: Figma assets for design, React components where teams could use them, and shared design tokens where they couldn't.",
  "chapter": "hpe",
  "company": "Hewlett Packard Enterprise",
  "role": "Head of Product Design, a director-scope role reporting to HPE GreenLake’s Senior Director of UX",
  "timeframe": "Ongoing",
  "date": "2025-01",
  "tags": [
    "design-leadership"
  ],
  "share": "public",
  "cover": {
    "src": "/work/scaling-with-the-hpe-design-system/figma-component-library.png",
    "w": 2075,
    "h": 490,
    "alt": ""
  },
  "body": [
    {
      "kind": "h",
      "text": "Acquired products needed different routes into the system"
    },
    {
      "kind": "p",
      "text": "A single component library didn't match every team's stack, and acquisitions kept adding products with their own design approaches. Users got a disjointed experience. If adoption meant a UI rewrite, teams had good reasons to defer it."
    },
    {
      "kind": "h",
      "text": "Give teams a choice without losing the shared rules"
    },
    {
      "kind": "p",
      "text": "I partnered with the head of the HPE Design System. His team owned the library and its releases. Mine owned product design for the GreenLake Platform. We worked so the system followed the platform's product strategy and still served the wider organization. I also brought the system's Figma components into our design workflow."
    },
    {
      "kind": "figure",
      "picture": {
        "src": "/work/scaling-with-the-hpe-design-system/global-header-template.png",
        "w": 2106,
        "h": 447,
        "alt": "",
        "caption": "The standardized global header, a templated design system component that gives every HPE product the same top-level navigation. More at design-system.hpe.design."
      }
    },
    {
      "kind": "h",
      "text": "Three ways in"
    },
    {
      "kind": "list",
      "ordered": true,
      "items": [
        {
          "lead": "Figma in the design workflow",
          "text": "We brought Figma components into our product design process, so designers worked from the same pieces from wireframes to final specs."
        },
        {
          "lead": "React components",
          "text": "For React products, teams could use the components directly."
        },
        {
          "lead": "Tokens for other stacks",
          "text": "For other stacks, shared tokens carried decisions such as color and type without a framework change."
        },
        {
          "lead": "The system team and Brand",
          "text": "We worked with Product Design, Engineering, Product Management, and Brand to keep the library current. System updates had to reflect evolving brand guidelines and what teams needed in practice."
        }
      ]
    },
    {
      "kind": "figure",
      "picture": {
        "src": "/work/scaling-with-the-hpe-design-system/figma-component-library.png",
        "w": 2075,
        "h": 490,
        "alt": "",
        "caption": "Figma components, templates, and icons available to product teams."
      }
    },
    {
      "kind": "h",
      "text": "What teams could adopt"
    },
    {
      "kind": "list",
      "items": [
        {
          "lead": "A part before the whole",
          "text": "Teams could adopt part of the system before they could adopt all of it."
        },
        {
          "lead": "One source for decisions",
          "text": "Design decisions lived in the system, so acquired products and GreenLake teams started from the same components and tokens."
        },
        {
          "lead": "A way to feed back",
          "text": "Teams had a way to tell the system team what was missing."
        }
      ]
    },
    {
      "kind": "figure",
      "picture": {
        "src": "/work/scaling-with-the-hpe-design-system/react-ui-components.png",
        "w": 1213,
        "h": 847,
        "alt": "",
        "caption": "The React components behind the system, built as working, accessible, tested code."
      }
    },
    {
      "kind": "h",
      "text": "What I learned"
    },
    {
      "kind": "list",
      "items": [
        {
          "lead": "Treat the system as a product",
          "text": "At enterprise scale it needs its own product development lifecycle, so it keeps up with how fast enterprise software moves."
        },
        {
          "lead": "Plan adoption as product work",
          "text": "Offer a path that fits the team's stack, say what it won't deliver, and give the team a way to feed back what's missing. Adoption took ongoing alignment across design, engineering, product management, and brand."
        },
        {
          "lead": "Offer more than one way in",
          "text": "Figma assets, React components, and tokens let teams with different stacks take what fit."
        }
      ]
    },
    {
      "kind": "figure",
      "picture": {
        "src": "/work/scaling-with-the-hpe-design-system/ds-documentation.png",
        "w": 1475,
        "h": 994,
        "alt": "",
        "caption": "The design system's guidelines for designers and developers."
      }
    },
    {
      "kind": "p",
      "text": "We didn't ask every team to adopt everything at once. We asked each to start where its stack allowed."
    }
  ],
  "source": "https://justinbarton.webflow.io/projects/scaling-with-the-hpe-design-system"
}

export default work
