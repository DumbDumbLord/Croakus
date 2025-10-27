import React, { useEffect, useMemo, useRef, useState } from "react";
import { StyleSheet, Text, View, FlatList, Image, ImageSourcePropType, Alert } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { AnimatedSprite, getFrames, type AnimatedSpriteType } from "@darrench3140/react-native-sprite-sheet";

import { collection, doc, getDoc, onSnapshot, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";

import Header from "../components/Header";
import { db } from "../config/firebase";
import { addCoins, ensureUserDoc, getUid, subscribeCoins } from "../src/services/coins";
import ShopItemWorn from "../components/ShopItemWorn";

type Props = {};

type ItemProps = {
	itemName: string;
	itemType: "hat" | "shoes";
	imgSrcWorn: ImageSourcePropType;
	imgSrcPreview: ImageSourcePropType;
	price: number;
	owned: boolean;
	onTryOn: () => void;
	onBuy: () => void;
	onEquip: () => void;
	isEquipped?: boolean;
};

const PRICE_PER_ITEM = 5 as const;

const shopItems = [
	{
		itemName: "Mushroom Hat",
		itemType: "hat",
		imgSrcWorn: require("../assets/shopItems/mushroomHatWorn.png"),
		imgSrcPreview: require("../assets/shopItems/mushroomHatPreview.png"),
		price: PRICE_PER_ITEM,
	},
	{
		itemName: "Flower Crown",
		itemType: "hat",
		imgSrcWorn: require("../assets/shopItems/flowerCrownWorn.png"),
		imgSrcPreview: require("../assets/shopItems/flowerCrownPreview.png"),
		price: PRICE_PER_ITEM,
	},
	{
		itemName: "Wizard Hat",
		itemType: "hat",
		imgSrcWorn: require("../assets/shopItems/wizardHatWorn.png"),
		imgSrcPreview: require("../assets/shopItems/wizardHatPreview.png"),
		price: PRICE_PER_ITEM,
	},
	{
		itemName: "Duck Boots",
		itemType: "shoes",
		imgSrcWorn: require("../assets/shopItems/duckBootsWorn.png"),
		imgSrcPreview: require("../assets/shopItems/duckBootsPreview.png"),
		price: PRICE_PER_ITEM,
	},
];

const ITEM_WORN_BY_ID: Record<string, ImageSourcePropType> = {
	"hat:mushroom_hat": require("../assets/shopItems/mushroomHatWorn.png"),
	"hat:flower_crown": require("../assets/shopItems/flowerCrownWorn.png"),
	"hat:wizard_hat": require("../assets/shopItems/wizardHatWorn.png"),
	"shoes:duck_boots": require("../assets/shopItems/duckBootsWorn.png"),
};

const shop = (props: Props) => {
	const animatedRef = useRef<AnimatedSpriteType>(null);

	const [selectedHat, updateHat] = useState<ImageSourcePropType | null>(null);
	const [selectedShoes, updateShoes] = useState<ImageSourcePropType | null>(null);

	const [coins, setCoins] = useState<number>(0);
	const [owned, setOwned] = useState<Set<string>>(new Set());
	const [equippedHatId, setEquippedHatId] = useState<string | null>(null);
	const [equippedShoesId, setEquippedShoesId] = useState<string | null>(null);

	const uid = useMemo(() => getUid(), []);

	const idOf = (item: { itemType: string; itemName: string }) =>
		`${item.itemType}:${item.itemName}`.toLowerCase().replace(/\s+/g, "_");

	useEffect(() => {
		const unsub = subscribeCoins(setCoins);
		return () => unsub();
	}, []);

	useEffect(() => {
		let unsubInv: (() => void) | undefined;
		(async () => {
			await ensureUserDoc();
			const invCol = collection(db, "users", uid, "inventory");
			unsubInv = onSnapshot(invCol, (snap) => {
				const next = new Set<string>();
				snap.forEach((d) => next.add(d.id));
				setOwned(next);
			});
		})();
		return () => {
			if (unsubInv) unsubInv();
		};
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

	const buyItem = async (item: typeof shopItems[number]) => {
		const itemId = idOf(item);
		try {
			if (owned.has(itemId)) {
				Alert.alert("Owned", `You already own ${item.itemName}.`);
				return;
			}

			const userRef = doc(db, "users", uid);
			const snap = await getDoc(userRef);
			const currentCoins = snap.exists() ? (snap.data()?.coins ?? 0) : 0;
			if (currentCoins < item.price) {
				Alert.alert("Insufficient balance", `Need ${item.price} coins, you only have ${currentCoins}.`);
				return;
			}

			await addCoins(-item.price);

			const invRef = doc(db, "users", uid, "inventory", itemId);
			await setDoc(invRef, {
				owned: true,
				itemId,
				itemName: item.itemName,
				itemType: item.itemType,
				pricePaid: item.price,
				acquiredAt: serverTimestamp(),
			});

			Alert.alert("Purchase successful", `Purchased ${item.itemName} ( -${item.price} coins ).`);
		} catch (e: any) {
			console.error(e);
			Alert.alert("Purchase failed", e?.message ?? "Unknown error, please try again later.");
		}
	};

	const equipItem = async (item: typeof shopItems[number]) => {
		try {
			const itemId = idOf(item);
			if (!owned.has(itemId)) {
				Alert.alert("Not owned", `Please buy ${item.itemName} before equipping.`);
				return;
			}

			const userRef = doc(db, "users", uid);

			const currentlyEquippedId =
				item.itemType === "hat" ? equippedHatId : equippedShoesId;

			if (currentlyEquippedId === itemId) {
				await setDoc(
					userRef,
					{
						equipped: { [item.itemType]: null },
						updatedAt: serverTimestamp(),
					},
					{ merge: true }
				);
				Alert.alert("Unequipped", `${item.itemName} has been unequipped.`);
			} else {
				await setDoc(
					userRef,
					{
						equipped: { [item.itemType]: itemId },
						updatedAt: serverTimestamp(),
					},
					{ merge: true }
				);
				Alert.alert("Equipped", `${item.itemName} equipped successfully!`);
			}
		} catch (e: any) {
			console.error(e);
			Alert.alert("Equip failed", e?.message ?? "Unknown error, please try again later.");
		}
	};

	const ShopItem = (props: ItemProps) => (
		<View style={styles.shopItem}>
			<Image style={styles.shopItemImage} source={props.imgSrcPreview} />
			<View>
				<Text style={styles.shopItemLabel}>{props.itemName}</Text>

				<Text>Price: {props.price} coins</Text>

				<Text onPress={props.onTryOn} style={styles.tryOnButton}>
					Try it on!
				</Text>

				{props.owned ? (
					props.isEquipped ? (
						<Text
							style={{ color: "red", fontWeight: "700" }}
							onPress={props.onEquip}
						>
							Equipped
						</Text>
					) : (
						<Text onPress={props.onEquip}>Equip</Text>
					)
				) : (
					<Text onPress={props.onBuy}>Buy ({props.price})</Text>
				)}
			</View>
		</View>
	);

	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.background}>
				<Header variant="shop"/>
				<View style={styles.centreCanvas}>
					{/* <Image style={styles.shopItemWorn} source={selectedHat as any} />
					<Image style={styles.shopItemWorn} source={selectedShoes as any} /> */}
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

				<View style={styles.shopCanvas}>
					<FlatList
						data={shopItems}
						renderItem={({ item }) => (
							<ShopItem
								itemName={item.itemName}
								itemType={item.itemType as "hat" | "shoes"}
								imgSrcWorn={item.imgSrcWorn}
								imgSrcPreview={item.imgSrcPreview}
								price={item.price}
								owned={owned.has(idOf(item))}
								isEquipped={
									(item.itemType === "hat" && equippedHatId === idOf(item)) ||
									(item.itemType === "shoes" && equippedShoesId === idOf(item))
								}
								onTryOn={() => {
									if (item.itemType === "hat") updateHat(item.imgSrcWorn);
									if (item.itemType === "shoes") updateShoes(item.imgSrcWorn);
								}}
								onBuy={() => buyItem(item)}
								onEquip={() => equipItem(item)}
							/>
						)}
						keyExtractor={(item) => item.itemName}
					/>
				</View>
			</SafeAreaView>
		</SafeAreaProvider>
	);
};

export default shop;

const styles = StyleSheet.create({
	background: {
		flex: 1,
		alignItems: "stretch",
		justifyContent: "center",
		backgroundColor: "#085b2dff",
	},
	centreCanvas: {
		flex: 1,
		backgroundColor: "#BFD8BF",
		alignItems: "center",
	},
	shopItemWorn: {
		position: "absolute",
		top: 6,
		zIndex: 3,
		elevation: 3,
		height: 200,
		width: 200,
	},
	shopCanvas: {
		flex: 2,
		backgroundColor: "#467946ff",
		alignItems: "center",
		paddingTop: "5%",
		paddingBottom: "5%",
	},
	shopItem: {
		flexDirection: "row",
	},
	shopItemImage: {},
	shopItemLabel: {
		fontSize: 24,
	},
	tryOnButton: {},
});
