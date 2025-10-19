import RestaurantCard from "@/src/components/RestaurantCard";
import React from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const RestaurantDetail = ({ route }) => {
  console.log(route);
  const parameter = route.params;
  return (
    <SafeAreaView>
      <RestaurantCard parameter={parameter} />
    </SafeAreaView>
  );
};

export default RestaurantDetail;

const styles = StyleSheet.create({});
