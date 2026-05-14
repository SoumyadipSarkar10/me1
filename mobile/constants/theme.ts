export const theme = {
  colors: {
    bg:           "#0C0E1A",       // deep navy background
    surface:      "#13152A",       // card surface
    surfaceHigh:  "#1C1F3A",       // elevated surface
    border:       "#252847",       // subtle border
    accent:       "#6C63FF",       // primary purple
    accentSoft:   "#6C63FF22",     // accent tint
    accentGlow:   "#6C63FFAA",     // glow effect
    teal:         "#00D4C8",       // secondary accent
    tealSoft:     "#00D4C822",
    userBubble:   "#6C63FF",       // user message
    aiBubble:     "#1C1F3A",       // AI message
    textPrimary:  "#ECEEFF",
    textSecondary:"#8B8DB8",
    textMuted:    "#4A4C6A",
    success:      "#00D97E",
    warning:      "#FFB547",
    error:        "#FF5C7C",
  },
  font: {
    heading: "Georgia",            // elegant serif for headers
    body:    "Courier New",        // mono for AI feel
    ui:      "System",             // system font for UI chrome
  },
  radius: {
    sm: 8, md: 16, lg: 24, full: 999,
  },
  shadow: {
    glow: {
      shadowColor: "#6C63FF",
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.4,
      shadowRadius: 12,
      elevation: 8,
    },
    card: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 5,
    },
  },
};