import React, { useState } from 'react';
import {Image,FlatList, Text, View, Button, Alert, StyleSheet} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const DATA = [
 {id: "1", img: require('./assets/crazyDaimond.png'), name: " Nome: Crazy Diamond" , portador: " Portador: Josuke", alert: "DORA DORA DORA DORAAAA"},
 
 {id: "2",img:require('./assets/TheWorld.png'), name: " Nome: The World" , portador: " Portador: Dio", alert: "MUDA MUDA MUDA MUDAAAA" },

 {id: "3",img:require('./assets/KillerQueen.PNG'), name: " Nome: Killer Queen", portador: " Portador: Kira", alert: "BITES THE DUST"},

 {id: "4",img:require('./assets/WhiteSnake.png'), name: "Nome: White Snake" , portador: "Portador: Putin", alert: "MADEN IN HEAVEN"},

 {id: "5",img :require('./assets/StarPlatinum.png'), name: "Nome: Sart Platinum" , portador: "Portador: Jotaro", alert: "DORA DORA DORA DORAAAA"},

 {id: "6",img:require('./assets/GoldenExperience.png') , name: "Nome: Golden         Experience Requiem" , portador: "Portador: Giorno", alert: "MUDA MUDA MUDA MUDAAAA"}
];

 
export default function App (){
  const handlePress = (item) => {
              Alert.alert(item.alert);

      };
  const componente = ({ item }) => (
  <View style={styles.card}>
    <Text style={styles.name}>{item.name}</Text>
    <Text style={styles.portador}>{item.portador}</Text>

    <Image source={item.img} style={styles.image} />

    <Button
      title="VAI !!!"
      onPress={() => handlePress(item)}
    />
  </View>
);
  
  return(

    <SafeAreaProvider>
      <SafeAreaView  style={styles.container}>
        <FlatList
            data={DATA}
            renderItem ={componente}
            keyExtractor ={(item) => item.id}
        
        />
      </SafeAreaView>

      </SafeAreaProvider>
 );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
  },

  card: {
    margin: 15,
    padding: 15,
    backgroundColor: '#222',
    borderRadius: 10,
  },

  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },

  portador: {
    fontSize: 18,
    color: '#ccc',
    marginBottom: 10,
  },

  image: {
    width: '100%',
    height: 300,
    marginBottom: 10,
    borderRadius: 8,
    resizeMode: 'contain'
  }
});


