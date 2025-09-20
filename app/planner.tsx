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
				<Text>Moved to (planner)/index.tsx</Text>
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
			flex: 1,
			backgroundColor: "#467946ff",
			alignItems: "center"
		}
	}
);