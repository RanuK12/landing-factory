export interface NichoConfig {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: string;
  features: string[];
  colorScheme: string;
}

export interface FAQConfig {
  q: string;
  a: string;
}

export interface ContactConfig {
  email: string;
  phone: string;
  whatsApp: string;
}

export interface LandingConfig {
  businessName: string;
  tagline: string;
  nicho: NichoConfig;
  features: string[];
  pricingExtras: string[];
  faqs: FAQConfig[];
  contact: ContactConfig;
  primaryColor: string;
  accentColor: string;
}

export const loadConfig = async (configPath: string): Promise<LandingConfig | null> => {
  try {
    const response = await fetch(configPath);
    if (!response.ok) {
      throw new Error(`Failed to load config: ${response.status} ${response.statusText}`);
    }
    const config = await response.json();
    return config;
  } catch (error) {
    console.error('Error loading config:', error);
    return null;
  }
};