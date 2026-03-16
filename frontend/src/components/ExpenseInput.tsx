import { useState } from "react";
import { ActivityIndicator, Pressable, Text, TextInput, View } from "react-native";
import { colors } from "@/src/theme/colors";
import { BlurView } from "expo-blur";

interface Props {
  onSubmit: (text: string) => Promise<boolean>;
}

export function ExpenseInput({ onSubmit }: Props) {
  const [text, setText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const disabled = submitting || !text.trim();

  const handleSubmit = async () => {
    if (disabled) return;
    setSubmitting(true);
    try {
      const success = await onSubmit(text.trim());
      if (success) {
        setText("");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={{ gap: 12 }}>
      <BlurView
        intensity={20}
        tint="dark"
        style={{
          borderRadius: 16,
          overflow: "hidden",
          borderWidth: 1,
          borderColor: colors.border,
        }}
      >
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="e.g., Spent 500 on groceries at BigBazaar"
          placeholderTextColor={colors.muted}
          multiline
          style={{
            padding: 16,
            fontSize: 16,
            color: colors.text,
            backgroundColor: 'transparent'
          }}
        />
      </BlurView>
      <Pressable
        onPress={handleSubmit}
        disabled={disabled}
        style={({ pressed }) => ({
          backgroundColor: disabled ? "rgba(59, 130, 246, 0.5)" : colors.primary,
          paddingVertical: 14,
          borderRadius: 16,
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "row",
          gap: 8,
          opacity: pressed && !disabled ? 0.8 : 1,
          shadowColor: colors.primary,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 5,
        })}
      >
        {submitting && <ActivityIndicator color="white" />}
        <Text
          style={{ color: "white", fontWeight: "700", fontSize: 16, letterSpacing: 0.5 }}
        >
          {submitting ? "Adding..." : "Add Expense"}
        </Text>
      </Pressable>
    </View>
  );
}
