import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Ionicons from '@expo/vector-icons/Ionicons';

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
					<Ionicons style={styles.menuIcon} color={mushroomStalkColour} name="volume-high" size={topMenuIconSize} />
					<Ionicons style={styles.menuIcon} color={mushroomStalkColour} name="settings-sharp" size={topMenuIconSize} />
				</View>
				<View style={styles.centreCanvas}>
					<Text>Frog avatar here!</Text>
				</View>
				<View style={[styles.bottomMenu, {paddingTop: 10}]}>
					<Link style={styles.bottomMenuIcon} href="/focusMenu">Focus</Link>
					<Link style={styles.bottomMenuIcon} href="/focusMenu">Plan</Link>
					<Link style={styles.bottomMenuIcon} href="/focusMenu">Relax</Link>
					<Link style={styles.bottomMenuIcon} href="/focusMenu">Sleep</Link>
				</View>
				<View style={styles.bottomMenu}>
					<View style={styles.bottomMenuStalk}></View>
					<View style={styles.bottomMenuStalk}></View>
					<View style={styles.bottomMenuStalk}></View>
					<View style={styles.bottomMenuStalk}></View>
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
		},
		bottomMenuIcon: {
			borderTopLeftRadius: 32,
			borderTopRightRadius: 32,
			borderBottomLeftRadius: 10,
			borderBottomRightRadius: 10,
			borderColor: mushroomStalkColour,
			color: mushroomStalkColour,
			backgroundColor: "#EF1535",
			fontSize: bottomMenuFontSize,
			paddingBottom: 4,
			paddingTop: 12,
			marginLeft: 5,
			marginRight: 5,
			marginBottom: 0,
			flex: 1,
			textAlign: "center"
		},
		bottomMenuStalk: {
			borderTopLeftRadius: 0,
			borderTopRightRadius: 0,
			borderBottomLeftRadius: 10,
			borderBottomRightRadius: 10,
			borderColor: mushroomStalkColour,
			color: mushroomStalkColour,
			backgroundColor: mushroomStalkColour,
			paddingBottom: 4,
			marginTop: 0,
			paddingTop: 20,
			flex: 1,
			marginLeft: "5%",
			marginRight: "5%"
		}
	}
);