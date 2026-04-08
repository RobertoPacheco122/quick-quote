import React from "react";
import { TouchableOpacity, View } from "react-native";
import { NotebookPen, Plus, SquarePen } from "lucide-react-native";

import { Quote } from "@/types/quote";
import { ServiceForm } from "@/screens/quote";
import { Button } from "@/components/ui/button";
import { APPLICATION_COLORS } from "@/assets/colors";
import { Typography } from "@/components/ui/typography";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ServiceBottomSheet } from "./service-bottom-sheet";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { QuoteAction } from "@/screens/quote/hooks/quote-reducer";

interface ServicesProps {
  bottomSheetRef: React.RefObject<BottomSheetModal | null>;
  onCloseBottomSheet: () => void;
  onOpenBottomSheet: () => void;
  quote: Quote;
  quoteDispatch: React.ActionDispatch<[action: QuoteAction]>;
  serviceForm: ServiceForm;
  setServiceForm: React.Dispatch<React.SetStateAction<ServiceForm>>;
}

export const Services = ({
  bottomSheetRef,
  onCloseBottomSheet,
  onOpenBottomSheet,
  quote,
  quoteDispatch,
  serviceForm,
  setServiceForm,
}: ServicesProps) => {
  const handleUpdateService = (id: string) => {
    const serviceToUpdate = quote.services.find((service) => service.id === id);

    if (!serviceToUpdate) return;

    const valueInBrl = (serviceToUpdate.unityValueInCents / 100)
      .toFixed(2)
      .toString()
      .replace(".", ",");

    setServiceForm({
      id: serviceToUpdate.id,
      title: serviceToUpdate.title,
      description: serviceToUpdate.description,
      unityValue: valueInBrl,
      quantity: serviceToUpdate.quantity,
    });

    onOpenBottomSheet();
  };
  return (
    <React.Fragment>
      <ServiceBottomSheet
        bottomSheetRef={bottomSheetRef}
        onCloseBottomSheet={onCloseBottomSheet}
        quoteDispatch={quoteDispatch}
        serviceForm={serviceForm}
        setServiceForm={setServiceForm}
      />

      <Card style={{ marginBottom: 20 }}>
        <CardHeader
          style={{ flexDirection: "row", gap: 8, alignItems: "center" }}
        >
          <NotebookPen size={15} color={APPLICATION_COLORS.purpleBase} />
          <Typography size="xs" variant="mutedForeground">
            Serviços inclusos
          </Typography>
        </CardHeader>

        <CardContent>
          {quote.services.length === 0 ? (
            <View>
              <Typography
                style={{ marginBottom: 12, textAlign: "center" }}
                size="xs"
                variant="mutedForeground"
              >
                Nenhum serviço adicionado
              </Typography>
            </View>
          ) : (
            quote.services.map(
              ({ description, id, quantity, title, unityValueInCents }) => {
                const unityValueInBrl = new Intl.NumberFormat("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })
                  .format(unityValueInCents / 100)
                  .replace("R$", "");

                return (
                  <View
                    key={id}
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      marginBottom: 21,
                    }}
                  >
                    <View style={{ flex: 1, maxWidth: "60%" }}>
                      <Typography
                        style={{ marginBottom: 3 }}
                        size="sm"
                        weight="bold"
                        variant="foreground"
                      >
                        {title}
                      </Typography>

                      <Typography
                        numberOfLines={1}
                        ellipsizeMode="tail"
                        size="xs"
                        variant="mutedForeground"
                      >
                        {description}
                      </Typography>
                    </View>

                    <View
                      style={{
                        flexDirection: "row",
                        gap: 12,
                        alignItems: "center",
                      }}
                    >
                      <View style={{ alignItems: "flex-end" }}>
                        <Typography size="xs" variant="mutedForeground">
                          R${" "}
                          <Typography variant="muted" weight="bold">
                            {unityValueInBrl}
                          </Typography>{" "}
                          / un
                        </Typography>

                        <Typography size="xs" variant="mutedForeground">
                          Qt: {quantity}
                        </Typography>
                      </View>

                      <TouchableOpacity onPress={() => handleUpdateService(id)}>
                        <SquarePen
                          size={15}
                          color={APPLICATION_COLORS.purpleBase}
                        />
                      </TouchableOpacity>
                    </View>
                  </View>
                );
              },
            )
          )}

          <Button
            variant="secondary"
            style={{
              borderWidth: 1,
              borderColor: APPLICATION_COLORS.gray200,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
            onPress={onOpenBottomSheet}
          >
            <Plus size={20} color={APPLICATION_COLORS.purpleBase} />

            <Typography size="sm" weight="bold" variant="purple">
              Adicionar serviço
            </Typography>
          </Button>
        </CardContent>
      </Card>
    </React.Fragment>
  );
};
