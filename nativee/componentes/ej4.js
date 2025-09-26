import React from "react";
import { View, Button, Pressable, Text, StyleSheet } from "react-native";

export default function Botones() {
    const mostrarAlerta = () => {
        window.alert("Presionaste el botón");
      };
      const alertaBotonCool = () => {
        window.alert("Presionaste el botón mas cool");
      };
      

  return (
    <View style={styles.container}>
      <Button title="soy el boton aburrido" onPress={mostrarAlerta} color="#1e90ff" />

      <View style={{ height: 10 }} />

      <Pressable
        style={({ pressed }) => [
          styles.botonCustom,
          { backgroundColor: pressed ? "#ff7f50" : "#ff6347" }, 
        ]}
        onPress={alertaBotonCool}
      >
        <Text style={styles.textoBoton}>Soy mas cool</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginTop: 50,
  },
  botonCustom: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
  textoBoton: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
