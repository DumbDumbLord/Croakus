import React, { useRef, useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View, Image } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';

import useCountdown from "../../components/CountdownTimer";
import { useRouter, useLocalSearchParams } from "expo-router";
import { AnimatedSprite, AnimatedSpriteType, getFrames } from "@darrench3140/react-native-sprite-sheet";
import { formatTime } from "../../utils/timer";

type Props = {};

const BREAK_INTERVAL = 10 * 1; // 50 minutes
const BREAK_DURATION = 15 * 1; // 15 minutes break

const focusTimer = () => {
    const params = useLocalSearchParams();
    const router = useRouter();
    const animatedRef = useRef<AnimatedSpriteType>(null);
    const lastBreakTimeRef = useRef<number>(0);

    const initialSeconds: number = params.seconds ? parseInt(params.seconds as string) : 0;
    const reminderToggle: boolean = params.reminderToggle === 'true';

    const secondsLeft = useCountdown(initialSeconds);

    // Track elapsed time for break reminders every 50 minutes
    useEffect(() => {
        if (secondsLeft <= 0 || !reminderToggle) return;

        const elapsed = initialSeconds - secondsLeft;
        const minutesElapsed = Math.floor(elapsed / 60);

        // Check if 50 minutes have passed since last break
        // if (minutesElapsed > 0 && minutesElapsed % BREAK_INTERVAL === 0 && minutesElapsed !== lastBreakTimeRef.current) {
        if (elapsed > 0 && elapsed % BREAK_INTERVAL === 0 && elapsed !== lastBreakTimeRef.current) {
            // lastBreakTimeRef.current = minutesElapsed;
            lastBreakTimeRef.current = elapsed;
// 

            // Redirect to reminder page with remaining time
            router.replace({
                pathname: "/reminder",
                params: {
                    seconds: BREAK_DURATION,
                    source: "/focusTimer",
                    secondsLeft: secondsLeft,
                    reminderToggle: String(reminderToggle)
                }
            });
        }
    }, [secondsLeft, initialSeconds, reminderToggle, router]);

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
                {secondsLeft > 0 ? (
                    <AnimatedSprite
                        ref={animatedRef}
                        source={require("../../assets/sprites/thinkingFrog.png")}
                        spriteSheetSize={{ width: 1024, height: 1024 }}
                        size={{ width: 320, height: 320 }}
                        // offset={offset}
                        columnRowMapping={[2, 2]}
                        // frameSize={{ width: 128, height: 128 }}
                        defaultAnimationName="dancing"
                        animations={{
                            dancing: getFrames(0, 4)
                        }}
                        inLoop={true}
                        fps={5}
                        autoPlay={true}
                    />
                ) : (
                    <AnimatedSprite
                        ref={animatedRef}
                        source={require("../../assets/sprites/confettiFrog.png")}
                        spriteSheetSize={{ width: 1024, height: 1024 }}
                        size={{ width: 320, height: 320 }}
                        // offset={offset}
                        columnRowMapping={[2, 2]}
                        // frameSize={{ width: 128, height: 128 }}
                        defaultAnimationName="dancing"
                        animations={{
                            dancing: getFrames(0, 4)
                        }}
                        inLoop={true}
                        fps={5}
                        autoPlay={true}
                    />
                )}
            {/* <Image style={styles.image} source={require('../../assets/frogMeditating.jpeg')} /> */}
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