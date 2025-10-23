import React, { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Link } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import Entypo from "@expo/vector-icons/Entypo";
import { subscribeCoins } from "../src/services/coins";

type Props = {
    variant?: string;
};

const topMenuIconSize: number = 36;

const mushroomStalkColour: string = "#ece4dbff"

const Header = (props: Props) => {
    const [coins, setCoins] = useState<number>(0);

    useEffect(() => {
        // subscribe coin change in firestore
        const unsub = subscribeCoins(setCoins);
        return () => unsub();
    }, []);

    if (props.variant === "home") {
        return (
            <View style={styles.topMenu}>
                <Link style={styles.menuIcon} href="/shop">
                    <Ionicons style={styles.menuIcon} color={mushroomStalkColour} name="cart" size={topMenuIconSize} />
                </Link>
                <Link style={[styles.menuIcon, styles.shopIcon]} href="/music">
                    <Ionicons color={mushroomStalkColour} name="volume-high" size={topMenuIconSize} />
                </Link>
                <View style={styles.coinContainer}>
                    <Ionicons name="cash-outline" size={topMenuIconSize - 6} color="#ffd700" />
                    <Text style={styles.coinText}>{coins}</Text>
                </View>
            </View>
        );
    }
    return (
        <View style={[styles.topMenu, styles.menuIcon]}>
            <Link href="../">
                <Entypo name="home" size={topMenuIconSize} color={mushroomStalkColour} />
            </Link>
        </View>
    )
}

export default Header;

// const styles = StyleSheet.create(
//     {
//         background: {
//             flex: 1,
//             alignItems: "stretch",
//             justifyContent: "center",
//         },
//         menuIcon: {
//             padding: 12,
//         },
//         topMenu: {
//             flexDirection: "row",
//         },
//         shopIcon: {
//             marginLeft: "auto",
//         },
//     }
// );
const styles = StyleSheet.create({
    menuIcon: {
        padding: 12,
    },
    topMenu: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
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
        color: "#ffffff", // 白色字体
        fontSize: 16,
        fontWeight: "600",
    },
});