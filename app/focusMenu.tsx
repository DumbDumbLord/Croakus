import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import Entypo from '@expo/vector-icons/Entypo';

type Props = {};

const topMenuIconSize: number = 36;

const focusMenu = (props: Props) => {
	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.background}>
				<View style={styles.topMenu}>
					<Link style={styles.menuIcon} href="/">
                        <Entypo name="home" size={topMenuIconSize} color="black" />
                    </Link>
				</View>
				<View style={styles.centreCanvas}>
					<Text>Focus options here!</Text>
				</View>
			</SafeAreaView>
		</SafeAreaProvider>
	);
};

export default focusMenu;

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