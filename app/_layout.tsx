import { Stack } from "expo-router";
import React, { useEffect } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { getUidAsync } from "../src/services/coins";

type Props = {};

const RootLayout = (props: Props) => {
    // Initialize anonymous auth on app startup
    useEffect(() => {
        getUidAsync().catch(err => {
            console.error("Failed to initialize auth:", err);
        });
    }, []);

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