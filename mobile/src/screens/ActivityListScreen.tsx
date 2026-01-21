import React, { useMemo, useState, useCallback } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { mockActivities, mockCategories } from '../domain/mockData';
import { Activity, Category, IdMap } from '../domain/types';
import { ActivityRow } from '../components/ActivityRow';
import { RenderBadge } from '../components/RenderBadge';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useNavigation } from '@react-navigation/native';
import { RootNavigator } from '../navigation/RootNavigator';

function toIdMap<T extends { id: string }>(items: T[]): IdMap<T> {
  return Object.fromEntries(items.map((i) => [i.id, i]));
}

export function ActivityListScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, 'ActivityList'>>();
  const [query, setQuery] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  const categoryMap = useMemo(() => toIdMap(mockCategories), []);

  const visible: Activity[] = useMemo(() => {
    const q = query.trim().toLowerCase();

    return mockActivities.filter((a) => {
      const matchesQuery = q.length === 0 || a.title.toLowerCase().includes(q);
      const matchesCategory =
        selectedCategoryId === null || a.categoryIds.includes(selectedCategoryId);

      return matchesQuery && matchesCategory;
    });
  }, [query, selectedCategoryId]);

  const getCategoryNames = useCallback(
    (a: Activity) =>
      a.categoryIds
        .map((id) => categoryMap[id])
        .filter((c): c is Category => Boolean(c))
        .map((c) => c.name),
    [categoryMap]
  );

  return (
    <View style={styles.container}>
      <RenderBadge name="ActivityListScreen" />

      <Text style={styles.h1}>Activity Wishlist</Text>

      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search activities…"
        style={styles.search}
        autoCorrect={false}
        autoCapitalize="none"
      />

      {/* Filter UI will be simple for now: tap-to-cycle */}
      <View style={styles.filterRow}>
        <Text style={styles.filterLabel}>Filter:</Text>
        <Text
          style={styles.filterValue}
          onPress={() => {
            // cycle: null -> first -> second -> third -> null
            const ids = mockCategories.map((c) => c.id);
            const idx = selectedCategoryId ? ids.indexOf(selectedCategoryId) : -1;
            const next = idx === -1 ? ids[0] : idx === ids.length - 1 ? null : ids[idx + 1];
            setSelectedCategoryId(next);
          }}
        >
          {selectedCategoryId ? categoryMap[selectedCategoryId]?.name ?? 'Unknown' : 'All'}
        </Text>
      </View>

      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ActivityRow
            title={item.title}
            done={item.done}
            categoryNames={getCategoryNames(item)}
            onPress={() => {
              console.log('Pressed', item.id);
              navigation.navigate('ActivityDetail', { activityId: item.id });
            }}
          />
        )}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb', paddingHorizontal: 16 },
  h1: { fontSize: 28, fontWeight: '800', color: '#111827', marginBottom: 12 },
  search: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 12,
  },
  filterRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  filterLabel: { fontSize: 14, fontWeight: '700', color: '#111827', marginRight: 8 },
  filterValue: { fontSize: 14, fontWeight: '700', color: '#2563eb' },
  listContent: { paddingTop: 8, paddingBottom: 24 },
});
