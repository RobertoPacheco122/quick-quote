import React from "react";
import { View } from "react-native";

import { APPLICATION_COLORS } from "@/assets/colors";
import { QuoteStatus as TQuoteStatus } from "@/types/quote";

import { Typography } from "../ui/typography";

const VARIANT_INFOS = {
  draft: {
    colors: {
      bg: APPLICATION_COLORS.gray300,
      dot: APPLICATION_COLORS.gray400,
      text: APPLICATION_COLORS.gray500,
    },
    label: "Rascunho",
  },
  sent: {
    colors: {
      bg: APPLICATION_COLORS.infoLight,
      dot: APPLICATION_COLORS.infoBase,
      text: APPLICATION_COLORS.infoDark,
    },
    label: "Enviado",
  },
  approved: {
    colors: {
      bg: APPLICATION_COLORS.successLight,
      dot: APPLICATION_COLORS.successBase,
      text: APPLICATION_COLORS.successDark,
    },
    label: "Aprovado",
  },
  rejected: {
    colors: {
      bg: APPLICATION_COLORS.dangerLight,
      dot: APPLICATION_COLORS.dangerBase,
      text: APPLICATION_COLORS.dangerDark,
    },
    label: "Recusado",
  },
} as const;

export const QuoteStatusBadge = ({ variant }: { variant: TQuoteStatus }) => {
  const variantInfos = VARIANT_INFOS[variant];

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        backgroundColor: variantInfos.colors.bg,
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 5,
      }}
    >
      <View
        style={{
          width: 10,
          height: 10,
          backgroundColor: variantInfos.colors.dot,
          borderRadius: 50,
        }}
      />

      <Typography
        size="xs"
        weight="bold"
        style={{ color: variantInfos.colors.text }}
      >
        {variantInfos.label}
      </Typography>
    </View>
  );
};
