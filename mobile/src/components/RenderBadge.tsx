import React, {useRef} from 'react';
import { View, Text, StyleSheet } from 'react-native';

type RenderBadgeProps = {
    name: string;
}

export function RenderBadge({name}: RenderBadgeProps) {
    const renders = useRef(0);
    renders.current += 1;

    return (
        <View style={styles.badge}>
            <Text style={styles.text}>
                {name}: {renders.current}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    badge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 999,
        backgroundColor: '#111827',
        marginBottom: 8,
    },
    text: {
        color: '#f9fafb',
        fontSize: 12,
        fontWeight: '600',
    },
});