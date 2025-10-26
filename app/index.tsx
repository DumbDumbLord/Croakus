import React, { useEffect, useMemo, useRef, useState } from "react";
import { StyleSheet, Text, View, Image, ImageSourcePropType } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { AnimatedSprite, getFrames, type AnimatedSpriteType } from "@darrench3140/react-native-sprite-sheet";
import MushroomIcon from "../components/MushroomIcon";
import Header from "../components/Header";
import { LinearGradient } from "expo-linear-gradient";
import ShopItemWorn from "../components/ShopItemWorn";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../config/firebase";
import { getUid } from "../src/services/coins";

type Props = {};

const ITEM_WORN_BY_ID: Record<string, ImageSourcePropType> = {
	"hat:mushroom_hat": require("../assets/shopItems/mushroomHatWorn.png"),
	"hat:flower_crown": require("../assets/shopItems/flowerCrownWorn.png"),
	"hat:wizard_hat": require("../assets/shopItems/wizardHatWorn.png"),
	"shoes:duck_boots": require("../assets/shopItems/duckBootsWorn.png"),
};

const username = "Friend";
const hoursFocused = 2;
const tasksCompleted = 5;

const index = (props: Props) => {
	const animatedRef = useRef<AnimatedSpriteType>(null);

	const uid = useMemo(() => getUid(), []);
	const [equippedHatId, setEquippedHatId] = useState<string | null>(null);
	const [equippedShoesId, setEquippedShoesId] = useState<string | null>(null);

	useEffect(() => {
		const userRef = doc(db, "users", uid);
		const unsub = onSnapshot(userRef, (snap) => {
			const data = snap.data() || {};
			setEquippedHatId(data?.equipped?.hat ?? null);
			setEquippedShoesId(data?.equipped?.shoes ?? null);
		});
		return () => unsub();
	}, [uid]);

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
					<ShopItemWorn
						itemType="hat"
						imgSrcWorn={ITEM_WORN_BY_ID[equippedHatId || ""]}
					/>
					<ShopItemWorn
						itemType="shoes"
						imgSrcWorn={ITEM_WORN_BY_ID[equippedShoesId || ""]}
					/>
					<AnimatedSprite
						ref={animatedRef}
						source={require("../assets/sprites/dancingFrog.png")}
						spriteSheetSize={{ width: 320, height: 320 }}
						size={{ width: 200, height: 200 }}
						offset={{ x: 0, y: -35 }}
						columnRowMapping={[2, 2]}
						defaultAnimationName="dancing"
						animations={{ dancing: getFrames(0, 4) }}
						inLoop={true}
						fps={4}
						autoPlay={true}
					/>
					<View style={styles.statsContainer}>
						<Text style={styles.greeting}>Hello, {username}!</Text>
						<Text style={[styles.statistic, { fontWeight: "bold" }]}>
							This week, you:
						</Text>
						<Text style={styles.statistic}>
							{hoursFocused > 0
								? `focused for ${hoursFocused} hours.`
								: "haven't focused yet."}
						</Text>
						<Text style={styles.statistic}>
							{tasksCompleted > 0
								? `completed ${tasksCompleted} tasks.`
								: "haven't focused yet."}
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
		backgroundColor: "#085b2dff",
	},
	centreCanvas: {
		flex: 1,
		backgroundColor: "#467946ff",
		alignItems: "center",
	},
	statsContainer: {
		margin: "5%",
		paddingLeft: 2,
		paddingRight: 2,
		paddingTop: "5%",
		borderRadius: "5%",
		backgroundColor: "#58c75eff",
	},
	greeting: {
		fontWeight: "bold",
		fontSize: 36,
		paddingBottom: 10,
	},
	statistic: {
		fontSize: 24,
		paddingBottom: 5,
	},
	bottomMenu: {
		flexDirection: "row",
		paddingLeft: 5,
		paddingRight: 5,
		paddingTop: 20,
	},
});
