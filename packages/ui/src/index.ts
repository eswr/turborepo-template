// Design Tokens
export {
  colors,
  typography,
  spacing,
  radii,
  shadows,
  getColor,
} from "./tokens";

export type {
  ColorTokens,
  TypographyTokens,
  TextStyle,
  SpacingTokens,
  RadiiTokens,
  ShadowTokens,
} from "./tokens";

// Gluestack
export { gluestackConfig, type GluestackConfig } from "./gluestack";

// Provider
export { JukeboxUIProvider } from "./provider/JukeboxUIProvider";
export type { JukeboxUIProviderProps } from "./provider/JukeboxUIProvider";

// Components
export {
  Typography,
  H1,
  H2,
  H3,
  H4,
  H5,
  H6,
  Body,
  BodyLarge,
  BodySmall,
  Caption,
  Label,
  Overline,
  Display,
  Text,
  Button,
  ButtonLabel,
  Stack,
  HStack,
  VStack,
} from "./components";

export type {
  TypographyProps,
  TextProps,
  ButtonProps,
  ButtonLabelProps,
  StackProps,
  HStackProps,
  VStackProps,
} from "./components";

// Version
export const version = "1.0.0";
