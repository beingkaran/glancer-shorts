import { useCallback, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { getSavedIds, toggleSaved } from '../../lib/storage';
import { fetchStories } from '../../lib/news';
import { FALLBACK_STORIES } from '../../constants/fallback';
import type { Story } from '../../lib/types';
import { colors, spacing, radius } from '../../lib/theme';

export default function SavedScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [items, setItems] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let mounted = true;
      (async () => {
        setLoading(true);
        const ids = await getSavedIds();
        const { stories } = await fetchStories();
        const pool = [...stories, ...FALLBACK_STORIES];
        const saved = pool.filter((s, i, arr) => ids.includes(s.id) && arr.findIndex((x) => x.id === s.id) === i);
        if (mounted) { setItems(saved); setLoading(false); }
      })();
      return () => { mounted = false; };
    }, []),
  );

  async function remove(id: string) {
    await toggleSaved(id);
    setItems((prev) => prev.filter((s) => s.id !== id));
  }

  if (loading) {
    return (
      <View style={[styles.center, { paddingTop: insets.top }]}>
        <ActivityIndicator color={colors.purple} />
      </View>
    );
  }

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <Text style={styles.title}>Saved stories</Text>
      <Text style={styles.sub}>{items.length} bookmarked</Text>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: 100, gap: spacing.md, flexGrow: 1 }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="bookmark-outline" size={48} color={colors.textMuted} />
            <Text style={styles.emptyTitle}>Nothing saved yet</Text>
            <Text style={styles.emptyBody}>Tap the bookmark icon on any story to save it here.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <Pressable
            style={styles.row}
            onPress={() => router.push({ pathname: '/read', params: { url: item.url, title: item.title } })}
          >
            <Text style={styles.emoji}>{item.emoji}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle} numberOfLines={2}>{item.title}</Text>
              <Text style={styles.rowMeta}>{item.source} · {item.readMin} min</Text>
            </View>
            <Pressable onPress={() => remove(item.id)} hitSlop={12}>
              <Ionicons name="trash-outline" size={20} color={colors.textMuted} />
            </Pressable>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  title: { fontSize: 26, fontWeight: '800', color: colors.text, paddingHorizontal: spacing.lg },
  sub: { fontSize: 14, color: colors.textMuted, paddingHorizontal: spacing.lg, marginBottom: spacing.md },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 80, gap: spacing.sm },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: colors.text },
  emptyBody: { fontSize: 14, color: colors.textMuted, textAlign: 'center', maxWidth: 260 },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md,
    padding: spacing.md, borderRadius: radius.md,
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
  },
  emoji: { fontSize: 28 },
  rowTitle: { fontSize: 15, fontWeight: '600', color: colors.text, lineHeight: 20 },
  rowMeta: { fontSize: 12, color: colors.textMuted, marginTop: 4 },
});