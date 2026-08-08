/**
 * ------------------------------------------------------------
 * Archivo: OffersSection.tsx
 * Proyecto: Barco Velero Hotel
 * Autor: Diana Salomé Luna Gavilanes
 * Diplomado: Diseño y Programación de Apps
 *
 * Descripción:
 * Muestra las ofertas especiales del hotel.
 * ------------------------------------------------------------
 */

import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

import { COLORS } from '../../constants/colors';
import { FONT_SIZE } from '../../constants/typography';
import { SPACING } from '../../constants/spacing';

export default function OffersSection() {
  return (
  <View style={styles.container}>

    <Text style={styles.title}>
      Ofertas Especiales
    </Text>

    <View style={styles.offerCard}>
      <Image
        source={require('../../assets/images/offers/romantic.jpg')}
        style={styles.image}
      />

      <View style={styles.overlay}>
        <Text style={styles.offerTitle}>
          Escapada Romántica
        </Text>

        <Text style={styles.discount}>
          20% de descuento
        </Text>

        <Text style={styles.link}>
          Ver más →
        </Text>
      </View>
    </View>

    <View style={styles.offerCard}>
      <Image
        source={require('../../assets/images/offers/family.jpg')}
        style={styles.image}
      />

      <View style={styles.overlay}>
        <Text style={styles.offerTitle}>
          Familiar Fun
        </Text>

        <Text style={styles.discount}>
          15% de descuento
        </Text>

        <Text style={styles.link}>
          Ver más →
        </Text>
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

  offerCard: {
    marginBottom: SPACING.lg,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
  },

  image: {
    width: '100%',
    height: 170,
  },

  overlay: {
    position: 'absolute',
    left: 16,
    bottom: 16,
  },

  offerTitle: {
    color: '#FFFFFF',
    fontSize: FONT_SIZE.lg,
    fontWeight: 'bold',
  },

  discount: {
    color: '#FFFFFF',
    marginTop: 4,
  },

  link: {
    color: '#FFFFFF',
    marginTop: 8,
    fontWeight: 'bold',
  },

});