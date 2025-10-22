import React, { useEffect, useRef, useState } from "react";
import { FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import MapViewDirections from 'react-native-maps-directions';
import Header from "../../components/Header";
import ItemCard from "../../components/ItemCard";

import Ionicons from "@expo/vector-icons/Ionicons";
import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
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
        text: "Calming sounds for a mood boost",
        type: MUSIC,
    },
    {
        text: "Nearby Cafe recommendations",
        type: CAFE,
    },
];
const GOOGLE_MAPS_API_KEY = "AIzaSyAWaI26uVLZbUj5KK8XIq5f22tfnW4ew9M";

const PLACES = [
    {
        "business_status": "OPERATIONAL",
        "distance": 1.969667941617901,
        "geometry": {
            "location": [Object
            ],
            "viewport": [Object
            ]
        },
        "icon": "https://maps.gstatic.com/mapfiles/place_api/icons/v1/png_71/park-71.png",
        "icon_background_color": "#4DB546",
        "icon_mask_base_uri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/tree_pinlet",
        "name": "Lafayette Park",
        "opening_hours": {
            "open_now": false
        },
        "photos": [
            [Object
            ]
        ],
        "place_id": "ChIJC3O0GsGAhYAR4JK4ut4xPsM",
        "plus_code": {
            "compound_code": "QHRC+MX Pacific Heights, San Francisco, CA, USA",
            "global_code": "849VQHRC+MX"
        },
        "rating": 4.7,
        "reference": "ChIJC3O0GsGAhYAR4JK4ut4xPsM",
        "scope": "GOOGLE",
        "types": [
            "tourist_attraction",
            "park",
            "point_of_interest",
            "establishment"
        ],
        "user_ratings_total": 2651,
        "vicinity": "Gough St &, Washington Street, San Francisco"
    },
    {
        "business_status": "OPERATIONAL",
        "distance": 1.6951180654152422,
        "geometry": {
            "location": [Object
            ],
            "viewport": [Object
            ]
        },
        "icon": "https://maps.gstatic.com/mapfiles/place_api/icons/v1/png_71/park-71.png",
        "icon_background_color": "#4DB546",
        "icon_mask_base_uri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/tree_pinlet",
        "name": "Washington Square",
        "opening_hours": {
            "open_now": false
        },
        "photos": [
            [Object
            ]
        ],
        "place_id": "ChIJoYiOqfGAhYAR8J-KiogVyCQ",
        "plus_code": {
            "compound_code": "RH2Q+8W North Beach, San Francisco, CA, USA",
            "global_code": "849VRH2Q+8W"
        },
        "rating": 4.5,
        "reference": "ChIJoYiOqfGAhYAR8J-KiogVyCQ",
        "scope": "GOOGLE",
        "types": [
            "tourist_attraction",
            "park",
            "point_of_interest",
            "establishment"
        ],
        "user_ratings_total": 5236,
        "vicinity": "Filbert St & Stockton Street, San Francisco"
    },
    {
        "business_status": "CLOSED_TEMPORARILY",
        "distance": 1.2185027632357819,
        "geometry": {
            "location": [Object
            ],
            "viewport": [Object
            ]
        },
        "icon": "https://maps.gstatic.com/mapfiles/place_api/icons/v1/png_71/park-71.png",
        "icon_background_color": "#4DB546",
        "icon_mask_base_uri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/tree_pinlet",
        "name": "Fountain Leasing LLC",
        "permanently_closed": true,
        "place_id": "ChIJb3G2aGGAhYARvBKG2yaPqd4",
        "plus_code": {
            "compound_code": "QJV3+M3 Financial District, San Francisco, CA, USA",
            "global_code": "849VQJV3+M3"
        },
        "reference": "ChIJb3G2aGGAhYARvBKG2yaPqd4",
        "scope": "GOOGLE",
        "types": [
            "park",
            "point_of_interest",
            "establishment"
        ],
        "vicinity": "50 California Street, San Francisco"
    },
];

type Place = {
    place_id: string;
    name: string;
    distance: number;
    vicinity?: string;
    rating?: number;
    user_ratings_total?: number;
    geometry: {
        location: {
            lat: number;
            lng: number;
        };
    };
}

const ReminderPage = () => {
    const router = useRouter();
    const animatedRef = useRef<AnimatedSpriteType>(null);
    const [isShowParks, setIsShowParks] = useState(false);
    const [isShowCafe, setIsShowCafe] = useState(false);
    const [places, setPlaces] = useState<Place[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [showMap, setShowMap] = useState(false);
    const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
    const [userLocation, setUserLocation] = useState<{latitude: number, longitude: number} | null>(null);
    const [permission, setPermission] = useState<
        "granted" | "denied" | "undetermined"
    >("undetermined");
    const [error, setError] = useState<string | null>(null);
    const [loc, setLoc] = useState<Location.LocationObject | null>(null);
    const [address, setAddress] = useState<string | null>(null);
    const watchRef = useRef<Location.LocationSubscription | null>(null);
    const lastFetchedLocationRef = useRef<{latitude: number, longitude: number, type: string} | null>(null);

    const params = useLocalSearchParams();

    const initialSeconds: number = params.seconds ? parseInt(params.seconds as string) : 900;
    const source: string = (params.source ?? "/") as string;
    const focusSecondsLeft: number = params.secondsLeft ? parseInt(params.secondsLeft as string) : 0;
    const reminderToggle = params.reminderToggle === 'true';

    const secondsLeft = useCountdown(initialSeconds);

    useEffect(() => {
        if (secondsLeft === 0) {
            router.replace({
                pathname: source,
                params: {
                    seconds: focusSecondsLeft,
                    reminderToggle: String(reminderToggle)
                }
            });
        }
    }, [secondsLeft, router, source, focusSecondsLeft, reminderToggle]);

    useEffect(() => {     
        if (isShowParks || isShowCafe) {
            requestAndGetLocation();
        }   
        // setPlaces(PLACES);
    }, [isShowParks, isShowCafe]);

    const requestAndGetLocation = async () => {
        setError(null);
        setIsLoading(true);
        try {
            const { status } = await Location.requestForegroundPermissionsAsync();
            setPermission(status);
            console.log("permission: ", status);
            if (status !== "granted") {
                setError("Permission to access location was denied");
                setIsLoading(false);
                return;
            }
            console.log("1111", status)
            const current = await Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.Balanced,
            });
            console.log("2222", current)

            const currentType = isShowParks ? 'park' : 'cafe';

            // Check if we already fetched for this location and type
            if (lastFetchedLocationRef.current) {
                const isSameLocation =
                    Math.abs(lastFetchedLocationRef.current.latitude - current.coords.latitude) < 0.001 &&
                    Math.abs(lastFetchedLocationRef.current.longitude - current.coords.longitude) < 0.001;
                const isSameType = lastFetchedLocationRef.current.type === currentType;

                if (isSameLocation && isSameType) {
                    console.log("Same location and type, skipping fetch");
                    setIsLoading(false);
                    return;
                }
            }

            setUserLocation({
                latitude: current.coords.latitude,
                longitude: current.coords.longitude,
            });

            lastFetchedLocationRef.current = {
                latitude: current.coords.latitude,
                longitude: current.coords.longitude,
                type: currentType,
            };

            await fetchNearbyParks({
                latitude: current.coords.latitude,
                longitude: current.coords.longitude,
            });
        } catch (error) {
            console.error("Error getting location:", error);
            setError("Failed to get location");
        } finally {
            setIsLoading(false);
        }
    }

    const fetchNearbyParks = async ({ latitude, longitude }: { latitude: number; longitude: number }) => {
        const radius = 5000; // 5 kilometers
        const type = isShowParks ? 'park' : 'cafe';
        const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${latitude},${longitude}&radius=${radius}&type=${type}&key=${GOOGLE_MAPS_API_KEY}`;
        console.log("3333")
        try {
            const response = await fetch(url);
            console.log("response: ", response);

            const text = await response.text();
            console.log("response text: ", text);

            const json = JSON.parse(text);
            console.log("5555")
            if (json.results) {
                const parksWithDistance = json.results
                    .map((park: any) => {
                        const parkLocation = {
                            latitude: park.geometry.location.lat,
                            longitude: park.geometry.location.lng,
                        };
                        const distance = haversineDistance({ latitude, longitude }, parkLocation);
                        return { ...park, distance };
                    })
                    .sort((a: any, b: any) => a.distance - b.distance)
                    .slice(0, 3);
                setPlaces(parksWithDistance);
                console.log(parksWithDistance);
            } else {
                setError(json.error_message || json.status || 'No parks found or API error.');
            }
        } catch (err) {
            setError('Failed to fetch parks. Check network connection or CORS proxy.');
            console.error(err);
        } finally {
        }
    }

    const haversineDistance = (coords1: { latitude: number; longitude: number }, coords2: { latitude: number; longitude: number }) => {
        const toRad = (x: number) => (x * Math.PI) / 180;
        const R = 6371; // Earth radius in km

        const dLat = toRad(coords2.latitude - coords1.latitude);
        const dLon = toRad(coords2.longitude - coords1.longitude);
        const lat1 = toRad(coords1.latitude);
        const lat2 = toRad(coords2.latitude);

        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const d = R * c;
        return d;
    };

    const openDirections = (place: Place) => {
        console.log("Opening directions for:", place);
        setSelectedPlace(place);
        setShowMap(true);
    };

    const renderCards = () => {
        // Show native map if directions are open
        // console.log(showMap, selectedPlace, userLocation)
        if (showMap && selectedPlace && userLocation) {
            const placeLocation = {
                latitude: selectedPlace.geometry.location.lat,
                longitude: selectedPlace.geometry.location.lng,
            };

            return (
                <View style={styles.mapContainer}>
                    <View style={styles.mapHeader}>
                        <Pressable
                            style={styles.backButton}
                            onPress={() => {
                                setShowMap(false);
                                setSelectedPlace(null);
                            }}
                        >
                            <Ionicons name="arrow-back" size={24} color="#3E893E" />
                            <Text style={styles.backButtonText}>Back</Text>
                        </Pressable>
                        <Text style={styles.placeName}>{selectedPlace.name}</Text>
                        <Text style={styles.placeDistance}>
                            {Number(selectedPlace.distance).toFixed(2)} km
                        </Text>
                    </View>
                    <MapView
                        provider={PROVIDER_GOOGLE}
                        style={styles.map}
                        initialRegion={{
                            latitude: (userLocation.latitude + placeLocation.latitude) / 2,
                            longitude: (userLocation.longitude + placeLocation.longitude) / 2,
                            latitudeDelta: Math.abs(userLocation.latitude - placeLocation.latitude) * 2.5,
                            longitudeDelta: Math.abs(userLocation.longitude - placeLocation.longitude) * 2.5,
                        }}
                    >
                        <Marker
                            coordinate={userLocation}
                            title="Your Location"
                            pinColor="blue"
                        />
                        <Marker
                            coordinate={placeLocation}
                            title={selectedPlace.name}
                            description={selectedPlace.vicinity}
                        />
                        <MapViewDirections
                            origin={userLocation}
                            destination={placeLocation}
                            apikey={GOOGLE_MAPS_API_KEY}
                            strokeWidth={4}
                            strokeColor="#3E893E"
                            mode="WALKING"
                            optimizeWaypoints={true}
                            onError={(errorMessage) => {
                                console.error('Directions error:', errorMessage);
                            }}
                        />
                    </MapView>
                </View>
            );
        }

        if (!isShowParks && !isShowCafe) {
            const getItemIcon = (itemType: string): "leaf" | "musical-notes" | "cafe" => {
                if (itemType === WALK) {
                    return "leaf";
                }
                if (itemType === MUSIC) {
                    return "musical-notes";
                }
                if (itemType === CAFE) {
                    return "cafe";
                }
                return "leaf"; // default fallback
            }

            return (
                <View style={[styles.cardContainer, styles.cardContainerCenter]}>
                    <Text style={styles.cardTitle}>Need break ideas?</Text>
                    {breakOptions.map((item) => (
                        <ItemCard key={item.type}>
                            <Pressable onPress={() => {
                                if (item.type === WALK) {
                                    setIsShowParks(true);
                                    return;
                                }
                                if (item.type === MUSIC) {
                                    router.replace({
                                        pathname: "/music",
                                        params: {
                                            seconds: secondsLeft,
                                            source: source,
                                            secondsLeft: focusSecondsLeft,
                                            reminderToggle: String(reminderToggle)
                                        }
                                    })
                                    return
                                }
                                if (item.type === CAFE) {
                                    setIsShowCafe(true);
                                    return;
                                }
                            }}>
                                <View style={styles.itemCard}>
                                    <Ionicons name={getItemIcon(item.type)} style={styles.cardIcon} size={cardIconSize} color={cardIconColour} />
                                    <Text style={styles.cardText}>{item.text}</Text>
                                </View>
                            </Pressable>
                        </ItemCard>
                    ))}
                </View>
            )
        }

        if (isShowParks || isShowCafe) {
            return <View style={styles.cardContainer}>
                <Text style={styles.cardTitle}>{isShowParks ? "Walk Recommendations" : "Cafe Recommendations"}</Text>
                {isLoading ? (
                    // Loading skeleton
                    <>
                        {[1, 2, 3].map((i) => (
                            <ItemCard key={`skeleton-${i}`}>
                                <View style={styles.itemCardPlace}>
                                    <View style={[styles.skeleton, styles.skeletonTitle, styles.cardTextMargin]} />
                                    <View style={[styles.skeleton, styles.skeletonText, styles.cardTextMargin]} />
                                    <View style={[styles.skeleton, styles.skeletonText, styles.cardTextMargin]} />
                                    <View style={[styles.skeleton, styles.skeletonButton]} />
                                </View>
                            </ItemCard>
                        ))}
                    </>
                ) : (
                    places.map((item, index) => (
                        <ItemCard key={item.place_id || index}>
                            <View style={styles.itemCardPlace}>
                                <Text style={[styles.cardSubtitle, styles.cardTextMargin]}>{`${item.name} (${Number(item.distance).toFixed(2)} km)`}</Text>
                                <Text style={[styles.cardTextPlace, styles.cardTextMargin]}>
                                    <Ionicons name="star" style={styles.star}/>
                                    {item.rating ? `${item.rating} (${item.user_ratings_total})` : "-"}
                                </Text>
                                <Text style={[styles.cardTextPlace, styles.cardTextMargin]}>{item?.vicinity ?? ""}</Text>
                                <Pressable onPress={() => openDirections(item)}>
                                    <Text style={styles.direction}>View on Map</Text>
                                </Pressable>
                            </View>
                        </ItemCard>
                    ))
                )}
            </View>
        }

        return <></>;
    }

    return (
        <SafeAreaView style={styles.background}>
            {source !== "/focusTimer" && source === "/music" && <Header />}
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
                            size={{ width: 320, height: 320 }}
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
                    {(isShowParks || isShowCafe) && !showMap && <Pressable style={styles.button} onPress={() => {
                        setIsShowParks(false);
                        setIsShowCafe(false);
                        setPlaces([]);
                    }}>
                        <Text style={styles.buttonPrimary}>Other Activities</Text>
                    </Pressable>}
                    {!showMap && <Pressable style={styles.button} onPress={() => {
                        if (source === "/focusTimer" || source === "/music") {
                            router.replace({
                                pathname: "focusTimer",
                                params: {
                                    seconds: focusSecondsLeft,
                                    reminderToggle: String(reminderToggle)
                                }
                            });
                            return;
                        }
                        router.replace({
                            pathname: "focusMenu",
                        });
                    }}>
                        <Text style={styles.buttonPrimary}>Back to Focus</Text>
                    </Pressable>}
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
        flex: 1,
        backgroundColor: "#467946ff",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 6,
        paddingBottom: 6,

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
        // alignItems: "stretch",
        marginBottom: 10,
        width: "100%",
    },
    cardContainerCenter: {
        alignItems: "center",
    },
    cardTitle: {
        fontSize: 16,
        color: "white",
        alignSelf: "center",
    },
    cardSubtitle: {
        color: "#3E893E",
        fontSize: 14,
        fontWeight: 800,
    },
    itemCard: {
        flexDirection: "row",
        alignItems: "center"
    },
    itemCardPlace: {
        flexDirection: "column",
        width: "100%",
        alignSelf: "stretch",
        // flex: 1,
        // flexDirection: "row",
        // alignItems: "center"
    },
    cardIcon: {
        // marginRight: 8,
    },
    cardText: {
        color: "#3E893E",
        fontSize: 14,
        marginLeft: 10,
    },
    cardTextMargin: {
        marginBottom: 4,
    },
    cardTextPlace: {
        color: "#3E893E",
        fontSize: 14,
    },
    star: {
        color: "#E0BC00",
        fontSize: 18,
    },
    direction: {
        textDecorationLine: "underline",
        color: "#3E893E",
        fontWeight: 600,
    },
    button : {
        marginTop: 10,
    },
    skeleton: {
        backgroundColor: "#A3C89A",
        borderRadius: 4,
        opacity: 0.6,
    },
    skeletonTitle: {
        height: 18,
        width: "80%",
    },
    skeletonText: {
        height: 14,
        width: "90%",
    },
    skeletonButton: {
        height: 16,
        width: "50%",
    },
    mapContainer: {
        flex: 1,
        width: "100%",
    },
    backButton: {
        flexDirection: "row",
        alignItems: "center",
        borderRadius: 20,
    },
    backButtonText: {
        fontSize: 14,
        color: "#3E893E",
        marginLeft: 8,
    },
    mapHeader: {
        backgroundColor: "#CBDBC2",
        paddingVertical: 10,
        paddingHorizontal: 15,
        marginHorizontal: 10,
        borderRadius: 10,
        marginBottom: 10,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 10,
    },
    placeName: {
        fontSize: 16,
        fontWeight: "700",
        color: "#3E893E",
    },
    placeDistance: {
        fontSize: 14,
        color: "#3E893E",
    },
    map: {
        flex: 1,
        marginHorizontal: 10,
        borderRadius: 10,
        overflow: "hidden",
    },
});