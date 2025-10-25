import React, { ReactElement } from "react";
import { Pressable, StyleSheet, Text } from "react-native";

type Props = {
    children: ReactElement,
    onPress: () => void,
}

const Button = ({ children, onPress } : Props) => {
    return (
        <Pressable onPress={onPress}>
            {children}
        </Pressable>
    );
}

export default Button;

const styles = StyleSheet.create({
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
});