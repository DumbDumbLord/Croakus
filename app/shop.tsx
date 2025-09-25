import React from "react";
import { StyleSheet, Text, View, Image } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import Header from "../components/Header";

type Props = {};

const topMenuIconSize: number = 36;

const settings = (props: Props) => {
	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.background}>
				<Header />
				<View style={styles.centreCanvas}>
					<Text>Frog avatar to go here</Text>
				</View>
				<View style={styles.shopCanvas}>
					<Text>Shop area to go here</Text>
				</View>
			</SafeAreaView>
		</SafeAreaProvider>
	);
};

export default settings;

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
			backgroundColor: "#BFD8BF",
			alignItems: "center"
		},
		shopCanvas: {
			flex: 1,
			backgroundColor: "#467946ff",
			alignItems: "center"
		}
	}
);