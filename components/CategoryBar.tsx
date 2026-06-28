import { ScrollView, Pressable, Text, StyleSheet, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { colors, radius, spacing } from '../lib/theme';

type Props = {
  categories: string[];
  active: string;
  onChange: (cat: string) => void;
  live?: boolean;
};

export default function CategoryBar({ categories, active, onChange, live }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
      style={styles.bar}
    >
      {live !== undefined && (
        <View style={[styles.liveDot, { backgroundColor: live ? colors.success : colors.textMuted }]} />
      )}
      {categories.map((cat) => {
        const on = active === cat;
        return (
          <Pressable
            key={cat}
            onPress={() => { Haptics.selectionAsync(); onChange(cat); }}
            style={[styles.chip, on && styles.chipOn]}
          >
            <Text style={[styles.chipText, on && styles.chipTextOn]}>{cat}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  bar: { maxHeight: 44, flexGrow: 0 },
  row: { paddingHorizontal: spacing.md, gap: 8, alignItems: 'center' },
  liveDot: { width: 8, height: 8, borderRadius: 4, marginRight: 4 },
  chip: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: radius.pill,
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
  },
  chipOn: { backgroundColor: 'rgba(168,85,247,0.2)', borderColor: colors.purple },
  chipText: { color: colors.textSecondary, fontSize: 13, fontWeight: '600' },
  chipTextOn: { color: colors.text },
});