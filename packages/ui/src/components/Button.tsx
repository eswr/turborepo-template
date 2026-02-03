import React from "react";
import {
  Button as GluestackButton,
  ButtonText as GluestackButtonText,
  type ButtonProps as GluestackButtonProps,
  type ButtonTextProps as GluestackButtonTextProps,
} from "@gluestack-ui/themed/build/components/Button";

export type ButtonProps = GluestackButtonProps;
export type ButtonTextProps = GluestackButtonTextProps;

export const Button = React.forwardRef<
  React.ElementRef<typeof GluestackButton>,
  ButtonProps
>((props, ref) => {
  return <GluestackButton ref={ref} {...props} />;
});

Button.displayName = "Button";

export const ButtonText = React.forwardRef<
  React.ElementRef<typeof GluestackButtonText>,
  ButtonTextProps
>((props, ref) => {
  return <GluestackButtonText ref={ref} {...props} />;
});

ButtonText.displayName = "ButtonText";
