import React from "react";
import { StyleSheet, Text, View, Image } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import Header from "../components/Header";

type Props = {};

const topMenuIconSize: number = 36;

const planner = (props: Props) => {
	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.background}>
				<Header />
				<View style={styles.centreCanvas}>
					<Text>Calendar here!</Text>
					<Text>Task by task planner here!</Text>
					<Image style={{height: "50%", width: "50%"}} source={require("../assets/under-construction.png")} />
				</View>
			</SafeAreaView>
		</SafeAreaProvider>
	);
};

export default planner;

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
		}
	}
);