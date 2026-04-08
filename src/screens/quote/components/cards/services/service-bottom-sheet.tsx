import React from "react";
import "react-native-get-random-values";
import { v4 as uuidv4 } from "uuid";
import { Pressable, View } from "react-native";
import { Check, Minus, Plus, Trash, X } from "lucide-react-native";
import { TextInput as NativeTextInput, TouchableOpacity } from "react-native";

import {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetModal,
  BottomSheetView,
} from "@gorhom/bottom-sheet";

import { ServiceForm } from "@/screens/quote";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/container";
import { TextArea } from "@/components/ui/text-area";
import { APPLICATION_COLORS } from "@/assets/colors";
import { TextInput } from "@/components/ui/text-input";
import { Typography } from "@/components/ui/typography";
import { QuoteAction } from "@/screens/quote/hooks/quote-reducer";

interface ServiceBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheetModal | null>;
  onCloseBottomSheet: () => void;
  quoteDispatch: React.ActionDispatch<[action: QuoteAction]>;
  serviceForm: ServiceForm;
  setServiceForm: React.Dispatch<React.SetStateAction<ServiceForm>>;
}

export const ServiceBottomSheet = ({
  bottomSheetRef,
  onCloseBottomSheet,
  quoteDispatch,
  serviceForm,
  setServiceForm,
}: ServiceBottomSheetProps) => {
  const handleDeleteService = (id: string) => {
    quoteDispatch({ type: "REMOVE_SERVICE", payload: id });
    onCloseBottomSheet();
  };

  const handleCurrencyChange = (text: string) => {
    const numericValue = text.replace(/\D/g, "");

    if (numericValue.length === 0) {
      setServiceForm((prev) => ({ ...prev, unityValue: "" }));
      return;
    }

    const floatValue = Number(numericValue) / 100;

    const formattedValue = new Intl.NumberFormat("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(floatValue);

    setServiceForm((prev) => ({ ...prev, unityValue: formattedValue }));
  };

  const handleSaveService = (id?: string) => {
    if (!serviceForm.title || !serviceForm.unityValue) return;

    const parseCurrencyToCents = (valueStr: string) => {
      let cleanedValue = valueStr.replace(/\./g, "").replace(",", ".");
      const floatValue = parseFloat(cleanedValue);
      return isNaN(floatValue) ? 0 : Math.round(floatValue * 100);
    };

    const newUnityValueInCents = parseCurrencyToCents(serviceForm.unityValue);

    if (id)
      quoteDispatch({
        type: "UPDATE_SERVICE",
        payload: {
          id,
          title: serviceForm.title,
          description: serviceForm.description,
          quantity: serviceForm.quantity,
          unityValueInCents: newUnityValueInCents,
        },
      });
    else
      quoteDispatch({
        type: "ADD_SERVICE",
        payload: {
          id: uuidv4(),
          title: serviceForm.title,
          description: serviceForm.description,
          quantity: serviceForm.quantity,
          unityValueInCents: newUnityValueInCents,
        },
      });

    onCloseBottomSheet();
  };

  const handleUpdateServiceItemQuantity = (type: "plus" | "minus") => {
    setServiceForm((prev) => ({
      ...prev,
      quantity:
        type === "plus" ? prev.quantity + 1 : Math.max(1, prev.quantity - 1),
    }));
  };

  const renderBackdrop = React.useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        opacity={0.5}
      />
    ),
    [],
  );

  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      backdropComponent={renderBackdrop}
      enablePanDownToClose
      onDismiss={onCloseBottomSheet}
      index={0}
      handleIndicatorStyle={{
        backgroundColor: APPLICATION_COLORS.gray300,
        width: 40,
      }}
    >
      <BottomSheetView>
        <View
          style={{
            paddingHorizontal: 20,
            paddingVertical: 16,
            borderBottomWidth: 1,
            borderBottomColor: APPLICATION_COLORS.gray200,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography size="sm" weight="bold" variant="foreground">
            Serviço
          </Typography>

          <Pressable onPress={onCloseBottomSheet}>
            <X size={20} color={APPLICATION_COLORS.gray500} />
          </Pressable>
        </View>

        <Container style={{ flexDirection: "column", gap: 12 }}>
          <TextInput
            placeholder="Nome do serviço"
            value={serviceForm.title}
            onChangeText={(text) =>
              setServiceForm((prev) => ({ ...prev, title: text }))
            }
          />

          <TextArea
            placeholder="Descrição do serviço"
            value={serviceForm.description}
            onChangeText={(text) =>
              setServiceForm((prev) => ({ ...prev, description: text }))
            }
          />

          <View style={{ flexDirection: "row", gap: 8 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: APPLICATION_COLORS.gray100,
                borderWidth: 1,
                borderColor: APPLICATION_COLORS.gray300,
                borderRadius: 30,
                paddingHorizontal: 16,
                height: 48,
                flex: 1,
                gap: 8,
              }}
            >
              <Typography size="sm" variant="mutedForeground">
                R$
              </Typography>

              <NativeTextInput
                placeholderTextColor={APPLICATION_COLORS.gray500}
                placeholder="0,00"
                keyboardType="numeric"
                value={serviceForm.unityValue}
                onChangeText={handleCurrencyChange}
                style={{
                  flex: 1,
                  height: "100%",
                }}
              />
            </View>

            <View
              style={{
                flexDirection: "row",
                gap: 12,
                alignItems: "center",
                backgroundColor: APPLICATION_COLORS.gray100,
                borderWidth: 1,
                borderColor: APPLICATION_COLORS.gray300,
                borderRadius: 30,
                paddingHorizontal: 16,
                height: 48,
              }}
            >
              <TouchableOpacity
                onPress={() => handleUpdateServiceItemQuantity("minus")}
              >
                <Minus size={20} color={APPLICATION_COLORS.purpleBase} />
              </TouchableOpacity>

              <View>
                <Typography size="sm">{serviceForm.quantity}</Typography>
              </View>

              <TouchableOpacity
                onPress={() => handleUpdateServiceItemQuantity("plus")}
              >
                <Plus size={20} color={APPLICATION_COLORS.purpleBase} />
              </TouchableOpacity>
            </View>
          </View>
        </Container>

        <View
          style={{
            borderTopWidth: 1,
            borderTopColor: APPLICATION_COLORS.gray200,
            paddingVertical: 20,
            flexDirection: "row",
            justifyContent: "center",
            gap: 8,
          }}
        >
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
            onPress={() => handleDeleteService(serviceForm.id)}
          >
            <Trash size={20} color={APPLICATION_COLORS.dangerBase} />
          </Button>

          <Button
            variant="primary"
            style={{
              borderWidth: 1,
              borderColor: APPLICATION_COLORS.gray200,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
            onPress={() => handleSaveService(serviceForm.id)}
          >
            <Check size={20} color="#fff" />

            <Typography size="sm" weight="bold" variant="white">
              Salvar
            </Typography>
          </Button>
        </View>
      </BottomSheetView>
    </BottomSheetModal>
  );
};
