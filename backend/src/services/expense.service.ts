import { createExpense, deleteExpense, getAllExpenses, updateExpense } from "../database/expenses.repo";
import { Expense, ExpenseUpdateInput, ParsedExpenseResult } from "../types/expense";
import { parseExpense } from "./ai";

type CreateExpenseResult =
  | { success: true; expense: Expense }
  | { success: false; error: string };

export async function parseAndCreateExpense(input: string): Promise<CreateExpenseResult> {
  const parsed: ParsedExpenseResult = await parseExpense(input);
  if (!parsed.success) {
    return parsed;
  }

  const expense = createExpense({
    ...parsed.data,
    original_input: input,
  });

  return { success: true, expense };
}

export function getExpensesList(): Expense[] {
  return getAllExpenses();
}

export function deleteExpenseEntry(id: number): boolean {
  return deleteExpense(id);
}

export function updateExpenseEntry(id: number, updates: ExpenseUpdateInput): Expense | null {
  return updateExpense(id, updates);
}
