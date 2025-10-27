import React, { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useRouter } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import Entypo from "@expo/vector-icons/Entypo";
import { subscribeCoins } from "../src/services/coins";
import { Link } from "expo-router";


type Props = {
    variant?: string;
};

const topMenuIconSize: number = 36;
const mushroomStalkColour: string = "#ece4dbff"

const Header = (props: Props) => {
    const [coins, setCoins] = useState<number>(0);
    const router = useRouter();

    useEffect(() => {
        const unsub = subscribeCoins(setCoins);
        return () => unsub();
    }, []);

    if (props.variant === "home") {
        return (
            <View style={styles.topMenu}>
                <Pressable style={styles.menuIcon} onPress={() => router.replace("/shop")}>
                    <Ionicons style={styles.menuIcon} color={mushroomStalkColour} name="cart" size={topMenuIconSize} />
                </Pressable>
                <Pressable style={[styles.menuIcon, styles.shopIcon]} onPress={() => router.replace("/music")}>
                    <Ionicons color={mushroomStalkColour} name="volume-high" size={topMenuIconSize} />
                </Pressable>
                <View style={styles.coinContainer}>
                    <Ionicons name="cash-outline" size={topMenuIconSize - 6} color="#ffd700" />
                    <Text style={styles.coinText}>{coins}</Text>
                </View>
            </View>
        );
    }
    return (
        <View style={[styles.topMenu, styles.menuIcon]}>
            <Pressable onPress={() => router.replace("/")}>
                <Entypo name="home" size={topMenuIconSize} color={mushroomStalkColour} />
            </Pressable>
            <View style={styles.coinContainer}>
                <Ionicons name="cash-outline" size={topMenuIconSize - 6} color="#ffd700" />
                <Text style={styles.coinText}>{coins}</Text>
            </View>
        </View>
    );
}

export default Header;

const styles = StyleSheet.create({
    menuIcon: {
    },
    topMenu: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 12,
    },
    shopIcon: {
        marginLeft: "auto",
    },
    rightIcons: {
        flexDirection: "row",
        alignItems: "center",
    },
    coinContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginLeft: 6,
        marginRight: 12,
    },
    coinText: {
        marginLeft: 4,
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "600",
    },
});
