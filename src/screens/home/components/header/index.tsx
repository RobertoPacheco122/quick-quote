import { View } from "react-native";
import { Plus } from "lucide-react-native";

import { Quote } from "@/types/quote";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/container";
import { APPLICATION_COLORS } from "@/assets/colors";
import { Typography } from "@/components/ui/typography";

interface HeaderProps {
  onAddNewQuote: () => void;
  quotes: Quote[];
}

export const Header = ({ onAddNewQuote, quotes }: HeaderProps) => {
  const draftQuotesCount = quotes.filter(
    (quote) => quote.type === "draft",
  ).length;

  return (
    <Container
      style={{
        borderBottomWidth: 2,
        borderBottomColor: APPLICATION_COLORS.gray100,
      }}
    >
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

          <Typography size="sm" variant="mutedForeground">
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
    </Container>
  );
};
