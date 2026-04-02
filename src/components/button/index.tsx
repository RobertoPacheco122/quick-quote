import React from "react";
import { TouchableOpacity, TouchableOpacityProps } from "react-native";

import { APPLICATION_COLORS } from "@/assets/colors";

const BUTTON_COLORS = {
  primary: APPLICATION_COLORS.purpleBase,
  secondary: APPLICATION_COLORS.gray100,
} as const;

type ButtonVariant = keyof typeof BUTTON_COLORS;

interface ButtonProps extends TouchableOpacityProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
}

export const Button = ({
  children,
  variant = "primary",
  style,
  ...rest
}: ButtonProps) => {
  return (
    <TouchableOpacity
      style={{
        backgroundColor: BUTTON_COLORS[variant],
        paddingTop: 14,
        paddingBottom: 14,
        paddingHorizontal: 20,
        borderRadius: 30,
        ...style,
      }}
      {...rest}
    >
      {children}
    </TouchableOpacity>
  );
};
