import type { ReactElement } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { ActivityIndicator, FlatList, RefreshControl, Text, View } from "react-native";
import { Expense } from "@/src/types/expense";
import { colors } from "@/src/theme/colors";
import { ExpenseItem } from "./ExpenseItem";

interface Props {
  ListHeaderComponent?: ReactElement;
  expenses: Expense[];
  loading?: boolean;
  refreshing: boolean;
  onRefresh: () => void;
  onDelete: (id: number) => Promise<void>;
  onUpdate: (id: number, updates: Partial<Expense>) => Promise<void>;
  deletingId?: number | null;
  style?: StyleProp<ViewStyle>;
  contentInsetAdjustmentBehavior?: "automatic" | "always" | "never" | "scrollableAxes";
}

export function ExpenseList({
  ListHeaderComponent,
  expenses,
  loading = false,
  refreshing,
  onRefresh,
  onDelete,
  onUpdate,
  deletingId,
  style,
  contentInsetAdjustmentBehavior,
}: Props) {
  return (
    <FlatList
      style={style}
      data={expenses}
      keyExtractor={(item) => String(item.id)}
      ListHeaderComponent={ListHeaderComponent}
      contentInsetAdjustmentBehavior={contentInsetAdjustmentBehavior}
      ListEmptyComponent={
        loading ? (
          <View style={{ paddingVertical: 32, alignItems: "center", backgroundColor: 'transparent' }}>
            <ActivityIndicator color={colors.primary} />
          </View>
        ) : (
          <View style={{ paddingVertical: 32, alignItems: "center", backgroundColor: 'transparent' }}>
            <Text style={{ color: colors.muted }}>No expenses yet. Add your first one!</Text>
          </View>
        )
      }
      ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
      contentContainerStyle={{ padding: 20, paddingBottom: 32, flexGrow: 1 }}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      renderItem={({ item }) => (
        <ExpenseItem expense={item} onDelete={onDelete} onUpdate={onUpdate} deleting={deletingId === item.id} />
      )}
    />
  );
}
