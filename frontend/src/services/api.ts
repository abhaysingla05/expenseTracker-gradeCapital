import { env } from "@/src/config/env";
import { Expense } from "@/src/types/expense";
import AsyncStorage from "@react-native-async-storage/async-storage";

const BASE_URL = env.apiUrl;

const timeout = async <T>(
  factory: (signal: AbortSignal) => Promise<T>,
  ms = 10000
): Promise<T> => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);

  try {
    const result = await factory(controller.signal);
    return result;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timed out after 10 seconds");
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
};

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await timeout((signal) =>
    fetch(`${BASE_URL}${path}`, {
      ...options,
      signal,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    })
  );

  if (!response.ok) {
    let message = response.statusText;
    try {
      const body = await response.json();
      message = body.error || body.message || message;
    } catch {
      // ignore
    }
    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

export async function addExpense(input: string): Promise<Expense> {
  try {
    const data = await request<{ success: boolean; expense: Expense }>(`/api/expenses`, {
      method: "POST",
      body: JSON.stringify({ input }),
    });
    return data.expense;
  } catch (err) {
    if (err instanceof Error && err.message.includes("Timed out")) {
      throw new Error("The request took too long. Please check your connection and try again.");
    }
    throw new Error(err instanceof Error ? err.message : "Oops! I couldn't reach the server. Please check your internet connection.");
  }
}

export async function getExpenses(): Promise<Expense[]> {
  try {
    const data = await request<{ success: boolean; expenses: Expense[] }>(`/api/expenses`);
    await AsyncStorage.setItem('@cached_expenses', JSON.stringify(data.expenses));
    return data.expenses;
  } catch (error) {
    const cached = await AsyncStorage.getItem('@cached_expenses');
    if (cached) {
      return JSON.parse(cached) as Expense[];
    }
    throw new Error("I couldn't load your expenses. It looks like you're offline and have no saved data.");
  }
}

export async function deleteExpense(id: number): Promise<void> {
  try {
    await request(`/api/expenses/${id}`, { method: "DELETE" });
  } catch (err) {
    throw new Error(err instanceof Error ? err.message : "I couldn't delete that expense. Please check your internet connection.");
  }
}

export async function updateExpense(id: number, updates: Partial<Expense>): Promise<Expense> {
  try {
    const data = await request<{ success: boolean; expense: Expense }>(`/api/expenses/${id}`, {
      method: "PUT",
      body: JSON.stringify(updates),
    });
    return data.expense;
  } catch (err) {
    throw new Error(err instanceof Error ? err.message : "I couldn't update that expense. Please check your internet connection.");
  }
}
