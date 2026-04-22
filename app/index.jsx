<<<<<<< Updated upstream
<<<<<<< Updated upstream
<<<<<<< Updated upstream
import React from 'react';
import { StyleSheet, Text, View, } from 'react-native';
=======
=======
>>>>>>> Stashed changes
=======
>>>>>>> Stashed changes
import { StyleSheet, Text, View } from 'react-native';
>>>>>>> Stashed changes
import useBussola from '../hooks/useMagnet';
import usePedometer from '../hooks/usePedometer';

export default function App() {
  const { graus, direcao } = useBussola();
<<<<<<< Updated upstream
<<<<<<< Updated upstream
<<<<<<< Updated upstream
  const { passosFiltrados } = usePedometer();

  return (
    <View style={styles.container}>
      <Text>Bússola</Text>
      <Text>Graus: {graus}°</Text>
      <Text>Direção: {direcao}{"\n"}</Text>
=======
=======
>>>>>>> Stashed changes
=======
>>>>>>> Stashed changes
  const { steps } = usePedometer();

  return (
    <View>
      <View>
        <Text>Bússola</Text>
        <Text>Graus: {graus}°</Text>
        <Text>Direção: {direcao}</Text>
      </View>
<<<<<<< Updated upstream
<<<<<<< Updated upstream
>>>>>>> Stashed changes
=======
>>>>>>> Stashed changes
=======
>>>>>>> Stashed changes

      <View>
        <Text>Pedômetro</Text>
        <Text>Passos: {steps}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // ocupa a tela toda
    justifyContent: 'center', // centraliza verticalmente
    alignItems: 'center', // centraliza horizontalmente
  }
});