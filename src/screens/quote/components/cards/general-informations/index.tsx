import React from "react";
import { Store } from "lucide-react-native";

import { Quote } from "@/types/quote";
import { APPLICATION_COLORS } from "@/assets/colors";
import { TextInput } from "@/components/ui/text-input";
import { Typography } from "@/components/ui/typography";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { QuoteAction } from "@/screens/quote/hooks/quote-reducer";

interface GeneralInformationsProps {
  quote: Quote;
  quoteDispatch: React.ActionDispatch<[action: QuoteAction]>;
}

export const GeneralInformations = ({
  quote,
  quoteDispatch,
}: GeneralInformationsProps) => {
  const handleChangeTitle = (title: string) => {
    quoteDispatch({ type: "UPDATE_FIELDS", payload: { title } });
  };

  const handleChangeClient = (client: string) => {
    quoteDispatch({ type: "UPDATE_FIELDS", payload: { client } });
  };

  return (
    <Card style={{ marginBottom: 20 }}>
      <CardHeader
        style={{ flexDirection: "row", gap: 8, alignItems: "center" }}
      >
        <Store size={15} color={APPLICATION_COLORS.purpleBase} />
        <Typography size="xs" variant="mutedForeground">
          Informações gerais
        </Typography>
      </CardHeader>

      <CardContent>
        <TextInput
          onChangeText={handleChangeTitle}
          value={quote.title}
          style={{ marginBottom: 12 }}
          placeholder="Título"
        />

        <TextInput
          onChangeText={handleChangeClient}
          value={quote.client}
          placeholder="Cliente"
        />
      </CardContent>
    </Card>
  );
};
