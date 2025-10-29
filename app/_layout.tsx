import { Stack } from "expo-router";
import React, { useEffect, useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import * as Notifications from 'expo-notifications';
import { CountdownProvider } from "../context/CountdownContext";
import { getUidAsync } from "../src/services/coins";

const RootLayout = (props: Props) => {
    const [authReady, setAuthReady] = useState(false);

    useEffect(() => {
        // Wait for auth to initialize before showing app
        getUidAsync()
            .then(() => {
                setAuthReady(true);
            })
            .catch(err => {
                console.error("Failed to initialize auth:", err);
                setAuthReady(true); // Show app anyway on error
            });
    }, []);

    if (!authReady) {
        return (
            <SafeAreaProvider>
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#55A369" />
                </View>
            </SafeAreaProvider>
        );
    }

    const [authReady, setAuthReady] = useState(false);

    useEffect(() => {
        // Wait for auth to initialize before showing app
        getUidAsync()
            .then(() => {
                setAuthReady(true);
            })
            .catch(err => {
                console.error("Failed to initialize auth:", err);
                setAuthReady(true); // Show app anyway on error
            });
    }, []);

    if (!authReady) {
        return (
            <SafeAreaProvider>
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#55A369" />
                </View>
            </SafeAreaProvider>
        );
    }

    return (
        <SafeAreaProvider>
            <CountdownProvider>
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
            </CountdownProvider>
        </SafeAreaProvider>
    );
};

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#085b2dff"
    }
});

export default RootLayout;