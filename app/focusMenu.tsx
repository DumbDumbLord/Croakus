import React, { useState } from "react";
import { Alert, Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import LinearGradient from 'react-native-linear-gradient';

import Header from "../components/Header";
import { PillDropdown } from "../components/Dropdown";
import useCountdown from "../components/CountdownTimer";

type Props = {};

const focusMenu = (props: Props) => {
	const [modalVisible, setModalVisible] = useState(true);
	const [hours, setHours] = useState(0);
	const [minutes, setMinutes] = useState(0);
	const [reminderToggle, setReminderToggle] = useState(false);

	interface CountdownTimerProps {
		initialTime: number;
	}

	const formatTime = (seconds: number): string => {
		const hours = Math.floor(seconds / 3600);
		const minutes = Math.floor((seconds % 3600) / 60);
		const remainingSeconds = seconds % 60;

		const paddedHours = String(hours).padStart(2, '0');
		const paddedMinutes = String(minutes).padStart(2, '0');
		const paddedSeconds = String(remainingSeconds).padStart(2, '0');

		return (parseInt(paddedHours) > 0 ? `${paddedHours}:${paddedMinutes}:${paddedSeconds}` : `${paddedMinutes}:${paddedSeconds}`);
	};

	const CountdownTimer: React.FC<CountdownTimerProps> = ({ initialTime }) => {
		const secondsLeft = useCountdown(initialTime);

		return (
			<View >
				{secondsLeft > 0 ? (
					<Text style={styles.countdownDigits}>{formatTime(secondsLeft)}</Text>
				) : (
					<Text style={styles.timerText}>Done! ✅</Text>
				)}
			</View>
		);
	};

	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.background}>
				<Header />
				<View style={styles.centreCanvas}>
					<Modal
						animationType="slide"
						transparent={true}
						visible={modalVisible}
						onRequestClose={() => {
							setModalVisible(!modalVisible);
						}}>
						<View style={styles.centeredView}>
							<View style={styles.popup}>
								<Text style={styles.popupTitle}>Set a Timer</Text>
								<Text style={styles.popupText}>I'll keep swimming beside you</Text>

								<View style={styles.durationArea}>
									<View style={styles.durationPill}>
										<Text style={styles.popupText}>Hours</Text>
										<PillDropdown
											selectedValue={hours}
											onValueChange={setHours}
											options={Array.from({ length: 12 }, (_, i) => i)}
										/>
									</View>

									<View style={styles.durationPill}>
										<Text style={styles.popupText}>Minutes</Text>
										<PillDropdown
											selectedValue={minutes}
											onValueChange={setMinutes}
											options={Array.from({ length: 59 }, (_, i) => i)}
										/>
									</View>

									<View style={styles.durationPill}>
										<Text style={styles.popupText}>Break Reminders</Text>
										<TouchableOpacity
											style={styles.checkbox}
											onPress={() => setReminderToggle(!reminderToggle)}
										>
											<Text style={styles.checkboxText}>{reminderToggle ? "✓"
												: " "}</Text>
										</TouchableOpacity>
									</View>
								</View>

								<Pressable
									style={[styles.button, styles.buttonClose]}
									onPress={() => setModalVisible(!modalVisible)}>
									<Text style={styles.startText}>Start</Text>
								</Pressable>
							</View>
						</View>
					</Modal>

					<View style={styles.countdownContainer}>
						<CountdownTimer initialTime={(hours * 3600) + (minutes * 60)} />

						<Text style={styles.timerText}>
							Shh… In the pond of focus
						</Text>
					</View>

					<Pressable
						style={[styles.button, styles.buttonOpen]}
						onPress={() => setModalVisible(true)}>
						<Text style={styles.startText}>Show Modal</Text>
					</Pressable>
				</View>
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
			justifyContent: "center",
			backgroundColor: "#085b2dff"
		},
		centreCanvas: {
			flex: 2,
			backgroundColor: "#467946ff",
			alignItems: "center",
			justifyContent: "center"
		},
		button: {
			borderRadius: 40,
			borderWidth: 2,
			borderColor: "#3E893E",
			padding: 10,
			elevation: 2,
		},
		buttonOpen: {
			backgroundColor: '#F194FF',
		},
		buttonClose: {
			backgroundColor: 'rgba(201, 215, 197, 1)',
		},
		startText: {
			color: '#3E893E',
			fontWeight: 'bold',
			textAlign: 'center',
			fontSize: 20,
			paddingHorizontal: "15%"
		},
		centeredView: {
			flex: 1,
			justifyContent: 'center',
			alignItems: 'center',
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
			fontSize: 28,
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
			borderRadius: 25,
			alignItems: "center",
			justifyContent: "space-between",
			backgroundColor: "#CBDBC2",
			flexDirection: 'row',
		},
		countdownContainer: {
			justifyContent: "center",
			textAlign: 'center',
			alignItems: "center",
		},
		countdownDigits: {
			fontSize: 60,
			color: "white",
			fontWeight: "bold"
		},
		timerText: {
			fontSize: 30,
			color: "white",
		},
		checkbox: {
			flexDirection: 'row',
			alignItems: 'center',
			justifyContent: 'center',
			backgroundColor: '#DFF3DD',
			borderRadius: 10,
			paddingVertical: 5,
			width: 35,
		},
		checkboxText: {
			fontSize: 16,
			fontWeight: '600',
		},
	}
);