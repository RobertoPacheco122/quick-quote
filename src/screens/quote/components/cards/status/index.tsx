import React from "react";
import { View } from "react-native";
import { Tag } from "lucide-react-native";

import { Quote } from "@/types/quote";
import { APPLICATION_COLORS } from "@/assets/colors";
import { Typography } from "@/components/ui/typography";
import { IndividualRadio } from "@/components/ui/radio-group";
import { QuoteAction } from "@/screens/quote/hooks/quote-reducer";
import { QuoteStatusBadge } from "@/components/quote-status-badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface StatusProps {
  quote: Quote;
  quoteDispatch: React.ActionDispatch<[action: QuoteAction]>;
}

export const Status = ({ quote, quoteDispatch }: StatusProps) => {
  const handleChangeStatus = (status: Quote["type"]) => {
    quoteDispatch({ type: "UPDATE_FIELDS", payload: { type: status } });
  };

  return (
    <Card style={{ marginBottom: 20 }}>
      <CardHeader
        style={{ flexDirection: "row", gap: 8, alignItems: "center" }}
      >
        <Tag size={15} color={APPLICATION_COLORS.purpleBase} />

        <Typography size="xs" variant="mutedForeground">
          Status
        </Typography>
      </CardHeader>

      <CardContent style={{ gap: 50, flexDirection: "row" }}>
        <View style={{ gap: 13, flexDirection: "column" }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
            }}
          >
            <IndividualRadio
              selected={quote.type === "draft"}
              onChange={() => handleChangeStatus("draft")}
            />

            <QuoteStatusBadge variant="draft" />
          </View>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
            }}
          >
            <IndividualRadio
              selected={quote.type === "approved"}
              onChange={() => handleChangeStatus("approved")}
            />
            <QuoteStatusBadge variant="approved" />
          </View>
        </View>

        <View style={{ gap: 13, flexDirection: "column" }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
            }}
          >
            <IndividualRadio
              selected={quote.type === "sent"}
              onChange={() => handleChangeStatus("sent")}
            />
            <QuoteStatusBadge variant="sent" />
          </View>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
            }}
          >
            <IndividualRadio
              selected={quote.type === "rejected"}
              onChange={() => handleChangeStatus("rejected")}
            />
            <QuoteStatusBadge variant="rejected" />
          </View>
        </View>
      </CardContent>
    </Card>
  );
};
