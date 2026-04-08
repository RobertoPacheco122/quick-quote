import React from "react";
import {
  Pressable,
  ScrollView,
  View,
  TextInput as NativeTextInput,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "react-native-get-random-values";
import { v4 as uuidv4 } from "uuid";

import { StackRoutesProps } from "@/routes/stack-routes";
import { Container } from "@/components/container";
import {
  Check,
  ChevronLeft,
  CreditCard,
  Minus,
  NotebookPen,
  Plus,
  SquarePen,
  Store,
  Tag,
  Trash,
  X,
} from "lucide-react-native";

import { Button } from "@/components/ui/button";
import { IndividualRadio } from "@/components/ui/radio-group";
import { APPLICATION_COLORS } from "@/assets/colors";
import { TextInput } from "@/components/ui/text-input";
import { Typography } from "@/components/ui/typography";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { QuoteStatusBadge } from "@/components/quote-status-badge";
import { Quote as TQuote } from "@/types/quote";
import {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetModal,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { TextArea } from "@/components/ui/text-area";
import { getQuoteById, saveQuote } from "@/storage/quotes-storage";

const INITIAL_QUOTE: TQuote = {
  id: uuidv4(),
  client: "",
  title: "",
  type: "draft",
  createdAt: new Date(),
  services: [],
  discountInPercent: 0,
};

const INITIAL_SERVICE_FORM = {
  id: "",
  title: "",
  description: "",
  unityValue: "",
  quantity: 1,
};

export const Quote = ({ navigation, route }: StackRoutesProps<"quote">) => {
  const [quote, setQuote] = React.useState<TQuote>(INITIAL_QUOTE);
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

  console.log("route.params", route.params);

  React.useEffect(() => {
    if (!quoteId) return;

    console.log("quoteId", quoteId);

    getQuoteById(quoteId).then((quote) => {
      if (quote) {
        setQuote(quote);
      }
    });
  }, [quoteId]);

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

  const handleChangeTitle = React.useCallback((title: string) => {
    setQuote((previousValues) => ({ ...previousValues, title }));
  }, []);

  const handleChangeClient = React.useCallback((client: string) => {
    setQuote((previousValues) => ({ ...previousValues, client }));
  }, []);

  const handleChangeStatus = React.useCallback(
    (status: TQuote["type"]) => {
      setQuote((previousValues) => ({ ...previousValues, type: status }));
    },
    [setQuote],
  );

  const handleCloseBottomSheet = React.useCallback(() => {
    bottomSheetRef.current?.close();
    setServiceForm(INITIAL_SERVICE_FORM);
  }, [bottomSheetRef]);

  const handleChangeDiscount = (text: string) => {
    const numericValue = text.replace(/\D/g, "");
    let percent = Number(numericValue);

    if (percent > 100) percent = 100;

    setQuote((prev) => ({ ...prev, discountInPercent: percent }));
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

  const handleSaveQuote = async () => {
    if (!quote.title || !quote.client || quote.services.length === 0) return;

    await saveQuote(quote);

    navigation.navigate("home");
  };

  const handleSaveService = (id?: string) => {
    if (!serviceForm.title || !serviceForm.unityValue) return;

    const parseCurrencyToCents = (valueStr: string) => {
      let cleanedValue = valueStr.replace(/\./g, "");
      cleanedValue = cleanedValue.replace(",", ".");

      const floatValue = parseFloat(cleanedValue);

      if (isNaN(floatValue)) return 0;

      return Math.round(floatValue * 100);
    };

    const newUnityValueInCents = parseCurrencyToCents(serviceForm.unityValue);

    if (id) {
      setQuote((prev) => ({
        ...prev,
        services: prev.services.map((service) => {
          if (service.id === id) {
            return {
              ...service,
              title: serviceForm.title,
              description: serviceForm.description,
              quantity: serviceForm.quantity,
              unityValueInCents: newUnityValueInCents,
            };
          }
          return service;
        }),
      }));

      handleCloseBottomSheet();

      return;
    }

    const newService = {
      id: uuidv4(),
      title: serviceForm.title,
      description: serviceForm.description,
      quantity: serviceForm.quantity,
      unityValueInCents: newUnityValueInCents,
    };

    setQuote((prev) => ({
      ...prev,
      services: [...prev.services, newService],
    }));

    handleCloseBottomSheet();
  };

  const handleDeleteService = (id: string) => {
    setQuote((previousValues) => ({
      ...previousValues,
      services: previousValues.services.filter((service) => service.id !== id),
    }));

    handleCloseBottomSheet();
  };

  const handleUpdateService = (id: string) => {
    const serviceToUpdate = quote.services.find((service) => service.id === id);

    if (!serviceToUpdate) return;

    bottomSheetRef.current?.present();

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
  };

  const handleUpdateServiceItemQuantity = (type: "plus" | "minus") => {
    setServiceForm((prev) => ({
      ...prev,
      quantity:
        type === "plus" ? prev.quantity + 1 : Math.max(1, prev.quantity - 1),
    }));
  };

  return (
    <React.Fragment>
      <BottomSheetModal
        ref={bottomSheetRef}
        backdropComponent={renderBackdrop}
        enablePanDownToClose
        onDismiss={handleCloseBottomSheet}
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

            <Pressable onPress={handleCloseBottomSheet}>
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
                    ({
                      description,
                      id,
                      quantity,
                      title,
                      unityValueInCents,
                    }) => {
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

                            <TouchableOpacity
                              onPress={() => handleUpdateService(id)}
                            >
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
                  onPress={() => bottomSheetRef.current?.present()}
                >
                  <Plus size={20} color={APPLICATION_COLORS.purpleBase} />
                  <Typography size="sm" weight="bold" variant="purple">
                    Adicionar serviço
                  </Typography>
                </Button>
              </CardContent>
            </Card>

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
                      {totals.totalItems}{" "}
                      {totals.totalItems === 1 ? "item" : "itens"}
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
