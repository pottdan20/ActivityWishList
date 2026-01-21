import React from "react";
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CategoryChip } from './CategoryChip';

type ActivityRowProps = {
    title: string;
    done: boolean;
    categoryNames: string[];
    onPress: () => void;
}

export const ActivityRow = React.memo(function ActivityRow({
    title,
    done,
    categoryNames,
    onPress,
}: ActivityRowProps) {
    return (
      <Pressable onPress={onPress} style={styles.row}>
            <View style={styles.header}>
                <Text style={[styles.title, done && styles.titleDone]}>
                    {title}
                </Text>
                {done ? <Text style={styles.done}>Done</Text> : null}
            </View>

            <View style={styles.chips}>
                {categoryNames.map((n) => (
                    <CategoryChip key={n} name={n}/>
                ))}
            </View>
        </Pressable>
    )
})

const styles = StyleSheet.create({
  row: {
    padding: 14,
    borderRadius: 14,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    flex: 1,
    marginRight: 10,
  },
  titleDone: {
    textDecorationLine: 'line-through',
    color: '#6b7280',
  },
  done: {
    fontSize: 12,
    fontWeight: '700',
    color: '#059669',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});