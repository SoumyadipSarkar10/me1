import { useRef, useEffect } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "../constants/theme";

export function TypingIndicator() {
  const dots = [
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
  ];

  useEffect(() => {
    const animations = dots.map((dot, i) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(i * 200),
          Animated.timing(dot, { toValue: -6, duration: 300, useNativeDriver: true }),
          Animated.timing(dot, { toValue: 0,  duration: 300, useNativeDriver: true }),
          Animated.delay(400),
        ])
      )
    );
    animations.forEach(a => a.start());
    return () => animations.forEach(a => a.stop());
  }, []);

  return (
    <View style={styles.row}>
      <LinearGradient colors={["#6C63FF", "#00D4C8"]} style={styles.avatar}>
        <Text style={{ color: "#fff", fontSize: 14 }}>✦</Text>
      </LinearGradient>
      <View style={styles.bubble}>
        <Text style={styles.label}>AI is thinking</Text>
        <View style={styles.dots}>
          {dots.map((dot, i) => (
            <Animated.View key={i} style={[styles.dot, { transform: [{ translateY: dot }] }]} />
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row:    { flexDirection: "row", alignItems: "flex-end", gap: 8, padding: 16, paddingTop: 4 },
  avatar: { width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  bubble: { backgroundColor: theme.colors.surfaceHigh, borderRadius: 20, borderBottomLeftRadius: 4,
            borderWidth: 1, borderColor: theme.colors.border, padding: 14, gap: 6 },
  label:  { color: theme.colors.textMuted, fontSize: 10, letterSpacing: 1, textTransform: "uppercase" },
  dots:   { flexDirection: "row", gap: 5, alignItems: "center" },
  dot:    { width: 7, height: 7, borderRadius: 4, backgroundColor: theme.colors.accent },
});