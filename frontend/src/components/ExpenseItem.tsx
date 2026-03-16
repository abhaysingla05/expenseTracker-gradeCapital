import { useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { Expense, CATEGORY_EMOJI } from "@/src/types/expense";
import { colors } from "@/src/theme/colors";
import { timeAgo } from "@/src/utils/time";
import { BlurView } from "expo-blur";

interface Props {
  expense: Expense;
  onDelete: (id: number) => Promise<void>;
  onUpdate: (id: number, updates: Partial<Expense>) => Promise<void>;
  deleting?: boolean;
}

export function ExpenseItem({ expense, onDelete, onUpdate, deleting }: Props) {
  const [editing, setEditing] = useState(false);
  const [editAmount, setEditAmount] = useState(String(expense.amount));
  const [editDesc, setEditDesc] = useState(expense.description);
  const [updating, setUpdating] = useState(false);

  const confirmDelete = () => {
    Alert.alert("Delete this expense?", expense.description, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => onDelete(expense.id),
      },
    ]);
  };

  const handleSave = async () => {
    if (!editAmount || !editDesc) {
      Alert.alert("Error", "Amount and description cannot be empty");
      return;
    }

    setUpdating(true);
    try {
      await onUpdate(expense.id, {
        amount: Number(editAmount),
        description: editDesc,
      });
      setEditing(false);
    } finally {
      setUpdating(false);
    }
  };

  return (
    <BlurView
      intensity={30}
      tint="dark"
      style={{
        backgroundColor: colors.card,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: colors.border,
        gap: 12,
        overflow: 'hidden'
      }}
    >
      {editing ? (
        <View style={{ gap: 12 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <View style={{ flexDirection: "row", gap: 8, alignItems: "center" }}>
              <Text style={{ fontSize: 18 }}>{CATEGORY_EMOJI[expense.category]}</Text>
              <Text style={{ fontWeight: "700", fontSize: 16, color: colors.text }}>{expense.category}</Text>
            </View>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Text style={{ fontWeight: "700", fontSize: 16, color: colors.text }}>₹</Text>
              <TextInput
                value={editAmount}
                onChangeText={setEditAmount}
                keyboardType="numeric"
                style={{
                  color: colors.text,
                  fontWeight: "700",
                  fontSize: 16,
                  borderBottomWidth: 1,
                  borderBottomColor: colors.primary,
                  marginLeft: 2,
                  padding: 0,
                  minWidth: 40,
                }}
              />
            </View>
          </View>

          <TextInput
            value={editDesc}
            onChangeText={setEditDesc}
            style={{
              color: colors.text,
              borderBottomWidth: 1,
              borderBottomColor: colors.primary,
              paddingVertical: 2,
            }}
          />

          <View style={{ flexDirection: "row", justifyContent: "flex-end", gap: 8 }}>
            <Pressable
              onPress={() => {
                setEditing(false);
                setEditAmount(String(expense.amount));
                setEditDesc(expense.description);
              }}
              style={{
                paddingVertical: 8,
                paddingHorizontal: 16,
                borderRadius: 12,
                backgroundColor: colors.border,
              }}
            >
              <Text style={{ color: "white", fontWeight: "600", fontSize: 12 }}>Cancel</Text>
            </Pressable>
            <Pressable
              onPress={handleSave}
              disabled={updating}
              style={{
                paddingVertical: 8,
                paddingHorizontal: 16,
                borderRadius: 12,
                backgroundColor: updating ? colors.border : colors.primary,
              }}
            >
              <Text style={{ color: "white", fontWeight: "600", fontSize: 12 }}>{updating ? "Saving..." : "Save"}</Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <View style={{ flexDirection: "row", gap: 8, alignItems: "center" }}>
              <Text style={{ fontSize: 18 }}>{CATEGORY_EMOJI[expense.category]}</Text>
              <Text style={{ fontWeight: "700", fontSize: 16, color: colors.text }}>{expense.category}</Text>
            </View>
            <Text style={{ fontWeight: "700", fontSize: 16, color: colors.text }}>₹{expense.amount}</Text>
          </View>
          <Text style={{ color: colors.muted }}>{expense.description}</Text>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Text style={{ color: colors.muted, fontSize: 12 }}>{timeAgo(expense.created_at)}</Text>

            <View style={{ flexDirection: "row", gap: 8 }}>
              <Pressable
                onPress={() => setEditing(true)}
                disabled={deleting}
                style={({ pressed }) => ({
                  paddingVertical: 8,
                  paddingHorizontal: 14,
                  borderRadius: 12,
                  backgroundColor: colors.border,
                  opacity: pressed && !deleting ? 0.8 : 1,
                })}
              >
                <Text style={{ color: "white", fontWeight: "600", fontSize: 12 }}>Edit</Text>
              </Pressable>

              <Pressable
                onPress={confirmDelete}
                disabled={deleting}
                style={({ pressed }) => ({
                  paddingVertical: 8,
                  paddingHorizontal: 14,
                  borderRadius: 12,
                  backgroundColor: deleting ? colors.border : colors.danger,
                  opacity: pressed && !deleting ? 0.8 : 1,
                })}
              >
                <Text style={{ color: deleting ? colors.text : "white", fontWeight: "600", fontSize: 12 }}>{deleting ? "Deleting..." : "Delete"}</Text>
              </Pressable>
            </View>
          </View>
        </>
      )}
    </BlurView>
  );
}
