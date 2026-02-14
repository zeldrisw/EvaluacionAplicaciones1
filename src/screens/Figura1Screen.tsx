import React from "react";
import { View, StyleSheet } from "react-native";

export const Figura1Screen = () => {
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
        width: "100%",
        height: "100%",
        backgroundColor: "#813f85",
    },
    azul: {
        width: 60,
        height: 60,
        backgroundColor: "#322ac7",
        position: "absolute",
        top: 0,
        right: 0,
        borderWidth: 3,
        borderColor: "white",
    },
    naranja: {
        width: 60,
        backgroundColor: "#F4A62A",
        position: "absolute",
        top: 60,       
        bottom: 60,    
        right: 0,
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