import { useRef, useEffect } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "../constants/theme";

type Props = {
  message: { role: "user" | "assistant"; content: string };
  index: number;
};

export function ChatBubble({ message, index }: Props) {
  const isUser  = message.role === "user";
  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(isUser ? 20 : -20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 1, duration: 300, delay: 50, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 70, friction: 10, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <Animated.View style={[
      styles.row,
      isUser ? styles.rowUser : styles.rowAI,
      { opacity: fadeAnim, transform: [{ translateX: slideAnim }] }
    ]}>
      {!isUser && (
        <LinearGradient colors={["#6C63FF", "#00D4C8"]} style={styles.avatar}>
          <Text style={styles.avatarText}>✦</Text>
        </LinearGradient>
      )}

      <View style={[styles.bubble, isUser ? styles.bubbleUser : styles.bubbleAI]}>
        {isUser ? (
          <LinearGradient
            colors={["#6C63FF", "#5A54E8"]}
            style={styles.userGradient}
          >
            <Text style={styles.textUser}>{message.content}</Text>
          </LinearGradient>
        ) : (
          <View style={styles.aiInner}>
            <Text style={styles.aiLabel}>AI  ·  Just now</Text>
            <Text style={styles.textAI}>{message.content || "..."}</Text>
          </View>
        )}
      </View>

      {isUser && (
        <View style={styles.userAvatar}>
          <Text style={styles.userAvatarText}>U</Text>
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row:          { flexDirection: "row", alignItems: "flex-end", gap: 8, marginVertical: 4 },
  rowUser:      { justifyContent: "flex-end" },
  rowAI:        { justifyContent: "flex-start" },
  avatar:       { width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center", flexShrink: 0 },
  avatarText:   { color: "#fff", fontSize: 14, fontWeight: "700" },
  userAvatar:   { width: 32, height: 32, borderRadius: 16, backgroundColor: theme.colors.surfaceHigh,
                  borderWidth: 1, borderColor: theme.colors.accent,
                  alignItems: "center", justifyContent: "center", flexShrink: 0 },
  userAvatarText: { color: theme.colors.accent, fontSize: 13, fontWeight: "700" },
  bubble:       { maxWidth: "78%" },
  bubbleUser:   { borderRadius: 20, borderBottomRightRadius: 4, overflow: "hidden" },
  bubbleAI:     { backgroundColor: theme.colors.surfaceHigh, borderRadius: 20,
                  borderBottomLeftRadius: 4, borderWidth: 1, borderColor: theme.colors.border,
                  overflow: "hidden" },
  userGradient: { padding: 13 },
  aiInner:      { padding: 13 },
  aiLabel:      { color: theme.colors.textMuted, fontSize: 10, letterSpacing: 1,
                  textTransform: "uppercase", marginBottom: 5 },
  textUser:     { color: "#fff", fontSize: 15, lineHeight: 22 },
  textAI:       { color: theme.colors.textPrimary, fontSize: 15, lineHeight: 23 },
});