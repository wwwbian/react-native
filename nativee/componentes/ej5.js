import React from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";

 function Frases() {
  const frases = [
    "La vida es corta, sonríe mientras puedas.",
    "Aprender nunca agota la mente.",
    "Cada día es una nueva oportunidad.",
    "Haz lo que amas y no trabajarás un día.",
    "La práctica hace al maestro.",
    "El éxito es la suma de pequeños esfuerzos.",
    "Nunca es tarde para empezar de nuevo.",
    "Sé el cambio que quieres ver en el mundo.",
    "La creatividad requiere coraje.",
    "Aprovecha cada momento.",
    "La paciencia es una virtud.",
    "Confía en tu intuición.",
    "Aprender es crecer.",
    "La felicidad está en las pequeñas cosas.",
    "Lo único constante es el cambio."
  ];

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollContainer}>
        {frases.map((frase, index) => (
          <View key={index} style={styles.fraseContainer}>
            <Text style={styles.frase}>{frase}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 300,     
    height: 300,    
    backgroundColor: "#f0f0f0",
    borderRadius: 10,
    padding: 10,
    overflow: "hidden", 
    marginTop: 20,
  },
  scrollContainer: {
    flex: 1,
  },
  fraseContainer: {
    marginBottom: 10,
    padding: 5,
    backgroundColor: "#fff",
    borderRadius: 5,
  },
  frase: {
    fontSize: 14,
    color: "#333",
  },
});
export default Frases