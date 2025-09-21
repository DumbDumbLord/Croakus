import React, { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, TouchableOpacity, View, Image } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import LinearGradient from 'react-native-linear-gradient';

import Header from "../../components/Header";
import useCountdown from "../../components/CountdownTimer";
import { Link, useLocalSearchParams } from "expo-router";

type Props = {};

const focusTimer = (props: Props) => {
    const params = useLocalSearchParams();

    const hours: number = params.hours ? parseInt(params.hours as string, 10) : 0;
    const minutes: number = params.minutes ? parseInt(params.minutes as string, 10) : 0;
    const reminderToggle: boolean = params.reminderToggle === 'true';

    interface CountdownTimerProps {
        initialTime: number;
    }

    const formatTime = (seconds: number): string => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const remainingSeconds = seconds % 60;

        const paddedHours = String(hours).padStart(2, '0');
        const paddedMinutes = String(minutes).padStart(2, '0');
        const paddedSeconds = String(remainingSeconds).padStart(2, '0');

        return (parseInt(paddedHours) > 0 ? `${paddedHours}:${paddedMinutes}:${paddedSeconds}` : `${paddedMinutes}:${paddedSeconds}`);
    };

    const CountdownTimer: React.FC<CountdownTimerProps> = ({ initialTime }) => {
        const secondsLeft = useCountdown(initialTime);

        return (
            <View >
                {secondsLeft > 0 ? (
                    <View>
                        <Text style={styles.countdownDigits}>{formatTime(secondsLeft)}</Text>
                        <Text style={styles.timerText}>Shh… In the pond of focus</Text>
                    </View>
                ) : (
                    <Text style={styles.timerText}>Finished Focusing!</Text>
                )}
            </View>
        );
    };

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.background}>
                <Header />
                <View style={styles.centreCanvas}>
                    <View style={styles.countdownContainer}>
                        <CountdownTimer initialTime={(hours * 3600) + (minutes * 60)} />
                    </View>

                    <View style={styles.imageContainer}>
                        <Image style={styles.image} source={require('../../assets/frogMeditating.jpeg')} />
                    </View>

                    <View style={styles.stopFocusContainer}>
                        <Link href={{ pathname: "focusFailed", params: { hours: hours, minutes: minutes, reminderToggle: String(reminderToggle) } }} asChild>
                            <Pressable style={styles.button}>
                                <Text style={styles.stopFocusText}>Stop Focusing</Text>
                            </Pressable>
                        </Link>
                    </View>
                </View>
            </SafeAreaView>
        </SafeAreaProvider>
    );
};

export default focusTimer;

const styles = StyleSheet.create(
    {
        background: {
            flex: 1,
            alignItems: "stretch",
            justifyContent: "space-around",
            backgroundColor: "#085b2dff"
        },
        centreCanvas: {
            flex: 1,
            backgroundColor: "#467946ff",
            alignItems: "center",
            justifyContent: "space-between"
        },
        button: {
            borderRadius: 40,
            padding: 10,
            elevation: 2,
            backgroundColor: "#467946ff",
            borderWidth: 1,
            borderColor: "white"
        },
        stopFocusContainer: {
            flex: 1,
            justifyContent: "center"
        },
        stopFocusText: {
            color: 'white',
            fontWeight: 'bold',
            textAlign: 'center',
            fontSize: 20,
            paddingHorizontal: "15%"
        },
        countdownContainer: {
            flex: 1,
            justifyContent: "center",
            textAlign: 'center',
            alignItems: "center",
        },
        countdownDigits: {
            fontSize: 60,
            color: "white",
            fontWeight: "bold",
            justifyContent: "center",
            textAlign: 'center',
            alignItems: "center",
        },
        timerText: {
            fontSize: 30,
            color: "white",
        },
        imageContainer: {
            flex: 1.5
        },
        image: {
            resizeMode: "contain",
            height: "100%"
        },
    }
);