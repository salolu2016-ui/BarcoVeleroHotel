/**
 * -------------------------------------------------------------------
 * Archivo: Footer.tsx
 * Proyecto: Barco Velero Hotel
 * Autor: Diana Salomé Luna Gavilanes
 * Diplomado: Diseño y Programación de Apps
 *
 * Descripción:
 * Footer de navegación principal.
 * -------------------------------------------------------------------
 */

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

interface FooterProps {
  navigation: any;
}

export default function Footer({
  navigation,
}: FooterProps) {

  return (

    <View style={styles.container}>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.icon}>🏠</Text>
        <Text style={styles.text}>Inicio</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Experiences')}
      >
        <Text style={styles.icon}>⛵</Text>
        <Text style={styles.text}>Explorar</Text>
      </TouchableOpacity>

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#0A6E87',
    paddingVertical: 12,
  },

  button: {
    alignItems: 'center',
  },

  icon: {
  fontSize: 18,
  color: '#FFFFFF',
},

text: {
  marginTop: 2,
  color: '#FFFFFF',
  fontSize: 12,
  fontWeight: '600',
},

});