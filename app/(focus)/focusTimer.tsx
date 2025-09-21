import React, { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, TouchableOpacity, View, Image } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import LinearGradient from 'react-native-linear-gradient';

import Header from "../../components/Header";
import { PillDropdown } from "../../components/Dropdown";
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
                        <Image style={styles.image} source={require('../../assets/FrogMeditating.jpeg')} />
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
        startText: {
            color: '#3E893E',
            fontWeight: 'bold',
            textAlign: 'center',
            fontSize: 20,
            paddingHorizontal: "15%"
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
        centeredView: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
        },
        popup: {
            height: "50%",
            margin: 20,
            backgroundColor: 'rgba(201, 215, 197, 1)',
            borderRadius: 20,
            padding: 35,
            marginHorizontal: 40,
            alignItems: 'center',
            shadowColor: '#000',
            shadowOffset: {
                width: 0,
                height: 2,
            },
            shadowOpacity: 0.25,
            shadowRadius: 4,
            elevation: 5,
        },
        popupTitle: {
            textAlign: 'center',
            color: "#3E893E",
            fontWeight: "bold",
            fontSize: 28,
        },
        popupText: {
            fontSize: 17,
            color: "#3E893E",
            fontWeight: "medium",
        },
        durationArea: {
            flexDirection: "column",
            padding: 10,
        },
        durationPill: {
            height: 50,
            width: "100%",
            marginHorizontal: 10,
            paddingHorizontal: 20,
            marginVertical: 10,
            borderRadius: 25,
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: "#CBDBC2",
            flexDirection: 'row',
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
        checkbox: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#DFF3DD',
            borderRadius: 10,
            paddingVertical: 5,
            width: 35,
        },
        checkboxText: {
            fontSize: 16,
            fontWeight: '600',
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