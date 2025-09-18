import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import MushroomIcon from "../components/MushroomIcon";
import Header from "../components/Header";

type Props = {};

const topMenuIconSize: number = 36;
const bottomMenuFontSize: number = 24;

const mushroomStalkColour: string = "#ece4dbff"

const index = (props: Props) => {
	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.background}>
				<Header variant="home"/>
				<View style={styles.centreCanvas}>
					<Text>Frog avatar here!</Text>
				</View>
				<View style={[styles.bottomMenu, { paddingTop: 10 }]}>
					<MushroomIcon link="/focusMenu" text="Focus" />
					<MushroomIcon link="/planner" text="Plan" />
					<MushroomIcon link="(break)/reminder" text="Relax" />
					<MushroomIcon link="/sleep" text="Sleep" />
				</View>
			</SafeAreaView>
		</SafeAreaProvider>
	);
};

export default index;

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
			paddingLeft: 5,
			paddingRight: 5,
			paddingTop: 16
		}
	}
);