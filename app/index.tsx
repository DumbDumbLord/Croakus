import React, { useEffect, useMemo, useRef, useState } from "react";
import { StyleSheet, Text, View, Image, ImageSourcePropType, AppState, AppStateStatus } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { AnimatedSprite, getFrames, type AnimatedSpriteType } from "@darrench3140/react-native-sprite-sheet";
import MushroomIcon from "../components/MushroomIcon";
import Header from "../components/Header";
import '../services/inactivityTracker';
import { useInactivityTracker } from "../hooks/useInactivityTracker";
import { LinearGradient } from "expo-linear-gradient";
import ShopItemWorn from "../components/ShopItemWorn";
import { subscribeUserStats, type UserStats } from "../src/services/userStats";
import { db } from "../config/firebase";
import { doc, collection, query, where, onSnapshot } from "firebase/firestore";
import { getUid } from "../src/services/coins";

type Props = {};

type Task = {
	id: string;
	done: boolean;
	date: string;
};

const topMenuIconSize: number = 36;
const bottomMenuFontSize: number = 24;

const mushroomStalkColour: string = "#ece4dbff"

const ITEM_WORN_BY_ID: Record<string, ImageSourcePropType> = {
	"hat:mushroom_hat": require("../assets/shopItems/mushroomHatWorn.png"),
	"hat:flower_crown": require("../assets/shopItems/flowerCrownWorn.png"),
	"hat:wizard_hat": require("../assets/shopItems/wizardHatWorn.png"),
	"shoes:duck_boots": require("../assets/shopItems/duckBootsWorn.png"),
};

const index = (props: Props) => {
	const animatedRef = useRef<AnimatedSpriteType>(null);
	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.background}>
				<Header variant="home" />
				<LinearGradient
					colors={["#55A369", "#659A48"]}
					start={{ x: 0, y: 0 }}
					end={{ x: 1, y: 1 }}
					style={styles.centreCanvas}
				>
					{/* TODO: use Firebase-stored var to store currently equipped items */}
					<ShopItemWorn
						itemType={"hat"}
						imgSrcWorn={{}}
					/>
					<ShopItemWorn
						itemType={"shoes"}
						imgSrcWorn={{}}
					/>
					<AnimatedSprite
						ref={animatedRef}
						source={require("../assets/sprites/dancingFrog.png")}
						spriteSheetSize={{ width: 320, height: 320 }}
						size={{ width: 200, height: 200 }}
						offset={
							{
								x: 0,
								y: -35
							}
						}
						columnRowMapping={[2, 2]}
						defaultAnimationName="dancing"
						animations={{
							dancing: getFrames(0, 4)
						}}
						inLoop={true}
						fps={4}
						autoPlay={true}
					/>
					<View style={styles.statsContainer}>
						<Text style={styles.greeting}>Hello, {username}!</Text>
						<Text style={[styles.statistic, { fontWeight: "bold" }]}>This week, you:</Text>
						<Text style={styles.statistic}>
							{
								hoursFocused > 0 ?
									"focused for " + hoursFocused + " hours." :
									"haven't focused yet."
							}

						</Text>
						<Text style={styles.statistic}>
							{
								tasksCompleted > 0 ?
									"completed " + tasksCompleted + " tasks." :
									"haven't focused yet."
							}
						</Text>
					</View>
				</LinearGradient>
				<View style={[styles.bottomMenu, { paddingTop: 10 }]}>
					<MushroomIcon link="/focusMenu" text="Focus" />
					<MushroomIcon link="/planner" text="Plan" />
					<MushroomIcon link="/reminder" text="Break" />
				</View>
			</SafeAreaView>
		</SafeAreaProvider>
	);
};

export default index;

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
		alignItems: "center",
		justifyContent: "center",
		paddingVertical: 30,
	},
	greetingContainer: {
		alignItems: "center"
	},
	greetingTitle: {
		fontSize: 30,
		fontWeight: "800",
		color: "#ffffff"
	},
	greetingSubtitle: {
		fontSize: 22,
		fontStyle: "italic",
		color: "#ffffff"
	},
	spriteContainer: {
		marginBottom: 30,
	},
	statsContainer: {
		width: "80%",
	},
	statsTextContainer: {
		marginBottom: "5%",
		width: "100%",
		paddingVertical: 15,
		paddingHorizontal: 30,
		borderRadius: 25,
		backgroundColor: "#FFFFFF",
		opacity: 0.75,
	},
	progressTitleContainer: {
		flexDirection: "row",
		alignItems: "center",
		marginBottom: 8,
		width: "100%",
		justifyContent: "center",
		marginTop: 8,
	},
	progressTitle: {
		fontSize: 16,
		fontWeight: "600",
		color: "#ffffff",
		opacity: 0.8,
	},
	progressBarContainer: {
		width: "100%",
		height: 30,
		backgroundColor: "#467946ff",
		borderRadius: 15,
		overflow: "hidden",
		position: "relative",
		justifyContent: "center",
		alignItems: "center",
	},
	progressBar: {
		position: "absolute",
		left: 0,
		top: 0,
		height: "100%",
		backgroundColor: "#FFFFFF",
		borderRadius: 15,
		opacity: 0.7,
	},
	progressText: {
		fontSize: 14,
		color: "#FFFFFF",
	},
	statisticTitle: {
		fontSize: 18,
		textAlign: "center",
		fontWeight: "700",
		marginTop: 5,
		marginBottom: 10,
		color: "#467946ff",
	},
	statistic: {
		fontSize: 16,
		marginBottom: 3,
		textAlign: "center",
		color: "#467946ff",
	},
	bottomMenu: {
		flexDirection: "row",
		paddingLeft: 5,
		paddingRight: 5,
		paddingTop: 20
	},
});