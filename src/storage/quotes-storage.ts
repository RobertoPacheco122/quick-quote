import { Quote } from "@/types/quote";
import AsyncStorage from "@react-native-async-storage/async-storage";

const QUOTES_STORAGE_KEY = "@quick-quote:quotes";

export async function clearAllQuotes() {
  try {
    await AsyncStorage.removeItem(QUOTES_STORAGE_KEY);
  } catch (error) {
    throw new Error("CLEAR_QUOTES: " + error);
  }
}

export async function getAllQuotes() {
  try {
    const quotes = await AsyncStorage.getItem(QUOTES_STORAGE_KEY);

    return quotes ? (JSON.parse(quotes) as Quote[]) : [];
  } catch (error) {
    throw new Error("GET_ALL_QUOTES: " + error);
  }
}

export async function getQuoteById(id: string) {
  try {
    const quotes = await AsyncStorage.getItem(QUOTES_STORAGE_KEY);

    if (!quotes) return;

    const parsedQuotes = JSON.parse(quotes) as Quote[];

    return parsedQuotes.find((quote) => quote.id === id);
  } catch (error) {
    throw new Error("GET_QUOTE_BY_ID: " + error);
  }
}

export async function saveQuote(quote: Quote) {
  try {
    const quotes = await getAllQuotes();

    const quoteIndex = quotes.findIndex((q) => q.id === quote.id);

    if (quoteIndex !== -1) {
      quotes[quoteIndex] = quote;

      await AsyncStorage.setItem(
        QUOTES_STORAGE_KEY,
        JSON.stringify([...quotes]),
      );

      return;
    }

    await AsyncStorage.setItem(
      QUOTES_STORAGE_KEY,
      JSON.stringify([...quotes, quote]),
    );
  } catch (error) {
    throw new Error("SAVE_QUOTE: " + error);
  }
}
