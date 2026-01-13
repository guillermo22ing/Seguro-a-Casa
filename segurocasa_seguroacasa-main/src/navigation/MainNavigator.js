import React from 'react'; 
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View } from 'react-native';
import Login from '../screens/LoginScreen';
import Maps from '../screens/maps/MapsScreen';
import Register from '../screens/RegisterScreen';
import RegisKidsScreen from '../screens/RegisKidsScreen';
import TabNavigator from './TabNavigator';
import ChoferTabNavigator from './ChoferTabNavigator';
import { useAuth } from '../lib/userContext'; 

const Stack = createNativeStackNavigator();

const MainNavigator = () => {
  const { session, loading, profile } = useAuth(); 

  // Indicador de carga mientras se resuelve el estado de la sesión
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#16A34A" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={session ? "Main" : "Login"}>
        <Stack.Screen 
          name="Login" 
          component={Login} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="Register" 
          component={Register} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="Main" 
          // Si es asistente muestra tabs de chofer, si no el tab de usuario
          component={session && profile?.group === 'ASSISTANT' ? ChoferTabNavigator : TabNavigator} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="Maps" 
          component={Maps} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="RegisKids" 
          component={RegisKidsScreen} 
          options={{ headerShown: false }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default MainNavigator;


