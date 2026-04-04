import { DEFAULT_FILTERS, FilterAction, Filters } from "@/types/filter";

export const filterReducer = (state: Filters, action: FilterAction) => {
  switch (action.type) {
    case "TOGGLE_STATUS": {
      const exists = state.status.includes(action.payload);

      return {
        ...state,
        status: exists
          ? state.status.filter((status) => status !== action.payload)
          : [...state.status, action.payload],
      };
    }

    case "SET_ORDER_BY":
      return {
        ...state,
        orderBy: action.payload,
      };

    case "RESET":
      return DEFAULT_FILTERS;

    default:
      return state;
  }
};
