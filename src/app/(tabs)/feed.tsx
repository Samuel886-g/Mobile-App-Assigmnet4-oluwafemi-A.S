import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { colors, layout, radius, spacing, typography } from "@/theme";

/**
 * Task 2 – recreate the Figma "Feed" screen with flexbox only.
 *
 *  ┌────────────────────────┐
 *  │ HEADER  back button     │  ← fixed row, `flexDirection: "row"`
 *  │                         │
 *  │ BODY  ScrollView        │  ← `flex: 1`, content pushed to the bottom
 *  │       headline text     │     with `justifyContent: "flex-end"`
 *  ├────────────────────────┤
 *  │ FOOTER  Home Energy …   │  ← <BottomNav/>, mounted by the tabs layout
 *  └────────────────────────┘
 *
 * No `position: "absolute"` and no pixel coordinates are used here.
 */
export default function Feed() {
  const goBack = () => (router.canGoBack() ? router.back() : router.navigate("/"));

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ImageBackground
        source={require("@/assets/images/feed.png")}
        style={styles.card}
        resizeMode="cover"
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            onPress={goBack}
            style={styles.backButton}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={layout.iconSize} color={colors.textPrimary} />
          </Pressable>
        </View>

        {/* Scrollable body */}
        <ScrollView
          style={styles.body}
          contentContainerStyle={styles.bodyContent}
          indicatorStyle="white"
        >
          <Text style={styles.headline}>Creating energy hurricanes in the environment.</Text>
        </ScrollView>
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  card: {
    flex: 1,
    marginTop: spacing.sm,
    borderRadius: radius.xl,
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.lg,
  },
  backButton: {
    width: layout.touchTarget,
    height: layout.touchTarget,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.pill,
    backgroundColor: colors.glass,
  },
  body: { flex: 1 },
  bodyContent: {
    flexGrow: 1,
    justifyContent: "flex-end",
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  headline: { ...typography.headline, color: colors.textPrimary, paddingRight: spacing.xl },
});
