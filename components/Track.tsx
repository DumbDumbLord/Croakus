import { StyleSheet, Text, View } from "react-native";
import React, { useState, useEffect } from "react";
import { useAudioPlayer } from 'expo-audio';

import Ionicons from '@expo/vector-icons/Ionicons';
import AntDesign from '@expo/vector-icons/AntDesign';

const CurrentDurationFormatted = (props: {timeInSeconds: number}) => {
    let currentDurationSeconds = props.timeInSeconds;
    let minutes = String(Math.floor(Math.round(currentDurationSeconds)/60));
    let seconds = String(Math.floor(Math.round(currentDurationSeconds)%60));
    if (seconds.length === 1) {
        return minutes+":0"+seconds;
    } else {
        return minutes+":"+seconds;
    }
}

const mushroomStalkColour: string = "#ece4dbff";

type Props = {
    trackName: string,
    trackDurationInSeconds: number
};

const Track = (props: Props) => {
    const durationFormatted = CurrentDurationFormatted({timeInSeconds: props.trackDurationInSeconds});
    return (
        <View style={styles.mainView}>
            <Text>{props.trackName} {durationFormatted}</Text>
        </View>
    );
}

export default Track;

const styles = StyleSheet.create(
  	{
        mainView: {
            maxHeight: "20%",
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
			backgroundColor: "#085b2dff",
            borderRadius: "10%",
            paddingTop: 12,
            paddingBottom: 12,
            marginTop: "10%",
            marginLeft: "5%",
            marginRight: "5%",
            opacity: 0.8
        }
	}
);