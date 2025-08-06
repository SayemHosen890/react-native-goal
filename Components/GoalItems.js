import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const GoalItems = (props) => {
  return (
    <View style={styles.goalItems}>
      <Pressable
        android_ripple={{ color: "#14013cff " }}
        onPress={props.onAddDelete.bind(this, props.id)}
        style={({ pressed }) => pressed && styles.pressedItem}
      >
        <Text style={styles.goalText}>{props.text}</Text>
      </Pressable>
    </View>
  );
};

export default GoalItems;

const styles = StyleSheet.create({
  goalItems: {
    margin: 8,
    borderRadius: 8,
    backgroundColor: "#5e0acc",
  },
  pressedItem: {
    opacity: 0.5,
  },
  goalText: {
    color: "white",
    padding: 10,
  },
});
