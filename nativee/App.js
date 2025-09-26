import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, ScrollView, View } from 'react-native';
import Texto from './componentes/ej1';
import Tarjeta from './componentes/ej2';
import Perfil from './componentes/ej3';
import Botones from './componentes/ej4';
import Frases from './componentes/ej5';
import Juegos from './componentes/ej6';


export default function App() {
  return (
    <ScrollView style={styles.scrollContainer}>
      <View style={styles.container}>
        <Texto />
        <Text style={styles.titulo}>Actividad 2</Text>
        <Tarjeta />
        <Text style={styles.titulo}>Actividad 3</Text>
        <Perfil />
        <Text style={styles.titulo}>Actividad 4</Text>
        <Botones />
        <Text style={styles.titulo}>Actividad 5</Text>
        <Frases />
        <Text style={styles.titulo}>Actividad 6</Text>
        <Juegos /> 
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: '#05173b',
  },
  container: {
    alignItems: 'center', 
    paddingVertical: 20,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 20,
    marginBottom: 10,
    textAlign: 'center',
  },
});
