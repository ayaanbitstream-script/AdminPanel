export interface SearchTablePayload {
  reservationDate: string;
  reservationTime: string;
  guests: number;
  tableType: "Silver" | "Gold" | "VIP";
  durationMinutes: number;
}

export interface RestaurantTable {
  id: number;
  table_number: number;
  seats: number;
  type: "Silver" | "Gold" | "VIP";
  image: string;
  status?: "Available" | "Reserved" | "Occupied";
}

export interface SearchTableResponse {
  success: boolean;
  message?: string;
  data: RestaurantTable[];
}

export interface TableReservation {
  id: string;
  guestName: string;
  phone: string;
  email: string;
  tableNumber: number;
  tableType: "Silver" | "Gold" | "VIP";
  guests: number;
  date: string;
  time: string;
  specialRequest?: string;
  status: "Confirmed" | "Seated" | "Completed" | "Cancelled";
}
