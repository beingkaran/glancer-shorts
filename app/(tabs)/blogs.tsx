import { FlatList, View, Text, StyleSheet, Pressable, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { BLOG_CARDS } from '../../constants/blogs';
import { colors, spacing, radius } from '../../lib/theme';

export default function BlogsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Glancer Blogs</Text>
        <Text style={styles.sub}>Expert deep-dives from glancerai.com</Text>
      </View>

      <FlatList
        data={BLOG_CARDS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: 100, gap: spacing.md }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push({ pathname: '/read', params: { url: item.url, title: item.title } })}
            style={styles.card}
          >
            <LinearGradient colors={item.colors} style={styles.cardBg} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} />
            <View style={styles.cardInner}>
              <Text style={styles.emoji}>{item.emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.cat}>{item.category} · {item.readTime} min</Text>
                <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
                <Text style={styles.cardSub} numberOfLines={2}>{item.subtitle}</Text>
              </View>
              <Ionicons name="chevron-forward" size={22} color={colors.textSecondary} />
            </View>
          </Pressable>
        )}
        ListFooterComponent={
          <Pressable style={styles.moreBtn} onPress={() => Linking.openURL('https://glancerai.com/blogs')}>
            <Text style={styles.moreText}>View all blogs on glancerai.com</Text>
            <Ionicons name="open-outline" size={16} color={colors.cyan} />
          </Pressable>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: { paddingHorizontal: spacing.lg, paddingBottom: spacing.md },
  title: { fontSize: 26, fontWeight: '800', color: colors.text },
  sub: { fontSize: 14, color: colors.textMuted, marginTop: 4 },
  card: { borderRadius: radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: colors.border },
  cardBg: { ...StyleSheet.absoluteFill, opacity: 0.35 },
  cardInner: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg },
  emoji: { fontSize: 36 },
  cat: { fontSize: 11, fontWeight: '700', color: colors.cyan, textTransform: 'uppercase', letterSpacing: 0.5 },
  cardTitle: { fontSize: 17, fontWeight: '700', color: colors.text, marginTop: 4, lineHeight: 22 },
  cardSub: { fontSize: 13, color: colors.textSecondary, marginTop: 4, lineHeight: 18 },
  moreBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    paddingVertical: spacing.md, marginTop: spacing.sm,
  },
  moreText: { color: colors.cyan, fontWeight: '600', fontSize: 14 },
});