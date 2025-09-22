import React from "react";
import { Pressable, StyleSheet, Text, View, Image } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';

import useCountdown from "../../components/CountdownTimer";
import { useRouter, useLocalSearchParams } from "expo-router";

type Props = {};

const focusTimer = (props: Props) => {
    const params = useLocalSearchParams();
    const router = useRouter();

    const initialSeconds: number = params.seconds ? parseInt(params.seconds as string) : 0;
    const reminderToggle: boolean = params.reminderToggle === 'true';

    const secondsLeft = useCountdown(initialSeconds);

    const formatTime = (seconds: number): string => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const remainingSeconds = seconds % 60;

        const paddedHours = String(hours).padStart(2, '0');
        const paddedMinutes = String(minutes).padStart(2, '0');
        const paddedSeconds = String(remainingSeconds).padStart(2, '0');

        return (parseInt(paddedHours) > 0 ? `${paddedHours}:${paddedMinutes}:${paddedSeconds}` : `${paddedMinutes}:${paddedSeconds}`);
    };

    return (
        <LinearGradient
            colors={["#55A369", "#659A48"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.centreCanvas}
        >
            <View style={styles.countdownContainer}>
                {secondsLeft > 0 ? (
                    <View>
                        <Text style={styles.countdownDigits}>{formatTime(secondsLeft)}</Text>
                        <Text style={styles.timerText}>Shh… In the pond of focus</Text>
                    </View>
                ) : (
                    <Text style={styles.timerText}>Finished Focusing!</Text>
                )}
            </View>

            <View style={styles.imageContainer}>
                <Image style={styles.image} source={require('../../assets/frogMeditating.jpeg')} />
            </View>

            <View style={styles.stopFocusContainer}>
                <Pressable
                    style={styles.button}
                    onPress={() => {
                        if (secondsLeft > 0) {
                            router.push({
                                pathname: "focusFailed",
                                params: {
                                    seconds: secondsLeft,
                                    reminderToggle: String(reminderToggle)
                                }
                            });
                        } else {
                            router.push({
                                pathname: "/"
                            });
                        }
                    }}
                >
                    <Text style={styles.stopFocusText}>
                        {secondsLeft > 0 ? (
                            "Stop Focusing"
                        ) : (
                            "Home"
                        )}
                    </Text>
                </Pressable>
            </View>

        </LinearGradient>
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
            flex: 0.75,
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
            flex: 1.25
        },
        image: {
            resizeMode: "contain",
            height: "100%"
        },
    }
);