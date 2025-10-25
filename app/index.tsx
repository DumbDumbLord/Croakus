import React, { useRef, useContext, useState } from "react";
import { StyleSheet, Text, View, ImageSourcePropType } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { AnimatedSprite, getFrames, type AnimatedSpriteType } from '@darrench3140/react-native-sprite-sheet'
{/* https://github.com/darrench3140/react-native-sprite-sheet/blob/HEAD/documentation/AnimatedSprite.md */ }
import MushroomIcon from "../components/MushroomIcon";
import Header from "../components/Header";
import '../services/inactivityTracker';
import { useInactivityTracker } from "../hooks/useInactivityTracker";

import { useEffect } from 'react';
import { LinearGradient } from "expo-linear-gradient";
import ShopItemWorn from "../components/ShopItemWorn";

type Props = {};

const topMenuIconSize: number = 36;
const bottomMenuFontSize: number = 24;

const mushroomStalkColour: string = "#ece4dbff"

const username = "Friend"; // TODO: allow user to enter their name
const hoursFocused = 2;
const tasksCompleted = 5;

const index = (props: Props) => {
	const animatedRef = useRef<AnimatedSpriteType>(null);

	const { enableTracking, disableTracking } = useInactivityTracker();

	// TODO: Will inactivity checker start at the moment the user opens the app?
	useEffect(() => {
		// Start tracking when the component mounts
		enableTracking();

		// Cleanup tracking
		return () => {
			disableTracking();
		};
	}, []);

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

const styles = StyleSheet.create(
	{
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
		},
		statsContainer: {
			margin: "5%",
			paddingLeft: 2,
			paddingRight: 2,
			paddingTop: "5%",
			borderRadius: "5%",
			backgroundColor: "#58c75eff"
		},
		greeting: {
			fontWeight: "bold",
			fontSize: 36,
			paddingBottom: 10
		},
		statistic: {
			fontSize: 24,
			paddingBottom: 5
		},
		bottomMenu: {
			flexDirection: "row",
			paddingLeft: 5,
			paddingRight: 5,
			paddingTop: 20
		}
	}
);