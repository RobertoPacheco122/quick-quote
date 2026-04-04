import React from "react";
import {
  FlatList,
  Pressable,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from "react-native";
import { Check, Plus, Settings2, X } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/container";
import { Typography } from "@/components/ui/typography";
import { APPLICATION_COLORS } from "@/assets/colors";
import { StackRoutesProps } from "@/routes/stack-routes";
import { TextInput } from "@/components/ui/text-input";
import {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetModal,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { Quote, QuoteStatus } from "@/types/quote";
import { Checkbox } from "@/components/ui/checkbox";
import { QuoteStatusBadge } from "@/components/quote-status-badge";
import { RadioGroup } from "@/components/ui/radio-group";

interface Filters {
  status: QuoteStatus[];
  titleOrClient: string;
  orderBy: "moreRecent" | "lessRecent" | "mostExpensive" | "lessExpensive";
}

const DEFAULT_FILTERS: Filters = {
  status: [],
  titleOrClient: "",
  orderBy: "moreRecent",
};

export const Home = ({ navigation }: StackRoutesProps<"home">) => {
  const [quotes, setQuotes] = React.useState<Quote[]>([
    {
      id: "1",
      title: "Desenvolvimento de aplicativo de loja online",
      client: "Soluções Tecnológicas Beta",
      type: "approved",
      valueInCents: 100000,
      createdAt: new Date(),
    },
  ]);
  const [filters, setFilters] = React.useState<Filters>(DEFAULT_FILTERS);

  const onAddNewQuote = React.useCallback(
    () => navigation.navigate("quote"),
    [navigation],
  );

  const onQuotePress = React.useCallback(
    (id: string) => navigation.navigate("quote", { id }),
    [navigation],
  );

  const filteredQuotes = React.useMemo(() => {
    let result = quotes;

    if (filters.status.length > 0)
      result = quotes.filter((quote) => filters.status.includes(quote.type));

    if (filters.titleOrClient)
      result = quotes.filter(
        (quote) =>
          quote.title.includes(filters.titleOrClient) ||
          quote.client.includes(filters.titleOrClient),
      );

    switch (filters.orderBy) {
      case "moreRecent":
        result = result.sort((a, b) => {
          return b.createdAt.getTime() - a.createdAt.getTime();
        });
        break;
      case "lessRecent":
        result = result.sort((a, b) => {
          return a.createdAt.getTime() - b.createdAt.getTime();
        });
        break;
      case "mostExpensive":
        result = result.sort((a, b) => {
          return b.valueInCents - a.valueInCents;
        });
        break;
      case "lessExpensive":
        result = result.sort((a, b) => {
          return a.valueInCents - b.valueInCents;
        });
        break;
    }

    return result;
  }, [quotes, filters]);

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: "#fff" }}
      edges={["top", "left", "right", "bottom"]}
    >
      <Header onAddNewQuote={onAddNewQuote} quotes={quotes} />
      <Filter filters={filters} onChangeFilters={setFilters} />

      <QuoteList quotes={filteredQuotes} onQuotePress={onQuotePress} />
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

interface FilterProps {
  filters: Filters;
  onChangeFilters: React.Dispatch<React.SetStateAction<Filters>>;
}

const Filter = ({ filters, onChangeFilters }: FilterProps) => {
  const [internalFilters, setInternalFilters] =
    React.useState<Filters>(DEFAULT_FILTERS);

  const bottomSheetRef = React.useRef<BottomSheetModal>(null);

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

  const onOpenFilters = React.useCallback(() => {
    bottomSheetRef.current?.present();
  }, []);

  const onCloseFilters = React.useCallback(() => {
    bottomSheetRef.current?.dismiss();
  }, []);

  const onChangeTitle = React.useCallback(
    (title: string) => {
      onChangeFilters((previousValues) => ({
        ...previousValues,
        titleOrClient: title,
      }));
    },
    [onChangeFilters],
  );

  const onChangeStatus = React.useCallback(
    (status: QuoteStatus) => {
      setInternalFilters((previousValues) => {
        const newValues = { ...previousValues };

        if (newValues.status.includes(status)) {
          newValues.status = newValues.status.filter((item) => item !== status);

          return newValues;
        }

        newValues.status = [...newValues.status, status];

        return newValues;
      });
    },
    [setInternalFilters],
  );

  const onChangeOrderBy = React.useCallback(
    (orderBy: Filters["orderBy"]) => {
      setInternalFilters((previousValues) => ({
        ...previousValues,
        orderBy,
      }));
    },
    [setInternalFilters],
  );

  const onResetFilters = React.useCallback(() => {
    setInternalFilters(DEFAULT_FILTERS);
  }, [setInternalFilters]);

  const onApplyFilters = React.useCallback(
    (filters: Filters) => {
      onChangeFilters(filters);
      onCloseFilters();
    },
    [onChangeFilters, onCloseFilters],
  );

  return (
    <Container>
      <View style={{ flexDirection: "row", gap: 8 }}>
        <TextInput
          value={filters.titleOrClient}
          onChangeText={(value) => onChangeTitle(value)}
          placeholder="Título ou cliente"
        />

        <Button
          variant="secondary"
          style={{ borderWidth: 1, borderColor: APPLICATION_COLORS.gray300 }}
          onPress={onOpenFilters}
        >
          <Settings2 size={20} color={APPLICATION_COLORS.purpleBase} />
        </Button>
      </View>

      <BottomSheetModal
        ref={bottomSheetRef}
        backdropComponent={renderBackdrop}
        enablePanDownToClose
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
              Filtrar e ordenar
            </Typography>

            <Pressable onPress={onCloseFilters}>
              <X size={20} color={APPLICATION_COLORS.gray500} />
            </Pressable>
          </View>

          <Container>
            <Typography
              size="xs"
              variant="mutedForeground"
              style={{ marginBottom: 16 }}
            >
              Status
            </Typography>

            <View>
              <View
                style={{
                  flexDirection: "row",
                  gap: 8,
                  alignItems: "center",
                  marginBottom: 12,
                }}
              >
                <Checkbox
                  value={internalFilters.status.includes("draft")}
                  onChange={() => onChangeStatus("draft")}
                />
                <QuoteStatusBadge variant="draft" />
              </View>

              <View
                style={{
                  flexDirection: "row",
                  gap: 8,
                  alignItems: "center",
                  marginBottom: 12,
                }}
              >
                <Checkbox
                  value={internalFilters.status.includes("sent")}
                  onChange={() => onChangeStatus("sent")}
                />
                <QuoteStatusBadge variant="sent" />
              </View>

              <View
                style={{
                  flexDirection: "row",
                  gap: 8,
                  alignItems: "center",
                  marginBottom: 12,
                }}
              >
                <Checkbox
                  value={internalFilters.status.includes("approved")}
                  onChange={() => onChangeStatus("approved")}
                />
                <QuoteStatusBadge variant="approved" />
              </View>

              <View
                style={{
                  flexDirection: "row",
                  gap: 8,
                  alignItems: "center",
                  marginBottom: 20,
                }}
              >
                <Checkbox
                  value={internalFilters.status.includes("rejected")}
                  onChange={() => onChangeStatus("rejected")}
                />
                <QuoteStatusBadge variant="rejected" />
              </View>
            </View>

            <Typography
              size="xs"
              variant="mutedForeground"
              style={{ marginBottom: 16 }}
            >
              Ordenação
            </Typography>

            <View style={{ marginBottom: 20 }}>
              <RadioGroup
                value={internalFilters.orderBy}
                onChange={(value) =>
                  onChangeOrderBy(value as Filters["orderBy"])
                }
                options={[
                  { label: "Mais recente", value: "moreRecent" },
                  { label: "Mais antigo", value: "lessRecent" },
                  { label: "Maior valor", value: "mostExpensive" },
                  { label: "Menor valor", value: "lessExpensive" },
                ]}
              />
            </View>

            <View
              style={{
                borderTopWidth: 1,
                borderTopColor: APPLICATION_COLORS.gray200,
              }}
            >
              <View
                style={{
                  paddingVertical: 20,
                  flexDirection: "row",
                  justifyContent: "center",
                  gap: 12,
                }}
              >
                <Button
                  style={{
                    flexDirection: "row",
                    gap: 8,
                    alignItems: "center",
                    justifyContent: "center",
                    borderWidth: 1,
                    borderColor: APPLICATION_COLORS.gray300,
                  }}
                  onPress={onResetFilters}
                  variant="secondary"
                >
                  <Typography weight="bold" variant="purple">
                    Resetar filtros
                  </Typography>
                </Button>

                <Button
                  style={{
                    flexDirection: "row",
                    gap: 8,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  onPress={() =>
                    onApplyFilters({
                      ...internalFilters,
                      titleOrClient: filters.titleOrClient,
                    })
                  }
                  variant="primary"
                >
                  <Check size={20} color="white" />
                  <Typography weight="bold" variant="white">
                    Aplicar
                  </Typography>
                </Button>
              </View>
            </View>
          </Container>
        </BottomSheetView>
      </BottomSheetModal>
    </Container>
  );
};

interface QuoteListProps {
  quotes: Quote[];
  onQuotePress: (id: string) => void;
}

const QuoteList = ({ quotes, onQuotePress }: QuoteListProps) => {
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
  item: { client, id, title, type, valueInCents },
  ...rest
}: QuoteCardProps) => {
  const valueInBrl = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  })
    .format(valueInCents / 100)
    .replace("R$", "");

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
