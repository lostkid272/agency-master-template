import { ChatStep } from "./types";

export const chatConfig: ChatStep[] = [
  {
    id: "welcome",
    message:
      "Welcome. I'm your creative strategist at HyperSaaS Studio.\n\nI'll guide you through a brief discovery conversation to understand your vision. This will help us craft a website that feels unmistakably premium.\n\nShall we begin?",
    field: "_start",
    type: "text",
    skipIfAnswered: true,
  },
  {
    id: "brand-name",
    message:
      "Let's start with the essentials. What's the name of your brand or project?\n\nEvery great digital experience begins with a name that resonates.",
    field: "brandName",
    type: "text",
    placeholder: "e.g. Aurora, Nexus, Lumina…",
  },
  {
    id: "brand-personality",
    message:
      "Excellent. Now — how would you describe your brand's personality?\n\nThink of your brand as a person. Are they bold and disruptive? Quietly confident? Pick the words that feel right.",
    field: "brandPersonality",
    type: "multi-select",
    options: [
      "Luxurious & Premium",
      "Innovative & Futuristic",
      "Trustworthy & Authoritative",
      "Playful & Energetic",
      "Minimal & Clean",
      "Bold & Disruptive",
      "Elegant & Refined",
      "Approachable & Friendly",
      "Sophisticated & Mature",
      "Creative & Artistic",
    ],
  },
  {
    id: "visual-style",
    message:
      "What visual direction speaks to you?\n\nWe can go dark and cinematic, light and airy, or something entirely unique. Describe the aesthetic that comes to mind when you imagine your brand's digital presence.",
    field: "visualStyle",
    type: "multi-select",
    options: [
      "Dark Luxury",
      "Light Minimal",
      "Glassmorphism",
      "Neon Futuristic",
      "Earthy Natural",
      "Monochrome Elegance",
      "Vibrant & Colorful",
      "Gradient-Rich",
    ],
  },
  {
    id: "color-preferences",
    message:
      "Do you have any colour preferences or existing brand colours?\n\nColour is emotion. Tell me what palette feels like home for your brand — even if it's just a feeling.",
    field: "colorPreferences",
    type: "text",
    placeholder: "e.g. Deep navy with gold accents, or open to suggestions…",
  },
  {
    id: "animation-mood",
    message:
      "Motion is the soul of a modern website. What kind of animation energy do you envision?\n\nShould the experience feel cinematic and sweeping? Subtle and restrained? Each choice tells a different story.",
    field: "animationMood",
    type: "multi-select",
    options: [
      "Cinematic & Epic",
      "Subtle & Restrained",
      "Playful & Bouncy",
      "Smooth & Flowing",
      "Dramatic & Impactful",
      "Elegant & Graceful",
    ],
  },
  {
    id: "target-audience",
    message:
      "Tell me about the people you're designing for.\n\nWho will experience this website? What do they value? What problems do they need solved? The more I understand about your audience, the more precisely I can craft the experience.",
    field: "targetAudience",
    type: "text-area",
    placeholder: "e.g. SaaS founders aged 25-45, tech-savvy, value clean design…",
  },
  {
    id: "website-goals",
    message:
      "What does success look like for this website?\n\nAre you generating leads? Showcasing a product? Building a community? Selecting your primary goals helps us design with intention.",
    field: "websiteGoals",
    type: "multi-select",
    options: [
      "Generate Leads",
      "Sell Products/Services",
      "Showcase Portfolio",
      "Build Brand Authority",
      "Drive Conversions",
      "Educate & Inform",
      "Attract Investors",
      "Recruit Talent",
      "Build Community",
    ],
  },
  {
    id: "competitor-websites",
    message:
      "Who do you admire in your space — or beyond?\n\nShare a few websites you love (competitors or not). What draws you to them? We'll study what works and make it distinctly yours.",
    field: "competitorWebsites",
    type: "text-area",
    placeholder: "e.g. linear.app, stripe.com — I love their clean typography…",
  },
  {
    id: "inspiration",
    message:
      "Any particular brands or products that capture the feeling you're after?\n\nThese design icons have shaped the modern web. Which ones resonate with your vision?",
    field: "inspiration",
    type: "multi-select",
    options: [
      "Apple",
      "Stripe",
      "Linear",
      "Vercel",
      "Raycast",
      "Huly",
      "Notion",
      "Figma",
      "Airtable",
      "Supabase",
      "Other",
    ],
  },
  {
    id: "additional-notes",
    message:
      "Anything else you'd like to share?\n\nThis is your moment to mention anything we haven't covered — specific features, must-have pages, or a feeling you want the design to evoke.",
    field: "additionalNotes",
    type: "text-area",
    placeholder: "Any final thoughts, ideas, or directions…",
  },
  {
    id: "summary",
    message:
      "Thank you. I've gathered everything I need to begin.\n\nHere's a summary of your project vision. Take a moment to review — we can refine anything before we begin crafting your experience.",
    field: "_summary",
    type: "text",
    skipIfAnswered: true,
  },
];