import React from "react";
import { View } from "react-native";
import { Plus } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { Typography } from "@/components/typography";
import { APPLICATION_COLORS } from "@/assets/colors";
import { StackRoutesProps } from "@/routes/stack-routes";

type QuoteType = "draft" | "sent" | "approved" | "rejected";

interface Quote {
  id: string;
  title: string;
  client: string;
  type: QuoteType;
  createdAt: Date;
  valueInCents: number;
}

export const Home = ({ navigation }: StackRoutesProps<"home">) => {
  const [quotes, setQuotes] = React.useState<Quote[]>([]);

  const onAddNewQuote = React.useCallback(
    () => navigation.navigate("quote"),
    [navigation],
  );

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right"]}>
      <Container
        style={{
          borderBottomWidth: 2,
          borderBottomColor: APPLICATION_COLORS.gray300,
        }}
      >
        <Header onAddNewQuote={onAddNewQuote} quotes={quotes} />
      </Container>
    </SafeAreaView>
  );
};

interface HeaderProps {
  onAddNewQuote: () => void;
  quotes: Quote[];
}

const Header = ({ onAddNewQuote, quotes }: HeaderProps) => {
  const draftQuotesCount = quotes.filter(
    (quote) => quote.type === "draft",
  ).length;

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 16,
      }}
    >
      <View>
        <Typography size="lg" weight="bold" variant="purple">
          Orçamentos
        </Typography>

        <Typography size="sm">
          Você tem {draftQuotesCount} item(s) em rascunho
        </Typography>
      </View>

      <Button
        variant="primary"
        style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
        onPress={onAddNewQuote}
      >
        <Plus color="#fff" size={20} />

        <Typography size="sm" variant="white" weight="bold">
          Novo
        </Typography>
      </Button>
    </View>
  );
};
