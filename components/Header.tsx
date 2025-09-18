import React from "react"
import { Pressable, StyleSheet, View } from "react-native";

import { Link } from "expo-router";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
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
                <FontAwesome5 style={[styles.menuIcon, styles.shopIcon]} color={mushroomStalkColour} name="shopping-cart" size={topMenuIconSize} />
                <Link href="/music">
                    <Pressable style={styles.menuIcon}>
                        <Ionicons color={mushroomStalkColour} name="volume-high" size={topMenuIconSize} />
                    </Pressable>
                </Link>
                <Ionicons style={styles.menuIcon} color={mushroomStalkColour} name="settings-sharp" size={topMenuIconSize} />
            </View>
        );
    }

    return (
        <View style={styles.topMenu}>
            <Link href="/" asChild>
                <Pressable style={styles.menuIcon}>
                    <Entypo name="home" size={topMenuIconSize} color="black" />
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
            backgroundColor: "#085b2dff"
        },
        menuIcon: {
            padding: 10
        },
        topMenu: {
            flexDirection: "row"
        },
        topMenuIcon: {
            padding: 10
        },
        shopIcon: {
            flex: 5
        },
    }
);