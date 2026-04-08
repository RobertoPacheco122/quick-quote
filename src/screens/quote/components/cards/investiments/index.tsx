import { APPLICATION_COLORS } from "@/assets/colors";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { TextInput } from "@/components/ui/text-input";
import { Typography } from "@/components/ui/typography";
import { QuoteAction } from "@/screens/quote/hooks/quote-reducer";
import { Quote } from "@/types/quote";
import { CreditCard } from "lucide-react-native";
import React from "react";
import { View } from "react-native";

interface InvestimentsProps {
  quote: Quote;
  totals: {
    subtotalFormatted: string;
    discountFormatted: string;
    totalFormatted: string;
    totalItems: number;
    hasDiscount: boolean;
  };
  quoteDispatch: React.ActionDispatch<[action: QuoteAction]>;
}

export const Investiments = ({
  quote,
  totals,
  quoteDispatch,
}: InvestimentsProps) => {
  const handleChangeDiscount = (text: string) => {
    const numericValue = text.replace(/\D/g, "");
    const percent = Math.min(Number(numericValue), 100);
    quoteDispatch({
      type: "UPDATE_FIELDS",
      payload: { discountInPercent: percent },
    });
  };

  return (
    <Card style={{ marginBottom: 20 }}>
      <CardHeader
        style={{ flexDirection: "row", gap: 8, alignItems: "center" }}
      >
        <CreditCard size={15} color={APPLICATION_COLORS.purpleBase} />

        <Typography size="xs" variant="mutedForeground">
          Investimentos
        </Typography>
      </CardHeader>

      <CardContent>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 12,
          }}
        >
          <Typography size="sm">Subtotal</Typography>
          <View
            style={{
              flexDirection: "row",
              gap: 12,
              alignItems: "center",
            }}
          >
            <Typography size="xs" variant="muted">
              {totals.totalItems} {totals.totalItems === 1 ? "item" : "itens"}
            </Typography>

            <Typography size="xs" variant="muted">
              R${" "}
              <Typography size="sm" variant="muted">
                {totals.subtotalFormatted}
              </Typography>
            </Typography>
          </View>
        </View>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              gap: 8,
              alignItems: "center",
            }}
          >
            <Typography size="sm">Desconto</Typography>

            <TextInput
              placeholder="0"
              keyboardType="numeric"
              value={quote.discountInPercent.toString()}
              onChangeText={handleChangeDiscount}
              style={{ width: 60, height: 30, textAlign: "center" }}
            />
            <Typography size="sm">%</Typography>
          </View>

          <Typography
            style={{ color: APPLICATION_COLORS.dangerBase }}
            size="xs"
            variant="muted"
          >
            - R${" "}
            <Typography
              style={{ color: APPLICATION_COLORS.dangerBase }}
              size="sm"
              variant="muted"
            >
              {totals.discountFormatted}
            </Typography>
          </Typography>
        </View>
      </CardContent>

      <CardFooter
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography size="sm">Valor total</Typography>

        <View style={{ alignItems: "flex-end" }}>
          {totals.hasDiscount && (
            <Typography
              size="xs"
              variant="muted"
              style={{
                textDecorationLine: "line-through",
              }}
            >
              R$ {totals.subtotalFormatted}
            </Typography>
          )}

          <Typography size="xs" variant="mutedForeground">
            R${" "}
            <Typography size="lg" weight="bold" variant="muted">
              {totals.totalFormatted}
            </Typography>
          </Typography>
        </View>
      </CardFooter>
    </Card>
  );
};
