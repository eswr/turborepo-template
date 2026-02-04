import React from "react";
import {
  Text as GluestackText,
  type TextProps as GluestackTextProps,
} from "@gluestack-ui/themed/build/components/Text";

export type TextProps = GluestackTextProps;

export const Text = React.forwardRef<
  React.ElementRef<typeof GluestackText>,
  TextProps
>((props, ref) => {
  return <GluestackText ref={ref} {...props} />;
});

Text.displayName = "Text";
