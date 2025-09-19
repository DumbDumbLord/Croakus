import React from "react";
import { StyleSheet, Text, View, ImageBackground } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import AudioPlayer from "../components/AudioPlayer";
import Track from "../components/Track";
import { LinearGradient } from "expo-linear-gradient";

import Entypo from '@expo/vector-icons/Entypo';

import Header from "../components/Header";

type Props = {};

// TODO: Firebase db to store tracks with their names and durations

const music = (props: Props) => {
	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.background}>
				<Header />
				<ImageBackground style={styles.centreCanvas} source={require("../assets/monet-morning-on-the-seine.jpg")}>
					<View style={styles.trackList}>
						<Track trackName="The Town" trackDurationInSeconds={145}></Track>
						<Track trackName="Test" trackDurationInSeconds={650}></Track>
					</View>
					<AudioPlayer trackId={1} ></AudioPlayer>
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