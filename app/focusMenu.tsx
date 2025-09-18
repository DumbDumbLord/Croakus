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
							<View style={styles.modalView}>
								<Text style={styles.modalText}>Hello World!</Text>
								<Pressable
									style={[styles.button, styles.buttonClose]}
									onPress={() => setModalVisible(!modalVisible)}>
									<Text style={styles.textStyle}>Hide Modal</Text>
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
		modalView: {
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
		modalText: {
			marginBottom: 15,
			textAlign: 'center',
		},

	}
);