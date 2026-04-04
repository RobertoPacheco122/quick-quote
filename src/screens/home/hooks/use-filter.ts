import React from "react";

import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { QuoteStatus } from "@/types/quote";
import { DEFAULT_FILTERS, Filters } from "@/types/filter";
import { filterReducer } from "../components/filter/reducer";

interface UseFilterProps {
  bottomSheetRef: React.RefObject<BottomSheetModal | null>;
  onChangeFilters: React.Dispatch<React.SetStateAction<Filters>>;
}

export const useFilter = ({
  bottomSheetRef,
  onChangeFilters,
}: UseFilterProps) => {
  const [internalFilters, dispatch] = React.useReducer(
    filterReducer,
    DEFAULT_FILTERS,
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
      dispatch({ type: "TOGGLE_STATUS", payload: status });
    },
    [dispatch],
  );

  const onChangeOrderBy = React.useCallback(
    (orderBy: Filters["orderBy"]) => {
      dispatch({ type: "SET_ORDER_BY", payload: orderBy });
    },
    [dispatch],
  );

  const onResetFilters = React.useCallback(() => {
    dispatch({ type: "RESET" });
  }, [dispatch]);

  const onApplyFilters = React.useCallback(
    (filters: Filters) => {
      onChangeFilters(filters);
      onCloseFilters();
    },
    [onChangeFilters, onCloseFilters],
  );

  return {
    internalFilters,
    onOpenFilters,
    onCloseFilters,
    onChangeTitle,
    onChangeStatus,
    onChangeOrderBy,
    onResetFilters,
    onApplyFilters,
  };
};
