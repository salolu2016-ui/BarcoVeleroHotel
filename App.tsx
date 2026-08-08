/**
 * ------------------------------------------------------------
 * Archivo: App.tsx
 * Proyecto: Barco Velero Hotel
 * Autor: Diana Salomé Luna Gavilanes
 * Diplomado: Diseño y Programación de Apps
 *
 * Descripción:
 * Punto de entrada principal de la aplicación.
 * Inicializa la navegación principal mediante AppNavigator.
 * ------------------------------------------------------------
 */

import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AppNavigator from './src/navigation/AppNavigator';

/**
 * Componente principal de la aplicación.
 *
 * Responsabilidades:
 * - Inicializar el proveedor de Safe Area.
 * - Cargar la navegación principal.
 */
export default function App() {
  return (
    <SafeAreaProvider>
      <AppNavigator />
    </SafeAreaProvider>
  );
}