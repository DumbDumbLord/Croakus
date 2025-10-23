import { Pressable, StyleSheet, Text, View } from "react-native";
import React, { useState, useEffect } from "react";
import { useRouter } from "expo-router";

type Props = {
	text: string,
	link: string
};

const MushroomIcon = (props: Props) => {
	const router = useRouter();

	return (
		<View style={styles.mushroomIcon}>
			<Pressable onPress={() => router.replace(props.link)}>
				<View style={styles.cap}>
					<Text style={styles.capText}>{props.text}</Text>
				</View>
				<View style={styles.stalk}></View>
			</Pressable>
		</View>
	);
}

export default MushroomIcon;

const mushroomStalkColour: string = "#ece4dbff";

const styles = StyleSheet.create(
	{
		mushroomIcon: {
			flex: 1,
			marginLeft: "2%",
			marginRight: "2%"
		},
		cap: {
			borderTopLeftRadius: 32,
			borderTopRightRadius: 32,
			borderBottomLeftRadius: 10,
			borderBottomRightRadius: 10,
			borderColor: mushroomStalkColour,
			backgroundColor: "#EF1535",
			paddingBottom: 4,
			paddingTop: 12,
			marginLeft: 5,
			marginRight: 5,
			marginBottom: 0,
		},
		capText: {
			textAlign: "center",
			fontSize: 24,
			color: mushroomStalkColour,
		},
		stalk: {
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
			marginLeft: "15%",
			marginRight: "15%"
		}
	}
);