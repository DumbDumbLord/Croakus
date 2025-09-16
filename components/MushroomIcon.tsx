import { Button, StyleSheet, Text, View } from "react-native";
import React, { useState, useEffect } from "react";
import { Link } from "expo-router";

type Props = {
    text: string,
    link: string
};

const MushroomIcon = (props: Props) => {
    return (
        <View style={styles.mushroomIcon}>
            <Link style={styles.cap} href={props.link}><Text>{props.text}</Text></Link>
            <View style={styles.stalk}></View>
        </View>
    );
}

export default MushroomIcon;

const mushroomStalkColour: string = "#ece4dbff";

const styles = StyleSheet.create(
    {
        mushroomIcon: {
            flex: 1
        },
        cap: {
			borderTopLeftRadius: 32,
			borderTopRightRadius: 32,
			borderBottomLeftRadius: 10,
			borderBottomRightRadius: 10,
			borderColor: mushroomStalkColour,
			color: mushroomStalkColour,
			backgroundColor: "#EF1535",
			fontSize: 24,
			paddingBottom: 4,
			paddingTop: 12,
			marginLeft: 5,
			marginRight: 5,
			marginBottom: 0,
			textAlign: "center"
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