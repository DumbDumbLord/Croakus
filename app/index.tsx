import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Ionicons from '@expo/vector-icons/Ionicons';

type Props = {};

const topMenuIconSize: number = 36;

const index = (props: Props) => {
	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.background}>
				<View style={styles.topMenu}>
					<FontAwesome5 style={[styles.menuIcon, styles.shopIcon]} name="shopping-cart" size={topMenuIconSize} />
					<Ionicons style={styles.menuIcon} name="volume-high" size={topMenuIconSize} />
					<Ionicons style={styles.menuIcon} name="settings-sharp" size={topMenuIconSize} />
				</View>
				<View style={styles.centreCanvas}>
					<Text>Frog avatar here!</Text>
				</View>
				<View style={styles.bottomMenu}>
					<Link style={styles.bottomMenuIcon} href="/focusMenu">Focus</Link>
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
			backgroundColor: "#EDFFF5"
		},
		centreCanvas: {
			height: "80%",
			backgroundColor: "#C5DDC5",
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
			padding: 10,
			flexDirection: "row"
		},
		bottomMenuIcon: {
			borderRadius: "2px",
			borderColor: "black",
			backgroundColor: "white"
		}
	}
);