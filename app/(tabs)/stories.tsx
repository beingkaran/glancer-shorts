import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, ActivityIndicator,
  RefreshControl, Pressable, NativeSyntheticEvent, NativeScrollEvent,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import StoryCard from '../../components/StoryCard';
import CategoryBar from '../../components/CategoryBar';
import { fetchStories } from '../../lib/news';
import { getSavedIds, toggleSaved } from '../../lib/storage';
import type { Story } from '../../lib/types';
import { CATEGORIES } from '../../constants/fallback';
import { colors, spacing } from '../../lib/theme';
import { STORY_CARD_H } from '../../lib/layout';

export default function StoriesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const listRef = useRef<FlatList>(null);
  const [stories, setStories] = useState<Story[]>([]);
  const [live, setLive] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [category, setCategory] = useState('All');
  const [saved, setSaved] = useState<string[]>([]);
  const [index, setIndex] = useState(0);

  const load = useCallback(async (refresh = false) => {
    if (refresh) setRefreshing(true);
    else setLoading(true);
    const [result, ids] = await Promise.all([fetchStories(), getSavedIds()]);
    setStories(result.stories);
    setLive(result.live);
    setSaved(ids);
    setLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const filtered = useMemo(() => {
    if (category === 'All') return stories;
    return stories.filter((s) =>
      s.category.toLowerCase().includes(category.toLowerCase()) ||
      s.source.toLowerCase().includes(category.toLowerCase()),
    );
  }, [stories, category]);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = Math.round(e.nativeEvent.contentOffset.y / STORY_CARD_H);
    if (i !== index && i >= 0 && i < filtered.length) {
      setIndex(i);
      Haptics.selectionAsync();
    }
  };

  async function handleSave(id: string) {
    const nowSaved = await toggleSaved(id);
    setSaved((prev) => (nowSaved ? [...prev, id] : prev.filter((x) => x !== id)));
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }

  if (loading) {
    return (
      <View style={[styles.center, { paddingTop: insets.top }]}>
        <ActivityIndicator color={colors.purple} size="large" />
        <Text style={styles.loadingText}>Loading AI headlines…</Text>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <FlatList
        ref={listRef}
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index: i }) => (
          <StoryCard
            story={item}
            saved={saved.includes(item.id)}
            onToggleSave={() => handleSave(item.id)}
            onRead={() => router.push({ pathname: '/read', params: { url: item.url, title: item.title } })}
            showSwipeHint={i === 0 && index === 0}
          />
        )}
        pagingEnabled
        snapToInterval={STORY_CARD_H}
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        onMomentumScrollEnd={onScroll}
        getItemLayout={(_, i) => ({ length: STORY_CARD_H, offset: STORY_CARD_H * i, index: i })}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={() => load(true)} tintColor={colors.purple} />
        }
        ListEmptyComponent={
          <View style={[styles.center, { height: STORY_CARD_H * 0.7 }]}>
            <Text style={styles.empty}>No stories in this category.</Text>
            <Pressable onPress={() => setCategory('All')}><Text style={styles.emptyLink}>Show all</Text></Pressable>
          </View>
        }
      />

      <View style={[styles.overlayTop, { paddingTop: insets.top + 8 }]} pointerEvents="box-none">
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>Glancer <Text style={styles.brandAccent}>Shorts</Text></Text>
            <Text style={styles.sub}>{live ? 'Live feed' : 'Curated feed'} · {filtered.length} stories</Text>
          </View>
          <Pressable style={styles.refreshBtn} onPress={() => load(true)}>
            <Ionicons name="refresh" size={20} color={colors.textSecondary} />
          </Pressable>
        </View>
        <CategoryBar
          categories={[...CATEGORIES]}
          active={category}
          onChange={(c) => { setCategory(c); setIndex(0); listRef.current?.scrollToOffset({ offset: 0, animated: false }); }}
          live={live}
        />
      </View>

      {filtered.length > 1 && (
        <View style={[styles.progress, { bottom: 72 + insets.bottom }]} pointerEvents="none">
          <Text style={styles.progressText}>{index + 1} / {filtered.length}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  overlayTop: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: spacing.lg, paddingBottom: spacing.sm,
  },
  brand: { fontSize: 20, fontWeight: '800', color: colors.text },
  brandAccent: { color: colors.cyan },
  sub: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  refreshBtn: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: colors.surface,
    borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center',
  },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  loadingText: { color: colors.textMuted, marginTop: spacing.md, fontSize: 14 },
  empty: { color: colors.textSecondary, fontSize: 16 },
  emptyLink: { color: colors.cyan, marginTop: 8, fontWeight: '600' },
  progress: {
    position: 'absolute', alignSelf: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)', paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 20, borderWidth: 1, borderColor: colors.border,
  },
  progressText: { color: colors.textSecondary, fontSize: 12, fontWeight: '600' },
});