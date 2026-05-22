export interface ProjectData {
  brandName: string;
  brandPersonality: string[];
  visualStyle: string[];
  colorPreferences: string;
  animationPreference: string;
  animationMood: string[];
  targetAudience: string;
  websiteGoals: string[];
  competitorWebsites: string[];
  additionalNotes: string;
  inspiration: string[];
}

export const emptyProjectData: ProjectData = {
  brandName: "",
  brandPersonality: [],
  visualStyle: [],
  colorPreferences: "",
  animationPreference: "",
  animationMood: [],
  targetAudience: "",
  websiteGoals: [],
  competitorWebsites: "",
  additionalNotes: "",
  inspiration: [],
};

export const brandPersonalityOptions = [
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
];

export const visualStyleOptions = [
  "Dark Luxury",
  "Light Minimal",
  "Glassmorphism",
  "Neon Futuristic",
  "Earthy Natural",
  "Monochrome Elegance",
  "Vibrant & Colorful",
  "Gradient-Rich",
];

export const animationMoodOptions = [
  "Cinematic & Epic",
  "Subtle & Restrained",
  "Playful & Bouncy",
  "Smooth & Flowing",
  "Dramatic & Impactful",
  "Elegant & Graceful",
];

export const websiteGoalOptions = [
  "Generate Leads",
  "Sell Products/Services",
  "Showcase Portfolio",
  "Build Brand Authority",
  "Drive Conversions",
  "Educate & Inform",
  "Attract Investors",
  "Recruit Talent",
  "Community Building",
];

export const inspirationOptions = [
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
];