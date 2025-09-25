import React from "react"
import { Pressable, StyleSheet, View } from "react-native";

import { Link } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import Entypo from "@expo/vector-icons/Entypo";

type Props = {
    variant?: string;
};

const topMenuIconSize: number = 36;

const mushroomStalkColour: string = "#ece4dbff"

const Header = (props: Props) => {
    if (props.variant === "home") {
        return (
            <View style={styles.topMenu}>
                <Link style={styles.menuIcon} href="/shop">
                    <Ionicons style={styles.menuIcon} color={mushroomStalkColour} name="cart" size={topMenuIconSize} />
                </Link>
                <Link style={[styles.menuIcon, styles.shopIcon]} href="/music">
                    <Ionicons color={mushroomStalkColour} name="volume-high" size={topMenuIconSize} />
                </Link>
            </View>
        );
    }
    return (
        <View style={styles.topMenu}>
            <Link href="/" asChild>
                <Pressable style={styles.menuIcon}>
                    <Entypo name="home" size={topMenuIconSize} color={mushroomStalkColour} />
                </Pressable>
            </Link>
        </View>
    )
}

export default Header;

const styles = StyleSheet.create(
    {
        background: {
            flex: 1,
            alignItems: "stretch",
            justifyContent: "center",
        },
        menuIcon: {
            padding: 12,
        },
        topMenu: {
            flexDirection: "row",
        },
        shopIcon: {
            marginLeft: "auto",
        },
    }
);