import React, { useState, useRef } from "react";
import { StyleSheet, View, ImageBackground } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import Player from "../components/Player";
import Track from "../components/Track";
import { AnimatedSprite, getFrames, type AnimatedSpriteType } from '@darrench3140/react-native-sprite-sheet'

import Header from "../components/Header";

type Props = {};

// TODO: Firebase db to store tracks with their names and durations

const music = (props: Props) => {
	const [currentTrackId, updateCurrentTrackId] = useState(0);
	function getTrackIdFromTrackComponent(id: number) {
		updateCurrentTrackId(id);
	};
	const animatedRef = useRef<AnimatedSpriteType>(null);
	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.background}>
				<Header />
				<ImageBackground style={styles.centreCanvas} source={require("../assets/monet-morning-on-the-seine.jpg")}>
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
		trackList: {
			margin: "10%"
		},
		playerAndFrog: {
			flexDirection: "row",
			marginTop: "auto",
			marginLeft: "5%",
			marginRight: "5%"
		}
	}
);