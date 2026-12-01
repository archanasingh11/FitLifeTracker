import AsyncStorage from '@react-native-async-storage/async-storage';

export const STORAGE_KEY = '@fitlife_activities';
export const ACTIVITY_OPTIONS = ['Walking', 'Running', 'Cycling','Yoga','Workout'];

export const getCurrentDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

export const getActivities = async () => {
    const storedData = await AsyncStorage.getItem(STORAGE_KEY);
    return storedData ? JSON.parse(storedData) : [];
};

export const saveActivity = async (newActivity) => {
    const existing = await getActivities();
    const updated = [newActivity, ...existing];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
};