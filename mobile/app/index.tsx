import { useEffect, useRef, useState } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet,
  Animated, TextInput, ScrollView,
} from "react-native";

export default function App() {
  const [screen, setScreen] = useState("welcome");
  const [messages, setMessages] = useState<
    { role: string; content: string }[]
  >([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1, duration: 900, useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg = { role: "user", content: input.trim() };
    const updated = [...messages, userMsg];
    setMessages([...updated, { role: "assistant", content: "..." }]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("http://localhost:3000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updated }),
      });
      const data = await res.json();
      setMessages([...updated, {
        role: "assistant",
        content: data.text || "Sorry, something went wrong.",
      }]);
    } catch {
      setMessages([...updated, {
        role: "assistant",
        content: "Cannot connect to server. Make sure backend is running.",
      }]);
    }
    setIsLoading(false);
  };

  if (screen === "welcome") {
    return (
      <Animated.View style={[styles.welcomeContainer, { opacity: fadeAnim }]}>
        <View style={styles.orbContainer}>
          <Text style={styles.orbText}>✦</Text>
        </View>
        <Text style={styles.badge}>AI ASSISTANT</Text>
        <Text style={styles.title}>Your Smartest{"\n"}Conversation</Text>
        <Text style={styles.subtitle}>
          Ask anything. Get instant, intelligent{"\n"}answers powered by AI.
        </Text>
        <View style={styles.features}>
          {["⚡ Instant Answers", "🧠 Deep Reasoning", "🔒 Private & Secure", "🌐 Multilingual"].map(f => (
            <View key={f} style={styles.featurePill}>
              <Text style={styles.featureText}>{f}</Text>
            </View>
          ))}
        </View>
        <TouchableOpacity
          style={styles.ctaBtn}
          onPress={() => setScreen("chat")}
          activeOpacity={0.85}
        >
          <Text style={styles.ctaText}>Start Chatting →</Text>
        </TouchableOpacity>
        <Text style={styles.ctaSub}>Free to use · No signup required</Text>
      </Animated.View>
    );
  }

  return (
    <View style={styles.chatContainer}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => setScreen("welcome")}
        >
          <Text style={styles.iconBtnText}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <View style={styles.onlineDot} />
          <View>
            <Text style={styles.headerTitle}>AI Assistant</Text>
            <Text style={styles.headerSub}>Always here to help</Text>
          </View>
        </View>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => setMessages([])}
        >
          <Text style={styles.iconBtnText}>↺</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        ref={scrollRef}
        style={styles.messageList}
        contentContainerStyle={{ padding: 16, gap: 8 }}
        showsVerticalScrollIndicator={false}
      >
        {messages.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyOrb}>✦</Text>
            <Text style={styles.emptyTitle}>How can I help you?</Text>
            <Text style={styles.emptySubtitle}>
              Type a message below to start
            </Text>
            <View style={styles.suggestions}>
              {[
                "💡 Explain quantum computing",
                "✍️ Write a professional email",
                "🐛 Help me debug my code",
                "📊 Summarize a topic",
              ].map(s => (
                <TouchableOpacity
                  key={s}
                  style={styles.suggestionCard}
                  onPress={() => setInput(s.slice(3))}
                >
                  <Text style={styles.suggestionText}>{s}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
        {messages.map((m, i) => (
          <View
            key={i}
            style={[
              styles.bubbleRow,
              m.role === "user" ? styles.bubbleRowUser : styles.bubbleRowAI,
            ]}
          >
            {m.role === "assistant" && (
              <View style={styles.aiAvatar}>
                <Text style={styles.aiAvatarText}>✦</Text>
              </View>
            )}
            <View style={[
              styles.bubble,
              m.role === "user" ? styles.userBubble : styles.aiBubble,
            ]}>
              {m.role === "assistant" && (
                <Text style={styles.aiLabel}>AI  ·  Just now</Text>
              )}
              <Text style={[
                styles.bubbleText,
                m.role === "user" ? styles.userText : styles.aiText,
              ]}>
                {m.content}
              </Text>
            </View>
            {m.role === "user" && (
              <View style={styles.userAvatar}>
                <Text style={styles.userAvatarText}>U</Text>
              </View>
            )}
          </View>
        ))}
        {isLoading && (
          <View style={styles.bubbleRow}>
            <View style={styles.aiAvatar}>
              <Text style={styles.aiAvatarText}>✦</Text>
            </View>
            <View style={styles.aiBubble}>
              <Text style={styles.aiLabel}>AI is thinking...</Text>
              <Text style={styles.aiText}>● ● ●</Text>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Message AI Assistant..."
          placeholderTextColor="#4A4C6A"
          multiline
          maxLength={2000}
        />
        <TouchableOpacity
          style={[
            styles.sendBtn,
            (!input.trim() || isLoading) && styles.sendBtnDisabled,
          ]}
          onPress={sendMessage}
          disabled={!input.trim() || isLoading}
        >
          <Text style={styles.sendIcon}>↑</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  welcomeContainer: {
    flex: 1,
    minHeight: "100vh" as any,
    backgroundColor: "#0C0E1A",
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
  },
  orbContainer: {
    width: 96, height: 96, borderRadius: 48,
    backgroundColor: "#6C63FF", alignItems: "center",
    justifyContent: "center", marginBottom: 28,
    shadowColor: "#6C63FF", shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6, shadowRadius: 20,
  },
  orbText: { fontSize: 40, color: "#fff" },
  badge: {
    color: "#00D4C8", fontSize: 11, letterSpacing: 4,
    fontWeight: "700", marginBottom: 12,
  },
  title: {
    fontSize: 34, fontWeight: "800", color: "#ECEEFF",
    textAlign: "center", lineHeight: 42, marginBottom: 14,
  },
  subtitle: {
    fontSize: 15, color: "#8B8DB8", textAlign: "center",
    lineHeight: 22, marginBottom: 28,
  },
  features: {
    flexDirection: "row", flexWrap: "wrap", gap: 8,
    justifyContent: "center", marginBottom: 32,
  },
  featurePill: {
    backgroundColor: "#1C1F3A", borderWidth: 1,
    borderColor: "#252847", borderRadius: 999,
    paddingHorizontal: 14, paddingVertical: 7,
  },
  featureText: { color: "#8B8DB8", fontSize: 12, fontWeight: "600" },
  ctaBtn: {
    backgroundColor: "#6C63FF", borderRadius: 999,
    paddingVertical: 16, paddingHorizontal: 48,
    width: "100%", alignItems: "center", marginBottom: 12,
  },
  ctaText: { color: "#fff", fontSize: 17, fontWeight: "800" },
  ctaSub: { color: "#4A4C6A", fontSize: 12 },
  chatContainer: {
    flex: 1,
    minHeight: "100vh" as any,
    backgroundColor: "#0C0E1A",
  },
  header: {
    flexDirection: "row", alignItems: "center",
    justifyContent: "space-between",
    padding: 16, paddingTop: 24,
    borderBottomWidth: 1, borderBottomColor: "#252847",
  },
  iconBtn: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: "#1C1F3A", borderWidth: 1,
    borderColor: "#252847", alignItems: "center", justifyContent: "center",
  },
  iconBtnText: { color: "#ECEEFF", fontSize: 18 },
  headerCenter: { flexDirection: "row", alignItems: "center", gap: 10 },
  onlineDot: {
    width: 10, height: 10, borderRadius: 5, backgroundColor: "#00D97E",
  },
  headerTitle: { color: "#ECEEFF", fontSize: 16, fontWeight: "700" },
  headerSub: { color: "#4A4C6A", fontSize: 11 },
  messageList: { flex: 1 },
  emptyState: { alignItems: "center", paddingTop: 60 },
  emptyOrb: { fontSize: 48, marginBottom: 16 },
  emptyTitle: {
    color: "#ECEEFF", fontSize: 22, fontWeight: "800", marginBottom: 8,
  },
  emptySubtitle: { color: "#8B8DB8", fontSize: 14, marginBottom: 24 },
  suggestions: {
    flexDirection: "row", flexWrap: "wrap",
    gap: 10, justifyContent: "center",
  },
  suggestionCard: {
    backgroundColor: "#1C1F3A", borderWidth: 1,
    borderColor: "#252847", borderRadius: 12,
    padding: 14, width: 160,
  },
  suggestionText: { color: "#8B8DB8", fontSize: 13 },
  bubbleRow: {
    flexDirection: "row", alignItems: "flex-end",
    gap: 8, marginVertical: 4,
  },
  bubbleRowUser: { justifyContent: "flex-end" },
  bubbleRowAI: { justifyContent: "flex-start" },
  aiAvatar: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: "#6C63FF", alignItems: "center",
    justifyContent: "center", flexShrink: 0,
  },
  aiAvatarText: { color: "#fff", fontSize: 14 },
  userAvatar: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: "#1C1F3A", borderWidth: 1,
    borderColor: "#6C63FF", alignItems: "center",
    justifyContent: "center", flexShrink: 0,
  },
  userAvatarText: { color: "#6C63FF", fontSize: 13, fontWeight: "700" },
  bubble: { maxWidth: "75%", padding: 13, borderRadius: 20 },
  userBubble: {
    backgroundColor: "#6C63FF", borderBottomRightRadius: 4,
  },
  aiBubble: {
    backgroundColor: "#1C1F3A", borderBottomLeftRadius: 4,
    borderWidth: 1, borderColor: "#252847",
  },
  aiLabel: {
    color: "#4A4C6A", fontSize: 10, letterSpacing: 1,
    textTransform: "uppercase", marginBottom: 5,
  },
  bubbleText: { fontSize: 15, lineHeight: 22 },
  userText: { color: "#fff" },
  aiText: { color: "#ECEEFF" },
  inputRow: {
    flexDirection: "row", padding: 12, gap: 8,
    borderTopWidth: 1, borderTopColor: "#252847",
  },
  input: {
    flex: 1, backgroundColor: "#1C1F3A", borderRadius: 24,
    paddingHorizontal: 16, paddingVertical: 10,
    fontSize: 15, color: "#ECEEFF", maxHeight: 120,
    borderWidth: 1, borderColor: "#252847",
  },
  sendBtn: {
    backgroundColor: "#6C63FF", borderRadius: 24,
    width: 48, height: 48, alignItems: "center", justifyContent: "center",
  },
  sendBtnDisabled: { backgroundColor: "#252847" },
  sendIcon: { color: "#fff", fontSize: 20, fontWeight: "700" },
});