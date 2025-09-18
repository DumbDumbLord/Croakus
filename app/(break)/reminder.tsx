import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../components/Header";


const ReminderPage = () => {
    return (
        <SafeAreaView style={styles.background}>
            <Header />
            <View style={styles.centreCanvas}>
                <View style={styles.titleContainer}>
                    <Text style={styles.title}>Croak croak!</Text>
                    <Text style={styles.subtitle}>Time to stretch those legs</Text>
                </View>
                <Image source={require('../../assets/dancing-frog.png')} />
                <Pressable>
                    <Text style={styles.buttonPrimary}>Back to Focus</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}

export default ReminderPage;

const styles = StyleSheet.create({
    background: {
        flex: 1,
        alignItems: "stretch",
        justifyContent: "center",
        backgroundColor: "#467946ff"
    },
    centreCanvas: {
        flex: 2,
        backgroundColor: "#467946ff",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 24,
    },
    titleContainer: {
        alignItems: "center",
        textAlign: "center",
    },
    title: {
        color: "white",
        fontSize: 36,
        fontWeight: 800,
    },
    subtitle: {
        color: "white",
        fontSize: 20,
        fontStyle: "italic",
        fontWeight: 300,
        letterSpacing: 2,
    },
    buttonPrimary: {
        color: "white",
        borderColor: "white",
        borderWidth: 1,
        paddingVertical: 15,
        paddingHorizontal: 30,
        borderRadius: 30,
        alignItems: "center",
        marginTop: 8,
        fontSize: 16,
    }
});