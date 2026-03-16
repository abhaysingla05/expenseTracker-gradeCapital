import { useEffect, useRef, useState } from "react";
import { Alert, Text, View } from "react-native";
import { Header } from "@/src/components/Header";
import { ExpenseInput } from "@/src/components/ExpenseInput";
import { LinearGradient } from "expo-linear-gradient";
import { SuccessCard } from "@/src/components/SuccessCard";
import { ExpenseList } from "@/src/components/ExpenseList";
import { Expense } from "@/src/types/expense";
import { colors } from "@/src/theme/colors";
import { addExpense, deleteExpense, getExpenses, updateExpense } from "@/src/services/api";

export default function ExpenseTrackerScreen() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [latest, setLatest] = useState<Expense | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const successTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const loadExpenses = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const data = await getExpenses();
      setExpenses(data);
    } catch (err) {
      Alert.alert("Error", err instanceof Error ? err.message : "Failed to load expenses");
    } finally {
      setRefreshing(false);
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExpenses();

    return () => {
      if (successTimeoutRef.current) {
        clearTimeout(successTimeoutRef.current);
      }
    };
  }, []);

  const handleAdd = async (text: string) => {
    try {
      const expense = await addExpense(text);
      setExpenses((prev) => [expense, ...prev]);
      setLatest(expense);
      if (successTimeoutRef.current) {
        clearTimeout(successTimeoutRef.current);
      }
      successTimeoutRef.current = setTimeout(() => setLatest(null), 3000);
      return true;
    } catch (err) {
      Alert.alert("Could not add", err instanceof Error ? err.message : "Unknown error");
      return false;
    }
  };

  const handleDelete = async (id: number) => {
    setDeletingId(id);
    try {
      await deleteExpense(id);
      setExpenses((prev) => prev.filter((e) => e.id !== id));
    } catch (err) {
      Alert.alert("Delete failed", err instanceof Error ? err.message : "Unknown error");
    } finally {
      setDeletingId(null);
    }
  };

  const handleUpdate = async (id: number, updates: Partial<Expense>) => {
    try {
      const updated = await updateExpense(id, updates);
      setExpenses((prev) => prev.map((e) => (e.id === id ? updated : e)));
    } catch (err) {
      Alert.alert("Update failed", err instanceof Error ? err.message : "Unknown error");
    }
  };

  return (
    <LinearGradient
      colors={[colors.background, '#1e1b4b', '#000000']}
      style={{ flex: 1 }}
    >
      <ExpenseList
        style={{ flex: 1 }}
        contentInsetAdjustmentBehavior="automatic"
        ListHeaderComponent={
          <View style={{ gap: 16, paddingBottom: 16 }}>
            <Header />
            <ExpenseInput onSubmit={handleAdd} />
            {latest && <SuccessCard expense={latest} />}
            <View style={{ gap: 4 }}>
              <Text selectable style={{ fontSize: 18, fontWeight: "700", color: colors.text }}>
                Recent Expenses
              </Text>
              <Text selectable style={{ color: colors.muted }}>
                Pull to refresh and scan your latest AI-parsed activity.
              </Text>
            </View>
          </View>
        }
        expenses={expenses}
        loading={loading}
        refreshing={refreshing}
        onRefresh={() => loadExpenses(true)}
        onDelete={handleDelete}
        onUpdate={handleUpdate}
        deletingId={deletingId}
      />
    </LinearGradient>
  );
}
