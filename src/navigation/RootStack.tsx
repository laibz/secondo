import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { StyleSheet } from "react-native";
import RestaurantDetail from "../screens/RestaurantDetail/RestaurantDetail";
import RestaurantList from "../screens/RestaurantList/RestaurantList";

const RootStack = () => {
  const stack = createNativeStackNavigator();
  return (
    <stack.Navigator screenOptions={{ headerShown: false }}>
      <stack.Screen component={RestaurantList} name="Restaurant" />
      <stack.Screen component={RestaurantDetail} name="RestaurantDetail" />
    </stack.Navigator>
  );
};

export default RootStack;

const styles = StyleSheet.create({});
