import React, { useRef, useContext, useState, useMemo } from "react";
import { StyleSheet, Text, View, Image, ImageSourcePropType, AppState, AppStateStatus } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { AnimatedSprite, getFrames, type AnimatedSpriteType } from '@darrench3140/react-native-sprite-sheet'
{/* https://github.com/darrench3140/react-native-sprite-sheet/blob/HEAD/documentation/AnimatedSprite.md */ }
import MushroomIcon from "../components/MushroomIcon";
import Header from "../components/Header";
import '../src/services/inactivityTracker';
import { useInactivityTracker } from "../hooks/useInactivityTracker";

import { useEffect } from 'react';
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

// UNUSED VARIABLES, DELETE?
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

	const { enableTracking, disableTracking } = useInactivityTracker();

	useEffect(() => {
		// Start tracking when the component mounts
		enableTracking();

		// Cleanup tracking
		return () => {
			disableTracking();
		};
	}, []);

	const [userStats, setUserStats] = useState<UserStats>({
		minutesFocused: 0,
		tasksCompleted: 0,
	});
	const [todayTasks, setTodayTasks] = useState<Task[]>([]);
	const [equippedHatId, setEquippedHatId] = useState<string | null>(null);
	const [equippedShoesId, setEquippedShoesId] = useState<string | null>(null);
	const uid = useMemo(() => getUid(), []);

	useEffect(() => {
		const unsubscribe = subscribeUserStats((stats) => {
			setUserStats(stats);
		});
		return () => unsubscribe();
	}, []);

	useEffect(() => {
		const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
		const q = query(
			collection(db, "users", uid, "tasks"),
			where("date", "==", today)
		);

		const unsubscribe = onSnapshot(q, (snap) => {
			const tasks: Task[] = snap.docs.map((d) => ({
				id: d.id,
				done: d.data().done,
				date: d.data().date,
			}));
			setTodayTasks(tasks);
		});

		return () => unsubscribe();
	}, [uid]);

	useEffect(() => {
		const userRef = doc(db, "users", uid);
		const unsub = onSnapshot(userRef, (snap) => {
			const data = snap.data() || {};
			setEquippedHatId(data?.equipped?.hat ?? null);
			setEquippedShoesId(data?.equipped?.shoes ?? null);
		});
		return () => unsub();
	}, [uid]);

	const totalTasks = todayTasks.length;
	const completedTasks = todayTasks.filter(t => t.done).length;
	const progressPercentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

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
					{/* Center text */}
					<View style={styles.greetingContainer}>
						<Text style={styles.greetingTitle}>I'm all charged up!</Text>
						<Text style={styles.greetingSubtitle}>Want to hop into focus?</Text>
					</View>

					{/* Frog mascot image */}
					<View style={styles.spriteContainer}>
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
					</View>

					{/* Stats and main text */}
					<View style={styles.statsContainer}>
						<View style={styles.statsTextContainer}>
							<Text style={styles.statisticTitle}>This week's adventures</Text>
							<Text style={styles.statistic}>
								{
									userStats.minutesFocused > 0 ?
										"focused for " + userStats.minutesFocused + " splashy minutes" :
										"haven't focused yet"
								}
							</Text>
							<Text style={styles.statistic}>
								{
									userStats.tasksCompleted > 0 ?
										"completed " + userStats.tasksCompleted + " splattering tasks" :
										"haven't completed any tasks yet."
								}
							</Text>
						</View>
						<View style={styles.progressTitleContainer}>
							<Text style={styles.progressTitle}>Today's Progress: </Text>
							<Text style={styles.progressText}>
								{completedTasks} / {totalTasks} tasks completed
							</Text>
						</View>
						<View style={styles.progressBarContainer}>
							<View style={[styles.progressBar, { width: `${progressPercentage}%` }]} />
						</View>
					</View>
				</LinearGradient>

				{/* Bottom navigation bar */}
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