export type Category =
  | "Food & Dining"
  | "Transport"
  | "Shopping"
  | "Entertainment"
  | "Bills & Utilities"
  | "Health"
  | "Travel"
  | "Other";

export interface Expense {
  id: number;
  amount: number;
  currency: string;
  category: Category;
  description: string;
  merchant: string | null;
  original_input: string;
  created_at: string;
}

export interface ApiResponse<T> {
  success: boolean;
  error?: string;
  message?: string;
  data?: T;
}

export const CATEGORY_EMOJI: Record<Category, string> = {
  "Food & Dining": "🍔",
  Transport: "🚗",
  Shopping: "🛒",
  Entertainment: "📺",
  "Bills & Utilities": "📄",
  Health: "💊",
  Travel: "✈️",
  Other: "📦",
};
