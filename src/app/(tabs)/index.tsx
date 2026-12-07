import { FlatList, ImageBackground, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import InvestmentSummary from "@/components/InvestmentSummary";
import SectionHeader from "@/components/SectionHeader";
import StockCard from "@/components/StockCard";
import { colors, spacing } from "@/theme";

type Stock = {
  id: string;
  name: string;
  badge: string;
  returns: string;
  image: number;
};

const stocks: Stock[] = [
  {
    id: "1",
    name: "Millmando",
    badge: "0.523",
    returns: "15.8% returns in 3 months",
    image: require("@/assets/images/card-wind-solar.jpg"),
  },
  {
    id: "2",
    name: "Millmando",
    badge: "0.267",
    returns: "7.5% returns in 9 months",
    image: require("@/assets/images/card-solar-field.jpg"),
  },
];

const active: Stock[] = [
  {
    id: "1",
    name: "Millmando",
    badge: "0.523",
    returns: "15.8% returns in 3 months",
    image: require("@/assets/images/card-rooftop.jpg"),
  },
  {
    id: "2",
    name: "Millmando",
    badge: "0.267",
    returns: "7.5% returns in 9 months",
    image: require("@/assets/images/card-house.jpg"),
  },
];

function StockList({ data }: { data: Stock[] }) {
  return (
    <FlatList
      data={data}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <StockCard
          name={item.name}
          badge={item.badge}
          returns={item.returns}
          image={item.image}
        />
      )}
      style={styles.list}
      contentContainerStyle={styles.listContent}
    />
  );
}

export default function Home() {
  return (
    <ImageBackground
      source={require("@/assets/images/feed.png")}
      style={styles.background}
      resizeMode="cover"
    >
      {/* Dark tint keeps the cards and text readable over the photo. */}
      <View style={styles.tint}>
        <SafeAreaView style={styles.screen} edges={["top"]}>
          <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
            <InvestmentSummary
              increase="5.041% aggregated increase"
              label="Total investment"
              amount="$4,251.56"
            />

            <SectionHeader title="Available Stocks" onSeeAll={() => router.push("/list-perf")} />
            <StockList data={stocks} />

            <SectionHeader title="Active investments" />
            <StockList data={active} />
          </ScrollView>
        </SafeAreaView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  tint: { flex: 1, backgroundColor: colors.overlay },
  screen: { flex: 1, backgroundColor: colors.transparent },
  content: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xl,
  },
  // The list bleeds to the screen edges and pads its own content, so card
  // shadows are not clipped by the list's bounds.
  list: { flexGrow: 0, marginHorizontal: -spacing.md },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
    gap: spacing.md,
  },
});
