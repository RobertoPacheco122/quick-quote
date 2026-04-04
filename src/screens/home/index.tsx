import React from "react";

import { SafeAreaView } from "react-native-safe-area-context";

import { StackRoutesProps } from "@/routes/stack-routes";

import { Header } from "./components/header";
import { QuoteList } from "./components/quote-list";
import { Filter } from "./components/filter";
import { useHome } from "./hooks/use-home";

export const Home = ({ navigation }: StackRoutesProps<"home">) => {
  const {
    filteredQuotes,
    filters,
    quotes,
    onAddNewQuote,
    onQuotePress,
    setFilters,
  } = useHome({ navigation });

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
