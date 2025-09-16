import { Button, StyleSheet, Text, View } from "react-native";
import React, { useState, useEffect } from "react";
import Ionicons from '@expo/vector-icons/Ionicons';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useAudioPlayer } from 'expo-audio';

type Props = {};

const audioSource = require('../assets/Test.mp3'); // TODO - make dynamic

const AudioPlayer = (props: Props) => {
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
            {/* <Text style={styles.text}>Hello, world!</Text> */}
            {/* <View style={styles.button}>
                <Button
                    title="Click"
                    onPress={onButtonPress}
                    accessibilityLabel="Press the button to increase the count"
                >
                </Button>
            </View> */}
            {/* <Text style={styles.text}>{count}</Text> */}
            <View style={styles.playbackOptions}>
                <Ionicons name={playPauseIcon} size={32} color="white" onPress={() => playPause(player)} />
                <AntDesign name="banckward" size={32} color="white" onPress={() => startOfSong(player)} />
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
            flex: 1, // background colour should fill the whole screen
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "darkblue"
        },
        text: {
            color: "white"
        },
        button: {
            backgroundColor: "blue"
        },
        playbackOptions: {
            backgroundColor: "blue",
            color: "white"
        }
    }
);