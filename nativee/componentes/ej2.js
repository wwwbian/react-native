import React from "react";
import { View, Text, StyleSheet } from "react-native";

 function Tarjeta() {
  return (
    <View style={styles.card}>
      <Text style={styles.nombre}>Bian Diaz</Text>
      <Text style={styles.curso}>Curso: 6to Año</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#e0f7fa",
    padding: 20,
    margin: 20,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,       
  },
  nombre: {
    fontSize: 20,
    fontWeight: "bold", 
    color: "darkblue",
    marginBottom: 10,
  },
  curso: {
    fontSize: 15,
    color: "green",
  },
});
export default Tarjeta