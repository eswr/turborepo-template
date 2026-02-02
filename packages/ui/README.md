# @jukebox/ui

Jukebox UI Design System - React Native components built with Gluestack UI.

## Overview

This package contains the design system components for the Jukebox music streaming application, based on the Figma design system (node-id: 11-1011 for typography).

## Installation

```bash
npm install @jukebox/ui
# or
yarn add @jukebox/ui
# or
bun add @jukebox/ui
```

## Features

### Design Tokens

- **Typography**: Complete Inter font family system with 13 text variants
- **Colors**: Primary (Orange/Green/Cyan/Yellow), semantic, and extended palettes
- **Spacing**: 8pt grid system with consistent spacing scale
- **Shadows**: Multiple shadow levels including neon glow effects

### Components

- **Typography**: Flexible text component with design system variants
- Pre-built heading components (H1-H6)
- Body text variants (Body, BodyLarge, BodySmall)
- Special text types (Caption, Label, Overline, Display)

## Usage

### Typography

```tsx
import { Typography, H1, Body, Caption } from '@jukebox/ui';

// Using variant prop
<Typography variant="h1">Heading</Typography>
<Typography variant="body" color="text.secondary">Body text</Typography>

// Using pre-built components
<H1>Main Heading</H1>
<Body>Content text</Body>
<Caption color="text.muted">Small caption</Caption>

// Custom styling
<Typography
  variant="h2"
  fontSize={32}
  color="primary.500"
  textAlign="center"
>
  Custom styled heading
</Typography>
```

### Design Tokens

```tsx
import { colors, typography, spacing } from "@jukebox/ui";

// Access colors
const primaryColor = colors.primary[500]; // '#FF2567'
const textColor = colors.text.primary; // '#FFFFFF'

// Access typography
const headingFont = typography.fontFamily.heading; // 'Inter-Bold'
const baseFontSize = typography.fontSize.md; // 16

// Access spacing
const padding = spacing[4]; // 16
```

## Typography Variants

| Variant   | Font           | Size | Weight | Usage               |
| --------- | -------------- | ---- | ------ | ------------------- |
| h1        | Inter-Bold     | 48   | 700    | Main headings       |
| h2        | Inter-Bold     | 36   | 700    | Section headings    |
| h3        | Inter-SemiBold | 30   | 600    | Subsection headings |
| h4        | Inter-SemiBold | 24   | 600    | Card headings       |
| h5        | Inter-Medium   | 20   | 500    | Subheadings         |
| h6        | Inter-Medium   | 18   | 500    | Small headings      |
| body      | Inter-Regular  | 16   | 400    | Regular text        |
| bodyLarge | Inter-Regular  | 18   | 400    | Large body text     |
| bodySmall | Inter-Regular  | 14   | 400    | Small body text     |
| caption   | Inter-Regular  | 12   | 400    | Captions, hints     |
| label     | Inter-Medium   | 14   | 500    | Labels, tags        |
| button    | Inter-SemiBold | 16   | 600    | Button text         |
| overline  | Inter-Medium   | 12   | 500    | Overlines           |
| display   | Inter-Black    | 60   | 900    | Display text        |

## Color System

### Primary Colors

- **JB-Orange**: `#FF2567`
- **JB-Green**: `#25FF99`
- **JB-Cyan**: `#25DBFF`
- **JB-Yellow**: `#FEC21D`

### Background Colors

- Primary: `#000000`
- Secondary: `#111111`
- Tertiary: `#1A1A1A`

### Text Colors

- Primary: `#FFFFFF`
- Secondary: `#A0A0A0`
- Tertiary: `#6B6B6B`

## Development

```bash
# Type check
npm run typecheck

# Build
npm run build

# Clean
npm run clean
```

## License

MIT
