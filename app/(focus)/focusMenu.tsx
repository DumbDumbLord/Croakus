import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from 'expo-linear-gradient';

import Header from "../../components/Header";
import { PillDropdown } from "../../components/Dropdown";
import { useRouter } from "expo-router";

type Props = {};

const focusMenu = (props: Props) => {
	const [hours, setHours] = useState(0);
	const [minutes, setMinutes] = useState(0);
	const [reminderToggle, setReminderToggle] = useState(false);

	const router = useRouter();

	return (
		<SafeAreaProvider>
			<SafeAreaView edges={["top"]} style={styles.background}>
				<Header />
				<LinearGradient
					colors={["#55A369", "#659A48"]}
					start={{ x: 0, y: 0 }}
					end={{ x: 1, y: 1 }}
					style={styles.centreCanvas}
				>
					<View style={styles.centeredView}>
						<View style={styles.popup}>
							{/* Main text */}
							<Text style={styles.popupTitle}>Set a Timer</Text>
							<Text style={styles.popupText}>I'll keep swimming beside you</Text>

							{/* Option picking */}
							<View style={styles.durationArea}>
								<LinearGradient
									colors={["#CBDBC2", "#99B78899"]}
									start={{ x: -0.25, y: 0 }}
									end={{ x: 1, y: 1 }}
									style={styles.durationPill}
								>
									<Text style={styles.popupText}>Hours</Text>
									<PillDropdown
										selectedValue={hours}
										onValueChange={setHours}
										options={Array.from({ length: 12 }, (_, i) => i)}
									/>
								</LinearGradient>

								<LinearGradient
									colors={["#CBDBC2", "#99B78899"]}
									start={{ x: -0.25, y: 0 }}
									end={{ x: 1, y: 1 }}
									style={styles.durationPill}
								>
									<Text style={styles.popupText}>Minutes</Text>
									<PillDropdown
										selectedValue={minutes}
										onValueChange={setMinutes}
										options={Array.from({ length: 59 }, (_, i) => i)}
									/>
								</LinearGradient>

								<LinearGradient
									colors={["#CBDBC2", "#99B78899"]}
									start={{ x: -0.25, y: 0 }}
									end={{ x: 1, y: 1 }}
									style={styles.durationPill}
								>
									<Text style={styles.popupText}>Break Reminders</Text>
									<TouchableOpacity
										style={styles.checkbox}
										onPress={() => setReminderToggle(!reminderToggle)}
									>
										<Text style={styles.checkboxText}>{reminderToggle ? "✓"
											: " "}</Text>
									</TouchableOpacity>
								</LinearGradient>
							</View>

							{/* Start button */}
							<View>
								{
									hours != 0 || minutes != 0 ? (<Pressable style={styles.button} onPress={() => {
										router.replace({ pathname: "focusTimer", params: { seconds: (hours * 3600) + (minutes * 60), reminderToggle: String(reminderToggle) } });
									}}>
										<Text style={styles.startTextValid}>Start</Text>
									</Pressable>) :
										(
											<View style={styles.invalidButton}>
												<Text style={styles.startTextInvalid}>Start</Text>
											</View>
										)
								}</View>
						</View>
					</View>
				</LinearGradient>
			</SafeAreaView>
		</SafeAreaProvider>
	);
};

export default focusMenu;

const styles = StyleSheet.create(
	{
		background: {
			flex: 1,
			alignItems: "stretch",
			justifyContent: "space-around",
			backgroundColor: "#085b2dff"
		},
		centreCanvas: {
			flex: 1,
			backgroundColor: "#467946ff",
			alignItems: "center",
			justifyContent: "space-between"
		},
		centeredView: {
			flex: 1,
			justifyContent: 'center',
			alignItems: 'center',
		},
		button: {
			borderRadius: 40,
			borderWidth: 2,
			borderColor: "#3E893E",
			padding: 10,
			elevation: 2,
			backgroundColor: 'rgba(201, 215, 197, 1)',
		},
		invalidButton: {
			borderRadius: 40,
			borderWidth: 2,
			borderColor: "#747e74ff",
			padding: 10,
			elevation: 2,
			backgroundColor: 'rgba(201, 215, 197, 1)',
		},
		startTextValid: {
			color: '#3E893E',
			fontWeight: 'bold',
			textAlign: 'center',
			fontSize: 20,
			paddingHorizontal: "15%"
		},
		startTextInvalid: {
			color: '#747e74ff',
			fontWeight: 'bold',
			textAlign: 'center',
			fontSize: 20,
			paddingHorizontal: "15%"
		},
		popup: {
			height: "50%",
			margin: 20,
			backgroundColor: 'rgba(201, 215, 197, 1)',
			borderRadius: 20,
			padding: 35,
			marginHorizontal: 40,
			alignItems: 'center',
			shadowColor: '#000',
			shadowOffset: {
				width: 0,
				height: 2,
			},
			shadowOpacity: 0.25,
			shadowRadius: 4,
			elevation: 5,
		},
		popupTitle: {
			textAlign: 'center',
			color: "#3E893E",
			fontWeight: "bold",
			fontSize: 30,
		},
		popupText: {
			fontSize: 17,
			color: "#3E893E",
			fontWeight: "medium",
		},
		durationArea: {
			flexDirection: "column",
			padding: 10,
		},
		durationPill: {
			height: 50,
			width: "100%",
			marginHorizontal: 10,
			paddingHorizontal: 20,
			marginVertical: 10,
			borderRadius: 15,
			alignItems: "center",
			justifyContent: "space-between",
			backgroundColor: "#CBDBC2",
			flexDirection: 'row',
		},
		checkbox: {
			flexDirection: 'row',
			alignItems: 'center',
			justifyContent: 'center',
			backgroundColor: '#DFF3DD',
			borderRadius: 10,
			paddingVertical: 5,
			width: 32.5,
		},
		checkboxText: {
			fontSize: 16,
			fontWeight: '600',
		},
	}
);