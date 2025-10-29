import React, { useEffect, useRef, useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View, AppState, Alert } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import useCountdown from "../../components/CountdownTimer";
import { useRouter, useLocalSearchParams } from "expo-router";
import { AnimatedSprite, AnimatedSpriteType, getFrames } from "@darrench3140/react-native-sprite-sheet";
import { addCoins } from "../../src/services/coins";
import { useCountdownController } from "../../context/CountdownContext";
import { addMinutesFocused } from "../../src/services/userStats";
import { formatTime } from "../../utils/timer";
import { scheduleFocusReminder, cancelFocusReminder, cancelAllNotifications, requestNotificationPermissions } from "../../src/services/focusNotifications";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Props = {};

const BREAK_INTERVAL = 30;          // Break every 30 minutes
const BREAK_DURATION = 5 * 60;     // 5 minutes break

function FocusTimer(props: Props) {
    const params = useLocalSearchParams();
    const router = useRouter();
    const animatedRef = useRef<AnimatedSpriteType>(null);
    const { resetSignal } = useCountdownController();

    const [initialSeconds] = useState(
        params.seconds ? parseInt(params.seconds as string) : 0
    );
    const reminderToggle: boolean = params.reminderToggle === "true";

    const secondsLeft = useCountdown(initialSeconds);

    const [rewardModalVisible, setRewardModalVisible] = useState(false);
    const [rewardCoins, setRewardCoins] = useState(0);
    const rewardedOnceRef = useRef(false);

    const lastBreakMinuteRef = useRef<number>(-1);
    const breakTimerRef = useRef<number>(secondsLeft)
    const breaksLeft = Number.isFinite(parseInt(params.breaksLeft as string))
        ? Math.floor(parseInt(params.breaksLeft as string))
        : Math.floor(initialSeconds / (30 * 60));
    useEffect(() => {
        breakTimerRef.current = secondsLeft
    }, [resetSignal])

    const notificationIdRef = useRef<string | null>(null);

    // Request notification permissions on mount
    useEffect(() => {
        requestNotificationPermissions().then(granted => {
            if (granted) {
                console.log('Notification permissions granted');
            } else {
                console.log('Notification permissions denied');
            }
        });
    }, []);

    // Checks when timer ends and rewards user when focus ends
    useEffect(() => {
        if (secondsLeft === 0 && initialSeconds > 0 && !rewardedOnceRef.current) {
            rewardedOnceRef.current = true;

            const minutes = Math.floor(initialSeconds / 60);
            const reward = minutes >= 2 ? 5 : 0;
            setRewardCoins(reward);

            if (reward > 0) {
                Promise.all([
                    addCoins(reward),
                    addMinutesFocused(minutes)
                ])
                    .then(() => {
                        console.log(`Focus finished (${minutes}min): +${reward} coins, +${minutes} minutes`);
                        setRewardModalVisible(true);
                    })
                    .catch((err) => {
                        console.warn("Failed to add rewards:", err);
                        setRewardModalVisible(true);
                    });
            } else {
                addMinutesFocused(minutes)
                    .then(() => {
                        console.log(`Focus finished (${minutes}min): no coins (<2min), +${minutes} minutes`);
                        setRewardModalVisible(true);
                    })
                    .catch((err) => {
                        console.warn("Failed to add minutes:", err);
                        setRewardModalVisible(true);
                    });
            }
        }
    }, [secondsLeft, initialSeconds]);

    // When break timer ends, reroute to break page
    useEffect(() => {
        if (!reminderToggle) return;
        if (initialSeconds <= 0) return;
        if (secondsLeft <= 0) return;

        const elapsedSeconds = breakTimerRef.current - secondsLeft;
        const minutesElapsed = Math.floor(elapsedSeconds / 60);

        if (
            minutesElapsed > 0 &&
            minutesElapsed % BREAK_INTERVAL === 0 &&
            minutesElapsed !== lastBreakMinuteRef.current &&
            breaksLeft > 0
        ) {
            lastBreakMinuteRef.current = minutesElapsed;
            console.log("rerouting to break page")
            router.replace({
                pathname: "/reminder",
                params: {
                    seconds: BREAK_DURATION,
                    source: "/focusTimer",
                    secondsLeft: String(secondsLeft),
                    reminderToggle: String(reminderToggle),
                },
            });
        }
    }, [secondsLeft, reminderToggle, initialSeconds, router]);

    // Send notification to user if they leave the app while in a focus session
    useEffect(() => {
        if (secondsLeft <= 0 || initialSeconds <= 0) {
            return;
        }

        const subscription = AppState.addEventListener('change', async (nextAppState) => {
            if (nextAppState === 'background' || nextAppState === 'inactive') {
                // User switched away from the app - schedule notification
                const id = await scheduleFocusReminder();
                notificationIdRef.current = id;
                console.log('User left app during focus - notification scheduled');
            } else if (nextAppState === 'active') {
                // User came back to the app - cancel notification
                await cancelFocusReminder(notificationIdRef.current);
                notificationIdRef.current = null;
                console.log('User returned to app - notification cancelled');
            }
        });

        return () => {
            subscription.remove();
            // Clean up any pending notifications
            cancelFocusReminder(notificationIdRef.current);
        };
    }, [secondsLeft, initialSeconds]);

    // DEBUG
    const lastMovementRef = useRef(Date.now())

    const loadLogs = async () => {
        const lastMove = await AsyncStorage.getItem('lastMovement');

        if (lastMove) {
            const lastMoveTime = parseInt(lastMove);

            lastMovementRef.current = Math.floor((Date.now() - lastMoveTime) / 1000)
        }
    };

    useEffect(() => {
        const interval = setInterval(() => {
            loadLogs()
        }, 1000); // Update every seconds
        return () => clearInterval(interval);
    }, []);
    // DEBUG END

    // Clean up notifications when focus session ends
    useEffect(() => {
        if (secondsLeft === 0) {
            cancelAllNotifications();
        }
    }, [secondsLeft]);

    // When stop focusing button is pressed, confirm if the user wants to end the session
    const handleButtonPress = () => {
        if (secondsLeft > 0) {
            Alert.alert(
                "Stop Focusing",
                `Are you sure you want to stop focusing? \n${breaksLeft > 0 ? "You will lose one of your breaks!" : "You will lose all of your rewards!"}`,
                [
                    { text: "Cancel", style: "cancel" },
                    {
                        text: "OK", onPress: () => {
                            {
                                breaksLeft > 0 ?
                                    router.replace({
                                        pathname: "focusFailed",
                                        params: {
                                            seconds: String(secondsLeft),
                                            reminderToggle: String(reminderToggle),
                                            breaksLeft: breaksLeft - 1
                                        },
                                    }) :
                                    router.replace({
                                        pathname: "/",
                                    })

                            }
                        },
                    }
                ]
            );
        } else {
            router.replace({ pathname: "/" });
        }
    }

    return (
        <LinearGradient
            colors={["#55A369", "#659A48"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.centreCanvas}
        >
            {/* Main countdown text including break timer, no. of breaks left */}
            <View style={styles.countdownContainer}>
                {secondsLeft > 0 ? (
                    <View>
                        <Text style={styles.countdownDigits}>{formatTime(secondsLeft)}</Text>
                        {
                            reminderToggle &&
                            <View>
                                {
                                    breaksLeft > 0 &&
                                    <Text style={styles.focusSubtext}>{`Next Break Timer: ${formatTime(breakTimerRef.current - BREAK_INTERVAL * 60)}`}</Text>
                                }
                                <Text style={styles.focusSubtext}>{`Breaks left: ${breaksLeft}`}</Text>
                            </View>
                        }
                        <Text style={styles.timerText}>Shh… In the pond of focus</Text>
                    </View>
                ) : (
                    <Text style={styles.timerText}>Finished Focusing!</Text>
                )}
            </View>

            {/* Main frog mascot */}
            <View style={styles.imageContainer}>
                {secondsLeft > 0 ? (
                    <AnimatedSprite
                        ref={animatedRef}
                        source={require("../../assets/sprites/thinkingFrog.png")}
                        spriteSheetSize={{ width: 1024, height: 1024 }}
                        size={{ width: 320, height: 320 }}
                        columnRowMapping={[2, 2]}
                        defaultAnimationName="dancing"
                        animations={{ dancing: getFrames(0, 4) }}
                        inLoop
                        fps={5}
                        autoPlay
                    />
                ) : (
                    <AnimatedSprite
                        ref={animatedRef}
                        source={require("../../assets/sprites/confettiFrog.png")}
                        spriteSheetSize={{ width: 1024, height: 1024 }}
                        size={{ width: 320, height: 320 }}
                        columnRowMapping={[2, 2]}
                        defaultAnimationName="dancing"
                        animations={{ dancing: getFrames(0, 4) }}
                        inLoop
                        fps={5}
                        autoPlay
                    />
                )}
            </View>

            {/* DEBUG */}
            {/* <View>
                <DebugViewer></DebugViewer>
            </View> */}
            {/* DEBUG END */}

            {/* Stop focusing/Finish focusing button */}
            <View style={styles.stopFocusContainer}>
                <Pressable
                    style={styles.button}
                    onPress={handleButtonPress}
                >
                    <Text style={styles.stopFocusText}>{secondsLeft > 0 ? "Stop Focusing" : "Home"}</Text>
                </Pressable>
            </View>

            {/* Focus session rewards popup */}
            <Modal
                animationType="fade"
                transparent
                visible={rewardModalVisible}
                onRequestClose={() => setRewardModalVisible(false)}
            >
                <View style={styles.modalBackdrop}>
                    <View style={styles.modalCard}>
                        <Text style={styles.modalTitle}>Well done! 🎉</Text>
                        {rewardCoins > 0 ? (
                            <Text style={styles.modalText}>
                                You earned <Text style={styles.coinText}>+{rewardCoins}</Text> coins for focusing!
                            </Text>
                        ) : (
                            <Text style={styles.modalText}>
                                Session finished. Focus for at least 2 minutes to earn coins next time!
                            </Text>
                        )}

                        <Pressable
                            style={[styles.button, styles.confirmBtn]}
                            onPress={() => {
                                setRewardModalVisible(false);
                                router.replace({ pathname: "/" });
                            }}
                        >
                            {rewardCoins > 0 ? (
                                <Text style={styles.confirmText}>Collect Coins</Text>
                            ) : (
                                <Text style={styles.confirmText}>Return to Home</Text>
                            )}
                        </Pressable>
                    </View>
                </View>
            </Modal>
        </LinearGradient>
    );
}

export default FocusTimer;

const styles = StyleSheet.create({
    background: {
        flex: 1,
        alignItems: "stretch",
        justifyContent: "space-around",
        backgroundColor: "#085b2dff",
    },
    centreCanvas: {
        flex: 1,
        backgroundColor: "#467946ff",
        alignItems: "center",
        justifyContent: "space-between",
    },
    button: {
        borderRadius: 40,
        padding: 10,
        elevation: 2,
        backgroundColor: "#467946ff",
        borderWidth: 1,
        borderColor: "white",
    },
    stopFocusContainer: {
        flex: 0.75,
        justifyContent: "center",
    },
    stopFocusText: {
        color: "white",
        fontWeight: "bold",
        textAlign: "center",
        fontSize: 20,
        paddingHorizontal: "15%",
    },
    countdownContainer: {
        flex: 1,
        justifyContent: "center",
        textAlign: "center",
        alignItems: "center",
    },
    countdownDigits: {
        fontSize: 60,
        color: "white",
        fontWeight: "bold",
        justifyContent: "center",
        textAlign: "center",
        alignItems: "center",
    },
    focusSubtext: {
        fontSize: 17,
        color: "white",
        fontWeight: "bold",
        justifyContent: "center",
        textAlign: "center",
        alignItems: "center",
    },
    timerText: {
        fontSize: 30,
        color: "white",
    },
    imageContainer: {
        flex: 1.25,
    },
    // modal
    modalBackdrop: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.35)",
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 24,
    },
    modalCard: {
        backgroundColor: "white",
        borderRadius: 16,
        padding: 20,
        width: "100%",
        maxWidth: 360,
        alignItems: "center",
    },
    modalTitle: {
        fontSize: 22,
        fontWeight: "800",
        color: "#2E7D32",
        marginBottom: 8,
    },
    modalText: {
        fontSize: 16,
        color: "#2E7D32",
        textAlign: "center",
        marginBottom: 16,
    },
    coinText: {
        color: "#FFD54F",
        fontWeight: "900",
    },
    confirmBtn: {
        backgroundColor: "#2E7D32",
        borderColor: "#2E7D32",
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 10,
    },
    confirmText: {
        color: "white",
        fontSize: 16,
        fontWeight: "800",
    },
});
