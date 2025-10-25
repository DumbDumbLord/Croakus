import React, { useState, useRef, useEffect } from "react";
import { StyleSheet, View, ImageBackground, Text, Pressable } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import Player from "../components/Player";
import Track from "../components/Track";
import { AnimatedSprite, getFrames, type AnimatedSpriteType } from '@darrench3140/react-native-sprite-sheet'
import useCountdown from "../components/CountdownTimer";
import { formatTime } from "../utils/timer";
import Ionicons from "@expo/vector-icons/Ionicons";

import Header from "../components/Header";

type Props = {};

// TODO: Firebase db to store tracks with their names and durations

const music = (props: Props) => {
	const router = useRouter();
	const params = useLocalSearchParams();
	const [currentTrackId, updateCurrentTrackId] = useState(0);

	const initialSeconds: number = params.seconds ? parseInt(params.seconds as string) : 0;
	const source: string = (params.source ?? "/") as string;
	const focusSecondsLeft: number = params.secondsLeft ? parseInt(params.secondsLeft as string) : 0;
	const reminderToggle = params.reminderToggle === 'true';

	const secondsLeft = useCountdown(initialSeconds);

	useEffect(() => {
		if (initialSeconds > 0 && secondsLeft === 0) {
			router.replace({
				pathname: source,
				params: {
					seconds: focusSecondsLeft,
					reminderToggle: String(reminderToggle)
				}
			});
		}
	}, [secondsLeft, router, source, focusSecondsLeft, reminderToggle, initialSeconds]);

	function getTrackIdFromTrackComponent(id: number) {
		updateCurrentTrackId(id);
	};
	const animatedRef = useRef<AnimatedSpriteType>(null);
	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.background}>
				{initialSeconds === 0 && <Header />}
				<ImageBackground style={styles.centreCanvas} source={require("../assets/monet-morning-on-the-seine.jpg")}>
					{initialSeconds > 0 && (
						<View style={styles.timerContainer}>
							<Pressable
								style={styles.backButton}
								onPress={() => {
									router.replace({
										pathname: "/reminder",
										params: {
											seconds: secondsLeft,
											source: source,
											secondsLeft: focusSecondsLeft,
											reminderToggle: String(reminderToggle)
										}
									});
								}}
							>
								<Ionicons name="arrow-back" size={24} color="white" />
								<Text style={styles.timerText}>Back</Text>
							</Pressable>
							<Text style={styles.timerText}>Break time: {formatTime(secondsLeft)}</Text>
						</View>
					)}
					<View style={styles.trackList}>
						<Track
							updateCurrentTrackId={getTrackIdFromTrackComponent} trackPath="../assets/heavy-rain-1.mp3"
							trackId={0} trackName="Heavy Rain" trackDurationInSeconds={600}>
						</Track>
						<Track
							updateCurrentTrackId={getTrackIdFromTrackComponent} trackPath="../assets/thunder-1.mp3"
							trackId={1} trackName="Thunder" trackDurationInSeconds={300}>
						</Track>
						<Track
							updateCurrentTrackId={getTrackIdFromTrackComponent} trackPath="../assets/gymnopedie-no-1-erik-satie.mp3"
							trackId={2} trackName="Gymnopedie No. 1 (Erik Satie)" trackDurationInSeconds={238}>
						</Track>
					</View>
					<View style={styles.playerAndFrog}>
						<AnimatedSprite
							ref={animatedRef}
							source={require("../assets/sprites/musicalFrog.png")}
							spriteSheetSize={{ width: 320, height: 320 }}
							size={{ width: 80, height: 80 }}
							offset={{
								x: 0,
								y: -40
							}}
							columnRowMapping={[2, 2]}
							// frameSize={{ width: 128, height: 128 }}
							defaultAnimationName="dancing"
							animations={{
								dancing: getFrames(0, 4)
							}}
							inLoop={true}
							fps={4}
							autoPlay={true}
						/>
						<Player trackId={currentTrackId} ></Player>
					</View>
				</ImageBackground>
			</SafeAreaView>
		</SafeAreaProvider>
	);
};

export default music;

const styles = StyleSheet.create(
	{
		background: {
			flex: 1,
			alignItems: "stretch",
			justifyContent: "center",
			backgroundColor: "#085b2dff"
		},
		centreCanvas: {
			flex: 1,
			alignItems: "center"
		},
		timerContainer: {
			backgroundColor: "#085b2dff",
			opacity: 0.85,
			paddingVertical: 10,
			paddingHorizontal: 20,
			borderRadius: 20,
			marginTop: 10,
			flexDirection: "row",
			alignItems: "center",
		},
		timerText: {
			color: "white",
			fontSize: 18,
			fontWeight: "600",
		},
		trackList: {
			margin: "10%"
		},
		playerAndFrog: {
			flexDirection: "row",
			marginTop: "auto",
			marginLeft: "5%",
			marginRight: "5%"
		},
		backButton: {
			flexDirection: "row",
        	alignItems: "center",
			marginRight: 15,
		}
	}
);