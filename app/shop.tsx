import React, { useRef, useState } from "react";
import { StyleSheet, Text, View, FlatList, Image, ImageSourcePropType } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { AnimatedSprite, getFrames, type AnimatedSpriteType } from '@darrench3140/react-native-sprite-sheet'

import Header from "../components/Header";
import { hatContext, shoesContext } from "../contexts/ShopItemContext"

type Props = {};

type ItemProps = {
	itemName: string,
	itemType: string,
	imgSrcWorn: ImageSourcePropType,
	imgSrcPreview: ImageSourcePropType
};
const shopItems = [
	{
		itemName: "Mushroom Hat",
		itemType: "hat",
		imgSrcWorn: require("../assets/shopItems/mushroomHatWorn.png"),
		imgSrcPreview: require("../assets/shopItems/mushroomHatPreview.png")
	},
	{
		itemName: "Flower Crown",
		itemType: "hat",
		imgSrcWorn: require("../assets/shopItems/flowerCrownWorn.png"),
		imgSrcPreview: require("../assets/shopItems/flowerCrownPreview.png")
	},
	{
		itemName: "Wizard Hat",
		itemType: "hat",
		imgSrcWorn: require("../assets/shopItems/wizardHatWorn.png"),
		imgSrcPreview: require("../assets/shopItems/wizardHatPreview.png")
	},
	{
		itemName: "Duck Boots",
		itemType: "shoes",
		imgSrcWorn: require("../assets/shopItems/duckBootsWorn.png"),
		imgSrcPreview: require("../assets/shopItems/duckBootsPreview.png")
	}
];

const shop = (props: Props) => {
	const ShopItem = (props: ItemProps) => (
		<View style={styles.shopItem}>
			<Image style={styles.shopItemImage} source={props.imgSrcPreview}></Image>
			<View>
				<Text style={styles.shopItemLabel}>{props.itemName}</Text>
				<Text onPress={
					() => {
						if (props.itemType === "hat") {
							updateHat(props.imgSrcWorn);
						}
						if (props.itemType === "shoes") {
							updateShoes(props.imgSrcWorn);
						}
					}
				} style={styles.tryOnButton}>Try it on!</Text>
			</View>
		</View>
	);
	const animatedRef = useRef<AnimatedSpriteType>(null);
	const [selectedHat, updateHat] = useState(null);
	const [selectedShoes, updateShoes] = useState(null);
	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.background}>
				<Header />
				<View style={styles.centreCanvas}>
					<Image style={styles.shopItemWorn} source={selectedHat}></Image>
					<Image style={styles.shopItemWorn} source={selectedShoes}></Image>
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
				<View style={styles.shopCanvas}>
					<FlatList
						data={shopItems}
						renderItem={({item}) => <ShopItem
							itemName={item.itemName} itemType={item.itemType}
							imgSrcWorn={item.imgSrcWorn} imgSrcPreview={item.imgSrcPreview}
						/>}
						keyExtractor={item => item.itemName}
					/>
				</View>
				<hatContext.Provider value={selectedHat}/>
				<shoesContext.Provider value={selectedShoes}/>
			</SafeAreaView>
		</SafeAreaProvider>
	);
};

export default shop;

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
			backgroundColor: "#BFD8BF",
			alignItems: "center"
		},
		shopItemWorn: {
			position: "absolute",
			top: 6,
			zIndex: 3,
			elevation: 3,
			height: 200,
			width: 200
		},
		shopCanvas: {
			flex: 2,
			backgroundColor: "#467946ff",
			alignItems: "center",
			paddingTop: "5%",
			paddingBottom: "5%"
		},
		shopItem: {
			flexDirection: "row"
		},
		shopItemImage: {
		},
		shopItemLabel: {
			fontSize: 24
		},
		tryOnButton: {}
	}
);