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
				<View style={styles.centreCanvas}>
					<FontAwesome5 name="shopping-cart" size={24} color="black" />
					<Ionicons name="volume-high" size={24} color="black" />
					<Ionicons name="settings-sharp" size={24} color="black" />
					<Text>Hello, world!</Text>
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
		}
	}
);