import React, { useRef } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { AnimatedSprite, getFrames, type AnimatedSpriteType } from '@darrench3140/react-native-sprite-sheet'
{/* https://github.com/darrench3140/react-native-sprite-sheet/blob/HEAD/documentation/AnimatedSprite.md */ }
import MushroomIcon from "../components/MushroomIcon";
import Header from "../components/Header";
import '../services/inactivityTracker';
import { useInactivityTracker } from "../hooks/useInactivityTracker";

import { useEffect } from 'react';

type Props = {};

const topMenuIconSize: number = 36;
const bottomMenuFontSize: number = 24;

const mushroomStalkColour: string = "#ece4dbff"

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
				<View style={styles.centreCanvas}>
					<AnimatedSprite
						ref={animatedRef}
						source={require("../assets/sprites/dancingFrog.png")}
						spriteSheetSize={{ width: 1024, height: 1024 }}
						size={{ width: 350, height: 350 }}
						// offset={offset}
						columnRowMapping={[2, 2]}
						// frameSize={{ width: 128, height: 128 }}
						defaultAnimationName="dancing"
						animations={{
							dancing: getFrames(0, 4)
						}}
						inLoop={true}
						fps={4}
						autoPlay={true}
					/>
				</View>
				<View style={[styles.bottomMenu, { paddingTop: 10 }]}>
					<MushroomIcon link="/focusMenu" text="Focus" />
					<MushroomIcon link="/(planner)" text="Plan" />
					<MushroomIcon link="(break)/reminder" text="Break" />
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
		bottomMenu: {
			flexDirection: "row",
			paddingLeft: 5,
			paddingRight: 5,
			paddingTop: 16
		},
		spriteBox: {
			height: 120,
			width: 120,
			backgroundColor: 'yellow',
			margin: "auto",
		}
	}
);