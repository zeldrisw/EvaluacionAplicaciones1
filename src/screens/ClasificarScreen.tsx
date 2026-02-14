import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export const ClasificarScreen = () => {
    const numeros = [1,2,3,4,5,6,7,8,9,10,11,12,13,14];
    const [pares, setPares] = useState<number[]>([]);
    const [impares, setImpares] = useState<number[]>([]);
    const clasificar = () => {
    const numerosPares = numeros.filter(numero => numero % 2 === 0);
    const numerosImpares = numeros.filter(numero => numero % 2 !== 0);

    setPares(numerosPares);
    setImpares(numerosImpares);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>BIENVENIDO</Text>
            <Text style={styles.vector}>
                Vector: {numeros.join(", ")}
            </Text>

        <TouchableOpacity style={styles.boton} onPress={clasificar}>
            <Text style={styles.textoBoton}>CLASIFICAR</Text>
        </TouchableOpacity>

        <Text style={styles.resultado}>
        Pares: {pares.join(", ")}
        </Text>

        <Text style={styles.resultado}>
        Impares: {impares.join(", ")}
        </Text>
    </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    titulo: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 10,
    },
    vector: {
        marginBottom: 10,
    },
    boton: {
        backgroundColor: "#f53c3c",
        padding: 10,
        borderRadius: 5,
        marginVertical: 10,
    },
    textoBoton: {
        color: "white",
        fontWeight: "bold",
    },
    resultado: {
        marginTop: 5,
    },
});
