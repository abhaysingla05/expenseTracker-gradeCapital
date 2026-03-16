export const CATEGORIES = [
  "Food & Dining",
  "Transport",
  "Shopping",
  "Entertainment",
  "Bills & Utilities",
  "Health",
  "Travel",
  "Other",
] as const;

export type Category = (typeof CATEGORIES)[number];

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

export interface ExpenseInput {
  amount: number;
  currency?: string;
  category?: Category | string;
  description: string;
  merchant?: string | null;
  original_input: string;
}

export type ExpenseUpdateInput = Partial<Omit<Expense, "id" | "original_input" | "created_at">>;

export interface ParsedExpense {
  amount: number;
  currency: string;
  category: string;
  description: string;
  merchant: string | null;
}

export type ParsedExpenseResult =
  | { success: true; data: ParsedExpense }
  | { success: false; error: string };

export const DEFAULT_CURRENCY = "INR";
export const DEFAULT_CATEGORY: Category = "Other";

export function normalizeCategory(input: string | undefined | null): Category {
  if (!input) return DEFAULT_CATEGORY;
  const normalized = input.trim().toLowerCase();
  const match = CATEGORIES.find((category) => category.toLowerCase() === normalized);
  return match ?? DEFAULT_CATEGORY;
}
