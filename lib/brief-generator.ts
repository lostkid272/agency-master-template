import { ProjectData } from "./types";

export interface BriefSection {
  title: string;
  subtitle: string;
  content: Array<{
    label: string;
    value: string | string[];
    type?: "text" | "list" | "badge" | "rating";
  }>;
}

export interface GeneratedBrief {
  brandName: string;
  generatedAt: string;
  premiumLevel: number;
  premiumLabel: string;
  estimatedValue: string;
  sections: BriefSection[];
  raw: ProjectData;
}

const personalityTypographyMap: Record<string, string> = {
  "Luxurious & Premium": "Serif display (Playfair Display) + refined sans (Inter Light)",
  "Innovative & Futuristic": "Geometric sans (Space Grotesk) + mono accents (JetBrains Mono)",
  "Trustworthy & Authoritative": "Strong serif (Merriweather) + clean sans (Inter)",
  "Playful & Energetic": "Rounded sans (Plus Jakarta Sans) + display (Clash Display)",
  "Minimal & Clean": "Light sans (Inter Light) + ultra-light weight, generous tracking",
  "Bold & Disruptive": "Heavy sans (Boldweight) + experimental display (Avenir Next)",
  "Elegant & Refined": "Classic serif (EB Garamond) + elegant sans (Outfit)",
  "Approachable & Friendly": "Soft sans (Nunito) + humanist (Source Sans)",
  "Sophisticated & Mature": "Refined serif (Lora) + tailored sans (Satoshi)",
  "Creative & Artistic": "Expressive display (Instrument Sans) + variable font (Recursive)",
};

const personalityColorMap: Record<string, string> = {
  "Luxurious & Premium": "Deep charcoal, champagne gold, ivory, obsidian black",
  "Innovative & Futuristic": "Electric violet, cyber blue, dark teal, neon accents",
  "Trustworthy & Authoritative": "Navy blue, slate grey, crisp white, deep burgundy",
  "Playful & Energetic": "Vibrant coral, sunshine yellow, electric pink, turquoise",
  "Minimal & Clean": "Pure white, warm grey, soft beige, charcoal text",
  "Bold & Disruptive": "High-contrast black/white, electric red, fluorescent accents",
  "Elegant & Refined": "Muted mauve, dusty rose, sage green, warm ivory",
  "Approachable & Friendly": "Warm amber, soft teal, cream, gentle coral",
  "Sophisticated & Mature": "Deep plum, warm charcoal, bronze, forest green",
  "Creative & Artistic": "Unconventional pairings, gradient-rich, saturated hues",
};

const moodAnimationMap: Record<string, string> = {
  "Cinematic & Epic": "Hero video backgrounds, sweeping reveal sequences, parallax depth layers, dramatic entrance animations, timeline-based story sections",
  "Subtle & Restrained": "Micro-interactions, gentle opacity fades, minimal movement, hover state refinements, understated scroll reveals",
  "Playful & Bouncy": "Elastic overshoot on buttons, spring-based card hover, whimsical cursor followers, staggered bounce reveals, wiggle effects",
  "Smooth & Flowing": "Continuous scroll-based transitions, fluid parallax, morphing shapes, inertia-based sliders, seamless section blends",
  "Dramatic & Impactful": "Full-screen section transitions, scale-based entrances, perspective flips, bold typography reveals, high-contrast motion",
  "Elegant & Graceful": "Slow-motion reveals, refined easing curves, atmospheric particle effects, choreographed multi-element sequences, fade-to-black transitions",
};

const goalsPageMap: Record<string, string[]> = {
  "Generate Leads": ["Landing", "Features", "Contact", "Book a Demo"],
  "Sell Products/Services": ["Pricing", "Product Showcase", "Features", "Checkout"],
  "Showcase Portfolio": ["Work/Case Studies", "About", "Services", "Process"],
  "Build Brand Authority": ["About", "Blog/Insights", "Press Kit", "Team"],
  "Drive Conversions": ["Pricing", "Testimonials", "CTA Sections", "Comparison"],
  "Educate & Inform": ["Resources", "Documentation", "Blog", "Academy"],
  "Attract Investors": ["About", "Metrics Dashboard", "Roadmap", "Team"],
  "Recruit Talent": ["Careers", "Culture", "Benefits", "Team"],
  "Build Community": ["Community", "Events", "Forum", "Newsletter"],
};

function calculatePremiumLevel(data: ProjectData): {
  level: number;
  label: string;
  estimatedValue: string;
} {
  let score = 3;

  // Brand personality complexity
  if (data.brandPersonality.length >= 3) score += 1;
  if (data.brandPersonality.some((p) => p.toLowerCase().includes("luxurious") || p.toLowerCase().includes("premium"))) score += 2;
  if (data.brandPersonality.some((p) => p.toLowerCase().includes("innovative") || p.toLowerCase().includes("futuristic"))) score += 1;

  // Visual direction
  if (data.visualStyle.length >= 2) score += 1;
  if (data.visualStyle.some((v) => v.toLowerCase().includes("dark") || v.toLowerCase().includes("luxury"))) score += 1;

  // Animation depth
  if (data.animationMood.length >= 2) score += 1;
  if (data.animationMood.some((a) => a.toLowerCase().includes("cinematic") || a.toLowerCase().includes("dramatic"))) score += 1;

  // Audience specificity
  if (data.targetAudience.length > 40) score += 1;

  // Goals
  if (data.websiteGoals.length >= 3) score += 1;

  // Inspiration awareness
  if (data.inspiration.length >= 2) score += 1;

  // Additional notes
  if (data.additionalNotes.length > 50) score += 1;

  // Clamp and classify
  score = Math.max(1, Math.min(10, score));

  let label: string;
  let estimatedValue: string;

  if (score >= 9) {
    label = "Executive Premium";
    estimatedValue = "$50,000 – $100,000+";
  } else if (score >= 7) {
    label = "Enterprise Luxury";
    estimatedValue = "$25,000 – $50,000";
  } else if (score >= 5) {
    label = "Professional Premium";
    estimatedValue = "$10,000 – $25,000";
  } else if (score >= 3) {
    label = "Starter Premium";
    estimatedValue = "$5,000 – $10,000";
  } else {
    label = "Essential";
    estimatedValue = "$2,500 – $5,000";
  }

  return { level: score, label, estimatedValue };
}

function getEmotionalTone(data: ProjectData): string[] {
  const tones: string[] = [];

  const toneMap: Record<string, string[]> = {
    "Luxurious & Premium": ["Aspirational", "Exclusive", "Refined"],
    "Innovative & Futuristic": ["Forward-thinking", "Bold", "Visionary"],
    "Trustworthy & Authoritative": ["Confident", "Reliable", "Commanding"],
    "Playful & Energetic": ["Vibrant", "Playful", "Dynamic"],
    "Minimal & Clean": ["Calm", "Clear", "Intentional"],
    "Bold & Disruptive": ["Provocative", "Unapologetic", "Cutting-edge"],
    "Elegant & Refined": ["Poised", "Graceful", "Distinguished"],
    "Approachable & Friendly": ["Warm", "Welcoming", "Relatable"],
    "Sophisticated & Mature": ["Polished", "Thoughtful", "Cultured"],
    "Creative & Artistic": ["Expressive", "Imaginative", "Original"],
  };

  data.brandPersonality.forEach((p) => {
    const mapped = toneMap[p];
    if (mapped) tones.push(...mapped);
  });

  // Add animation-based tone
  data.animationMood.forEach((m) => {
    if (m.includes("Cinematic")) tones.push("Epic");
    if (m.includes("Subtle")) tones.push("Restrained");
    if (m.includes("Playful")) tones.push("Energetic");
    if (m.includes("Dramatic")) tones.push("Impactful");
    if (m.includes("Elegant")) tones.push("Graceful");
  });

  // Deduplicate and return
  return [...new Set(tones)].slice(0, 6);
}

function getRequiredPages(data: ProjectData): string[] {
  const pages = new Set<string>();

  // Always include core pages
  pages.add("Home");
  pages.add("About");

  // Add pages based on goals
  data.websiteGoals.forEach((goal) => {
    const mapped = goalsPageMap[goal];
    if (mapped) mapped.forEach((p) => pages.add(p));
  });

  // Add brand-presence pages
  if (data.targetAudience.toLowerCase().includes("enterprise") || data.targetAudience.toLowerCase().includes("b2b")) {
    pages.add("Enterprise / Solutions");
  }

  if (data.targetAudience.toLowerCase().includes("developer") || data.targetAudience.toLowerCase().includes("technical")) {
    pages.add("Documentation / API");
  }

  return [...pages];
}

export function generateBrief(data: ProjectData): GeneratedBrief {
  const premium = calculatePremiumLevel(data);
  const primaryPersonality = data.brandPersonality[0] || "Minimal & Clean";
  const suggestedTypography = personalityTypographyMap[primaryPersonality] || "Modern sans-serif with refined hierarchy";
  const suggestedColors = data.colorPreferences || personalityColorMap[primaryPersonality] || "Custom luxury palette";
  const animationStyle = data.animationMood.map((m) => moodAnimationMap[m] || m).join("\n");
  const emotionalTones = getEmotionalTone(data);
  const requiredPages = getRequiredPages(data);

  const sections: BriefSection[] = [
    {
      title: "Brand Identity",
      subtitle: "Who you are and what you stand for",
      content: [
        { label: "Brand Name", value: data.brandName },
        { label: "Brand Personality", value: data.brandPersonality, type: "badge" },
        { label: "Design Inspirations", value: data.inspiration.length > 0 ? data.inspiration : ["Curated modern aesthetic"], type: "badge" },
      ],
    },
    {
      title: "Visual Direction",
      subtitle: "The aesthetic language of your digital presence",
      content: [
        { label: "Visual Style", value: data.visualStyle, type: "badge" },
        { label: "Colour Direction", value: suggestedColors },
        { label: "Typography", value: suggestedTypography },
      ],
    },
    {
      title: "Motion & Animation",
      subtitle: "How the experience moves and feels",
      content: [
        { label: "Animation Energy", value: data.animationMood, type: "badge" },
        { label: "Animation Technique", value: animationStyle, type: "text" },
      ],
    },
    {
      title: "Emotional Tone",
      subtitle: "The feeling visitors should walk away with",
      content: [
        { label: "Tone Words", value: emotionalTones, type: "badge" },
      ],
    },
    {
      title: "Target Audience",
      subtitle: "Who we're designing for",
      content: [
        { label: "Audience Profile", value: data.targetAudience || "To be refined during discovery" },
      ],
    },
    {
      title: "Conversion Goals",
      subtitle: "What success looks like",
      content: [
        { label: "Primary Goals", value: data.websiteGoals, type: "badge" },
        { label: "Competitor / Inspiration", value: data.competitorWebsites || "To be researched" },
      ],
    },
    {
      title: "Required Pages",
      subtitle: "The sitemap for your experience",
      content: [
        { label: "Pages", value: requiredPages, type: "list" },
      ],
    },
    {
      title: "Premium Assessment",
      subtitle: "Project complexity and value rating",
      content: [
        { label: "Premium Level", value: premium.label, type: "badge" },
        { label: "Complexity Score", value: `${premium.level}/10`, type: "rating" },
        { label: "Estimated Value Range", value: premium.estimatedValue },
      ],
    },
  ];

  return {
    brandName: data.brandName || "Untitled Project",
    generatedAt: new Date().toISOString(),
    premiumLevel: premium.level,
    premiumLabel: premium.label,
    estimatedValue: premium.estimatedValue,
    sections,
    raw: data,
  };
}