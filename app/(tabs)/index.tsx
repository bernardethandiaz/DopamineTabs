import { View, Text, StyleSheet, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "../../src/theme";

export default function HomeScreen() {
  return (
    <View style={styles.root}>
      <LinearGradient
        colors={[theme.colors.purple, theme.colors.pink, theme.colors.cyan]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <Text style={styles.h1}>Dopamine Tabs ✨</Text>
        <Text style={styles.sub}>
          Bright, clean, fun UI — built with Expo + TypeScript.
        </Text>

        <View style={styles.row}>
          <Chip label="Mood: Boost" />
          <Chip label="Energy: High" />
          <Chip label="Focus: Locked" />
        </View>
      </LinearGradient>

      <View style={styles.grid}>
        <GlowCard title="Daily Wins" desc="Track small wins that stack up." />
        <GlowCard title="Quick Goals" desc="Set 1-minute goals and finish fast." />
        <GlowCard title="Streak Mode" desc="Keep momentum with streaks." />
        <GlowCard title="Rewards" desc="Unlock fun badges & levels." />
      </View>

      <Pressable style={styles.cta}>
        <LinearGradient
          colors={[theme.colors.orange, theme.colors.lime]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.ctaInner}
        >
          <Text style={styles.ctaText}>Start a Quick Goal →</Text>
        </LinearGradient>
      </Pressable>
    </View>
  );
}

function Chip({ label }: { label: string }) {
  return (
    <View style={styles.chip}>
      <Text style={styles.chipText}>{label}</Text>
    </View>
  );
}

function GlowCard({ title, desc }: { title: string; desc: string }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardDesc}>{desc}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.colors.bg, padding: 16, gap: 16 },
  hero: {
    borderRadius: theme.radius.xl,
    padding: 18,
    borderWidth: 1,
    borderColor: theme.colors.stroke,
  },
  h1: { color: theme.colors.text, fontSize: 28, fontWeight: "800" },
  sub: { marginTop: 8, color: theme.colors.muted, fontSize: 14, lineHeight: 20 },
  row: { flexDirection: "row", gap: 8, marginTop: 14, flexWrap: "wrap" },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "rgba(0,0,0,0.22)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  chipText: { color: theme.colors.text, fontSize: 12, fontWeight: "600" },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12, justifyContent: "space-between" },
  card: {
    width: "48%",
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
    padding: 14,
    borderWidth: 1,
    borderColor: theme.colors.stroke,
  },
  cardTitle: { color: theme.colors.text, fontSize: 14, fontWeight: "800" },
  cardDesc: { marginTop: 6, color: theme.colors.muted, fontSize: 12, lineHeight: 16 },
  cta: { borderRadius: theme.radius.xl, overflow: "hidden" },
  ctaInner: { paddingVertical: 14, alignItems: "center", borderRadius: theme.radius.xl },
  ctaText: { color: "#0B0F1A", fontSize: 14, fontWeight: "900" },
});
