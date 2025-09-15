import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Ionicons from '@expo/vector-icons/Ionicons';

type Props = {};

const index = (props: Props) => {
	return (
		<SafeAreaProvider style={styles.background}>
			<SafeAreaView>
				<View style={styles.topMenu}>
					<FontAwesome5 style={styles.topMenuIcon} name="shopping-cart" size={24} color="black" />
					<Ionicons style={styles.topMenuIcon} name="volume-high" size={24} color="black" />
					<Ionicons style={styles.topMenuIcon} name="settings-sharp" size={24} color="black" />
				</View>
				<View style={styles.centreCanvas}>
					<Text>Frog avatar here!</Text>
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
			alignItems: "center",
            justifyContent: "center",
			backgroundColor: "#EDFFF5"
		},
		centreCanvas: {
			height: "75%",
			width: "100%",
			backgroundColor: "#C5DDC5"
		},
		topMenu: {
			flexDirection: "row"
		},
		topMenuIcon: {
			padding: 10
		}
	}
);