/**
 * ------------------------------------------------------------
 * Archivo: ServicesSection.tsx
 * Proyecto: Barco Velero Hotel
 * Autor: Diana Salomé Luna Gavilanes
 * Diplomado: Diseño y Programación de Apps
 *
 * Descripción:
 * Muestra los servicios principales del hotel
 * mediante tarjetas pequeñas.
 * ------------------------------------------------------------
 */

import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

import { COLORS } from '../../constants/colors';
import { FONT_SIZE } from '../../constants/typography';
import { SPACING } from '../../constants/spacing';

export default function ServicesSection() {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Servicios Destacados
      </Text>

      <View style={styles.row}>

        <View style={styles.card}>
          <Image
            source={require('../../assets/images/services/rooms.jpg')}
            style={styles.image}
          />
          <Text style={styles.cardTitle}>Habitaciones</Text>
        </View>

        <View style={styles.card}>
          <Image
            source={require('../../assets/images/services/restaurant.jpg')}
            style={styles.image}
          />
          <Text style={styles.cardTitle}>Restaurante</Text>
        </View>

        <View style={styles.card}>
          <Image
            source={require('../../assets/images/services/activities.jpg')}
            style={styles.image}
          />
          <Text style={styles.cardTitle}>Actividades</Text>
        </View>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    width: '100%',
    marginTop: SPACING.xl,
  },

  title: {
    fontSize: FONT_SIZE.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  card: {
    width: '31%',
    backgroundColor: COLORS.secondary,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
  },

  image: {
    width: '100%',
    height: 70,
  },

  cardTitle: {
    textAlign: 'center',
    fontSize: FONT_SIZE.sm,
    fontWeight: 'bold',
    padding: SPACING.sm,
    color: COLORS.text,
  },

});