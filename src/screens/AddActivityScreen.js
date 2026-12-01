import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    Alert,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AppHeader from '../components/AppHeader';
import { ACTIVITY_OPTIONS, getCurrentDate, saveActivity } from '../utils/storage';

export default function AddActivityScreen() {
    const [activityName, setActivityName] = useState('');
    const [duration, setDuration] = useState('');
    const [date, setDate] = useState(getCurrentDate());

    const parsedDuration = Number(duration);
    const isFormValid =
        activityName.trim().length > 0 &&
        duration.trim().length > 0 &&
        Number.isFinite(parsedDuration) &&
        parsedDuration > 0;

    const handleSaveActivity = async () => {
        if (!isFormValid) return;

        const newActivity = {
            id: Date.now().toString() + Math.random().toString(36).substring(2, 7),
            name: activityName,
            duration: parsedDuration,
            date: date,
        };

        try {
            await saveActivity(newActivity);
            Alert.alert('Success', 'Fitness activity saved successfully!');
            setActivityName('');
            setDuration('');
            setDate(getCurrentDate());
        } catch (error) {
            Alert.alert('Error', 'Failed to save the activity. Please try again.');
        }
    };

    return (
        <View style={styles.safeArea}>
            <AppHeader />

            <KeyboardAvoidingView
                style={styles.flex}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView
                    contentContainerStyle={styles.screenContainer}
                    keyboardShouldPersistTaps="handled"
                >
                    <Text style={styles.screenTitle}>Add Activity</Text>
                    <Text style={styles.screenSubtitle}>Record your fitness activity</Text>
                    <Text style={styles.label}>Activity Name *</Text>
                    <View style={styles.pickerWrapper}>
                        <Picker
                            selectedValue={activityName}
                            onValueChange={(itemValue) => setActivityName(itemValue)}
                            style={styles.picker}
                        >
                            <Picker.Item
                                label="Select an activity (e.g. Walking, Running)"
                                value=""
                                color="#888"
                            />
                            {ACTIVITY_OPTIONS.map((item) => (
                                <Picker.Item key={item} label={item} value={item} color="#1E293B" />
                            ))}
                        </Picker>
                    </View>

                    <Text style={styles.label}>Duration (in minutes) *</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="e.g. 30"
                        placeholderTextColor="#94A3B8"
                        keyboardType="numeric"
                        value={duration}
                        onChangeText={setDuration}
                    />

                    <Text style={styles.label}>Date (YYYY-MM-DD) *</Text>
                    <TextInput
                        style={[styles.input, styles.readOnlyInput]}
                        value={date}
                        editable={false}
                    />

                    <TouchableOpacity
                        style={[styles.saveButton, !isFormValid && styles.saveButtonDisabled]}
                        onPress={handleSaveActivity}
                        disabled={!isFormValid}
                    >
                        <Text style={styles.saveButtonText}>Save Activity</Text>
                    </TouchableOpacity>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F4F6F9',
    },

    flex: {
        flex: 1,
    },

    screenContainer: {
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingTop: 18,
        paddingBottom: 24,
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

    label: {
        fontSize: 13,
        fontWeight: '600',
        color: '#334155',
        marginBottom: 6,
    },

    pickerWrapper: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#CBD5E1',
        borderRadius: 8,
        marginBottom: 16,
        justifyContent: 'center',
    },

    picker: {
        height: 50,
        width: '100%',
    },

    input: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#CBD5E1',
        borderRadius: 8,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 15,
        color: '#0F172A',
        marginBottom: 16,
    },

    readOnlyInput: {
        backgroundColor: '#E2E8F0',
        color: '#475569',
    },

    saveButton: {
        backgroundColor: '#1D4ED8',
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 8,
    },

    saveButtonDisabled: {
        backgroundColor: '#94A3B8',
    },

    saveButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700'
    },
});