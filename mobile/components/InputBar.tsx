import { useState, useRef } from "react";
import { View, TextInput, TouchableOpacity, StyleSheet, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "../constants/theme";

type Props = { onSend: (text: string) => void; isLoading: boolean };

export function InputBar({ onSend, isLoading }: Props) {
  const [text, setText] = useState("");
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handleSend = () => {
    if (!text.trim() || isLoading) return;
    onSend(text.trim());
    setText("");
  };

  const handlePressIn = () =>
    Animated.spring(scaleAnim, { toValue: 0.94, useNativeDriver: true }).start();
  const handlePressOut = () =>
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }).start();

  const canSend = text.trim().length > 0 && !isLoading;

  return (
    <View style={styles.container}>
      <View style={styles.inputWrap}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="Message AI Assistant..."
          placeholderTextColor={theme.colors.textMuted}
          multiline
          maxLength={2000}
          onSubmitEditing={handleSend}
          blurOnSubmit={false}
        />
      </View>

      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableOpacity
          onPress={handleSend}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          disabled={!canSend}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={canSend ? ["#6C63FF", "#00D4C8"] : [theme.colors.surfaceHigh, theme.colors.surfaceHigh]}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            style={styles.sendBtn}
          >
            <Animated.Text style={[styles.sendIcon, !canSend && styles.sendIconDisabled]}>
              {isLoading ? "⏳" : "↑"}
            </Animated.Text>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:       { flexDirection: "row", alignItems: "flex-end", gap: 10,
                     padding: 12, paddingBottom: 24,
                     borderTopWidth: 1, borderTopColor: theme.colors.border,
                     backgroundColor: theme.colors.bg },
  inputWrap:       { flex: 1, backgroundColor: theme.colors.surfaceHigh, borderRadius: 24,
                     borderWidth: 1, borderColor: theme.colors.border, paddingHorizontal: 18,
                     paddingVertical: 10, minHeight: 48, justifyContent: "center" },
  input:           { color: theme.colors.textPrimary, fontSize: 15, lineHeight: 22, maxHeight: 120 },
  sendBtn:         { width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center" },
  sendIcon:        { color: "#fff", fontSize: 20, fontWeight: "700" },
  sendIconDisabled:{ color: theme.colors.textMuted },
});