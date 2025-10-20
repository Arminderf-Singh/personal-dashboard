export interface User {
  id: string;
  email: string;
  username: string;
}

export interface FinanceRecord {
  id: string;
  user_id: string;
  amount: number;
  date: string;
  // Other fields
}
