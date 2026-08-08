/**
 * ------------------------------------------------------------
 * Archivo: PrimaryButton.tsx
 * Proyecto: Barco Velero Hotel
 * Autor: Diana Salomé Luna Gavilanes
 * Diplomado: Diseño y Programación de Apps
 *
 * Descripción:
 * Botón reutilizable con el estilo oficial de la aplicación.
 * ------------------------------------------------------------
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

import { COLORS } from '../../constants/colors';
import { FONT_SIZE } from '../../constants/typography';
import { SPACING } from '../../constants/spacing';

/**
 * Propiedades del botón.
 */
interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
}

/**
 * Botón principal reutilizable.
 */
export default function PrimaryButton({
  title,
  onPress,
}: PrimaryButtonProps) {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}>

      <Text style={styles.text}>
        {title}
      </Text>

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: SPACING.md,
    },

  text: {
    color: COLORS.secondary,
    fontSize: FONT_SIZE.md,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});