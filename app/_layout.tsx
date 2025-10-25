import { Stack } from "expo-router";
import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import * as Notifications from 'expo-notifications';

// Configure how notifications should be displayed
Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
    }),
});


const RootLayout = (props: Props) => {
    return (
        <SafeAreaProvider>
            <Stack
                screenOptions={{
                    headerShown: false,
                    animation: "none"
                }}
            >
                <Stack.Screen
                    name="index"
                    options={{
                        title: "Home",
                    }}
                />
                <Stack.Screen
                    name="(focus)"
                    options={{
                        title: "Focus Menu",
                    }}
                />
                <Stack.Screen
                    name="(break)"
                    options={{
                        title: "Break",
                    }}
                />
                <Stack.Screen
                    name="(planner)"
                    options={{
                        title: "Planner",
                    }}
                />
            </Stack>
        </SafeAreaProvider>
    );
};

export default RootLayout;