import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  FlatList,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "@/src/theme";
import { Goal, loadGoals, saveGoals } from "@/src/storage/goals";

export default function GoalsScreen() {
  const [text, setText] = useState("");
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loaded, setLoaded] = useState(false);

  const stats = useMemo(() => {
    const total = goals.length;
    const done = goals.filter((g) => g.done).length;
    return { total, done, open: total - done };
  }, [goals]);

  useEffect(() => {
    (async () => {
      const saved = await loadGoals();
      setGoals(saved);
      setLoaded(true);
    })();
  }, []);

  async function commit(next: Goal[]) {
    setGoals(next);
    await saveGoals(next);
  }

  async function addGoal() {
    const title = text.trim();
    if (!title) return;

    const newGoal: Goal = {
      id: String(Date.now()),
      title,
      createdAt: Date.now(),
      done: false,
    };

    setText("");
    await commit([newGoal, ...goals]);
  }

  async function toggleDone(id: string) {
    const next = goals.map((g) =>
      g.id === id ? { ...g, done: !g.done } : g
    );
    await commit(next);
  }

  async function removeGoal(id: string) {
    Alert.alert("Delete goal?", "This can’t be undone.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          const next = goals.filter((g) => g.id !== id);
          await commit(next);
        },
      },
    ]);
  }

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={[theme.colors.cyan, theme.colors.purple, theme.colors.pink]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <Text style={styles.h1}>Quick Goals ⚡</Text>
        <Text style={styles.sub}>
          Add 1-minute goals. Tap to complete. Long-press to delete.
        </Text>

        <View style={styles.statsRow}>
          <StatPill label="Total" value={stats.total} />
          <StatPill label="Open" value={stats.open} />
          <StatPill label="Done" value={stats.done} />
        </View>
      </LinearGradient>

      <View style={styles.inputCard}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="e.g., Reply to 1 client message"
          placeholderTextColor="rgba(234,240,255,0.45)"
          style={styles.input}
          returnKeyType="done"
          onSubmitEditing={addGoal}
        />

        <Pressable onPress={addGoal} style={styles.addBtn}>
          <LinearGradient
            colors={[theme.colors.orange, theme.colors.lime]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.addBtnInner}
          >
            <Text style={styles.addBtnText}>Add →</Text>
          </LinearGradient>
        </Pressable>
      </View>

      <View style={styles.listWrap}>
        {!loaded ? (
          <Text style={styles.empty}>Loading…</Text>
        ) : goals.length === 0 ? (
          <Text style={styles.empty}>
            No goals yet. Add one above and get that dopamine hit 😄
          </Text>
        ) : (
          <FlatList
            data={goals}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ gap: 10, paddingBottom: 24 }}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => toggleDone(item.id)}
                onLongPress={() => removeGoal(item.id)}
                style={[styles.goalCard, item.done && styles.goalCardDone]}
              >
                <Text
                  style={[
                    styles.goalTitle,
                    item.done && styles.goalTitleDone,
                  ]}
                >
                  {item.title}
                </Text>
                <Text style={styles.goalMeta}>
                  {item.done
                    ? "Completed ✅"
                    : "Tap to complete • Long-press to delete"}
                </Text>
              </Pressable>
            )}
          />
        )}
      </View>
    </View>
  );
}

function StatPill({ label, value }: { label: string; value: number }) {
  return (
    <View style={styles.pill}>
      <Text style={styles.pillLabel}>{label}</Text>
      <Text style={styles.pillValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.bg,
    padding: 16,
    gap: 16,
  },
  hero: {
    borderRadius: theme.radius.xl,
    padding: 18,
    borderWidth: 1,
    borderColor: theme.colors.stroke,
  },
  h1: {
    color: theme.colors.text,
    fontSize: 26,
    fontWeight: "900",
  },
  sub: {
    marginTop: 8,
    color: theme.colors.muted,
    fontSize: 13,
    lineHeight: 18,
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
    flexWrap: "wrap",
  },
  pill: {
    backgroundColor: "rgba(0,0,0,0.22)",
    borderColor: "rgba(255,255,255,0.18)",
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 999,
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  pillLabel: {
    color: "rgba(234,240,255,0.75)",
    fontSize: 12,
    fontWeight: "700",
  },
  pillValue: {
    color: theme.colors.text,
    fontSize: 12,
    fontWeight: "900",
  },
  inputCard: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.stroke,
    padding: 12,
    gap: 10,
  },
  input: {
    color: theme.colors.text,
    fontSize: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    backgroundColor: "rgba(0,0,0,0.18)",
  },
  addBtn: { borderRadius: theme.radius.md, overflow: "hidden" },
  addBtnInner: { paddingVertical: 12, alignItems: "center" },
  addBtnText: {
    color: "#0B0F1A",
    fontSize: 14,
    fontWeight: "900",
    letterSpacing: 0.3,
  },
  listWrap: { flex: 1 },
  empty: {
    color: "rgba(234,240,255,0.65)",
    fontSize: 13,
    lineHeight: 18,
  },
  goalCard: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.stroke,
    padding: 14,
  },
  goalCardDone: {
    borderColor: "rgba(163,255,18,0.35)",
  },
  goalTitle: {
    color: theme.colors.text,
    fontSize: 14,
    fontWeight: "900",
  },
  goalTitleDone: {
    opacity: 0.65,
    textDecorationLine: "line-through",
  },
  goalMeta: {
    marginTop: 6,
    color: "rgba(234,240,255,0.65)",
    fontSize: 12,
  },
});
