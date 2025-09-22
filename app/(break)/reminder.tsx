import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../components/Header";
import ItemCard from "../../components/ItemCard";

import Ionicons from "@expo/vector-icons/Ionicons";
import { Link, useRouter } from "expo-router";

const cardIconSize = 20;
const cardIconColour = "#3E893E"

const ReminderPage = () => {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.background}>
            <Header />
            <View style={styles.centreCanvas}>
                <View style={styles.titleContainer}>
                    <Text style={styles.title}>Croak croak!</Text>
                    <Text style={styles.subtitle}>Time to stretch those legs</Text>
                </View>
                <View style={styles.imageContainer}>
                    <Image style={styles.image} source={require('../../assets/dancing-frog.png')} />
                </View>
                <View style={styles.cardContainer}>
                    <Text style={styles.cardTitle}>Need break ideas?</Text>
                    <ItemCard>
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
                    </ItemCard>
                </View>
                <Pressable onPress={() => {
                    router.push({
                        pathname: "focusMenu",
                    });
                }}>
                    <Text style={styles.buttonPrimary}>Back to Focus</Text>
                </Pressable>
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
        padding: 6,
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
    imageContainer: {
        height: 230,
    },
    image: {
        resizeMode: "contain",
        height: "100%"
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
});