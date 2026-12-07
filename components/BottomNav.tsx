import type { ComponentProps } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { Tabs } from "expo-router";
import { colors, layout, radius, spacing, typography } from "@/theme";

type TabBar = NonNullable<ComponentProps<typeof Tabs>["tabBar"]>;
type TabBarProps = Parameters<TabBar>[0];
type IconName = ComponentProps<typeof Ionicons>["name"];

const ICONS: Record<string, { idle: IconName; active: IconName }> = {
  index: { idle: "grid-outline", active: "grid" },
  energy: { idle: "flash-outline", active: "flash" },
  invest: { idle: "leaf-outline", active: "leaf" },
  feed: { idle: "newspaper-outline", active: "newspaper" },
};

/**
 * The fixed footer. A plain flex row: every tab is `flex: 1`, so the four
 * items always share the width equally. The tabs navigator mounts it below the
 * screen, which is why it stays pinned while the screen body scrolls.
 */
export default function BottomNav({ state, descriptors, emitter, navigateToTab, insets }: TabBarProps) {
  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, spacing.sm) }]}>
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const icon = ICONS[route.name] ?? ICONS.index;
        const label = descriptors[route.key].options.title ?? route.name;
        const color = focused ? colors.textPrimary : colors.textMuted;

        const onPress = () => {
          const event = emitter.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });
          if (!focused && !event.defaultPrevented) {
            navigateToTab(route.key);
          }
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            style={styles.item}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={label}
          >
            <View style={[styles.indicator, focused && styles.indicatorActive]} />
            <Ionicons
              name={focused ? icon.active : icon.idle}
              size={layout.iconSize}
              color={color}
            />
            <Text style={[styles.label, { color }]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    backgroundColor: colors.background,
  },
  item: {
    flex: 1,
    alignItems: "center",
    gap: spacing.xs,
  },
  indicator: {
    width: spacing.xl,
    height: 3,
    marginBottom: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.transparent,
  },
  indicatorActive: { backgroundColor: colors.textPrimary },
  label: { ...typography.label },
});
