// hooks/useInactivityTracker.ts
import { useState, useEffect, useRef } from 'react';
import { Alert, Linking } from 'react-native';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';
import { 
  startInactivityTracking, 
  stopInactivityTracking,
  startInactivityChecker
} from '../services/inactivityTracker';

export const useInactivityTracker = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  const [hasPermissions, setHasPermissions] = useState(false);
  const checkIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Cleanup on unmount
  useEffect(() => {   
    return () => {
      if (checkIntervalRef.current) {
        clearInterval(checkIntervalRef.current);
      }
    };
  }, []);

// In your hooks/useInactivityTracker.ts
const requestPermissions = async () => {
  // Request PRECISE foreground location
  const { status: foregroundStatus, canAskAgain } = 
    await Location.requestForegroundPermissionsAsync();
  
  if (foregroundStatus !== 'granted') {
    console.log('Foreground permission denied');
    return false;
  }

  // Check if we have precise accuracy
  const fgPerms = await Location.getForegroundPermissionsAsync();
  if (fgPerms.granted && fgPerms.accuracy === 'reduced') {
    // User selected "Approximate" - need to ask them to change it
    Alert.alert(
      'Precise Location Required',
      'This feature needs precise location to detect movement accurately. Please enable "Precise Location" in settings.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open Settings', onPress: () => Linking.openSettings() }
      ]
    );
    return false;
  }

  const { status: backgroundStatus } = 
    await Location.requestBackgroundPermissionsAsync();
  
  if (backgroundStatus !== 'granted') {
    console.log('Background permission denied');
    return false;
  }

  const { status: notificationStatus } = 
    await Notifications.requestPermissionsAsync();
  
  if (notificationStatus !== 'granted') {
    console.log('Notification permission denied');
    return false;
  }

  setHasPermissions(true);
  return true;
};

  const enableTracking = async () => {
    const permissionsGranted = await requestPermissions();
    if (permissionsGranted) {
      // Start background location tracking (detects movement)
      await startInactivityTracking();
      
      // Start foreground timer (checks for inactivity)
      checkIntervalRef.current = startInactivityChecker(async () => {
        console.log('User is inactive! Sending notification...');
        
        await Notifications.scheduleNotificationAsync({
          content: {
            title: "Time to move! 🚶‍♀️",
            body: "You've been inactive for 30 seconds. Let's get up and stretch!",
            sound: true,
          },
          trigger: null,
        });
      });
      
      setIsEnabled(true);
    }
  };

  const disableTracking = async () => {
    await stopInactivityTracking();
    
    if (checkIntervalRef.current) {
      clearInterval(checkIntervalRef.current);
      checkIntervalRef.current = null;
    }
    
    setIsEnabled(false);
  };

  return {
    isEnabled,
    hasPermissions,
    enableTracking,
    disableTracking,
  };
};