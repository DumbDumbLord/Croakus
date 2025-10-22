import React from "react"
import { StyleSheet, View, Pressable } from "react-native";

import { useRouter } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import Entypo from "@expo/vector-icons/Entypo";

type Props = {
    variant?: string;
};

const topMenuIconSize: number = 36;
const mushroomStalkColour: string = "#ece4dbff"

const Header = (props: Props) => {
    const router = useRouter();

    if (props.variant === "home") {
        return (
            <View style={styles.topMenu}>
                <Pressable style={styles.menuIcon} onPress={() => router.replace("/shop")}>
                    <Ionicons style={styles.menuIcon} color={mushroomStalkColour} name="cart" size={topMenuIconSize} />
                </Pressable>
                <Pressable style={[styles.menuIcon, styles.shopIcon]} onPress={() => router.replace("/music")}>
                    <Ionicons color={mushroomStalkColour} name="volume-high" size={topMenuIconSize} />
                </Pressable>
            </View>
        );
    }
    return (
        <View style={[styles.topMenu, styles.menuIcon]}>
            <Pressable onPress={() => router.replace("/")}>
                <Entypo name="home" size={topMenuIconSize} color={mushroomStalkColour} />
            </Pressable>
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