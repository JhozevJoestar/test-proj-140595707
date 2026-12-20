export type Offer = {
  product: string;
  sku: string;
  price: number;
  shipment?: string;
};
export type Item = {
  id: number;
  name: string;
  qty: number;
  unit: string;
  offer?: Offer;
};
export type Stage = 0 | 1 | 2 | 3 | 4;
export type Payment = "none" | "waiting" | "paid";
export type Order = {
  number: string;
  invoice: { number: string; filename: string };
  date?: string;
  buyer: Record<string, string>;
  items: Item[];
} & (
  | { stage: Exclude<Stage, 4>; payment: "none" }
  | { stage: 4; payment: Exclude<Payment, "none"> }
);
