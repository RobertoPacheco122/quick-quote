export interface Quote {
  id: string;
  title: string;
  client: string;
  type: QuoteStatus;
  createdAt: Date;
  valueInCents: number;
}

export type QuoteStatus = "draft" | "sent" | "approved" | "rejected";
