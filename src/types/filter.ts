import { QuoteStatus } from "@/types/quote";

export interface Filters {
  status: QuoteStatus[];
  titleOrClient: string;
  orderBy: "moreRecent" | "lessRecent" | "mostExpensive" | "lessExpensive";
}

export type FilterAction =
  | { type: "TOGGLE_STATUS"; payload: QuoteStatus }
  | { type: "SET_ORDER_BY"; payload: Filters["orderBy"] }
  | { type: "RESET" };

export const DEFAULT_FILTERS: Filters = {
  status: [],
  titleOrClient: "",
  orderBy: "moreRecent",
};
