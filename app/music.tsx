import React, { useState } from "react";
import { StyleSheet, Text, View, ImageBackground } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import Player from "../components/Player";
import Track from "../components/Track";

import Header from "../components/Header";

type Props = {};

// TODO: Firebase db to store tracks with their names and durations

const music = (props: Props) => {
	const [currentTrackId, updateCurrentTrackId] = useState(0);
	function getTrackIdFromTrackComponent(id: number) {
		updateCurrentTrackId(id);
	};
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
					<Player trackId={currentTrackId} ></Player>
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
		}
	}
);