/**
 * ------------------------------------------------------------
 * Archivo: InfoCard.tsx
 * Proyecto: Barco Velero Hotel
 * Autor: Diana Salomé Luna Gavilanes
 * Diplomado: Diseño y Programación de Apps
 *
 * Descripción:
 * Componente reutilizable para mostrar información
 * destacada mediante una tarjeta.
 * ------------------------------------------------------------
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { COLORS } from '../../constants/colors';
import { FONT_SIZE } from '../../constants/typography';
import { SPACING } from '../../constants/spacing';

/**
 * Propiedades de la tarjeta.
 */
interface InfoCardProps {
  title: string;
  description: string;
}

/**
 * Tarjeta informativa reutilizable.
 */
export default function InfoCard({
  title,
  description,
}: InfoCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        {title}
      </Text>

      <Text style={styles.description}>
        {description}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.secondary,
    margin: SPACING.lg,
    padding: SPACING.lg,
    borderRadius: 16,
    elevation: 4,
  },

  title: {
    fontSize: FONT_SIZE.lg,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  description: {
    marginTop: SPACING.sm,
    fontSize: FONT_SIZE.md,
    color: COLORS.subtitle,
  },
});