import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Item, ITEMS } from '../items';
import { colors } from '../theme';

type Props = { onOpen: (item: Item) => void; onLogout: () => void };

export function HomeScreen({ onOpen, onLogout }: Props) {
  return (
    <View style={styles.container} testID="home-screen">
      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">
          Pipeline
        </Text>
        <Pressable
          testID="logout-button"
          accessibilityRole="button"
          onPress={onLogout}
          hitSlop={12}
        >
          <Text style={styles.logout}>Log out</Text>
        </Pressable>
      </View>
      <FlatList
        testID="item-list"
        data={ITEMS}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Pressable
            testID={`item-${item.id}`}
            accessibilityRole="button"
            onPress={() => onOpen(item)}
            style={({ pressed }) => [styles.row, pressed && styles.pressed]}
          >
            <Text style={styles.rowText}>{item.title}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
  },
  title: { fontSize: 28, fontWeight: '700', color: colors.text },
  logout: { color: colors.primary, fontSize: 16 },
  row: {
    paddingHorizontal: 24,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  pressed: { backgroundColor: colors.border },
  rowText: { fontSize: 17, color: colors.text },
});
