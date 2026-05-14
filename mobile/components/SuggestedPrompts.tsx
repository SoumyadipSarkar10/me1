import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "../constants/theme";

const PROMPTS = [
  { icon: "💡", text: "Explain quantum computing simply" },
  { icon: "✍️", text: "Write a professional email for me" },
  { icon: "🐛", text: "Help me debug my code" },
  { icon: "📊", text: "Summarize this topic for me" },
  { icon: "🌍", text: "Translate text to Spanish" },
  { icon: "💼", text: "Help me prepare for an interview" },
];

type Props = { onSelect: (text: string) => void };

export function SuggestedPrompts({ onSelect }: Props) {
  return (
    <View style={styles.container}>
      {/* Hero */}
      <LinearGradient colors={["#6C63FF", "#00D4C8"]} style={styles.orb}>
        <Text style={styles.orbText}>✦</Text>
      </LinearGradient>
      <Text style={styles.title}>How can I help you?</Text>
      <Text style={styles.subtitle}>Choose a suggestion or type your own question below</Text>

      {/* Prompt grid */}
      <View style={styles.grid}>
        {PROMPTS.map((p) => (
          <TouchableOpacity
            key={p.text}
            style={styles.card}
            onPress={() => onSelect(p.text)}
            activeOpacity={0.75}
          >
            <Text style={styles.cardIcon}>{p.icon}</Text>
            <Text style={styles.cardText}>{p.text}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:  { flex: 1, alignItems: "center", paddingTop: 40, paddingHorizontal: 20 },
  orb:        { width: 72, height: 72, borderRadius: 36, alignItems: "center",
                justifyContent: "center", marginBottom: 20,
                shadowColor: "#6C63FF", shadowOffset: {width:0,height:0}, shadowOpacity: 0.6, shadowRadius: 20 },
  orbText:    { fontSize: 32, color: "#fff" },
  title:      { fontSize: 26, fontWeight: "800", color: theme.colors.textPrimary,
                fontFamily: theme.font.heading, marginBottom: 8 },
  subtitle:   { color: theme.colors.textSecondary, fontSize: 13, textAlign: "center",
                lineHeight: 20, marginBottom: 28 },
  grid:       { flexDirection: "row", flexWrap: "wrap", gap: 10, justifyContent: "center" },
  card:       { backgroundColor: theme.colors.surfaceHigh, borderWidth: 1,
                borderColor: theme.colors.border, borderRadius: theme.radius.md,
                padding: 14, width: "47%", gap: 6 },
  cardIcon:   { fontSize: 22 },
  cardText:   { color: theme.colors.textSecondary, fontSize: 13, lineHeight: 18 },
});