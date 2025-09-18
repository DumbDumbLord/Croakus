import { StyleSheet, Text, View } from "react-native";
import React, { useState, useEffect } from "react";
import { useAudioPlayer } from 'expo-audio';

import Ionicons from '@expo/vector-icons/Ionicons';
import AntDesign from '@expo/vector-icons/AntDesign';

type Props = {
    trackId: number
};

const trackResources = [
    require("../assets/Test.mp3"),
    require("../assets/The Town.mp3")
];

const AudioPlayer = (props: Props) => {
    const audioSource = trackResources[props.trackId];
    const player = useAudioPlayer(audioSource);
    const [audioDuration, setDuration] = useState(String(Math.floor(Math.round(player.currentTime)/60))+":"+String(Math.round(player.currentTime%60)));
    useEffect(() => {
        const interval = setInterval(() => {
            setDuration(String(Math.floor(Math.round(player.currentTime)/60))+":"+String(Math.round(player.currentTime%60)));
        }, 500
    );
    return () => clearInterval(interval);
    }, [])
    const [playPauseIcon, setPlayPauseIcon] = useState("play");
    const playPause = () => {
        if (player.playing) {
            player.pause();
            setPlayPauseIcon("play");
        } else {
            player.play();
            setPlayPauseIcon("pause");
        }
    }
    const startOfSong = () => {
        if (player.playing) {
            player.seekTo(0);
            player.play();
        } else {
            player.seekTo(0);
        }
        setDuration(String(Math.floor(Math.round(player.currentTime)/60))+":"+String(Math.round(player.currentTime%60)));
    }
    return (
        <View style={styles.mainView}>
            <View style={styles.playbackOptions}>
                <AntDesign name="backward" size={32} color="white" onPress={() => startOfSong()} />
                <Ionicons name={playPauseIcon} size={32} color="white" onPress={() => playPause()} />
                <AntDesign name="forward" size={32} color="white" onPress={() => player.seekTo(player.duration)} />
            </View>
            <View style={styles.durationView}>
                <View style={[styles.durationBar, styles.played, {flex: Math.round(player.currentTime)}]}></View>
                <View style={[styles.durationBar, styles.unplayed, {flex: player.duration-Math.round(player.currentTime)}]}></View>
            </View>
            <View style={styles.durationView}>
                <Text>{audioDuration}</Text>
                <View style={styles.durationView}></View>
                <Text>{String(Math.floor(Math.round(player.duration)/60))+":"+String(Math.round(player.duration%60))}</Text>
            </View>
        </View>
    );
}

export default AudioPlayer;

const styles = StyleSheet.create(
  	{
        mainView: {
            width: "50%",
            height: "10%",
            justifyContent: "flex-end"
        },
        playbackOptions: {
			height: "80%",
            opacity: 0.8,
			backgroundColor: "#467946ff",
            flexDirection: "row"
		},
        durationView: {
            flexDirection: "row",
            width: "40%"
        },
        durationBar: {
            height: 1
        },
        played: {
            backgroundColor: "black"
        },
        unplayed: {
            backgroundColor: "white"
        }
	}
);