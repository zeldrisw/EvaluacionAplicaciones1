import React from "react";
import { View, StyleSheet } from "react-native";

export const Figura3Screen = () => {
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
    },

    azul: {
        width: 60,
        height: 60,
        backgroundColor: "#322ac7",
        position: "absolute",
        right: 40,
        top: 120,
        borderWidth: 3,
        borderColor: "white",
    },
    naranja: {
        width: 60,
        height: 60,
        backgroundColor: "#F4A62A",
        position: "absolute",
        left: 40,
        top: 180,
        borderWidth: 3,
        borderColor: "white",
    },
    verde: {
        width: 60,
        height: 60,
        backgroundColor: "#2f9e45",
        position: "absolute",
        right: 300,
        top: 340,
        borderWidth: 3,
        borderColor: "white",
    },
});
