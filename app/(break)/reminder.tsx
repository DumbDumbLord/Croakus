import React, { useEffect, useRef, useState } from "react";
import { FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../components/Header";
import ItemCard from "../../components/ItemCard";

import Ionicons from "@expo/vector-icons/Ionicons";
import { Link, useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import { AnimatedSprite, AnimatedSpriteType, getFrames } from "@darrench3140/react-native-sprite-sheet";
import useCountdown from "../../components/CountdownTimer";
import * as Location from "expo-location";
import { formatTime } from "../../utils/timer";

const cardIconSize = 20;
const cardIconColour = "#3E893E";
const WALK = "WALK";
const MUSIC = "MUSIC";
const CAFE = "CAFE";
const breakOptions = [
    {
        text: "Need some air? Go for a walk!",
        type: WALK,
    },
    {
        text: "Listen to calming sounds for a quick mood boost",
        type: MUSIC,
    },
    {
        text: "Nearby Cafe recommendations",
        type: CAFE,
    },
];

type Place = {
    name: string;
    distance: number;
    description: string;
    url: string;
}

const ReminderPage = () => {
    const router = useRouter();
    const animatedRef = useRef<AnimatedSpriteType>(null);
    const [isShowParks, setIsShowParks] = useState(false);
    const [isShowCafe, setIsShowCafe] = useState(false);
    const [places, setPlaces] = useState<Place[]>([]);
    const [permission, setPermission] = useState<
        "granted" | "denied" | "undetermined"
    >("undetermined");
    const [error, setError] = useState<string | null>(null);
    const [loc, setLoc] = useState<Location.LocationObject | null>(null);
    const [address, setAddress] = useState<string | null>(null);
    const watchRef = useRef<Location.LocationSubscription | null>(null);

    const params = useLocalSearchParams();

    const initialSeconds: number = params.seconds ? parseInt(params.seconds as string) : 10;
    const source: string = (params.source ?? "/") as string;
    const focusSecondsLeft: number = params.secondsLeft ? parseInt(params.secondsLeft as string) : 0;
    const reminderToggle = params.reminderToggle === 'true';

    const secondsLeft = useCountdown(initialSeconds);

    useEffect(() => {
        if (secondsLeft === 0) {
            router.push({
                pathname: source,
                params: {
                    seconds: focusSecondsLeft, 
                    reminderToggle: String(reminderToggle) 
                }
            });
        return;
        }
    }, [secondsLeft]);

    const requestAndGet = async () => {
        setError(null);
        const { status } = await Location.requestForegroundPermissionsAsync();
        setPermission(status);
        if (status !== "granted") {
        setError("Permission to access location was denied");
        return;
        }
        const current = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
        });
        setLoc(current);
        try {
        const parts = await Location.reverseGeocodeAsync({
            latitude: current.coords.latitude,
            longitude: current.coords.longitude,
        });
        if (parts && parts[0]) {
            const p = parts[0];
            const line = [p.name, p.city, p.region, p.country]
            .filter(Boolean)
            .join(", ");
            setAddress(line || null);
        }
        } catch {}
    };

    const renderCards = () => {
        if (!isShowParks && !isShowCafe) {
            return <View style={styles.cardContainer}>
                <Text style={styles.cardTitle}>Need break ideas?</Text>
                <FlatList
                    data={breakOptions}
                    contentContainerStyle={{ paddingVertical: 8 }}
                    renderItem={({ item }) => (
                        <ItemCard>
                            <Pressable onPress={() => {
                                if (item.type === WALK) {
                                    setIsShowParks(true);
                                    return;
                                }
                                if (item.type === MUSIC) {
                                    router.push({
                                        pathname: "/music",
                                    })
                                    return
                                } 
                                if (item.type === CAFE) {
                                    setIsShowCafe(true);
                                    return;
                                }
                            }}>
                                <View style={styles.itemCard}>
                                    <Ionicons name="leaf" style={styles.cardIcon} size={cardIconSize} color={cardIconColour} />
                                    <Text style={styles.cardText}>{item.text}</Text>
                                </View>
                            </Pressable>
                        </ItemCard>
                    )}
                />
                {/* <ItemCard>
                    <View style={styles.itemCard}>
                        <Ionicons name="leaf" style={styles.cardIcon} size={cardIconSize} color={cardIconColour} />
                        <Text style={styles.cardText}>Need some air? Go for a walk!</Text>
                    </View>
                </ItemCard>
                <ItemCard>
                    <Link href="../music">
                        <View style={styles.itemCard}>
                            <Ionicons name="musical-notes" style={styles.cardIcon} size={cardIconSize} color={cardIconColour} />
                            <Text style={styles.cardText}>Listen to calming sounds for a quick mood boost</Text>
                        </View>
                    </Link>
                </ItemCard>
                <ItemCard>
                    <View style={styles.itemCard}>
                        <Ionicons name="cafe" style={styles.cardIcon} size={cardIconSize} color={cardIconColour} />
                        <Text style={styles.cardText}>Nearby Cafe recommendations</Text>
                    </View>
                </ItemCard> */}
            </View>
        }

        if (isShowParks || isShowCafe) {
            return <View style={styles.cardContainer}>
                <Text style={styles.cardTitle}>{isShowParks ? "Walk Recommendations" : "Cafe Recommendations"}</Text>
                <FlatList
                    data={places}
                    contentContainerStyle={{ paddingVertical: 8 }}
                    renderItem={({ item }) => (
                        <ItemCard>
                            <View style={styles.itemCard}>
                                <Ionicons name="leaf" style={styles.cardIcon} size={cardIconSize} color={cardIconColour} />
                                <Text style={styles.cardText}>{item.description}</Text>
                            </View>
                        </ItemCard>
                    )}
                />
                {/* <ItemCard>
                    <View style={styles.itemCard}>
                        <Ionicons name="leaf" style={styles.cardIcon} size={cardIconSize} color={cardIconColour} />
                        <Text style={styles.cardText}>Need some air? Go for a walk!</Text>
                    </View>
                </ItemCard>
                <ItemCard>
                    <Link href="../music">
                        <View style={styles.itemCard}>
                            <Ionicons name="musical-notes" style={styles.cardIcon} size={cardIconSize} color={cardIconColour} />
                            <Text style={styles.cardText}>Listen to calming sounds for a quick mood boost</Text>
                        </View>
                    </Link>
                </ItemCard>
                <ItemCard>
                    <View style={styles.itemCard}>
                        <Ionicons name="cafe" style={styles.cardIcon} size={cardIconSize} color={cardIconColour} />
                        <Text style={styles.cardText}>Nearby Cafe recommendations</Text>
                    </View>
                </ItemCard> */}
            </View>
        }

        return <></>;
    }

    return (
        <SafeAreaView style={styles.background}>
            <Header />
            <View style={styles.centreCanvas}>
                <View style={styles.titleContainer}>
                    <Text style={styles.title}>Croak croak!</Text>
                    <Text style={styles.subtitle}>Time to stretch those legs</Text>
                    <View>
                        <Text style={styles.countdownDigits}>{formatTime(secondsLeft)}</Text>
                    </View>
                </View>
                {!isShowParks && !isShowCafe && (
                    <View style={styles.imageContainer}>
                        <AnimatedSprite
                            ref={animatedRef}
                            source={require("../../assets/sprites/strechingFrog.png")}
                            spriteSheetSize={{ width: 1024, height: 1024 }}
                            size={{ width: 350, height: 350 }}
                            // offset={offset}
                            columnRowMapping={[2, 2]}
                            // frameSize={{ width: 128, height: 128 }}
                            defaultAnimationName="dancing"
                            animations={{
                                dancing: getFrames(0, 3)
                            }}
                            inLoop={true}
                            fps={4}
                            autoPlay={true}
                        />
                    </View>
                )}
                {renderCards()}
                <View>
                    {(isShowParks || isShowCafe) && <Pressable style={styles.button} onPress={() => {
                        setIsShowParks(false);
                        setIsShowCafe(false);
                        setPlaces([]);
                    }}>
                        <Text style={styles.buttonPrimary}>Back to Focus</Text>
                    </Pressable>}
                    <Pressable style={styles.button} onPress={() => {
                        router.push({
                            pathname: "focusMenu",
                        });
                    }}>
                        <Text style={styles.buttonPrimary}>Back to Focus</Text>
                    </Pressable>
                </View>
            </View>
        </SafeAreaView>
    );
}

export default ReminderPage;

const styles = StyleSheet.create({
    background: {
        flex: 1,
        alignItems: "stretch",
        justifyContent: "center",
        backgroundColor: "#467946ff"
    },
    centreCanvas: {
        flex: 2,
        backgroundColor: "#467946ff",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 10,
        paddingHorizontal: 6,

    },
    titleContainer: {
        alignItems: "center",
        textAlign: "center",
    },
    title: {
        color: "white",
        fontSize: 36,
        fontWeight: 800,
    },
    subtitle: {
        color: "white",
        fontSize: 20,
        fontStyle: "italic",
        fontWeight: 300,
        letterSpacing: 2,
    },
    countdownDigits: {
        fontSize: 60,
        color: "white",
        fontWeight: "bold",
        justifyContent: "center",
        textAlign: 'center',
        alignItems: "center",
    },
    imageContainer: {
        
    },
    buttonPrimary: {
        color: "white",
        borderColor: "white",
        borderWidth: 1,
        paddingVertical: 15,
        paddingHorizontal: 30,
        borderRadius: 30,
        alignItems: "center",
        fontSize: 16,
    },
    cardContainer: {
        paddingHorizontal: 30,
        alignItems: "center",
    },
    cardTitle: {
        fontSize: 16,
        color: "white",
        marginBottom: 4,
    },
    itemCard: {
        flexDirection: "row",
        alignItems: "center"
    },
    cardIcon: {
        // marginRight: 8,
    },
    cardText: {
        color: "#3E893E",
        fontSize: 14,
        marginLeft: 10,
    },
    button : {
        marginBottom: 8,
    },
});