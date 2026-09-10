import { z } from 'zod';

// If zod is not installed, we'll fallback to manual validation.
// Check if zod is available; if not, we'll implement a simple validator.
const hasZod = () => {
  try {
    require.resolve('zod');
    return true;
  } catch {
    return false;
  };
};

export const SiteConfigSchema = z.object({
  brand: z.string(),
  colors: z.object({
    primary: z.string(),
    bg: z.string(),
    text: z.string(),
  }),
  sections: z.array(
    z.object({
      type: z.string(),
      props: z.any(),
    })
  ),
  form: z.object({
    fields: z.array(
      z.object({
        name: z.string(),
        label: z.string(),
        type: z.string(),
      })
    ),
    action: z.string(),
  }),
});

export type SiteConfig = z.infer<typeof SiteConfigSchema>;

// Fallback manual validation if zod not available
export function validateSiteConfig(config: unknown): asserts config is SiteConfig {
  if (hasZod()) {
    SiteConfigSchema.parse(config);
    return;
  }
  // Manual validation
  if (typeof config !== 'object' || config === null) {
    throw new Error('Invalid site config: must be an object');
  }
  const c = config as Record<string, any>;
  if (typeof c.brand !== 'string') {
    throw new Error('Invalid or missing brand: string expected');
  }
  if (
    !c.colors ||
    typeof c.colors !== 'object' ||
    typeof c.colors.primary !== 'string' ||
    typeof c.colors.bg !== 'string' ||
    typeof c.colors.text !== 'string'
  ) {
    throw new Error('Invalid or missing colors: must have primary, bg, text strings');
  }
  if (!Array.isArray(c.sections)) {
    throw new Error('Invalid or missing sections: array expected');
  }
  for (const section of c.sections) {
    if (typeof section !== 'object' || section === null) {
      throw new Error('Each section must be an object');
    }
    if (typeof section.type !== 'string') {
      throw new Error('Each section must have a string type');
    }
    // props can be any
  }
  if (
    !c.form ||
    typeof c.form !== 'object' ||
    !Array.isArray(c.form.fields) ||
    typeof c.form.action !== 'string'
  ) {
    throw new Error('Invalid or missing form: must have fields array and action string');
  }
  for (const field of c.form.fields) {
    if (typeof field !== 'object' || field === null) {
      throw new Error('Each field must be an object');
    }
    if (typeof field.name !== 'string' || typeof field.label !== 'string' || typeof field.type !== 'string') {
      throw new Error('Each field must have name, label, type strings');
    }
  }
}