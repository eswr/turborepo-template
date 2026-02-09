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
  ButtonText,
  Overline,
  Display,
  Text,
  PillButton,
  SegmentedControl,
  OutlineInput,
  OnboardingHeader,
  ProgressDots,
  MusicCard,
  InviteOptionRow,
  Button,
  ButtonLabel,
  Stack,
  HStack,
  VStack,
} from "./components";

export type {
  TypographyProps,
  TextProps,
  PillButtonProps,
  SegmentedControlProps,
  OutlineInputProps,
  OnboardingHeaderProps,
  ProgressDotsProps,
  MusicCardProps,
  InviteOptionRowProps,
  ButtonProps,
  ButtonLabelProps,
  StackProps,
  HStackProps,
  VStackProps,
} from "./components";

// Screens
export {
  BottomMenu,
  SidebarMenu,
  AppHeader 
} from "./screens/HomeScreen";

export type {
  AppHeaderProps,
  BottomMenuProps,
  BottomMenuItem,
  SidebarMenuProps,
  SidebarMenuItem,
} from "./screens/HomeScreen";

// Design System Showcases
export {
  TypographyShowcase,
  ColorShowcase,
  UiElementsShowcase,
} from "./design-system/showcases";

// Design System Building Blocks
export {
  ShowcaseScreen,
  Section,
  SectionTitle,
  ColorChip,
  FooterIcon,
  OutlineButton,
  WhiteButton,
  SocialChip,
  TasteMatchItem,
} from "./design-system/components";

export type {
  ShowcaseScreenProps,
  SectionProps,
  SectionTitleProps,
  ColorChipProps,
  FooterIconProps,
  OutlineButtonProps,
  WhiteButtonProps,
  SocialChipProps,
  TasteMatchItemProps,
} from "./design-system/components";

// Icons
export {
  HomeIcon,
  DiscoverIcon,
  EventsIcon,
  ProfileIcon,
  PlusIcon,
} from "./assests/icons";

// Version
export const version = "1.0.0";
