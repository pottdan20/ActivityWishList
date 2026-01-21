import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

type CategoryChipProps = {
  name: string;
};

export function CategoryChip({ name }: CategoryChipProps) {
  return (
    <View style={styles.chip}>
      <Text style={styles.text}>{name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#e5e7eb',
    marginRight: 8,
    marginBottom: 8,
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
    color: '#111827',
  },
});
