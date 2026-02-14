import React from "react";
import { View, StyleSheet } from "react-native";

export const Figura4Screen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.morado} />
      <View style={styles.naranja} />
      <View style={styles.verde} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#813f85",
  },
    morado: {
    position: "absolute",
    width: 50,
    height: 50,
    backgroundColor: "#322ac7",
    left: 0,
    top: 0,
    borderWidth: 3,
    borderColor: "white",
    },
    naranja: {
        position: "absolute",
        width: 50,
        height: 50,
        backgroundColor: "#F4A62A",
        left: "50%",
        top: "50%",
        marginLeft: -25,
        marginTop: -25,
        borderWidth: 3,
        borderColor: "white",
    },
    verde: {
        width: 60,
        height: 60,
        backgroundColor: "#2f9e45",
        position: "absolute",
        bottom: 0,
        right: 0,
        borderWidth: 3,
        borderColor: "white",
    },
});
