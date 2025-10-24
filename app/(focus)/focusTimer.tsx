// import React, { useEffect, useRef, useState } from "react";
// import { Modal, Pressable, StyleSheet, Text, View, Image } from "react-native";
// import { LinearGradient } from 'expo-linear-gradient';

// import useCountdown from "../../components/CountdownTimer";
// import { useRouter, useLocalSearchParams } from "expo-router";
// import { AnimatedSprite, AnimatedSpriteType, getFrames } from "@darrench3140/react-native-sprite-sheet";

// import { addCoins } from "../../src/services/coins";


// type Props = {};

// const BREAK_INTERVAL = 50; // 50 minutes
// const BREAK_DURATION = 15 * 60; // 15 minutes break

// const focusTimer = () => {
//     const params = useLocalSearchParams();
//     const router = useRouter();
//     const animatedRef = useRef<AnimatedSpriteType>(null);
//     const lastBreakTimeRef = useRef<number>(0);

//     const initialSeconds: number = params.seconds ? parseInt(params.seconds as string) : 0;
//     const reminderToggle: boolean = params.reminderToggle === 'true';

//     const secondsLeft = useCountdown(initialSeconds);

//     const [rewardModalVisible, setRewardModalVisible] = useState(false);
//     const [rewardCoins, setRewardCoins] = useState(0);
//     const rewardedOnceRef = useRef(false);

//     useEffect(() => {
//         if (secondsLeft === 0 && initialSeconds > 0 && !rewardedOnceRef.current) {
//             rewardedOnceRef.current = true;

//             const minutes = Math.floor(initialSeconds / 60);
//             const reward = minutes >= 2 ? 5 : 0;

//             setRewardCoins(reward);

//             if (reward > 0) {
//                 addCoins(reward)
//                     .then(() => {
//                         console.log(`🎉 Focus finished (${minutes}min): +${reward} coins`);
//                         setRewardModalVisible(true);
//                     })
//                     .catch((err) => {
//                         console.warn("Failed to add coins:", err);
//                         setRewardModalVisible(true);
//                     });
//             } else {
//                 console.log(`Focus finished (${minutes}min): no reward (<2min).`);
//                 setRewardModalVisible(true);
//             }
//         }
//     }, [secondsLeft, initialSeconds]);

//     const formatTime = (seconds: number): string => {
//         const hours = Math.floor(seconds / 3600);
//         const minutes = Math.floor((seconds % 3600) / 60);
//         const remainingSeconds = seconds % 60;

//         if (minutesElapsed > 0 && minutesElapsed % BREAK_INTERVAL === 0 && minutesElapsed !== lastBreakTimeRef.current) {
//             lastBreakTimeRef.current = minutesElapsed;

//             router.replace({
//                 pathname: "/reminder",
//                 params: {
//                     seconds: BREAK_DURATION,
//                     source: "/focusTimer",
//                     secondsLeft: secondsLeft,
//                     reminderToggle: String(reminderToggle)
//                 }
//             });
//         }
//     }, [secondsLeft, initialSeconds, reminderToggle, router]);

//     return (
//         <LinearGradient
//             colors={["#55A369", "#659A48"]}
//             start={{ x: 0, y: 0 }}
//             end={{ x: 1, y: 1 }}
//             style={styles.centreCanvas}
//         >
//             <View style={styles.countdownContainer}>
//                 {secondsLeft > 0 ? (
//                     <View>
//                         <Text style={styles.countdownDigits}>{formatTime(secondsLeft)}</Text>
//                         <Text style={styles.timerText}>Shh… In the pond of focus</Text>
//                     </View>
//                 ) : (
//                     <Text style={styles.timerText}>Finished Focusing!</Text>
//                 )}
//             </View>

//             <View style={styles.imageContainer}>
//                 {secondsLeft > 0 ? (
//                     <AnimatedSprite
//                         ref={animatedRef}
//                         source={require("../../assets/sprites/thinkingFrog.png")}
//                         spriteSheetSize={{ width: 1024, height: 1024 }}
//                         size={{ width: 320, height: 320 }}
//                         // offset={offset}
//                         columnRowMapping={[2, 2]}
//                         // frameSize={{ width: 128, height: 128 }}
//                         defaultAnimationName="dancing"
//                         animations={{
//                             dancing: getFrames(0, 4)
//                         }}
//                         inLoop={true}
//                         fps={5}
//                         autoPlay={true}
//                     />
//                 ) : (
//                     <AnimatedSprite
//                         ref={animatedRef}
//                         source={require("../../assets/sprites/confettiFrog.png")}
//                         spriteSheetSize={{ width: 1024, height: 1024 }}
//                         size={{ width: 320, height: 320 }}
//                         // offset={offset}
//                         columnRowMapping={[2, 2]}
//                         // frameSize={{ width: 128, height: 128 }}
//                         defaultAnimationName="dancing"
//                         animations={{
//                             dancing: getFrames(0, 4)
//                         }}
//                         inLoop={true}
//                         fps={5}
//                         autoPlay={true}
//                     />
//                 )}
//             {/* <Image style={styles.image} source={require('../../assets/frogMeditating.jpeg')} /> */}
//             </View>

//             <View style={styles.stopFocusContainer}>
//                 <Pressable
//                     style={styles.button}
//                     onPress={() => {
//                         if (secondsLeft > 0) {
//                             router.replace({
//                                 pathname: "focusFailed",
//                                 params: {
//                                     seconds: secondsLeft,
//                                     reminderToggle: String(reminderToggle)
//                                 }
//                             });
//                         } else {
//                             router.replace({
//                                 pathname: "/"
//                             });
//                         }
//                     }}
//                 >
//                     <Text style={styles.stopFocusText}>
//                         {secondsLeft > 0 ? (
//                             "Stop Focusing"
//                         ) : (
//                             "Home"
//                         )}
//                     </Text>
//                 </Pressable>
//             </View>
//             <Modal
//                 animationType="fade"
//                 transparent
//                 visible={rewardModalVisible}
//                 onRequestClose={() => setRewardModalVisible(false)}
//             >
//                 <View style={styles.modalBackdrop}>
//                     <View style={styles.modalCard}>
//                         <Text style={styles.modalTitle}>Well done! 🎉</Text>
//                         {rewardCoins > 0 ? (
//                             <Text style={styles.modalText}>
//                                 You earned <Text style={styles.coinText}>+{rewardCoins}</Text> coins for focusing!
//                             </Text>
//                         ) : (
//                             <Text style={styles.modalText}>
//                                 Session finished. Focus for at least 2 minutes to earn coins next time!
//                             </Text>
//                         )}

//                         <Pressable
//                             style={[styles.button, styles.confirmBtn]}
//                             onPress={() => {
//                                 setRewardModalVisible(false);
//                                 router.push({ pathname: "/" });
//                             }}
//                         >
//                             <Text style={styles.confirmText}>Collect Coins</Text>
//                         </Pressable>
//                     </View>
//                 </View>
//             </Modal>

//         </LinearGradient>
//     );
// };

// export default focusTimer;

// const styles = StyleSheet.create(
//     {
//         background: {
//             flex: 1,
//             alignItems: "stretch",
//             justifyContent: "space-around",
//             backgroundColor: "#085b2dff"
//         },
//         centreCanvas: {
//             flex: 1,
//             backgroundColor: "#467946ff",
//             alignItems: "center",
//             justifyContent: "space-between"
//         },
//         button: {
//             borderRadius: 40,
//             padding: 10,
//             elevation: 2,
//             backgroundColor: "#467946ff",
//             borderWidth: 1,
//             borderColor: "white"
//         },
//         stopFocusContainer: {
//             flex: 0.75,
//             justifyContent: "center"
//         },
//         stopFocusText: {
//             color: 'white',
//             fontWeight: 'bold',
//             textAlign: 'center',
//             fontSize: 20,
//             paddingHorizontal: "15%"
//         },
//         countdownContainer: {
//             flex: 1,
//             justifyContent: "center",
//             textAlign: 'center',
//             alignItems: "center",
//         },
//         countdownDigits: {
//             fontSize: 60,
//             color: "white",
//             fontWeight: "bold",
//             justifyContent: "center",
//             textAlign: 'center',
//             alignItems: "center",
//         },
//         timerText: {
//             fontSize: 30,
//             color: "white",
//         },
//         imageContainer: {
//             flex: 1.25
//         },
//         image: {
//             resizeMode: "contain",
//             height: "100%"
//         },
//         // modal
//         modalBackdrop: {
//             flex: 1,
//             backgroundColor: "rgba(0,0,0,0.35)",
//             justifyContent: "center",
//             alignItems: "center",
//             paddingHorizontal: 24,
//         },
//         modalCard: {
//             backgroundColor: "white",
//             borderRadius: 16,
//             padding: 20,
//             width: "100%",
//             maxWidth: 360,
//             alignItems: "center",
//         },
//         modalTitle: {
//             fontSize: 22,
//             fontWeight: "800",
//             color: "#2E7D32",
//             marginBottom: 8,
//         },
//         modalText: {
//             fontSize: 16,
//             color: "#2E7D32",
//             textAlign: "center",
//             marginBottom: 16,
//         },
//         coinText: {
//             color: "#FFD54F",
//             fontWeight: "900",
//         },
//         confirmBtn: {
//             backgroundColor: "#2E7D32",
//             borderColor: "#2E7D32",
//             paddingHorizontal: 20,
//             paddingVertical: 10,
//             borderRadius: 10,
//         },
//         confirmText: {
//             color: "white",
//             fontSize: 16,
//             fontWeight: "800",
//         },
//     }
// );