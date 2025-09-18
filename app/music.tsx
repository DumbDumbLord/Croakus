import React from "react";
import { StyleSheet, Text, View } from "react-native";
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
					<View style={{flex: 1}}>
						<Text>To do: allow track selection</Text>
					</View>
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
			height: "80%",
			backgroundColor: "#467946ff",
			alignItems: "center"
		},
		menuIcon: {
			padding: 10
		},
		topMenu: {
			flexDirection: "row"
		},
		topMenuIcon: {
			padding: 10
		},
		shopIcon: {
			flex: 5
		},
		bottomMenu: {
			flexDirection: "row",
			alignItems: "center"
		}
	}
);