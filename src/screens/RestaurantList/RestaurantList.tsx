import RestaurantCard from "@/src/components/RestaurantCard";
import React from "react";
import { FlatList, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const RestaurantList = () => {
  const restaurantData = [
    {
      restaurantName: "laibas den",
      rating: 5,
      id: 1,
      address: "london",
      details: "wow",
    },
    {
      restaurantName: "aT den",
      rating: 2,
      id: 2,
      address: "london",
      details: "wow",
    },
    {
      restaurantName: "basen",
      rating: 4,
      id: 3,
      address: "london",
      details: "lol",
    },
  ];

  return (
    <SafeAreaView>
      <Text style={{ textTransform: "capitalize" }}>RestaurantList</Text>
      <FlatList
        contentContainerStyle={{ gap: 20 }}
        data={restaurantData}
        renderItem={({ item }) => <RestaurantCard parameter={item} />}
      />
    </SafeAreaView>
  );
};

export default RestaurantList;

const styles = StyleSheet.create({});
