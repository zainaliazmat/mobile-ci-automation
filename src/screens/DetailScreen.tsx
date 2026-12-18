import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Item } from '../items';
import { colors } from '../theme';

export function DetailScreen({
  item,
  onBack,
}: {
  item: Item;
  onBack: () => void;
}) {
  return (
    <View style={styles.container} testID="detail-screen">
      <Pressable
        testID="back-button"
        accessibilityRole="button"
        onPress={onBack}
        hitSlop={12}
      >
        <Text style={styles.back}>‹ Back</Text>
      </Pressable>
      <Text
        testID="detail-title"
        style={styles.title}
        accessibilityRole="header"
      >
        {item.title}
      </Text>
      <Text testID="detail-description" style={styles.body}>
        {item.description}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 16 },
  back: { color: colors.primary, fontSize: 17 },
  title: { fontSize: 26, fontWeight: '700', color: colors.text },
  body: { fontSize: 17, lineHeight: 24, color: colors.text },
});
