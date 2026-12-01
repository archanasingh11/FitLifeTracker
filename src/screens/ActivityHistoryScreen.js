import React, { useState, useCallback } from 'react';
import { StyleSheet, Text, View, FlatList, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AppHeader from '../components/AppHeader';
import { getActivities } from '../utils/storage';

export default function ActivityHistoryScreen() {
    const [activities, setActivities] = useState([]);
    const [isLoaded, setIsLoaded] = useState(false);

    const loadActivities = async () => {
        try {
            const data = await getActivities();
            setActivities(data);
        } catch (error) {
            Alert.alert('Error', 'Failed to load activity history.');
        } finally {
            setIsLoaded(true);
        }
    };

    useFocusEffect(
        useCallback(() => {
            loadActivities();
        }, [])
    );

    const totalDuration = activities.reduce(
        (sum, item) => sum + Number(item.duration || 0),
        0
    );

    const renderActivityItem = ({ item }) => (
        <View style={styles.activityCard}>
            <View>
                <Text style={styles.activityName}>{item.name}</Text>
                <Text style={styles.activityDate}>{item.date}</Text>
            </View>
            <Text style={styles.activityDuration}>{item.duration} mins</Text>
        </View>
    );

    return (
        <View style={styles.safeArea}>
            <AppHeader />

            <View style={styles.screenContainer}>
                <Text style={styles.screenTitle}>Activity History</Text>
                <Text style={styles.screenSubtitle}>Your recorded activities</Text>

                <View style={styles.summaryCard}>
                    <Text style={styles.summaryLabel}>Total Exercise Duration</Text>
                    <Text style={styles.summaryValue}>{totalDuration} minutes</Text>
                </View>

                <FlatList
                    data={activities}
                    keyExtractor={(item) => item.id}
                    renderItem={renderActivityItem}
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={
                        isLoaded ? (
                            <Text style={styles.emptyText}>No fitness activities recorded yet.</Text>
                        ) : null
                    }
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F4F6F9',
    },

    screenContainer: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 18,
    },

    screenTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#0F172A',
    },

    screenSubtitle: {
        fontSize: 13,
        color: '#64748B',
        marginBottom: 18,
        marginTop: 2,
    },

    summaryCard: {
        backgroundColor: '#DBEAFE',
        borderRadius: 10,
        paddingVertical: 14,
        paddingHorizontal: 16,
        alignItems: 'center',
        marginBottom: 16,
    },

    summaryLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#1E40AF',
    },

    summaryValue: {
        fontSize: 20,
        fontWeight: '800',
        color: '#1E3A8A',
        marginTop: 4,
    },

    listContent: {
        paddingBottom: 24,
    },

    activityCard: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 10,
        paddingVertical: 14,
        paddingHorizontal: 16,
        marginBottom: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    activityName: {
        fontSize: 15,
        fontWeight: '700',
        color: '#0F172A',
    },

    activityDate: {
        fontSize: 12,
        color: '#64748B',
        marginTop: 2,
    },

    activityDuration: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1D4ED8',
    },

    emptyText: {
        textAlign: 'center',
        color: '#64748B',
        fontSize: 14,
        marginTop: 24,
    },
});

