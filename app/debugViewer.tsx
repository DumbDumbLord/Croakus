import { useEffect, useState } from 'react';
import { View, Text, ScrollView, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';

const locationTask = 'background-location-task';

// STRICTLY DEBUGGING: Creates a list that updates when a debug message is added to the debug log
export default function DebugViewer() {
    const [debugLog, setDebugLog] = useState('No logs yet...');
    const [lastMovement, setLastMovement] = useState('');
    const [timeSince, setTimeSince] = useState(0);
    const [taskStatus, setTaskStatus] = useState({
        isRegistered: false,
        isTracking: false,
        hasPermissions: false,
    });

    const checkTaskStatus = async () => {
        try {
            const isRegistered = await TaskManager.isTaskRegisteredAsync(locationTask);
            const isTracking = await Location.hasStartedLocationUpdatesAsync(locationTask);

            let fg = await Location.getForegroundPermissionsAsync();
            let bg = await Location.getBackgroundPermissionsAsync();
            const hasPermissions = fg.granted && bg.granted;

            setTaskStatus({ isRegistered, isTracking, hasPermissions });
        } catch (err) {
            console.error('Status check error:', err);
        }
    };

    const loadLogs = async () => {
        const log = await AsyncStorage.getItem('debugLog') || 'No logs yet...';
        const lastMove = await AsyncStorage.getItem('lastMovement');

        setDebugLog(log);

        if (lastMove) {
            const lastMoveTime = parseInt(lastMove);
            setLastMovement(new Date(lastMoveTime).toLocaleString());
            setTimeSince(Math.floor((Date.now() - lastMoveTime) / 1000));
        }
    };

    const clearLogs = async () => {
        await AsyncStorage.multiRemove(['debugLog', 'lastMovement']);
        await loadLogs();
    };

    const testCurrentLocation = async () => {
        try {
            const location = await Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.Balanced,
            });
            alert(`Current location:\n${location.coords.latitude.toFixed(6)}, ${location.coords.longitude.toFixed(6)}`);

            // Log it
            const debugLog = await AsyncStorage.getItem('debugLog') || '';
            const logMsg = `[${new Date().toISOString()}] 🔧 Manual check: ${location.coords.latitude.toFixed(6)}, ${location.coords.longitude.toFixed(6)}\n`;
            await AsyncStorage.setItem('debugLog', debugLog + logMsg);
            await AsyncStorage.setItem('lastMovement', Date.now().toString());
            await loadLogs();
        } catch (err) {
            alert('Error getting location: ' + err);
        }
    };

    useEffect(() => {
        loadLogs();
        checkTaskStatus();
        const interval = setInterval(() => {
            loadLogs();
            checkTaskStatus();
        }, 2000); // Update every 2 seconds
        return () => clearInterval(interval);
    }, []);

    return (
        <View style={{ padding: 20, backgroundColor: '#f5f5f5', flex: 1 }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>
                Background Task Debug
            </Text>

            {/* Task Status */}
            <View style={{ backgroundColor: '#fff', padding: 10, marginBottom: 10, borderRadius: 5 }}>
                <Text style={{ fontWeight: 'bold' }}>Task Status:</Text>
                <Text>Registered: {taskStatus.isRegistered ? '✅' : '❌'}</Text>
                <Text>Tracking: {taskStatus.isTracking ? '✅' : '❌'}</Text>
                <Text>Permissions: {taskStatus.hasPermissions ? '✅' : '❌'}</Text>
            </View>

            <Text style={{ marginBottom: 5 }}>
                Last Movement: {lastMovement || 'None'}
            </Text>
            <Text style={{ marginBottom: 10, fontSize: 16, fontWeight: 'bold' }}>
                Time Since: {timeSince}s {timeSince >= 60 && '⚠️ SHOULD TRIGGER!'}
            </Text>

            <View style={{ flexDirection: 'row', gap: 10, marginBottom: 10 }}>
                <Button title="Refresh" onPress={loadLogs} />
                <Button title="Clear All" onPress={clearLogs} color="red" />
            </View>

            <Button
                title="Test Current Location"
                onPress={testCurrentLocation}
                color="green"
            />

            <ScrollView style={{ marginTop: 10, backgroundColor: 'white', padding: 10, flex: 1 }}>
                <Text style={{ fontFamily: 'monospace', fontSize: 12 }}>
                    {debugLog}
                </Text>
            </ScrollView>
        </View>
    );
}