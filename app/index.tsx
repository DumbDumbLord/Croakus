import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
// import { AnimatedSprite } from "@kaizer433/react-native-spritesheet";

import MushroomIcon from "../components/MushroomIcon";
import Header from "../components/Header";

import DancingFrog from "../assets/sprites/dancingFrog.json";
import {
  Skia,
  Canvas,
  Atlas,
  rect,
  useRectBuffer,
  useImage,
  useRSXformBuffer } from "@shopify/react-native-skia";
import { useEffect } from 'react';
import { useSharedValue } from "react-native-reanimated";

export const AnimatedStyleUpdateExample = (props: Props) => {
	const counter = useSharedValue(0)
	useEffect(() => {
		const interval = setInterval(() => {
		counter.value = (counter.value + 1) % 8
		}, 50)

		return () => clearInterval(interval);
	}, []);

	const spriteMap = useImage(require('../assets/sprites/dancingFrog.png'));
	
	const numberOfSprites = 1;
	const sprites = useRectBuffer(numberOfSprites, (rect, i) => {
		"worklet"
		let frameSelect
		if (!counter) { frameSelect = 0 }
		else { frameSelect = 36 * Math.floor(counter.value) }
		rect.setXYWH(frameSelect, 0, 36, 80)
	});

	const transforms = [Skia.RSXform(3, 0, 50, 100)];

	return (
		<Canvas style={{ flex: 1, backgroundColor: "red" }}>
			<Atlas
			image={spriteMap}
			sprites={sprites}
			transforms={transforms}
			/>
		</Canvas>
	);
}

type Props = {};

const topMenuIconSize: number = 36;
const bottomMenuFontSize: number = 24;

const mushroomStalkColour: string = "#ece4dbff"

interface SpriteRef {
  	setCurrentFrameIndex: (frameIndex: number) => void;
}
interface AnimateSpriteRef {
	startAnimation: (
		animationName: string,
		loop?: boolean,
		customFrameRate?: number
	) => void;
	getCurrentAnimationName: () => string;
}
const index = (props: Props) => {
	const ref = React.useRef<SpriteRef>(null);
	const animatedRef = React.useRef<AnimateSpriteRef>(null);
	animatedRef.current?.startAnimation("Dance", true, 2)
	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.background}>
				<Header variant="home"/>
				<View style={styles.centreCanvas}>
					<AnimatedStyleUpdateExample></AnimatedStyleUpdateExample>
					{/* <AnimatedSprite
						ref={animatedRef}
						source={require("../assets/sprites/dancingFrog.png")}
						width={600}
						height={600}
						spriteSheetWidth={320}
						spriteSheetHeight={320}
						frames={DancingFrog?.frames ?? []}
						defaultAnimationName="Dance"
						animations={{
							Dance: [0, 1, 2, 3]
						}}
						inLoop={true}
						autoPlay={true}
						frameRate={2}
					/> */}
				</View>
				<View style={[styles.bottomMenu, { paddingTop: 10 }]}>
					<MushroomIcon link="/focusMenu" text="Focus" />
					<MushroomIcon link="/(planner)" text="Plan" />
					<MushroomIcon link="(break)/reminder" text="Break" />
					<MushroomIcon link="/sleep" text="Sleep" />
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
		}
	}
);