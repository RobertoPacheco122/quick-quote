import React from "react";
import {
  FlatList,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from "react-native";

import { Quote } from "@/types/quote";
import { Container } from "@/components/container";
import { APPLICATION_COLORS } from "@/assets/colors";
import { Typography } from "@/components/ui/typography";
import { QuoteStatusBadge } from "@/components/quote-status-badge";

interface QuoteListProps {
  quotes: Quote[];
  onQuotePress: (id: string) => void;
}

export const QuoteList = ({ quotes, onQuotePress }: QuoteListProps) => {
  console.log(quotes);

  return (
    <Container style={{ flex: 1, paddingVertical: 0 }}>
      <FlatList
        style={{ flex: 1 }}
        data={quotes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <QuoteCard item={item} onPress={() => onQuotePress(item.id)} />
        )}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
        ListEmptyComponent={() => (
          <View style={{ alignItems: "center" }}>
            <Typography size="sm" variant="mutedForeground">
              Nenhum orçamento encontrado
            </Typography>
          </View>
        )}
      />
    </Container>
  );
};

interface QuoteCardProps extends TouchableOpacityProps {
  item: Quote;
}

const QuoteCard = ({
  item: { client, id, title, type, services, discountInPercent },
  ...rest
}: QuoteCardProps) => {
  const totalServicesValueInCents = services.reduce(
    (acc, service) => acc + service.unityValueInCents * service.quantity,
    0,
  );

  const discountAmountInCents = Math.round(
    totalServicesValueInCents * (discountInPercent / 100),
  );

  const totalFinalInCents = totalServicesValueInCents - discountAmountInCents;

  const valueInBrl = (totalFinalInCents / 100)
    .toFixed(2)
    .toString()
    .replace(".", ",");

  return (
    <TouchableOpacity {...rest}>
      <View
        key={id}
        style={{
          padding: 16,
          backgroundColor: APPLICATION_COLORS.gray100,
          borderRadius: 8,
          borderWidth: 1,
          borderColor: APPLICATION_COLORS.gray200,
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <View style={{ flex: 1, maxWidth: "60%" }}>
          <Typography
            style={{ marginBottom: 8 }}
            size="base"
            weight="bold"
            variant="foreground"
          >
            {title}
          </Typography>

          <Typography size="sm" variant="mutedForeground">
            {client}
          </Typography>
        </View>
        <View
          style={{
            alignItems: "flex-end",
            justifyContent: "space-between",
          }}
        >
          <QuoteStatusBadge variant={type} />

          <Typography size="xs" variant="mutedForeground">
            R${" "}
            <Typography variant="muted" weight="bold">
              {valueInBrl}
            </Typography>
          </Typography>
        </View>
      </View>
    </TouchableOpacity>
  );
};
