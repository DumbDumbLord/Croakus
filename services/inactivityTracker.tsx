import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

const locationTask = 'background-location-task';
const inactivityThreshold = 1 * 60 * 1000; // Will alert the user every minute if they haven't moved

export const startInactivityChecker = (onInactive: () => void) => {
    const moveCheckInterval = 15 * 1000; // Checks for movement every 15 seconds

    // Every moveCheckInterval, compare the time elapsed since last movement and compare it to inactivity threshhold
    const interval = setInterval(async () => {
        const lastMovementStr = await AsyncStorage.getItem('lastMovement');
        const now = Date.now();

        if (lastMovementStr) {
            const lastMovement = parseInt(lastMovementStr);
            const timeSinceMovement = now - lastMovement;

            // DEBUG
            const debugLog = await AsyncStorage.getItem('debugLog') || '';
            const logMsg = `[${new Date().toISOString()}] ⏱️ Check: ${Math.floor(timeSinceMovement / 1000)}s since movement (threshold: ${inactivityThreshold / 1000}s)\n`;
            await AsyncStorage.setItem('debugLog', debugLog + logMsg);
            // END DEBUG

            // If the user has been inactive for more than threshhold, 
            if (timeSinceMovement >= inactivityThreshold) {
                onInactive();
                // Reset timer so we don't spam notifications
                await AsyncStorage.setItem('lastMovement', now.toString());
            }
        } else {
            // No movement recorded yet, set initial timestamp
            await AsyncStorage.setItem('lastMovement', now.toString());
        }
    }, moveCheckInterval);

    return interval;
};


TaskManager.defineTask(locationTask, async ({ data, error }) => {
    try {
        if (error) {
            console.error('Location task error:', error);
            return;
        }

        if (data) {
            const { locations } = data as any;

            if (locations && locations.length > 0) {
                const location = locations[0];

                // Check if on iOS and accuracy is poor (greater than 100 meters)
                if (Platform.OS === 'ios' && location.coords.accuracy > 100) {
                    console.warn(`iOS low precision detected (accuracy: ${location.coords.accuracy}m). Ignoring update and notifying user.`);

                    // Schedule a notification
                    await Notifications.scheduleNotificationAsync({
                        identifier: 'low-precision-warning', // Prevents duplicate notifications
                        content: {
                            title: 'Precise Location Required',
                            body: 'Movement detection is paused. Please enable "Precise Location" in settings for the app to work correctly.',
                            sound: 'default',
                        },
                        trigger: null,
                    });
                } else {
                    // Update movement time, as location is precise enough
                    await AsyncStorage.setItem('lastMovement', Date.now().toString());

                    // If precision is good, we can dismiss any previous warning
                    await Notifications.dismissNotificationAsync('low-precision-warning');
                }
            }
        }
    } catch (err) {
        console.error('Task error:', err);
    }
});

// Starts tracking the user's movements
export const startInactivityTracking = async () => {
    const isRegistered = await TaskManager.isTaskRegisteredAsync(locationTask);

    if (!isRegistered) {
        await Location.startLocationUpdatesAsync(locationTask, {
            accuracy: Location.Accuracy.Balanced,
            distanceInterval: 10,
            timeInterval: 15 * 1000, // Checks location every 15 seconds
            deferredUpdatesInterval: 30 * 1000, // Batch updates every 30 seconds
            foregroundService: {
                notificationTitle: 'Croakus',
                notificationBody: 'Monitoring your movement activity',
            },
            activityType: Location.ActivityType.Fitness, // iOS, sets fitness tracking setting
            pausesUpdatesAutomatically: false, // iOS, prevents the OS from stopping location tracking if user is stationary
            showsBackgroundLocationIndicator: true, // iOS, shows blue location indication bar while the app is using location services
        });
    }
};

export const stopInactivityTracking = async () => {
    const isRegistered = await TaskManager.isTaskRegisteredAsync(locationTask);
    if (isRegistered) {
        await Location.stopLocationUpdatesAsync(locationTask);
    }
};

export const checkInactivity = async (): Promise<boolean> => {
    const lastMovementStr = await AsyncStorage.getItem('lastMovement');
    if (lastMovementStr) {
        const lastMovement = parseInt(lastMovementStr);
        const timeSinceMovement = Date.now() - lastMovement;

        return timeSinceMovement >= inactivityThreshold;
    }
    return false;
};