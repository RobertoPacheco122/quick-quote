import React from "react";

import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { StackRoutesList } from "@/routes/stack-routes";

import { Quote } from "@/types/quote";
import { DEFAULT_FILTERS, Filters } from "@/types/filter";
import { getAllQuotes } from "@/storage/quotes-storage";

interface UseHomeProps {
  navigation: NativeStackNavigationProp<StackRoutesList, "home">;
}

export const useHome = ({ navigation }: UseHomeProps) => {
  const [quotes, setQuotes] = React.useState<Quote[]>([]);
  const [filters, setFilters] = React.useState<Filters>(DEFAULT_FILTERS);

  React.useEffect(() => {
    getAllQuotes().then(setQuotes);
  }, []);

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
          const aValueInCents = a.services.reduce(
            (acc, service) =>
              acc + service.unityValueInCents * service.quantity,
            0,
          );

          const bValueInCents = b.services.reduce(
            (acc, service) =>
              acc + service.unityValueInCents * service.quantity,
            0,
          );

          return bValueInCents - aValueInCents;
        });
        break;
      case "lessExpensive":
        result = result.sort((a, b) => {
          const aValueInCents = a.services.reduce(
            (acc, service) =>
              acc + service.unityValueInCents * service.quantity,
            0,
          );

          const bValueInCents = b.services.reduce(
            (acc, service) =>
              acc + service.unityValueInCents * service.quantity,
            0,
          );

          return aValueInCents - bValueInCents;
        });
        break;
    }

    return result;
  }, [quotes, filters]);

  return {
    quotes,
    filters,
    setFilters,
    filteredQuotes,
    onAddNewQuote,
    onQuotePress,
  };
};
