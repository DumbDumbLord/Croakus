import { Stack } from "expo-router";
import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

const PlanLayout = () => {
    return (
        <SafeAreaProvider>
            <Stack 
                screenOptions={{
                    headerShown: false,
                }}
            />
        </SafeAreaProvider>
    );
}

export default PlanLayout;