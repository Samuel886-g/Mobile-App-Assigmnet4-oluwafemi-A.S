import { StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing, typography } from "@/theme";

type Props = {
  increase: string;
  label: string;
  amount: string;
};

export default function InvestmentSummary({ increase, label, amount }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <View style={styles.pill}>
          <Ionicons name="arrow-up" size={10} color={colors.accent} />
          <Text style={styles.pillText}>{increase}</Text>
        </View>
        <View>
          <Text style={styles.label}>{label}</Text>
          <Text style={styles.amount}>{amount}</Text>
        </View>
      </View>
      <Image
        source={require("@/assets/images/summary-coins.png")}
        style={styles.art}
        contentFit="contain"
        accessibilityIgnoresInvertColors
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceRaised,
  },
  left: { gap: spacing.lg, flexShrink: 1 },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: colors.accentSoft,
  },
  pillText: { ...typography.caption, color: colors.accent },
  label: { ...typography.label, color: colors.textPrimary },
  amount: { ...typography.amount, color: colors.textPrimary, marginTop: spacing.xs },
  art: { width: 112, height: 84 },
});
