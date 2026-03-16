import { Text, View } from "react-native";
import { colors } from "@/src/theme/colors";

export function Header() {
  return (
    <View style={{ gap: 4 }}>
      <Text
        selectable
        style={{ fontSize: 28, fontWeight: "800", color: colors.text, textAlign: 'center', letterSpacing: 0.5 }}
      >
        AI Expense Tracker
      </Text>
      <Text selectable style={{ color: colors.muted, fontSize: 16, textAlign: 'center', fontWeight: '500' }}>
        Add expenses in plain English
      </Text>
    </View>
  );
}
