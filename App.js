import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Platform } from 'react-native';

const mensaje = Platform.OS === 'ios' 
  ? 'iOS' 
  : Platform.OS === 'android' 
    ? 'Android' 
    : 'Web';

    const imagenPlataforma = Platform.select({
    ios: require('./assets/logoIos.png'),
    android: require('./assets/logoAndroid.png'),
    web: require('./assets/logoWeb.png'),
  })

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>App Cross{"\n"}Plataforma {mensaje}</Text>
      
      <Image 
          source={imagenPlataforma} 

          style={styles.image} 
        />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Platform.select({
      ios: 'lightblue',
      android: 'lightgreen',
      default: 'lightgray',
    }),
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 300,
    height: 300,
    marginTop: 20, // Espacio entre el texto de arriba y la imagen
    resizeMode: 'contain',
  },
  text: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',  },
});
