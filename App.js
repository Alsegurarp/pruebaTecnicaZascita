import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';
import './global.css';
import { useState } from 'react';

export default function App() {
  const [estado, setEstado] = useState(0)


  const handleSuma = () => {
    setEstado(estado + 1)
  }

  const handleResta = () => {
    setEstado(estado - 1)
  }
  return (
    <View className="flex-1 items-center justify-center bg-white gap-4">
      <View>
        <Button title='-' onPress={handleResta} touchSoundDisabled={true}/>
      </View>
      <Text className="text-xl font-bold text-blue-500">
        {estado}
      </Text>
      <Button title='+' onPress={handleSuma}/>
      <StatusBar />
    </View>
  );
}


