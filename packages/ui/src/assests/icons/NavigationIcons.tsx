import React from "react";
import { Path, Svg } from "react-native-svg";

// Home Icon
export const HomeIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 24,
  color = "currentColor",
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M9.02 2.84004L3.63 7.04004C2.73 7.74004 2 9.23004 2 10.36004V17.77004C2 20.09004 3.89 21.99004 6.21 21.99004H17.79C20.11 21.99004 22 20.09004 22 17.78004V10.50004C22 9.29004 21.19 7.75004 20.2 7.05004L14.02 2.72004C12.62 1.74004 10.37 1.79004 9.02 2.84004Z"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M12 17.9902V14.9902"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

// Discover Icon
export const DiscoverIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 24,
  color = "currentColor",
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M10.56 8.11L14.24 6.24C14.81 5.96 15.46 6.45 15.46 7.08V16.92C15.46 17.55 14.81 18.04 14.24 17.76L10.56 15.89C9.91 15.57 9.57 14.88 9.85 14.23C9.98 13.93 10.23 13.68 10.53 13.55L14.24 11.72C14.81 11.44 15.46 11.93 15.46 12.56V16.92C15.46 17.55 14.81 18.04 14.24 17.76L10.56 15.89C9.91 15.57 9.57 14.88 9.85 14.23C9.98 13.93 10.23 13.68 10.53 13.55L14.24 11.72C14.81 11.44 15.46 11.93 15.46 12.56"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

// Events Icon (Mic Icon - rotated 47 degrees)
export const EventsIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 24,
  color = "currentColor",
}) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ transform: [{ rotate: "47deg" }] }}
  >
    <Path
      d="M19 11V12C19 15.87 15.87 19 12 19M12 19C8.13 19 5 15.87 5 12V11M12 19V22M8 22H16M12 15C10.34 15 9 13.66 9 12V5C9 3.34 10.34 2 12 2C13.66 2 15 3.34 15 5V12C15 13.66 13.66 15 12 15Z"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

// Profile Icon
export const ProfileIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 24,
  color = "currentColor",
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 12C14.2091 12 16 10.2091 16 8C16 5.79086 14.2091 4 12 4C9.79086 4 8 5.79086 8 8C8 10.2091 9.79086 12 12 12Z"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M20 18C20 18 17 13 12 13C7 13 4 18 4 18"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

// Plus Icon for Post Button
export const PlusIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 24,
  color = "currentColor",
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 5V19M5 12H19"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
