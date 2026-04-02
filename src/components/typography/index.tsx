import React from "react";
import { Text, TextProps } from "react-native";

import { APPLICATION_COLORS } from "@/assets/colors";
import { FONTS } from "@/assets/fonts";

const TYPOGRAPHY_SIZES = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
} as const;

const TYPOGRAPHY_WEIGHTS = {
  normal: FONTS.regular,
  bold: FONTS.bold,
} as const;

const TYPOGRAPHY_VARIANTS = {
  foreground: APPLICATION_COLORS.gray700,
  muted: APPLICATION_COLORS.gray600,
  mutedForeground: APPLICATION_COLORS.gray500,
  purple: APPLICATION_COLORS.purpleBase,
  white: "#FFFFFF",
};

type TypographySize = keyof typeof TYPOGRAPHY_SIZES;
type TypographyWeight = keyof typeof TYPOGRAPHY_WEIGHTS;
type TypographyVariant = keyof typeof TYPOGRAPHY_VARIANTS;

interface TypographyProps extends TextProps {
  children: React.ReactNode;
  size?: TypographySize;
  weight?: TypographyWeight;
  variant?: TypographyVariant;
}

export const Typography = ({
  children,
  size = "base",
  weight = "normal",
  variant = "foreground",
  style,
  ...rest
}: TypographyProps) => {
  return (
    <Text
      style={{
        fontSize: TYPOGRAPHY_SIZES[size],
        fontFamily: TYPOGRAPHY_WEIGHTS[weight],
        color: TYPOGRAPHY_VARIANTS[variant],
        lineHeight: TYPOGRAPHY_SIZES[size] * 1.4,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Text>
  );
};
