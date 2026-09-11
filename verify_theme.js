const fs = require('fs');
const path = require('path');

// Simulate the ThemeProvider logic
const nicho = { colorScheme: 'professional' };
const colors = {
  primary: "oklch(0.4 0.05 260)",
  secondary: "oklch(0.6 0.08 250)",
  accent: "oklch(0.7 0.1 220)",
  background: "oklch(0.99 0.01 260)",
  foreground: "oklch(0.15 0.02 260)",
  muted: "oklch(0.92 0.02 260)",
  border: "oklch(0.85 0.03 260)",
};
const customConfig = {
  primaryColor: "#22c55e",
  accentColor: "#10b981"
};

const finalColors = { ...colors };
if (customConfig?.primaryColor) {
  finalColors.primary = customConfig.primaryColor;
}
if (customConfig?.accentColor) {
  finalColors.accent = customConfig.accentColor;
}

console.log('Original primary:', colors.primary);
console.log('Original accent:', colors.accent);
console.log('Final primary:', finalColors.primary);
console.log('Final accent:', finalColors.accent);

if (finalColors.primary === '#22c55e' && finalColors.accent === '#10b981') {
  console.log('SUCCESS: Colors overridden correctly');
  process.exit(0);
} else {
  console.log('FAILURE: Colors not overridden as expected');
  process.exit(1);
}
