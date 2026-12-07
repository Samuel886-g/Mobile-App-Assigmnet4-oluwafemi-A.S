import { StyleSheet, Text, View } from "react-native";
import { Image, type ImageSource } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { colors, elevation, layout, radius, spacing, typography } from "@/theme";

type Props = {
  name: string;
  badge: string;
  returns: string;
  image?: ImageSource | number;
};

/**
 * Two nested views on purpose:
 *  - the OUTER view carries the platform shadow / elevation. It must NOT clip,
 *    because `overflow: "hidden"` removes the shadow on iOS.
 *  - the INNER view clips the photo to the rounded corners.
 * Both need a solid background, otherwise Android draws no elevation shadow.
 */
export default function StockCard({ name, badge, returns, image }: Props) {
  return (
    <View style={styles.shadow}>
      <View style={styles.card}>
        {image ? (
          <Image source={image} style={styles.image} contentFit="cover" />
        ) : (
          <View style={[styles.image, styles.imagePlaceholder]} />
        )}

        <View style={styles.titleRow}>
          <Text style={styles.name} numberOfLines={1}>
            {name}
          </Text>
          <View style={styles.badge}>
            <Ionicons name="arrow-up" size={10} color={colors.accent} />
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        </View>

        <Text style={styles.returns}>{returns}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: {
    width: layout.cardWidth,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    ...elevation.card,
  },
  card: {
    padding: spacing.sm,
    gap: spacing.sm,
    borderRadius: radius.lg,
    overflow: "hidden",
    backgroundColor: colors.surface,
  },
  image: {
    height: layout.cardImageHeight,
    borderRadius: radius.md,
  },
  imagePlaceholder: { backgroundColor: colors.surfaceMuted },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  name: { ...typography.title, color: colors.textPrimary, flexShrink: 1 },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: colors.accentSoft,
  },
  badgeText: { ...typography.caption, color: colors.accent },
  returns: { ...typography.label, color: colors.textSecondary },
});
