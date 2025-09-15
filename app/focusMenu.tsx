import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import Entypo from '@expo/vector-icons/Entypo';

type Props = {};

const index = (props: Props) => {
	return (
		<SafeAreaProvider style={styles.background}>
			<SafeAreaView>
				<View style={styles.topMenu}>
					<Link href="/">
                        <Entypo style={styles.topMenuIcon} name="home" size={24} color="black" />
                    </Link>
				</View>
				<View style={styles.centreCanvas}>
					<Text>Focus options here!</Text>
				</View>
				<View style={styles.bottomMenu}>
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
		},
		bottomMenu: {
			flexDirection: "row"
		}
	}
);