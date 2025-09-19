import { StyleSheet, Text, Pressable } from "react-native";
import React, { useState } from "react";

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
    trackId: number,
    trackName: string,
    trackPath: string,
    trackDurationInSeconds: number,
    updateCurrentTrackId: Function
};

const Track = (props: Props) => {
    const durationFormatted = CurrentDurationFormatted({timeInSeconds: props.trackDurationInSeconds});
    const [id, setId] = useState(0);
    function setCurrentTrack() {
        setId(props.trackId);
        props.updateCurrentTrackId(id);
    }
    return (
        <Pressable style={styles.mainView} onPress={setCurrentTrack}>
            <Text style={[styles.trackName, {marginRight: "auto"}]}>{props.trackName}</Text>
            <Text style={[styles.trackName, {marginLeft: "auto"}]}>{durationFormatted}</Text>
        </Pressable>
    );
}

export default Track;

const styles = StyleSheet.create(
  	{
        mainView: {
            maxHeight: "20%",
            minWidth: "100%",
            flex: 1,
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
			backgroundColor: "#085b2dff",
            borderRadius: "5%",
            paddingTop: 12,
            paddingBottom: 12,
            marginTop: "5%",
            marginLeft: "5%",
            marginRight: "5%",
            opacity: 0.85
        },
        trackName: {
            color: mushroomStalkColour,
            paddingLeft: 12,
            paddingRight: 16,
            fontSize: 20,
            fontWeight: "bold"
        }
	}
);