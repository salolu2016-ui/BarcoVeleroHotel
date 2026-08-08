/**
 * ------------------------------------------------------------
 * Archivo: AppNavigator.tsx
 * Proyecto: Barco Velero Hotel
 * Autor: Diana Salomé Luna Gavilanes
 * Diplomado: Diseño y Programación de Apps
 *
 * Descripción:
 * Configura la navegación principal de la aplicación mediante
 * React Navigation. Define las pantallas disponibles y la
 * pantalla inicial del sistema.
 * ------------------------------------------------------------
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

//import HomeScreen from '../screens/Home/HomeScreen';
import HomeScreen from '../screens/Home/HomeScreen.tsx';

//import ExperiencesScreen from '../screens/Experiences/ExperiencesScreen';
import ExperiencesScreen from '../screens/Experiences/ExperiencesScreen.tsx';

export type RootStackParamList = {
  Home: undefined;
  Experiences: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

/*
 * Componente principal encargado de administrar
 * la navegación entre las pantallas de la aplicación.
 */

export default function AppNavigator() {
  return (
    <NavigationContainer>
       
       {/* Configuración del Stack Navigator.
        Se oculta el encabezado porque la aplicación
       utilizará un encabezado personalizado. */}
        
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
        }}>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />

        <Stack.Screen
          name="Experiences"
          component={ExperiencesScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}