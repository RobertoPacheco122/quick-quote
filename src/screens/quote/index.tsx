import React from "react";
import { Pressable, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "react-native-get-random-values";
import { v4 as uuidv4 } from "uuid";

import { StackRoutesProps } from "@/routes/stack-routes";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { Check, ChevronLeft } from "lucide-react-native";

import { Button } from "@/components/ui/button";
import { Quote as TQuote } from "@/types/quote";
import { Container } from "@/components/container";
import { APPLICATION_COLORS } from "@/assets/colors";
import { Typography } from "@/components/ui/typography";
import { getQuoteById, saveQuote } from "@/storage/quotes-storage";

import { Status } from "./components/cards/status";
import { quoteReducer } from "./hooks/quote-reducer";
import { Services } from "./components/cards/services";
import { Investiments } from "./components/cards/investiments";
import { GeneralInformations } from "./components/cards/general-informations";

export interface ServiceForm {
  id: string;
  title: string;
  description: string;
  unityValue: string;
  quantity: number;
}

const INITIAL_QUOTE: TQuote = {
  id: uuidv4(),
  client: "",
  title: "",
  type: "draft",
  createdAt: new Date(),
  services: [],
  discountInPercent: 0,
};

const INITIAL_SERVICE_FORM: ServiceForm = {
  id: "",
  title: "",
  description: "",
  unityValue: "",
  quantity: 1,
};

export const Quote = ({ navigation, route }: StackRoutesProps<"quote">) => {
  const [quote, dispatch] = React.useReducer(quoteReducer, INITIAL_QUOTE);
  const [serviceForm, setServiceForm] = React.useState(INITIAL_SERVICE_FORM);

  const quoteId = route.params?.id;

  const bottomSheetRef = React.useRef<BottomSheetModal>(null);

  const totals = React.useMemo(() => {
    const subtotalInCents = quote.services.reduce((acc, service) => {
      return acc + service.unityValueInCents * service.quantity;
    }, 0);

    const discountAmountInCents = Math.round(
      subtotalInCents * (quote.discountInPercent / 100),
    );

    const totalFinalInCents = subtotalInCents - discountAmountInCents;

    const totalItems = quote.services.reduce(
      (acc, service) => acc + service.quantity,
      0,
    );

    const formatCurrency = (valueInCents: number) => {
      return new Intl.NumberFormat("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(valueInCents / 100);
    };

    return {
      subtotalFormatted: formatCurrency(subtotalInCents),
      discountFormatted: formatCurrency(discountAmountInCents),
      totalFormatted: formatCurrency(totalFinalInCents),
      totalItems,
      hasDiscount: quote.discountInPercent > 0,
    };
  }, [quote.services, quote.discountInPercent]);

  React.useEffect(() => {
    if (!quoteId) return;

    getQuoteById(quoteId).then((quote) => {
      if (quote) {
        dispatch({ type: "SET_QUOTE", payload: quote });
      }
    });
  }, [quoteId]);

  const handleSaveQuote = async () => {
    if (!quote.title || !quote.client || quote.services.length === 0) return;

    await saveQuote(quote);

    navigation.navigate("home");
  };

  const onOpenBottomSheet = React.useCallback(() => {
    bottomSheetRef.current?.present();
  }, [bottomSheetRef]);

  const onCloseBottomSheet = () => {
    bottomSheetRef.current?.close();
    setServiceForm(INITIAL_SERVICE_FORM);
  };

  return (
    <React.Fragment>
      <SafeAreaView
        style={{ flex: 1, backgroundColor: "#fff" }}
        edges={["top", "left", "right", "bottom"]}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
            borderBottomWidth: 1,
            paddingVertical: 12,
            paddingHorizontal: 20,
            borderBottomColor: APPLICATION_COLORS.gray200,
          }}
        >
          <Pressable
            onPress={() => navigation.goBack()}
            style={{ alignItems: "center", justifyContent: "center" }}
          >
            <ChevronLeft size={30} color="black" />
          </Pressable>

          <Typography size="sm" weight="bold">
            Orçamento
          </Typography>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          <Container>
            <GeneralInformations quote={quote} quoteDispatch={dispatch} />

            <Status quote={quote} quoteDispatch={dispatch} />

            <Services
              bottomSheetRef={bottomSheetRef}
              onCloseBottomSheet={onCloseBottomSheet}
              onOpenBottomSheet={onOpenBottomSheet}
              quote={quote}
              quoteDispatch={dispatch}
              serviceForm={serviceForm}
              setServiceForm={setServiceForm}
            />

            <Investiments
              quote={quote}
              quoteDispatch={dispatch}
              totals={totals}
            />
          </Container>

          <View
            style={{
              borderTopWidth: 1,
              borderTopColor: APPLICATION_COLORS.gray200,
            }}
          >
            <Container
              style={{ flexDirection: "row", gap: 8, justifyContent: "center" }}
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
              >
                <Typography size="sm" weight="bold" variant="purple">
                  Cancelar
                </Typography>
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
                onPress={handleSaveQuote}
              >
                <Check size={20} color="#fff" />

                <Typography size="sm" weight="bold" variant="white">
                  Salvar
                </Typography>
              </Button>
            </Container>
          </View>
        </ScrollView>
      </SafeAreaView>
    </React.Fragment>
  );
};
