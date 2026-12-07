import { memo, useEffect, useRef, useState, type ComponentRef } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type ListRenderItem,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, radius, spacing, typography } from "@/theme";

/**
 * Task 1 – ScrollView vs FlatList with 1000 items.
 *
 * Both lists render the SAME memoised <Row/> from the SAME array, so the only
 * difference is how the list container mounts and recycles rows.
 *
 * How to measure:
 *  1. Run a production-like build (dev mode skews frame rates):
 *       npx expo start --no-dev --minify
 *  2. Open the dev menu and enable "Show Perf Monitor" (UI fps / JS fps / RAM).
 *  3. Pick a list, press "Run auto-scroll" (same speed every run), and write
 *     down the lowest UI and JS fps the monitor shows.
 *  4. The panel below adds in-app numbers: time to first layout and JS-thread
 *     frame pacing during the scripted scroll.
 */

type Item = { id: string; title: string; subtitle: string; change: number };
type Mode = "FlatList" | "ScrollView";
type Stats = { frames: number; avgFps: number; worstMs: number; jank: number };

const ITEM_COUNT = 1000;
const ROW_HEIGHT = 72;
const SCROLL_SPEED = 4000; // px per second
const JANK_MS = 33; // a frame slower than this is a visible stutter (2 frames at 60 Hz)

const DATA: Item[] = Array.from({ length: ITEM_COUNT }, (_, i) => ({
  id: String(i),
  title: `Stock ${i + 1}`,
  subtitle: `Millmando, series ${(i % 12) + 1}`,
  change: ((i * 37) % 200) / 10 - 10,
}));

const Row = memo(function Row({ item }: { item: Item }) {
  const up = item.change >= 0;
  return (
    <View style={styles.row}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{item.title.charAt(item.title.length - 1)}</Text>
      </View>
      <View style={styles.rowText}>
        <Text style={styles.rowTitle}>{item.title}</Text>
        <Text style={styles.rowSub}>{item.subtitle}</Text>
      </View>
      <View style={[styles.change, up ? styles.changeUp : styles.changeDown]}>
        <Text style={[styles.changeText, up ? styles.textUp : styles.textDown]}>
          {`${up ? "+" : ""}${item.change.toFixed(1)}%`}
        </Text>
      </View>
    </View>
  );
});

const renderItem: ListRenderItem<Item> = ({ item }) => <Row item={item} />;
const keyExtractor = (item: Item) => item.id;

export default function ListPerf() {
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<Mode>("FlatList");
  const [mountMs, setMountMs] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const [stats, setStats] = useState<Stats | null>(null);
  const [viewportH, setViewportH] = useState(0);

  const flatRef = useRef<FlatList<Item>>(null);
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const switchedAt = useRef(performance.now());
  const measured = useRef(false);
  const frame = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (frame.current != null) cancelAnimationFrame(frame.current);
    },
    [],
  );

  const selectMode = (next: Mode) => {
    if (next === mode || running) return;
    measured.current = false;
    switchedAt.current = performance.now();
    setMountMs(null);
    setStats(null);
    setMode(next);
  };

  // First content-size callback after (re)mounting ≈ time until the list has laid out.
  // ScrollView lays out all 1000 rows; FlatList only its initial window.
  const onContentSizeChange = () => {
    if (measured.current) return;
    measured.current = true;
    setMountMs(performance.now() - switchedAt.current);
  };

  const scrollToY = (y: number) => {
    if (mode === "FlatList") flatRef.current?.scrollToOffset({ offset: y, animated: false });
    else scrollRef.current?.scrollTo({ y, animated: false });
  };

  const runAutoScroll = () => {
    if (running || viewportH === 0) return;
    const maxY = ITEM_COUNT * ROW_HEIGHT - viewportH;
    const deltas: number[] = [];
    let start = 0;
    let last = 0;

    scrollToY(0);
    setStats(null);
    setRunning(true);

    const step = (now: number) => {
      if (start === 0) {
        start = now;
        last = now;
      } else {
        deltas.push(now - last);
        last = now;
      }

      const y = Math.min(((now - start) / 1000) * SCROLL_SPEED, maxY);
      scrollToY(y);

      if (y < maxY) {
        frame.current = requestAnimationFrame(step);
        return;
      }

      frame.current = null;
      const total = deltas.reduce((sum, d) => sum + d, 0);
      setStats({
        frames: deltas.length,
        avgFps: total > 0 ? (deltas.length / total) * 1000 : 0,
        worstMs: deltas.length ? Math.max(...deltas) : 0,
        jank: deltas.filter((d) => d > JANK_MS).length,
      });
      setRunning(false);
    };

    frame.current = requestAnimationFrame(step);
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <Text style={styles.title}>List performance</Text>

      <View style={styles.controls}>
        <View style={styles.segment}>
          {(["FlatList", "ScrollView"] as const).map((m) => (
            <Pressable
              key={m}
              onPress={() => selectMode(m)}
              style={[styles.segmentBtn, mode === m && styles.segmentBtnActive]}
              accessibilityRole="button"
              accessibilityState={{ selected: mode === m }}
            >
              <Text style={[styles.segmentText, mode === m && styles.segmentTextActive]}>{m}</Text>
            </Pressable>
          ))}
        </View>

        <Pressable
          onPress={runAutoScroll}
          disabled={running}
          style={[styles.run, running && styles.runDisabled]}
          accessibilityRole="button"
        >
          <Text style={styles.runText}>{running ? "Scrolling…" : "Run auto-scroll"}</Text>
        </Pressable>
      </View>

      <View style={styles.stats}>
        <Stat label="Items" value={String(ITEM_COUNT)} />
        <Stat label="First layout" value={mountMs == null ? "…" : `${mountMs.toFixed(0)} ms`} />
        <Stat label="Avg JS fps" value={stats ? stats.avgFps.toFixed(1) : "–"} />
        <Stat label="Worst frame" value={stats ? `${stats.worstMs.toFixed(0)} ms` : "–"} />
        <Stat label={`Frames > ${JANK_MS} ms`} value={stats ? `${stats.jank}/${stats.frames}` : "–"} />
      </View>

      <Text style={styles.hint}>
        Dev menu → Show Perf Monitor, then run the scroll. Compare the lowest UI and JS fps.
      </Text>

      <View style={styles.listWrap} onLayout={(e) => setViewportH(e.nativeEvent.layout.height)}>
        {mode === "FlatList" ? (
          <FlatList
            key="flat"
            ref={flatRef}
            data={DATA}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            onContentSizeChange={onContentSizeChange}
          />
        ) : (
          <ScrollView key="scroll" ref={scrollRef} onContentSizeChange={onContentSizeChange}>
            {DATA.map((item) => (
              <Row key={item.id} item={item} />
            ))}
          </ScrollView>
        )}
      </View>
    </View>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  title: {
    ...typography.amount,
    color: colors.textPrimary,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  segment: {
    flexDirection: "row",
    padding: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
  },
  segmentBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
  },
  segmentBtnActive: { backgroundColor: colors.surfaceRaised },
  segmentText: { ...typography.label, color: colors.textMuted },
  segmentTextActive: { color: colors.textPrimary },
  run: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
  },
  runDisabled: { opacity: 0.5 },
  runText: { ...typography.label, color: colors.background },
  stats: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  stat: {
    flexGrow: 1,
    flexBasis: "47%", // two cards per row; the odd fifth card stretches full width
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  statValue: { ...typography.title, color: colors.textPrimary },
  statLabel: { ...typography.caption, color: colors.textMuted, marginTop: spacing.xs },
  hint: {
    ...typography.caption,
    color: colors.textMuted,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  listWrap: { flex: 1 },
  row: {
    height: ROW_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.surfaceMuted,
  },
  avatar: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceRaised,
  },
  avatarText: { ...typography.label, color: colors.accent },
  rowText: { flex: 1 },
  rowTitle: { ...typography.title, color: colors.textPrimary },
  rowSub: { ...typography.label, color: colors.textSecondary, marginTop: spacing.xs },
  change: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
  },
  changeUp: { backgroundColor: colors.accentSoft },
  changeDown: { backgroundColor: colors.negativeSoft },
  changeText: { ...typography.caption },
  textUp: { color: colors.accent },
  textDown: { color: colors.negative },
});
