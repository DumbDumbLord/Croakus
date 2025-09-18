import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Ionicons from '@expo/vector-icons/Ionicons';

import MushroomIcon from "../components/MushroomIcon";

type Props = {};

const topMenuIconSize: number = 36;
const bottomMenuFontSize: number = 24;

const mushroomStalkColour: string = "#ece4dbff"

const index = (props: Props) => {
	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.background}>
				<View style={styles.topMenu}>
					<FontAwesome5 style={[styles.menuIcon, styles.shopIcon]} color={mushroomStalkColour} name="shopping-cart" size={topMenuIconSize} />
					<Link href="/music">
						<Pressable style={styles.menuIcon}>
							<Ionicons color={mushroomStalkColour} name="volume-high" size={topMenuIconSize} />
						</Pressable>
					</Link>
					<Ionicons style={styles.menuIcon} color={mushroomStalkColour} name="settings-sharp" size={topMenuIconSize} />
				</View>
				<View style={styles.centreCanvas}>
					<Text>Frog avatar here!</Text>
				</View>
				<View style={[styles.bottomMenu, { paddingTop: 10 }]}>
					<MushroomIcon link="/focusMenu" text="Focus" />
					<MushroomIcon link="/focusMenu" text="Plan" />
					<MushroomIcon link="/focusMenu" text="Relax" />
					<MushroomIcon link="/focusMenu" text="Sleep" />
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