import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/Header';
import { Link, useLocalSearchParams } from 'expo-router';

type Props = {}

const focusFailed = (props: Props) => {
    const params = useLocalSearchParams();

    const hours: number = params.hours ? parseInt(params.hours as string, 10) : 0;
    const minutes: number = params.minutes ? parseInt(params.minutes as string, 10) : 0;
    const reminderToggle: boolean = params.reminderToggle === 'true';

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.background}>
                <Header />
                <View style={styles.centreCanvas}>
                    <View style={styles.titleContainer}>
                        <Text style={styles.titleText}>You hopped away..! </Text>
                        <Text style={styles.subtitleText}>Come back, I'm lonely</Text>
                    </View>

                    <View style={styles.imageContainer}>
                        <Image style={styles.image} source={require('../../assets/sadFrog.gif')} />
                    </View>

                    <View style={styles.returnFocusContainer}>
                        <Link href={{ pathname: "focusTimer", params: { hours: hours, minutes: minutes, reminderToggle: String(reminderToggle) } }} asChild>
                            <Pressable style={styles.button}>
                                <Text style={styles.stopFocusText}>Stop Focusing</Text>
                            </Pressable>
                        </Link>
                    </View>
                </View>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}

export default focusFailed

const styles = StyleSheet.create({
    background: {
        flex: 1,
        alignItems: "stretch",
        justifyContent: "space-around",
        backgroundColor: "#085b2dff"
    },
    centreCanvas: {
        flex: 1,
        backgroundColor: "#467946ff",
        alignItems: "center",
        justifyContent: "space-between"
    },
    titleContainer: {
        flex: 1,
        justifyContent: "center",
        textAlign: 'center',
        alignItems: "center",
    },
    imageContainer: {
        flex: 2
    },
    image: {
        resizeMode: "contain",
        height: "100%",
        width: 400
    },
    returnFocusContainer: {
        flex: 1,
        justifyContent: "center"
    },
    stopFocusText: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
        fontSize: 20,
        paddingHorizontal: "15%"
    },
    button: {
        borderRadius: 40,
        padding: 10,
        elevation: 2,
        backgroundColor: "#467946ff",
        borderWidth: 1,
        borderColor: "white"
    },
    titleText: {
        fontSize: 40,
        color: "white",
        fontWeight: "bold",
        justifyContent: "center",
        textAlign: 'center',
        alignItems: "center",
    },
    subtitleText: {
        fontSize: 25,
        color: "white",
        justifyContent: "center",
        textAlign: 'center',
        alignItems: "center",
    },
})