import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Platform } from 'react-native';

export default function App() {

const getButtonText = () => {
    if (Platform.OS === 'ios') return 'iOS';
    if (Platform.OS === 'android') return 'Android';
    return 'Web';
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.button}
        onPress={() => alert(`Estás en ${Platform.OS}`)}
      >
      <Text>{getButtonText()}</Text>
      </TouchableOpacity>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#5a53e6ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    paddingVertical: 15,
    paddingHorizontal: 30,
    backgroundColor: Platform.select({
      ios: '#007AFF',    // Azul clásico de iOS
      android: '#3DDC84', // Verde oficial de Android
      default: '#4285F4', // Azul Google para Web
    }),
    borderRadius: 10,
  },
  text: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  }
});
