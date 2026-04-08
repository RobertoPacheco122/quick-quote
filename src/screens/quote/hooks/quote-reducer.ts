import { Quote } from "@/types/quote";

export type QuoteService = Quote["services"][number];

export type QuoteAction =
  | { type: "SET_QUOTE"; payload: Quote }
  | { type: "UPDATE_FIELDS"; payload: Partial<Quote> }
  | { type: "ADD_SERVICE"; payload: QuoteService }
  | { type: "UPDATE_SERVICE"; payload: QuoteService }
  | { type: "REMOVE_SERVICE"; payload: string };

export const quoteReducer = (state: Quote, action: QuoteAction): Quote => {
  switch (action.type) {
    case "SET_QUOTE":
      return action.payload;

    case "UPDATE_FIELDS":
      return { ...state, ...action.payload };

    case "ADD_SERVICE":
      return { ...state, services: [...state.services, action.payload] };

    case "UPDATE_SERVICE":
      return {
        ...state,
        services: state.services.map((service) =>
          service.id === action.payload.id ? action.payload : service,
        ),
      };

    case "REMOVE_SERVICE":
      return {
        ...state,
        services: state.services.filter(
          (service) => service.id !== action.payload,
        ),
      };

    default:
      return state;
  }
};
