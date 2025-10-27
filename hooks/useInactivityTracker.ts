import { useState, useEffect, useRef } from 'react';
import { Alert, AppState, AppStateStatus, Linking, Platform } from 'react-native';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';
import { 
  startInactivityTracking, 
  stopInactivityTracking,
  startInactivityChecker
} from '../services/inactivityTracker';

export const useInactivityTracker = () => {
  const [tracking, setTracking] = useState(false);
  const [hasPermissions, setHasPermissions] = useState(false);
  const checkIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastNotificationRef = useRef(false)

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (checkIntervalRef.current) {
        clearInterval(checkIntervalRef.current);
      }
    };
  }, []);

  // If the user leaves the app, signal that only one more notification should be sent
	useEffect(() => {
  const handleAppStateChange = (nextAppState: AppStateStatus) => {
    if (nextAppState === 'background' || nextAppState === 'inactive') {
      console.log("last notif")
      lastNotificationRef.current = true
    }
    else if (nextAppState === 'active') {
      console.log("returned to app")
      lastNotificationRef.current = false
      
      // Restart tracking if it was previously enabled and has permissions
      if (hasPermissions && !tracking) {
        enableTracking()
      }
    }
  };

  const subscription = AppState.addEventListener('change', handleAppStateChange);
  return () => subscription.remove();
}, [hasPermissions, tracking]); // Add dependencies

  const requestPermissions = async () => {
    // Request precise foreground location
    const fgResponse = await Location.requestForegroundPermissionsAsync();

    if (fgResponse.status !== 'granted') {
      console.log('Foreground permission denied');
      Alert.alert(
        'Permission Required',
        'This app needs location access to function. Please enable it in settings.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Open Settings', onPress: () => Linking.openSettings() }
        ]
      );
    return false;
  }

    // Check if we have precise accuracy for Android
    if (Platform.OS === 'android' && fgResponse.android?.accuracy !== 'fine') {
    console.log('Precise location denied on Android');
    Alert.alert(
      'Precise Location Required',
      'This feature needs precise location to detect movement accurately. Please enable "Precise Location" in your app settings.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open Settings', onPress: () => Linking.openSettings() }
      ]
    );
    return false; 
  }

    // Asks for background location tracking when they have the app running in the background
    const { status: backgroundStatus } = 
      await Location.requestBackgroundPermissionsAsync();
    
    if (backgroundStatus !== 'granted') {
      console.log('Background permission denied');
      Alert.alert(
        'Background Location Required',
        'This app needs to access your location in the background to function correctly. Please enable "Allow all the time" in settings.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Open Settings', onPress: () => Linking.openSettings() }
        ]
      );
      return false;
    }

    // Ask permission to play inactivity notifications
    const { status: notificationStatus } = 
      await Notifications.requestPermissionsAsync();
    
    if (notificationStatus !== 'granted') {
      console.log('Notification permission denied');
      return false;
    }

    // Flag that ensures all required permissions have been accepted
    setHasPermissions(true);
    return true;
  };

  // Starts the tracking cycle to check for inactivity
  const enableTracking = async () => {
    // Ensures all permissions have been granted
    const permissionsGranted = await requestPermissions();

    if (permissionsGranted) {
      // Start background location tracking
      await startInactivityTracking();
      
      // Starts checking for inactivity, and when inactivity is detected, send a notification
      // If lastNotification is true, send one last notification and stop location tracking until user reopens app
      checkIntervalRef.current = startInactivityChecker(async () => {
                // DEBUG
        console.log('User is inactive! Sending notification...');
        // DEBUG END

        // Sends the move reminder notification
        await Notifications.scheduleNotificationAsync({
          content: {
            title: "Time to move! 🚶‍♀️",
            body: "You've been inactive for 1 minute Let's get up and stretch!",
            sound: true,
          },
          trigger: null,
        });

        if(lastNotificationRef){

          console.log("ending tracking...")

          disableTracking()
          setTracking(false)
        }
      });
      
      setTracking(true);
    }
  };

  // Ends movement tracking
  const disableTracking = async () => {
    console.log("disabling tracking")
    await stopInactivityTracking();
    
    // Stops the timer and clears the ref
    if (checkIntervalRef.current) {
      clearInterval(checkIntervalRef.current);
      checkIntervalRef.current = null;
    }
    
    setTracking(false);
  };

  return {
    isEnabled: tracking,
    hasPermissions,
    enableTracking,
    disableTracking,
  };
};