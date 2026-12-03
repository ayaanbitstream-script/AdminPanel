export type OrderStatus = "New" | "Awaiting" | "On way" | "Delivered" | "Cancelled";

export interface AdminOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  category: string;
  itemsSummary: string;
  price: number;
  date: string;
  payment: "UPI" | "Card" | "Cash" | "NetBanking";
  status: OrderStatus;
}
