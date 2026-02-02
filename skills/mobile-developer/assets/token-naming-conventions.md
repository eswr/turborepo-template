# Token Naming Conventions

This document defines the naming conventions for design tokens in the Jukebox design system.

## General Rules

1. **Use camelCase** for all token names
2. **Use semantic names** over literal values (e.g., `primary` not `blue`)
3. **Be consistent** with scale naming (xs, sm, md, lg, xl, 2xl)
4. **Avoid abbreviations** unless widely understood (e.g., `bg` for background is OK)

## Color Tokens

### Structure

```
colors/
├── brand/          # Brand colors
├── semantic/       # Semantic meanings (success, error, warning, info)
├── neutral/        # Grayscale colors
├── background/     # Background colors
├── text/           # Text colors
└── border/         # Border colors
```

### Naming Pattern

```typescript
colors = {
  brand: {
    primary: "#FF2567", // Main brand color
    secondary: "#25FF99", // Secondary brand color
    tertiary: "#25DBFF", // Tertiary brand color
  },
  semantic: {
    success: "#22C55E",
    error: "#EF4444",
    warning: "#F59E0B",
    info: "#3B82F6",
  },
  neutral: {
    50: "#FAFAFA", // Lightest
    100: "#F5F5F5",
    200: "#E5E5E5",
    300: "#D4D4D4",
    400: "#A3A3A3",
    500: "#737373", // Middle
    600: "#525252",
    700: "#404040",
    800: "#262626",
    900: "#171717", // Darkest
    950: "#0A0A0A",
  },
  text: {
    primary: "$neutral.900", // Reference other tokens
    secondary: "$neutral.600",
    tertiary: "$neutral.400",
    inverse: "$neutral.50",
    link: "$brand.primary",
  },
  background: {
    primary: "$neutral.50",
    secondary: "$neutral.100",
    tertiary: "$neutral.200",
    inverse: "$neutral.900",
  },
};
```

### Do's and Don'ts

**DO:**

```typescript
// Semantic names
colors.semantic.error
colors.text.primary
colors.background.secondary

// Scale with numbers
colors.neutral.500
colors.neutral.900
```

**DON'T:**

```typescript
// Literal color names
colors.red; // Use colors.semantic.error
colors.darkGray; // Use colors.neutral.700

// Hardcoded values in components
backgroundColor: "#FF0000"; // Use colors.semantic.error
```

## Spacing Tokens

### Scale Pattern

Use a consistent scale based on 4px increments:

```typescript
spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
  24: 96,
};
```

### Semantic Aliases

```typescript
spacingScale = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  "2xl": 48,
  "3xl": 64,
};
```

### Usage Pattern

```typescript
// Prefer semantic names for common use
padding: spacing.md,      // 16px
gap: spacing.sm,          // 8px
margin: spacing.lg,       // 24px

// Use numeric for precise control
paddingTop: spacing[3],   // 12px
```

## Typography Tokens

### Font Families

```typescript
fonts = {
  heading: "Mona Sans",
  body: "Inter",
  mono: "JetBrains Mono",
  display: "Tallica",
};
```

### Text Styles

Name pattern: `{category}{variant}`

```typescript
textStyles = {
  // Headings
  h1: { ... },
  h2: { ... },
  h3: { ... },
  h4: { ... },
  h5: { ... },
  h6: { ... },

  // Body text
  body: { ... },
  bodyLarge: { ... },
  bodySmall: { ... },

  // Labels and captions
  label: { ... },
  caption: { ... },
  overline: { ... },

  // Special
  display: { ... },
  quote: { ... },
  code: { ... },

  // Jukebox-specific
  jukeboxTitle: { ... },
  jukeboxSubhead: { ... },
  jukeboxList: { ... },
}
```

### Font Size Scale

```typescript
fontSizes = {
  "2xs": 10,
  xs: 11,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
  "2xl": 20,
  "3xl": 24,
  "4xl": 28,
  "5xl": 32,
  "6xl": 40,
  "7xl": 48,
};
```

## Border Radius Tokens

```typescript
radii = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  "2xl": 24,
  full: 9999,
};
```

## Shadow Tokens

```typescript
shadows = {
  none: { ... },
  sm: { ... },
  md: { ... },
  lg: { ... },
  xl: { ... },
}
```

## Component-Specific Tokens

When creating tokens for specific components, namespace them:

```typescript
button = {
  height: {
    sm: 32,
    md: 40,
    lg: 48,
  },
  padding: {
    sm: spacing[2],
    md: spacing[4],
    lg: spacing[5],
  },
};

input = {
  height: {
    sm: 36,
    md: 44,
    lg: 52,
  },
};
```

## Token Reference Syntax

Use `$` prefix to reference other tokens:

```typescript
text: {
  primary: '$neutral.900',     // References colors.neutral.900
  secondary: '$neutral.600',
}
```

## File Organization

```
tokens/
├── colors.ts       # Color tokens
├── typography.ts   # Typography tokens (fonts, sizes, weights, styles)
├── spacing.ts      # Spacing, radii, and shadows
├── components.ts   # Component-specific tokens (optional)
└── index.ts        # Re-exports all tokens
```

## Validation Checklist

Before committing token changes:

- [ ] Names follow camelCase convention
- [ ] Semantic names are used (not literal color names)
- [ ] Scale values are consistent (4px increments for spacing)
- [ ] No duplicate values without reason
- [ ] Token references use `$` syntax
- [ ] New tokens are exported from index.ts
- [ ] Related tokens are grouped logically
