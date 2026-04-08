import React from "react";
import { Pressable, TextInput, View } from "react-native";
import { Check, Search, Settings2, X } from "lucide-react-native";

import {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetModal,
  BottomSheetView,
} from "@gorhom/bottom-sheet";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/container";
import { Checkbox } from "@/components/ui/checkbox";
import { APPLICATION_COLORS } from "@/assets/colors";
import { Typography } from "@/components/ui/typography";
import { RadioGroup } from "@/components/ui/radio-group";
import { QuoteStatusBadge } from "@/components/quote-status-badge";

import { useFilter } from "../../hooks/use-filter";
import { Filters } from "@/types/filter";

interface FilterProps {
  filters: Filters;
  onChangeFilters: React.Dispatch<React.SetStateAction<Filters>>;
}

export const Filter = ({ filters, onChangeFilters }: FilterProps) => {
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

  const {
    onCloseFilters,
    onOpenFilters,
    onChangeTitle,
    internalFilters,
    onChangeStatus,
    onChangeOrderBy,
    onApplyFilters,
    onResetFilters,
  } = useFilter({ onChangeFilters, bottomSheetRef });

  return (
    <Container>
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
          }}
        >
          <Search
            size={18}
            color={APPLICATION_COLORS.gray500}
            style={{ marginRight: 8 }}
          />

          <TextInput
            placeholderTextColor={APPLICATION_COLORS.gray500}
            placeholder="Título ou cliente"
            style={{
              flex: 1,
              height: "100%",
            }}
            value={filters.titleOrClient}
            onChangeText={onChangeTitle}
          />
        </View>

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
