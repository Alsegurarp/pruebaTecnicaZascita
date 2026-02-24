import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import '../global.css';

// This is the router, we declare the different pages in here, styles and basic styles

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#fff',
          },
          
          headerTintColor: '#000',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          contentStyle: { 
        flex: 1,
        flexDirection: 'column',
        },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: 'Home',
            headerShown: false,
            contentStyle: { 
              flex: 1, 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center', 
              paddingHorizontal: 20, 
              backgroundColor: '#1a3be8'
            }
          }}
        />
        <Stack.Screen
          name="home"
          options={{
            title: 'Home Screen',
            contentStyle: { 
              flex: 1, 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center', 
              paddingHorizontal: 20, 
              backgroundColor: '#fff' }
          }}
        />
      </Stack>
      <StatusBar />
    </SafeAreaProvider>
  );
}