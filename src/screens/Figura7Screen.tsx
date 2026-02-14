import React from "react";
import { View, StyleSheet } from "react-native";

export const Figura7Screen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.columna}>
        <View style={styles.azul} />
        <View style={styles.naranja} />
        <View style={styles.verde} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#813f85",
    justifyContent: "center",
  },

  columna: {
    marginLeft: "50%",
  },

  azul: {
    width: 60,
    height: 60,
    backgroundColor: "#322ac7",
    borderWidth: 3,
    borderColor: "white",
  },

  naranja: {
    width: 60,
    height: 60,
    backgroundColor: "#F4A62A",
    borderWidth: 3,
    borderColor: "white",
  },

  verde: {
    width: 60,
    height: 60,
    backgroundColor: "#2f9e45",
    borderWidth: 3,
    borderColor: "white",
  },
});
