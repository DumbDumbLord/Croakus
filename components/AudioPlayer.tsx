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
        setDuration(Math.round(player.currentTime));
    }
    return (
        <View style={styles.playbackOptions}>
            <AntDesign name="backward" size={32} color="white" onPress={() => startOfSong()} />
            <Ionicons name={playPauseIcon} size={32} color="white" onPress={() => playPause()} />
            <AntDesign name="forward" size={32} color="white" onPress={() => player.seekTo(player.duration)} />
            <Text>{audioDuration}</Text>
            <Text>{Math.round(player.duration)}</Text>
        </View>
    );
}

export default AudioPlayer;

const styles = StyleSheet.create(
  	{
        playbackOptions: {
			height: "80%",
            opacity: 0.8,
			backgroundColor: "#467946ff",
            flexDirection: "row"
		}
	}
);