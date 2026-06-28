import { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { setOnboarded } from '../lib/storage';
import { colors, spacing, radius } from '../lib/theme';

const { width: W } = Dimensions.get('window');

const SLIDES = [
  { icon: 'flash' as const, title: 'AI news in 60 seconds', body: 'Swipe through short AI & observability stories — just like InShorts, powered by Glancer AI.' },
  { icon: 'newspaper' as const, title: 'Swipe. Read. Done.', body: 'Swipe up for the next headline. Tap Read for the full article. Bookmark anything worth keeping.' },
  { icon: 'library' as const, title: 'Expert blogs built in', body: 'Deep dives on SRE, AIOps, and observability from glancerai.com — right in your pocket.' },
];

export default function Onboarding() {
  const router = useRouter();
  const [i, setI] = useState(0);
  const slide = SLIDES[i];
  const last = i === SLIDES.length - 1;

  async function finish() {
    await setOnboarded();
    router.replace('/(tabs)/stories');
  }

  return (
    <View style={styles.root}>
      <LinearGradient colors={['#000814', '#0D0F2A', '#1a0533']} style={StyleSheet.absoluteFill} />

      <View style={styles.logoRow}>
        <Text style={styles.logo}>Glancer</Text>
        <Text style={styles.logoAccent}>Shorts</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.iconWrap}>
          <Ionicons name={slide.icon} size={40} color={colors.cyan} />
        </View>
        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.body}>{slide.body}</Text>
      </View>

      <View style={styles.dots}>
        {SLIDES.map((_, idx) => (
          <View key={idx} style={[styles.dot, idx === i && styles.dotOn]} />
        ))}
      </View>

      <Pressable
        style={styles.btn}
        onPress={() => (last ? finish() : setI(i + 1))}
      >
        <Text style={styles.btnText}>{last ? 'Start reading' : 'Next'}</Text>
        <Ionicons name={last ? 'rocket' : 'arrow-forward'} size={20} color="#fff" />
      </Pressable>

      {!last && (
        <Pressable onPress={finish} style={styles.skip}>
          <Text style={styles.skipText}>Skip</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, padding: spacing.lg, justifyContent: 'center' },
  logoRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 48 },
  logo: { fontSize: 32, fontWeight: '800', color: colors.text },
  logoAccent: { fontSize: 32, fontWeight: '800', color: colors.cyan, marginLeft: 6 },
  card: { alignItems: 'center', paddingHorizontal: spacing.md },
  iconWrap: {
    width: 88, height: 88, borderRadius: 44, marginBottom: spacing.lg,
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
    alignItems: 'center', justifyContent: 'center',
  },
  title: { fontSize: 26, fontWeight: '800', color: colors.text, textAlign: 'center', marginBottom: spacing.md },
  body: { fontSize: 16, color: colors.textSecondary, textAlign: 'center', lineHeight: 24, maxWidth: W * 0.85 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginTop: 40, marginBottom: 32 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.border },
  dotOn: { width: 24, backgroundColor: colors.purple },
  btn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: colors.purpleDark, borderRadius: radius.md, paddingVertical: 16,
  },
  btnText: { color: '#fff', fontSize: 17, fontWeight: '700' },
  skip: { alignItems: 'center', marginTop: spacing.md, padding: spacing.sm },
  skipText: { color: colors.textMuted, fontSize: 14 },
});