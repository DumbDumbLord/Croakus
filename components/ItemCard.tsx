import React, { ReactElement } from "react";
import { StyleSheet, View } from "react-native";

type Props = {
    children: ReactElement,
};

const ItemCard = ({ children }: Props) => {
    return (
        <View style={styles.container}>
            {children}
        </View>
    );
}

export default ItemCard;

const styles = StyleSheet.create({
    container: {
        borderRadius: 30,
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: "#CBDBC2",
        marginVertical: 5,
    },
});