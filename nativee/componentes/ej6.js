import React from "react";
import { ScrollView, View, Text, Image, StyleSheet } from "react-native";

 function Juegos() {
  const juegos = [
    {
      title: "Super Mario",
      score: 9.5,
      description: "Aventura clásica de plataformas.",
      image: "https://portaln10.com.br/wp-content/uploads/2015/09/supermario-1.jpg"
    },
    {
      title: "Zelda: Breath of the Wild",
      score: 10,
      description: "Exploración épica en un mundo abierto.",
      image: "https://upload.wikimedia.org/wikipedia/en/thumb/c/c6/The_Legend_of_Zelda_Breath_of_the_Wild.jpg/250px-The_Legend_of_Zelda_Breath_of_the_Wild.jpg"
    },
    {
      title: "Minecraft",
      score: 9,
      description: "Construye y explora mundos infinitos.",
      image: "https://image.api.playstation.com/vulcan/ap/rnd/202407/0401/670c294ded3baf4fa11068db2ec6758c63f7daeb266a35a1.png"
    },
    {
      title: "Fortnite",
      score: 8,
      description: "Batalla real con construcción y estrategia.",
      image: "https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=1200,height=1200,fit=cover,f=png/12a0ed7c6bc09b73d6558c6f69ed7f5f/minecraft-classic.png"
    },
    {
      title: "Among Us",
      score: 7.5,
      description: "Juego de deducción y traición con amigos.",
      image: "https://upload.wikimedia.org/wikipedia/en/9/9a/Among_Us_cover_art.jpg"
    }
  ];

  return (
    <ScrollView 
      horizontal={true}  
      style={styles.scrollContainer}
      contentContainerStyle={{ paddingHorizontal: 10 }}
    >
      {juegos.map((juego, index) => (
        <View key={index} style={styles.card}>
          <Image source={{ uri: juego.image }} style={styles.imagen} />
          <Text style={styles.titulo}>{juego.title}</Text>
          <Text style={styles.puntaje}>Puntaje: {juego.score}</Text>
          <Text style={styles.descripcion}>{juego.description}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    marginVertical: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginRight: 15,
    width: 200,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  imagen: {
    width: 150,
    height: 150,
    borderRadius: 10,
    marginBottom: 10,
  },
  titulo: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
  puntaje: {
    fontSize: 14,
    marginBottom: 5,
    color: "green",
  },
  descripcion: {
    fontSize: 12,
    textAlign: "center",
  },
});
export default Juegos