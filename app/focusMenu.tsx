import React, { useState } from "react";
import { Alert, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import LinearGradient from 'react-native-linear-gradient';

import Entypo from '@expo/vector-icons/Entypo';

type Props = {};

const topMenuIconSize: number = 36;

const focusMenu = (props: Props) => {
	const [modalVisible, setModalVisible] = useState(true);

	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.background}>
				<View style={styles.topMenu}>
					<Link href="/" asChild>
						<Pressable style={styles.menuIcon}>
							<Entypo name="home" size={topMenuIconSize} color="black" />
						</Pressable>
					</Link>
				</View>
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
									</View>

									<View style={styles.durationPill}>
										<Text style={styles.popupText}>Minutes</Text>
									</View>
								</View>

								<Pressable
									style={[styles.button, styles.buttonClose]}
									onPress={() => setModalVisible(!modalVisible)}>
									<Text style={styles.textStyle}>Start</Text>
								</Pressable>
							</View>
						</View>
					</Modal>
					<Pressable
						style={[styles.button, styles.buttonOpen]}
						onPress={() => setModalVisible(true)}>
						<Text style={styles.textStyle}>Show Modal</Text>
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
		menuIcon: {
			padding: 10
		},
		topMenu: {
			flexDirection: "row"
		},
		topMenuIcon: {
			padding: 10
		}
		,
		button: {
			borderRadius: 20,
			padding: 10,
			elevation: 2,
		},
		buttonOpen: {
			backgroundColor: '#F194FF',
		},
		buttonClose: {
			backgroundColor: '#F194FF',
		},
		textStyle: {
			color: 'white',
			fontWeight: 'bold',
			textAlign: 'center',
		},
		centeredView: {
			flex: 1,
			justifyContent: 'center',
			alignItems: 'center',
		},
		popup: {
			height: "75%",
			margin: 20,
			backgroundColor: 'rgba(255, 255, 255, 0.7)',
			borderRadius: 20,
			padding: 35,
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
			marginBottom: 10,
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
			marginHorizontal: 20,
			paddingHorizontal: 80,
			marginVertical: 10,
			borderRadius: 25,
			alignItems: "center",
			justifyContent: "center",
			backgroundColor: "#CBDBC2",
			flexDirection: 'row',      // default is 'column', but row works too
			// horizontal centering
		}
	}
);