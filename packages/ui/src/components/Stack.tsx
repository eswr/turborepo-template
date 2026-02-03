import React from "react";
import { Box as GluestackBox } from "@gluestack-ui/themed/build/components/Box";
import { HStack as GluestackHStack } from "@gluestack-ui/themed/build/components/HStack";
import { VStack as GluestackVStack } from "@gluestack-ui/themed/build/components/VStack";

export type HStackProps = React.ComponentProps<typeof GluestackHStack>;
export type VStackProps = React.ComponentProps<typeof GluestackVStack>;
export type StackProps = React.ComponentProps<typeof GluestackBox>;

export const HStack = React.forwardRef<
  React.ElementRef<typeof GluestackHStack>,
  HStackProps
>((props, ref) => {
  return <GluestackHStack ref={ref} {...props} />;
});

HStack.displayName = "HStack";

export const VStack = React.forwardRef<
  React.ElementRef<typeof GluestackVStack>,
  VStackProps
>((props, ref) => {
  return <GluestackVStack ref={ref} {...props} />;
});

VStack.displayName = "VStack";

export const Stack = React.forwardRef<
  React.ElementRef<typeof GluestackBox>,
  StackProps
>((props, ref) => {
  return <GluestackBox ref={ref} {...props} />;
});

Stack.displayName = "Stack";
