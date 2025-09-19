import { StyleSheet, Text, View } from "react-native";
import React, { useState, useEffect } from "react";
import { useAudioPlayer } from 'expo-audio';

import Ionicons from '@expo/vector-icons/Ionicons';
import AntDesign from '@expo/vector-icons/AntDesign';

type Props = {
    trackId: number
};

const mushroomStalkColour: string = "#ece4dbff";
const durationViewBorderRadius = 7;

const trackResources = [
    require("../assets/heavy-rain-1.mp3"),
    require("../assets/thunder-1.mp3"),
    require("../assets/gymnopedie-no-1-erik-satie.mp3")
];

const nextTracks = []; // TODO: allow queuing of other songs, for now should always be empty
let shouldBePlaying = false;

const Player = (props: Props) => {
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
    let player = useAudioPlayer(trackResources[props.trackId]);
    useEffect( // when a new track is selected (detected a change in trackId passed to props)
        () => {
            console.log(player);
            console.log(props.trackId);
            console.log("Changing selected track in useEffect");
            startOfSong();
            if (shouldBePlaying) {
                setPlayPauseIcon("pause");
                player.play();
            }
    },  [props.trackId]);
    const [audioDuration, setDuration] = useState(CurrentDurationFormatted({timeInSeconds: player.currentTime}));
    const [playedBar, setPlayedBar] = useState([0,1]);
    useEffect(
        () => {
            const intervalId = setInterval(() => {
                try {
                    setDuration(CurrentDurationFormatted({timeInSeconds: player.currentTime}));
                    setPlayedBar([Math.round(player.currentTime), player.duration-Math.round(player.currentTime)]);
                } catch {
                    console.log(player);
                }
            }, 500)
        return () => clearInterval(intervalId);
    }, [player.currentTime]);
    const [playPauseIcon, setPlayPauseIcon] = useState("play");
    const playPause = () => {
        if (player.playing) {
            player.pause();
            setPlayPauseIcon("play");
            console.log("Pausing track");
            shouldBePlaying = false;
        } else {
            shouldBePlaying = true;
            if (nextTracks.length === 0 && Math.floor(player.currentTime) === Math.floor(player.duration)) {
                console.log("Can't press play at the end of a track with no queued tracks; replay from start.");
                startOfSong();
            }
            console.log("Playing track");
            player.play();
            setPlayPauseIcon("pause");
        }
    }
    const startOfSong = () => {
        setDuration("0:00");
        if (player.playing) {
            player.seekTo(0);
            player.play();
        } else {
            player.seekTo(0);
        }
    }
    const advanceForward = () => {
        console.log("Advancing");
        if (nextTracks.length === 0) {
            player.seekTo(player.duration);
            player.pause();
            setPlayPauseIcon("play");
            console.log("No other tracks to play, skipping to end and pausing");
        } else {
            if (player.playing) {
                // player = useAudioPlayer(trackResources[props.trackId]); // TODO: set to next track
                player.seekTo(0);
                player.play();
                setPlayPauseIcon("pause");
                console.log("Another track to play, go to next and then play");
            } else {
                // player = useAudioPlayer(trackResources[props.trackId]); // TODO: set to next track
                player.seekTo(0);
                player.pause();
                setPlayPauseIcon("play");
                console.log("Another track to play, go to next and then stay paused as currently paused");
            }
        }
        setDuration(CurrentDurationFormatted({timeInSeconds: player.currentTime}));
    }
    return (
        <View style={styles.mainView}>
            <View style={styles.playbackOptions}>
                <AntDesign name="backward" size={48} color="white" onPress={() => startOfSong()} />
                <Ionicons name={playPauseIcon} size={48} color="white" onPress={() => playPause()} />
                <AntDesign name="forward" size={48} color="white" onPress={() => advanceForward()} />
            </View>
            <View style={styles.durationView}>
                <View style={[styles.durationBar, styles.played, {flex: playedBar[0]}]}></View>
                <View style={[styles.durationBar, styles.unplayed, {flex: playedBar[1]}]}></View>
            </View>
            <View style={styles.durationView}>
                <Text style={styles.currentTime}>{audioDuration}</Text>
                <Text style={styles.duration}>{CurrentDurationFormatted({timeInSeconds: player.duration})}</Text>
            </View>
        </View>
    );
}

export default Player;

const styles = StyleSheet.create(
  	{
        mainView: {
            justifyContent: "flex-end",
            alignItems: "center",
			backgroundColor: "#085b2dff",
            borderRadius: "10%",
            paddingTop: 12,
            paddingBottom: 12,
            marginBottom: "5%",
            marginLeft: "5%",
            marginRight: "5%",
            marginTop: "auto",
            opacity: 0.7
        },
        playbackOptions: {
            flexDirection: "row",
            marginLeft: "20%",
            marginRight: "20%"
		},
        durationView: {
            flexDirection: "row",
            width: "60%",
            marginBottom: 2
        },
        durationBar: {
            height: 5,
            marginBottom: 3,
            marginTop: 7
        },
        played: {
            backgroundColor: "black",
            borderTopLeftRadius: durationViewBorderRadius,
            borderBottomLeftRadius: durationViewBorderRadius
        },
        unplayed: {
            backgroundColor: mushroomStalkColour,
            borderTopRightRadius: durationViewBorderRadius,
            borderBottomRightRadius: durationViewBorderRadius
        },
        currentTime: {
            marginRight: "auto",
            color: mushroomStalkColour
        },
        duration: {
            marginLeft: "auto",
            color: mushroomStalkColour
        }
	}
);