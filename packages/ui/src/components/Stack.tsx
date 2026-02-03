import React from "react";
import {
  HStack as GluestackHStack,
  VStack as GluestackVStack,
  Stack as GluestackStack,
  type HStackProps as GluestackHStackProps,
  type VStackProps as GluestackVStackProps,
  type StackProps as GluestackStackProps,
} from "@gluestack-ui/themed";

export type HStackProps = GluestackHStackProps;
export type VStackProps = GluestackVStackProps;
export type StackProps = GluestackStackProps;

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
  React.ElementRef<typeof GluestackStack>,
  StackProps
>((props, ref) => {
  return <GluestackStack ref={ref} {...props} />;
});

Stack.displayName = "Stack";
