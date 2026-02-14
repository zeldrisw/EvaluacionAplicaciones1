import React from "react";
import { View, StyleSheet } from "react-native";

export const Figura8Screen = () => {
  return (
    <View style={styles.container}>
        <View style={styles.azul} />
        <View style={styles.naranja} />
        <View style={styles.verde} />
      </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#813f85",
    justifyContent: "center",
    alignItems: "center",
  },

  azul: {
    position: "absolute",
    width: 60,
    height: 60,
    backgroundColor: "#322ac7",
    top: "40%",
    left: "45%",
    borderWidth: 3,
    borderColor: "white",
  },

  naranja: {
    position: "absolute",
    width: 60,
    height: 60,
    backgroundColor: "#F4A62A",
    top: "50%",
    left: "55%",
    borderWidth: 3,
    borderColor: "white",
  },

  verde: {
    position: "absolute",
    width: 60,
    height: 60,
    backgroundColor: "#2f9e45",
    top: "60%",
    left: "45%",
    borderWidth: 3,
    borderColor: "white",
  },
});
