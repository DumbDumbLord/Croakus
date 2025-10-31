import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useRef } from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/Header';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { AnimatedSprite, getFrames, type AnimatedSpriteType } from '@darrench3140/react-native-sprite-sheet'

type Props = {}

const focusFailed = (props: Props) => {
    const router = useRouter();
    const params = useLocalSearchParams();
    const animatedRef = useRef<AnimatedSpriteType>(null);

    const secondsLeft = params.seconds ? parseInt(params.seconds as string) : 0;
    const reminderToggle = params.reminderToggle === 'true';

    return (
        <SafeAreaProvider>
            <SafeAreaView edges={["top"]} style={styles.background}>
                <Header />
                <LinearGradient
                    colors={["#55A369", "#659A48"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.centreCanvas}
                >

                    {/* Title */}
                    <View style={styles.titleContainer}>
                        <Text style={styles.titleText}>You hopped away..! </Text>
                        <Text style={styles.subtitleText}>Come back, I'm lonely</Text>
                    </View>

                    {/* Frog animation */}
                    <View style={styles.imageContainer}>
                        <AnimatedSprite
                            ref={animatedRef}
                            source={require("../../assets/sprites/cryingFrog.png")}
                            spriteSheetSize={{ width: 1024, height: 1024 }}
                            size={{ width: 320, height: 320 }}
                            columnRowMapping={[1, 1]}
                            defaultAnimationName="crying"
                            animations={{
                                crying: getFrames(0, 2)
                            }}
                            inLoop={true}
                            fps={12}
                            autoPlay={true}
                        />
                    </View>

                    {/* Return button */}
                    <View style={styles.returnFocusContainer}>
                        <Pressable style={styles.button} onPress={() => {
                            router.replace({ pathname: "focusTimer", params: { seconds: secondsLeft, reminderToggle: String(reminderToggle), breaksLeft: params.breaksLeft } })
                        }}>
                            <Text style={styles.returnFocusText}>Back to Focus</Text>
                        </Pressable>
                    </View>
                </LinearGradient>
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
    returnFocusText: {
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