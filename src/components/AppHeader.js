import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function AppHeader() {
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.headerContainer, { paddingTop: insets.top + 14 }]}>
            <Text style={styles.headerTitle}>FitLife</Text>
            <Text style={styles.headerSubtitle}>Daily Fitness Tracker</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    headerContainer: {
        alignItems: 'center',
        paddingBottom: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
        backgroundColor: '#F4F6F9',
    },

    headerTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: '#0F172A',
    },

    headerSubtitle: {
        fontSize: 12,
        color: '#64748B',
        marginTop: 2,
    },
});