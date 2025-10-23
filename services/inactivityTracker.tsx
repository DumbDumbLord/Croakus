import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import AsyncStorage from '@react-native-async-storage/async-storage';

const locationTask = 'background-location-task';
const inactivtyThreshold = 1 * 60 * 1000; // Will alert the user every minute if they haven't moved

export const startInactivityChecker = (onInactive: () => void) => {
    const CHECK_INTERVAL = 15 * 1000; // Checks for movement every 15 seconds

    // Every CHECK_INTERVAL time, compare the last movement time with 
    const interval = setInterval(async () => {
        const lastMovementStr = await AsyncStorage.getItem('lastMovement');
        const now = Date.now();

        if (lastMovementStr) {
            const lastMovement = parseInt(lastMovementStr);
            const timeSinceMovement = now - lastMovement;

            // DEBUG
            const debugLog = await AsyncStorage.getItem('debugLog') || '';
            const logMsg = `[${new Date().toISOString()}] ⏱️ Check: ${Math.floor(timeSinceMovement / 1000)}s since movement (threshold: ${inactivtyThreshold / 1000}s)\n`;
            await AsyncStorage.setItem('debugLog', debugLog + logMsg);
            // END DEBUG

            // If the user has been inactive for more than threshhold, 
            if (timeSinceMovement >= inactivtyThreshold) {
                onInactive();
                // Reset timer so we don't spam notifications
                await AsyncStorage.setItem('lastMovement', now.toString());
            }
        } else {
            // No movement recorded yet, set initial timestamp
            await AsyncStorage.setItem('lastMovement', now.toString());
        }
    }, CHECK_INTERVAL);

    return interval;
};


TaskManager.defineTask(locationTask, async ({ data, error }) => {
    try {
        const debugLog = await AsyncStorage.getItem('debugLog') || '';
        const timestamp = new Date().toISOString();

        // DEBUG
        let logMsg = ""

        if (error) {
            logMsg = `[${timestamp}] ❌ Error: ${error.message}\n`;
            await AsyncStorage.setItem('debugLog', debugLog + logMsg);
            console.error('Location task error:', error);
            return;
        }

        if (data) {
            const { locations } = data as any;
            logMsg += `[${timestamp}] 📦 Data received, locations count: ${locations?.length || 0}\n`;

            if (locations && locations.length > 0) {
                const location = locations[0];
                logMsg += `[${timestamp}] 📍 Location: ${location.coords.latitude.toFixed(6)}, ${location.coords.longitude.toFixed(6)}, speed: ${location.coords.speed}\n`;
                await AsyncStorage.setItem('lastMovement', Date.now().toString());
                logMsg += `[${timestamp}] ✅ Updated lastMovement timestamp\n`;
            } else {
                logMsg += `[${timestamp}] ⚠️ No locations in data\n`;
            }
        } else {
            logMsg += `[${timestamp}] ⚠️ No data received\n`;
        }

        await AsyncStorage.setItem('debugLog', debugLog + logMsg);
        // DEBUG END
    } catch (err) {
        console.error('Task error:', err);
    }
});

// s
export const startInactivityTracking = async () => {
    const isRegistered = await TaskManager.isTaskRegisteredAsync(locationTask);

    if (!isRegistered) {
        await Location.startLocationUpdatesAsync(locationTask, {
            accuracy: Location.Accuracy.Balanced,
            distanceInterval: 30,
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

        return timeSinceMovement >= inactivtyThreshold;
    }
    return false;
};