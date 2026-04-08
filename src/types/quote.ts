export interface Quote {
  id: string;
  title: string;
  client: string;
  type: QuoteStatus;
  createdAt: Date;
  discountInPercent: number;
  services: {
    id: string;
    title: string;
    description: string;
    unityValueInCents: number;
    quantity: number;
  }[];
}

export type QuoteStatus = "draft" | "sent" | "approved" | "rejected";
