import { View, Text, StyleSheet, Pressable, ActivityIndicator, Linking } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { WebView } from 'react-native-webview';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../lib/theme';

export default function ReadScreen() {
  const { url, title } = useLocalSearchParams<{ url: string; title?: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const safeUrl = typeof url === 'string' && url.startsWith('http') ? url : 'https://glancerai.com';

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.bar}>
        <Pressable onPress={() => router.back()} style={styles.close} hitSlop={12}>
          <Ionicons name="chevron-down" size={28} color={colors.text} />
        </Pressable>
        <Text style={styles.barTitle} numberOfLines={1}>{title || 'Article'}</Text>
        <Pressable onPress={() => Linking.openURL(safeUrl)} style={styles.ext} hitSlop={12}>
          <Ionicons name="open-outline" size={22} color={colors.cyan} />
        </Pressable>
      </View>

      <WebView
        source={{ uri: safeUrl }}
        style={styles.web}
        startInLoadingState
        renderLoading={() => (
          <View style={styles.loader}>
            <ActivityIndicator color={colors.purple} size="large" />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  bar: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm, gap: spacing.sm,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  close: { width: 40, alignItems: 'flex-start' },
  barTitle: { flex: 1, fontSize: 15, fontWeight: '600', color: colors.text },
  ext: { width: 40, alignItems: 'flex-end' },
  web: { flex: 1, backgroundColor: '#fff' },
  loader: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
});