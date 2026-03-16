import db from "./connection";
import {
  Category,
  DEFAULT_CATEGORY,
  DEFAULT_CURRENCY,
  Expense,
  ExpenseInput,
  ExpenseUpdateInput,
  normalizeCategory,
} from "../types/expense";

const createTableSQL = `
CREATE TABLE IF NOT EXISTS expenses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  amount REAL NOT NULL,
  currency TEXT NOT NULL DEFAULT '${DEFAULT_CURRENCY}',
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  merchant TEXT,
  original_input TEXT NOT NULL,
  created_at TEXT NOT NULL
);
`;

export function initializeDatabase(): void {
  db.prepare(createTableSQL).run();
}

function toExpense(row: any): Expense {
  return {
    id: Number(row.id),
    amount: Number(row.amount),
    currency: String(row.currency),
    category: row.category as Category,
    description: String(row.description),
    merchant: row.merchant ?? null,
    original_input: String(row.original_input),
    created_at: String(row.created_at),
  };
}

export function createExpense(input: ExpenseInput): Expense {
  const payload = {
    amount: input.amount,
    currency: input.currency ?? DEFAULT_CURRENCY,
    category: normalizeCategory(input.category) ?? DEFAULT_CATEGORY,
    description: input.description,
    merchant: input.merchant ?? null,
    original_input: input.original_input,
    created_at: new Date().toISOString(),
  };

  const result = db
    .prepare(
      `INSERT INTO expenses (amount, currency, category, description, merchant, original_input, created_at)
       VALUES (@amount, @currency, @category, @description, @merchant, @original_input, @created_at)`
    )
    .run(payload);

  const row = db.prepare("SELECT * FROM expenses WHERE id = ?").get(result.lastInsertRowid);
  return toExpense(row);
}

export function updateExpense(id: number, updates: ExpenseUpdateInput): Expense | null {
  const current: any = db.prepare("SELECT * FROM expenses WHERE id = ?").get(id);
  if (!current) return null;

  const payload = {
    amount: updates.amount ?? current.amount,
    currency: updates.currency ?? current.currency,
    category: updates.category ? normalizeCategory(updates.category) : current.category,
    description: updates.description ?? current.description,
    merchant: updates.merchant !== undefined ? updates.merchant : current.merchant,
  };

  db.prepare(
    `UPDATE expenses 
     SET amount = @amount, currency = @currency, category = @category, description = @description, merchant = @merchant
     WHERE id = @id`
  ).run({ ...payload, id });

  const row = db.prepare("SELECT * FROM expenses WHERE id = ?").get(id);
  return toExpense(row);
}

export function getAllExpenses(): Expense[] {
  const rows = db
    .prepare("SELECT * FROM expenses ORDER BY datetime(created_at) DESC")
    .all();
  return rows.map(toExpense);
}

export function deleteExpense(id: number): boolean {
  const result = db.prepare("DELETE FROM expenses WHERE id = ?").run(id);
  return result.changes > 0;
}
