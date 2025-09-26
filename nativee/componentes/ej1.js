import React from "react";
import { View, Text, StyleSheet } from "react-native";

function Texto() {
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Hola React Native</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center", 

  },
  texto: {
    fontSize: 30,    
    color: "white",      
    fontWeight: "bold", 
  }
});
export default Texto