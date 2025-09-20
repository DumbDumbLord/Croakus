import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../components/Header";

const PlannerPage = () => {
    return (
        <SafeAreaView style={styles.background}>
            <Header />
            <View style={styles.centreCanvas}>
                <Text>Calendar here!</Text>
                <Text>Task by task planner here!</Text>
                <Image style={{height: "50%", width: "50%"}} source={require("../../assets/under-construction.png")} />
            </View>
        </SafeAreaView>
    );
}

export default PlannerPage;

const styles = StyleSheet.create({
    background: {
        flex: 1,
        alignItems: "stretch",
        justifyContent: "center",
        backgroundColor: "#085b2dff"
    },
    centreCanvas: {
        flex: 1,
        backgroundColor: "#467946ff",
        alignItems: "center"
    }
});