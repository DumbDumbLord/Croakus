import React from "react";
import { StyleSheet, Text, View, Image } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import AudioPlayer from "../components/AudioPlayer";
import { LinearGradient } from "expo-linear-gradient";

import Entypo from '@expo/vector-icons/Entypo';

import Header from "../components/Header";

type Props = {};

const music = (props: Props) => {
	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.background}>
				<Header />
				<View style={styles.centreCanvas}>
					<Image source={require("../assets/monet-morning-on-the-seine.jpg")} style={styles.canvasImage} />
					<AudioPlayer trackId={1} ></AudioPlayer>
				</View>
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
			backgroundColor: "#467946ff",
			alignItems: "center"
		},
		canvasImage: {
			flex: 1,
			height: "100%"
		}
	}
);