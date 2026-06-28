import { View, Text, StyleSheet, Pressable, Share } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import type { Story } from '../lib/types';
import { colors, spacing, radius } from '../lib/theme';
import { STORY_CARD_H } from '../lib/layout';

type Props = {
  story: Story;
  saved: boolean;
  onToggleSave: () => void;
  onRead: () => void;
  showSwipeHint?: boolean;
};

export default function StoryCard({ story, saved, onToggleSave, onRead, showSwipeHint }: Props) {
  async function handleShare() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    await Share.share({
      message: `${story.title}\n\n${story.url}`,
      url: story.url,
      title: story.title,
    });
  }

  return (
    <View style={[styles.card, { height: STORY_CARD_H }]}>
      <LinearGradient colors={story.colors} style={StyleSheet.absoluteFill} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} />

      {story.image ? (
        <Image source={{ uri: story.image }} style={styles.heroImage} contentFit="cover" transition={300} />
      ) : (
        <View style={styles.emojiHero}>
          <Text style={styles.emoji}>{story.emoji}</Text>
        </View>
      )}

      <LinearGradient
        colors={['transparent', 'rgba(0,8,20,0.55)', 'rgba(0,8,20,0.95)']}
        style={styles.overlay}
      />

      <View style={styles.content}>
        <View style={styles.metaRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{story.source}</Text>
          </View>
          {story.date ? <Text style={styles.date}>{story.date}</Text> : null}
          <Text style={styles.readMin}>{story.readMin} min</Text>
        </View>

        <Text style={styles.title} numberOfLines={4}>{story.title}</Text>
        <Text style={styles.excerpt} numberOfLines={6}>{story.excerpt}</Text>

        {showSwipeHint && (
          <View style={styles.hint}>
            <Ionicons name="chevron-up" size={18} color={colors.cyan} />
            <Text style={styles.hintText}>Swipe up for next story</Text>
          </View>
        )}

        <View style={styles.actions}>
          <Pressable style={styles.primaryBtn} onPress={onRead}>
            <Text style={styles.primaryBtnText}>Read full story</Text>
            <Ionicons name="arrow-forward" size={18} color="#fff" />
          </Pressable>

          <View style={styles.iconRow}>
            <Pressable style={styles.iconBtn} onPress={() => { Haptics.selectionAsync(); onToggleSave(); }}>
              <Ionicons name={saved ? 'bookmark' : 'bookmark-outline'} size={22} color={saved ? colors.cyan : colors.text} />
            </Pressable>
            <Pressable style={styles.iconBtn} onPress={handleShare}>
              <Ionicons name="share-social-outline" size={22} color={colors.text} />
            </Pressable>
            <Pressable style={styles.iconBtn} onPress={onRead}>
              <Ionicons name="open-outline" size={22} color={colors.text} />
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: colors.bg },
  heroImage: { ...StyleSheet.absoluteFill, opacity: 0.45 },
  emojiHero: { position: 'absolute', top: '18%', alignSelf: 'center', opacity: 0.35 },
  emoji: { fontSize: 120 },
  overlay: { ...StyleSheet.absoluteFill },
  content: { flex: 1, justifyContent: 'flex-end', padding: spacing.lg, paddingBottom: 100 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md, flexWrap: 'wrap' },
  badge: { backgroundColor: 'rgba(168,85,247,0.25)', paddingHorizontal: 12, paddingVertical: 5, borderRadius: radius.pill, borderWidth: 1, borderColor: 'rgba(168,85,247,0.4)' },
  badgeText: { color: colors.text, fontSize: 12, fontWeight: '700' },
  date: { color: colors.textSecondary, fontSize: 12 },
  readMin: { color: colors.cyan, fontSize: 12, fontWeight: '600' },
  title: { color: colors.text, fontSize: 26, fontWeight: '800', lineHeight: 32, marginBottom: spacing.sm, letterSpacing: -0.3 },
  excerpt: { color: colors.textSecondary, fontSize: 16, lineHeight: 24, marginBottom: spacing.md },
  hint: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: spacing.md, opacity: 0.9 },
  hintText: { color: colors.cyan, fontSize: 13, fontWeight: '600' },
  actions: { gap: spacing.md },
  primaryBtn: {
    backgroundColor: colors.purpleDark,
    borderRadius: radius.md,
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  iconRow: { flexDirection: 'row', justifyContent: 'center', gap: spacing.lg },
  iconBtn: {
    width: 48, height: 48, borderRadius: 24,
    backgroundColor: colors.surface,
    borderWidth: 1, borderColor: colors.border,
    alignItems: 'center', justifyContent: 'center',
  },
});