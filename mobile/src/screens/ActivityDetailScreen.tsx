import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { Activity, Category, IdMap } from "../domain/types";
import { useCallback, useLayoutEffect, useMemo, useState } from "react";
import { mockActivities, mockCategories } from "../domain/mockData";
import { SafeAreaView } from "react-native-safe-area-context";
import { Pressable, Text, View, TextInput, StyleSheet } from "react-native";
import { RenderBadge } from "../components/RenderBadge";
import { useNavigation } from "@react-navigation/native";

type Props = NativeStackScreenProps<RootStackParamList, 'ActivityDetail'>;

function toIdMap<T extends { id: string }>(items: T[]): IdMap<T> {
  return Object.fromEntries(items.map((i) => [i.id, i]));
}

function getActivity(id: string): Activity | undefined {
    return mockActivities.find((a) => a.id === id);
}

export function ActivityDetailScreen({route, navigation}: Props) {
    const activityId = route.params.activityId

    const categoryMap = useMemo(() => toIdMap(mockCategories), []);

    const activity: Activity | undefined = useMemo(() => {
        return getActivity(activityId);
    }, [activityId])

    const [notesDraft, setNotesDraft] = useState<string>(activity?.notes ?? '');

    /**
   * Derived display data: category names from categoryIds.
   * useMemo prevents recomputing the array unless inputs change.
   */
  const categoryNames: string[] = useMemo(() => {
    if (!activity) return [];
    return activity.categoryIds
      .map((id) => categoryMap[id])
      // Type narrowing: after filter(Boolean), TS still might think undefined.
      // Interview: "A type guard makes the narrowing explicit and safe."
      .filter((c): c is Category => Boolean(c))
      .map((c) => c.name);
  }, [activity, categoryMap]);

  /**
   * Save handler (mock).
   * useCallback keeps function identity stable if passed to children later.
   * Interview: "Stable callbacks matter for memoized components."
   */
  const onSave = useCallback(() => {
    // For now we just log. Later this becomes a GraphQL mutation:
    // updateActivityNotes(activityId, notesDraft)
    console.log('Save notes', { activityId, notesDraft });

    navigation.goBack();
  }, [activityId, notesDraft, navigation]);

    /**
   * Optional: update the header title using the activity title.
   * useLayoutEffect ensures the navigation header updates synchronously with layout.
   * Interview: "useLayoutEffect is appropriate when UI layout (like headers) must update immediately."
   */
  useLayoutEffect(() => {
    if (activity?.title) {
      navigation.setOptions({ title: activity.title });
    }
  }, [activity?.title, navigation]);

  // Defensive UI for invalid IDs.
  // Interview: "Always handle 'not found' states; don’t assume perfect data."
  if (!activity) {
    return (
      <View style={styles.container}>
        <Text style={styles.h1}>Not found</Text>
        <Text style={styles.p}>No activity exists for id: {activityId}</Text>

        <Pressable onPress={() => navigation.goBack()} style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* RenderBadge helps diagnose re-render patterns during development */}
      <RenderBadge name="ActivityDetailScreen" />

      <Text style={styles.h1} numberOfLines={2}>
        {activity.title}
      </Text>

      <View style={styles.metaRow}>
        <Text style={styles.metaLabel}>Status:</Text>
        <Text style={styles.metaValue}>{activity.done ? 'Done ✅' : 'Not done'}</Text>
      </View>

      <View style={styles.metaRow}>
        <Text style={styles.metaLabel}>Categories:</Text>
        <Text style={styles.metaValue}>{categoryNames.join(', ') || 'None'}</Text>
      </View>

      <Text style={styles.sectionLabel}>Notes</Text>
      <TextInput
        value={notesDraft}
        onChangeText={setNotesDraft}
        placeholder="Add notes…"
        multiline
        style={styles.notes}
      />

      <Pressable onPress={onSave} style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>Save</Text>
      </Pressable>

      <Pressable onPress={() => navigation.goBack()} style={styles.secondaryButton}>
        <Text style={styles.secondaryButtonText}>Cancel</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  h1: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 12,
  },
  p: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 16,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 6,
  },
  metaLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: '#111827',
    marginRight: 8,
  },
  metaValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    flexShrink: 1,
  },
  sectionLabel: {
    marginTop: 14,
    marginBottom: 8,
    fontSize: 14,
    fontWeight: '800',
    color: '#111827',
  },
  notes: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 14,
    padding: 12,
    minHeight: 120,
    textAlignVertical: 'top',
  },
  primaryButton: {
    marginTop: 16,
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
  },
  primaryButtonText: { color: '#fff', fontWeight: '900', fontSize: 16 },

  secondaryButton: {
    marginTop: 10,
    backgroundColor: '#e5e7eb',
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
  },
  secondaryButtonText: { color: '#111827', fontWeight: '800', fontSize: 16 },
});