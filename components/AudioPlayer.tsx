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
    const [audioDuration, setDuration] = useState(player.currentTime);
    useEffect(() => {
        const interval = setInterval(() => {
        setDuration(Math.round(player.currentTime));
    }, 500);
    return () => clearInterval(interval);
    }, [])
    const [playPauseIcon, setPlayPauseIcon] = useState("play");
    const playPause = (props: Props) => {
        if (player.playing) {
            player.pause();
            setPlayPauseIcon("play");
        } else {
            player.play();
            setPlayPauseIcon("pause");
        }
    }
    const startOfSong = (props: Props) => {
        if (player.playing) {
            player.seekTo(0);
            player.play();
        } else {
            player.seekTo(0);
        }
        setDuration(Math.round(player.currentTime));
    }
    return (
        <View style={styles.background}>
            <View style={styles.playbackOptions}>
                <Ionicons name={playPauseIcon} size={32} color="white" onPress={() => playPause(player)} />
                <AntDesign name="backward" size={32} color="white" onPress={() => startOfSong(player)} />
                <AntDesign name="forward" size={32} color="white" onPress={() => player.seekTo(player.duration)} />
                <Text>{audioDuration}</Text>
                <Text>{Math.round(player.duration)}</Text>
            </View>
        </View>
    );
}

export default AudioPlayer;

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
        playbackOptions: {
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
		}
	}
);