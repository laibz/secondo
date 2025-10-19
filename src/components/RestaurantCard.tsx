import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const RestaurantCard = ({ parameter }) => {
  const navigation = useNavigation<any>();
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() =>
        navigation.navigate("RestaurantDetail", {
          restaurantName: parameter.restaurantName,
          rate: parameter.rate,
          details: parameter.details,
          address: parameter.address,
        })
      }
    >
      <Image style={styles.image} source={require("../asset/rec.jpeg")} />
      <View style={styles.textContainer}>
        <Text style={styles.titleText}> {parameter.restaurantName}</Text>
        <Text style={styles.titleText}> rate: {parameter.rate} </Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.subTitle}> {parameter.details} </Text>
        <Text style={styles.subTitle}> address: {parameter.address} </Text>
      </View>
    </TouchableOpacity>
  );
};

export default RestaurantCard;

const styles = StyleSheet.create({
  container: { backgroundColor: "white", marginHorizontal: 20 },
  image: { width: "100%", height: 100, alignSelf: "center", gap: 10 },
  textContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
  },
  titleText: {
    alignContent: "flex-start",
    fontSize: 22,
    fontWeight: 700,
    color: "purple",
  },
  subTitle: { fontSize: 20, fontWeight: 200, color: "black" },
});
