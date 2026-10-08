// Configuration loader for dynamic landing pages
import { z } from "zod";

// Define the schema for landing page configuration
const landingConfigSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  description: z.string(),
  primaryColor: z.string().default("#4DA6FF"),
  secondaryColor: z.string().default("#1a1a2e"),
  accentColor: z.string().default("#ffd700"),
  logo: z.string().optional(),
  favicon: z.string().optional(),
  hero: z.object({
    title: z.string(),
    subtitle: z.string(),
    description: z.string(),
    primaryCTA: z.object({
      text: z.string(),
      href: z.string(),
    }),
    secondaryCTA: z.object({
      text: z.string(),
      href: z.string(),
    }).optional(),
    backgroundImage: z.string().optional(),
  }),
  features: z.array(z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string(),
  })),
  stats: z.array(z.object({
    value: z.string(),
    label: z.string(),
  })),
  niches: z.array(z.object({
    id: z.string(),
    name: z.string(),
    description: z.string(),
    icon: z.string(),
    href: z.string(),
  })),
  pricing: z.object({
    title: z.string(),
    plans: z.array(z.object({
      name: z.string(),
      price: z.string(),
      period: z.string(),
      features: z.array(z.string()),
      featured: z.boolean(),
    })),
  }),
  contact: z.object({
    title: z.string(),
    description: z.string(),
    email: z.string(),
    phone: z.string().optional(),
  }),
  footer: z.object({
    copyright: z.string(),
    links: z.array(z.object({
      text: z.string(),
      href: z.string(),
    })),
  }),
});

export type LandingConfig = z.infer<typeof landingConfigSchema>;

// Load configuration from JSON file
export async function loadConfig(configPath: string): Promise<LandingConfig> {
  try {
    const response = await fetch(configPath);
    if (!response.ok) {
      throw new Error(`Failed to load config: ${response.statusText}`);
    }
    
    const config = await response.json();
    return landingConfigSchema.parse(config);
  } catch (error) {
    console.error("Error loading configuration:", error);
    // Return default config if loading fails
    return getDefaultConfig();
  }
}

// Default configuration as fallback
function getDefaultConfig(): LandingConfig {
  return {
    title: "Landing Factory",
    subtitle: "Create stunning landing pages in minutes",
    description: "Professional landing page generator with JSON configuration",
    primaryColor: "#4DA6FF",
    secondaryColor: "#1a1a2e",
    accentColor: "#ffd700",
    hero: {
      title: "Welcome to Landing Factory",
      subtitle: "Create Beautiful Landing Pages",
      description: "Transform your ideas into stunning landing pages with our easy-to-use JSON configuration system.",
      primaryCTA: {
        text: "Get Started",
        href: "/generate",
      },
      secondaryCTA: {
        text: "View Examples",
        href: "/preview",
      },
    },
    features: [
      {
        title: "Easy Configuration",
        description: "Simple JSON-based configuration for quick setup",
        icon: "Settings",
      },
      {
        title: "Responsive Design",
        description: "Mobile-first approach that works on all devices",
        icon: "Smartphone",
      },
      {
        title: "Customizable",
        description: "Tailor every aspect to match your brand",
        icon: "Palette",
      },
    ],
    stats: [
      { value: "6", label: "INDUSTRIES" },
      { value: "24h", label: "DELIVERY" },
      { value: "$97", label: "FROM" },
      { value: "100%", label: "CUSTOM CODE" },
    ],
    niches: [
      {
        id: "restaurant",
        name: "Restaurant",
        description: "Perfect for restaurants and food businesses",
        icon: "Utensils",
        href: "/restaurant",
      },
      {
        id: "professional",
        name: "Professional",
        description: "Ideal for consultants and service providers",
        icon: "Briefcase",
        href: "/professional",
      },
      {
        id: "startup",
        name: "Startup",
        description: "Designed for modern startups and tech companies",
        icon: "Rocket",
        href: "/startup",
      },
    ],
    pricing: {
      title: "Simple, Transparent Pricing",
      plans: [
        {
          name: "Starter",
          price: "$97",
          period: "one-time",
          features: ["3 Landing Pages", "Basic Support", "Standard Templates"],
          featured: false,
        },
        {
          name: "Professional",
          price: "$297",
          period: "one-time",
          features: ["Unlimited Pages", "Priority Support", "Custom Templates", "SEO Optimization"],
          featured: true,
        },
        {
          name: "Enterprise",
          price: "Custom",
          period: "",
          features: ["Everything in Pro", "White Label", "Dedicated Manager", "API Access"],
          featured: false,
        },
      ],
    },
    contact: {
      title: "Let's Build Something Amazing",
      description: "Ready to create your landing page? Get in touch and let's discuss your project.",
      email: "hello@landingfactory.com",
      phone: "+1 (555) 123-4567",
    },
    footer: {
      copyright: "© 2024 Landing Factory. All rights reserved.",
      links: [
        { text: "Privacy Policy", href: "/privacy" },
        { text: "Terms of Service", href: "/terms" },
        { text: "Contact", href: "/contact" },
      ],
    },
  };
}