import React, { useState, useContext } from "react";
import { StyleSheet, Text, View, Image, ImageSourcePropType, Button } from "react-native";

type ItemProps = {
	itemType: string,
	imgSrcWorn: ImageSourcePropType
};

const ShopItemWorn = (props: ItemProps) => {
    const [selectedHat, updateHat] = useState({});
    const [selectedShoes, updateShoes] = useState({});
    return (
		<Image style={styles.shopItemWorn} source={props.imgSrcWorn}></Image>
    );
};

export default ShopItemWorn;

const styles = StyleSheet.create(
  	{
		shopItemWorn: {
			position: "absolute",
			top: 6,
			zIndex: 3,
			elevation: 3,
			height: 200,
			width: 200
		}
	}
);