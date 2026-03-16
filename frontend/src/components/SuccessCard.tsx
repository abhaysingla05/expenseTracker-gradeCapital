import { View, Text } from "react-native";
import { Expense, CATEGORY_EMOJI } from "@/src/types/expense";
import { colors } from "@/src/theme/colors";
import { BlurView } from "expo-blur";

interface Props {
  expense: Expense;
}

export function SuccessCard({ expense }: Props) {
  return (
    <BlurView
      intensity={15}
      tint="dark"
      style={{
        backgroundColor: colors.success,
        borderColor: colors.successStrong,
        borderWidth: 1,
        padding: 16,
        borderRadius: 16,
        gap: 6,
        overflow: 'hidden'
      }}
    >
      <Text style={{ color: colors.success, fontWeight: "700", fontSize: 16 }}>
        ✅ Added Successfully!
      </Text>
      <Text selectable style={{ color: colors.text }}>Amount: ₹{expense.amount}</Text>
      <Text selectable style={{ color: colors.text }}>
        Category: {CATEGORY_EMOJI[expense.category]} {expense.category}
      </Text>
      <Text selectable style={{ color: colors.text }}>Description: {expense.description}</Text>
      <Text selectable style={{ color: colors.text }}>Merchant: {expense.merchant ?? "—"}</Text>
    </BlurView>
  );
}
