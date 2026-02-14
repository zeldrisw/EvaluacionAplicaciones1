import React from "react";
import { View, StyleSheet } from "react-native";

export const Figura5Screen = () => {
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
  top: "50%",
  left: "50%",
  marginTop: -25,
  marginLeft: -120,
  borderWidth: 3,
  borderColor: "white",
},

naranja: {
  position: "absolute",
  width: 50,
  height: 50,
  backgroundColor: "#F4A62A",
  top: "50%",
  left: "50%",
  marginTop: -25,
  marginLeft: -25,
  borderWidth: 3,
  borderColor: "white",
},

verde: {
  position: "absolute",
  width: 50,
  height: 50,
  backgroundColor: "#2f9e45",
  top: "50%",
  left: "50%",
  marginTop: -25,
  marginLeft: 70,
  borderWidth: 3,
  borderColor: "white",
},
});
