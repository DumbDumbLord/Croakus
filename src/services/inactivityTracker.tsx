import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { eventBus } from '../../utils/eventBus';

const locationTask = 'background-location-task';
const inactivityThreshold = 1 * 30 * 1000; // Will alert the user every minute if they haven't moved

// Minimum distance to consider as "real movement" and GPS drift
const MOVEMENT_THRESHOLD = 20;

export const startInactivityChecker = (onInactive: () => void) => {
    const moveCheckInterval = 20 * 1000; // Checks for movement every 15 seconds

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
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371e3; // Earth's radius in meters
    const lat1Rad = (lat1 * Math.PI) / 180;
    const lat2Rad = (lat2 * Math.PI) / 180;
    const deltaLat = ((lat2 - lat1) * Math.PI) / 180;
    const deltaLon = ((lon2 - lon1) * Math.PI) / 180;

    const a =
        Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
        Math.cos(lat1Rad) * Math.cos(lat2Rad) *
        Math.sin(deltaLon / 2) * Math.sin(deltaLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c; // Distance in meters
}

TaskManager.defineTask(locationTask, async ({ data, error }) => {
    try {
        const debugLog = await AsyncStorage.getItem('debugLog') || '';
        const timestamp = new Date().toISOString();
        let logMsg = `[${timestamp}] Task fired\n`;

        if (error) {
            logMsg += `[${timestamp}] Error: ${error.message}\n`;
            console.error('Location task error:', error);
            await AsyncStorage.setItem('debugLog', debugLog + logMsg);
            return;
        }

        if (!data) {
            logMsg += `[${timestamp}] No data received\n`;
            await AsyncStorage.setItem('debugLog', debugLog + logMsg);
            return;
        }

        const { locations } = data as any;
        logMsg += `[${timestamp}] Locations array length: ${locations?.length || 0}\n`;

        if (!locations || locations.length === 0) {
            logMsg += `[${timestamp}] Locations array is empty\n`;
            await AsyncStorage.setItem('debugLog', debugLog + logMsg);
            return;
        }

        const location = locations[0];
        logMsg += `[${timestamp}] Coords: ${location.coords.latitude.toFixed(6)}, ${location.coords.longitude.toFixed(6)}\n`;
        logMsg += `[${timestamp}] Accuracy: ${location.coords.accuracy?.toFixed(1)}m, Speed: ${location.coords.speed?.toFixed(2)}m/s\n`;

        // Check if on iOS and accuracy is poor
        if (Platform.OS === 'ios' && location.coords.accuracy > 100) {
            logMsg += `[${timestamp}] iOS low precision (${location.coords.accuracy}m) - ignoring\n`;
            await AsyncStorage.setItem('debugLog', debugLog + logMsg);

            await Notifications.scheduleNotificationAsync({
                identifier: 'low-precision-warning',
                content: {
                    title: 'Precise Location Required',
                    body: 'Movement detection is paused. Please enable "Precise Location" in settings.',
                    sound: 'default',
                },
                trigger: null,
            });
            return;
        }

        // Get previous location
        const prevLocationStr = await AsyncStorage.getItem('previousLocation');
        let actuallyMoved = false;

        if (prevLocationStr) {
            const prevLocation = JSON.parse(prevLocationStr);
            logMsg += `[${timestamp}] 📌 Previous: ${prevLocation.latitude.toFixed(6)}, ${prevLocation.longitude.toFixed(6)}\n`;

            const distance = calculateDistance(
                prevLocation.latitude,
                prevLocation.longitude,
                location.coords.latitude,
                location.coords.longitude
            );

            const speed = location.coords.speed || 0;
            logMsg += `[${timestamp}] Distance: ${distance.toFixed(1)}m, Speed: ${speed.toFixed(2)}m/s (ignoring speed)\n`;

            // Only use distance for movement detection
            actuallyMoved = distance > MOVEMENT_THRESHOLD;

            if (actuallyMoved) {
                logMsg += `[${timestamp}] REAL MOVEMENT detected (moved ${distance.toFixed(1)}m)\n`;

                eventBus.emit('resetCountdown');
            } else {
                logMsg += `[${timestamp}] GPS drift (${distance.toFixed(1)}m < ${MOVEMENT_THRESHOLD}m) - ignoring\n`;
            }
        } else {
            actuallyMoved = true;
            logMsg += `[${timestamp}] First location - setting baseline\n`;
        }

        if (actuallyMoved) {
            await AsyncStorage.setItem('lastMovement', Date.now().toString());
            await AsyncStorage.setItem('previousLocation', JSON.stringify({
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
            }));
            logMsg += `[${timestamp}] Saved new position\n`;

            await Notifications.dismissNotificationAsync('low-precision-warning');
        }

        await AsyncStorage.setItem('debugLog', debugLog + logMsg);

    } catch (err) {
        const errorLog = await AsyncStorage.getItem('debugLog') || '';
        await AsyncStorage.setItem('debugLog',
            errorLog + `[${new Date().toISOString()}] Exception: ${err}\n`
        );
        console.error('Task error:', err);
    }
});

// Starts tracking the user's movements
export const startInactivityTracking = async () => {
    const isRegistered = await TaskManager.isTaskRegisteredAsync(locationTask);

    if (!isRegistered) {
        await Location.startLocationUpdatesAsync(locationTask, {
            accuracy: Location.Accuracy.High,
            distanceInterval: 30,
            timeInterval: 15 * 1000,
            deferredUpdatesInterval: 30 * 1000,
            foregroundService: {
                notificationTitle: 'Croakus',
                notificationBody: 'Monitoring your movement activity',
            },
            activityType: Location.ActivityType.Fitness,
            pausesUpdatesAutomatically: false,
            showsBackgroundLocationIndicator: true,
        });
    }
};

export const stopInactivityTracking = async () => {
    const isRunning = await Location.hasStartedLocationUpdatesAsync(locationTask);

    if (isRunning) {
        console.log('Task is running. Stopping background location...');
        await Location.stopLocationUpdatesAsync(locationTask);

        // Clear stored locations so next session starts fresh
        await AsyncStorage.multiRemove(['previousLocation', 'lastMovement']);
    }
};