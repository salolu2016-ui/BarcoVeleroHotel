/**
 * -------------------------------------------------------------------
 * Archivo: Banner.tsx
 * Proyecto: Barco Velero Hotel
 * Autor: Diana Salomé Luna Gavilanes
 * Diplomado: Diseño y Programación de Apps
 *
 * Descripción:
 * Banner principal.
 * -------------------------------------------------------------------
 */

import React from 'react';
import {
  StyleSheet,
  ImageBackground,
} from 'react-native';

export default function Banner() {
  return (
    <ImageBackground
      source={require('../../assets/images/banner/banner_hotel.png')}
      style={styles.banner}
      resizeMode="cover"
    />
  );
}

const styles = StyleSheet.create({
  banner: {
    width: '100%',
    height: 310,
  },
});
