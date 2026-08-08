/**
 * ------------------------------------------------------------
 * Archivo: RoomsSection.tsx
 * Proyecto: Barco Velero Hotel
 * Autor: Diana Salomé Luna Gavilanes
 * Diplomado: Diseño y Programación de Apps
 *
 * Descripción:
 * Sección que presenta las habitaciones destacadas
 * del Barco Velero Hotel.
 * ------------------------------------------------------------
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import ServiceCard from '../cards/ServiceCard';
import { COLORS } from '../../constants/colors';
import { FONT_SIZE } from '../../constants/typography';
import { SPACING } from '../../constants/spacing';

/**
 * Sección de habitaciones.
 */
export default function RoomsSection() {
return (
  <View style={styles.container}>

    <Text style={styles.title}>
      Habitaciones
    </Text>

    <ServiceCard
      image={require('../../assets/images/rooms/suite-ocean.jpg')}
      title="Suite Deluxe"
      description="Habitación con espectacular vista al mar y balcón privado."
      rating={5}
      price="$180 / noche"
    />

    <ServiceCard
      image={require('../../assets/images/rooms/suite-resort.jpg')}
      title="Suite Familiar"
      description="Amplia habitación para toda la familia con un ambiente acogedor."
      rating={4}
      price="$220 / noche"
    />

    <ServiceCard
      image={require('../../assets/images/rooms/suite-deluxe.jpg')}
      title="Habitación Estándar"
      description="Ideal para parejas que buscan comodidad y descanso."
      rating={4}
      price="$140 / noche"
    />

  </View>
);
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: SPACING.xl,
  },

  title: {
    fontSize: FONT_SIZE.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
});