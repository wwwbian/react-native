import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

 function Perfil() {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: "https://image-service.onefootball.com/transform?w=280&h=210&dpr=2&image=https%3A%2F%2Ffilebucket.onefootball.com%2F2025%2F5%2F1748193493666-blob" }} 
        style={styles.imagen}
      />
      <Text style={styles.nombre}>Mohamed Salah</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {

    alignItems: "center",
    marginTop: 50,
  },
  imagen: {
    width: 150,
    height: 150,
    borderRadius: 50, 
    marginBottom: 15,
  },
  nombre: {
    fontSize: 20,
    fontWeight: "bold",
  },
});
export default Perfil