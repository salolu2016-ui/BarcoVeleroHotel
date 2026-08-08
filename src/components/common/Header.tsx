/**
 *
 * -------------------------------------------------------------------
 * Archivo: Header.tsx
 * Proyecto: Barco Velero Hotel
 * Autor: Diana Salomé Luna Gavilanes
 * Diplomado: Diseño y Programación de Apps
 *
 * Descripción:
 * Encabezado principal reutilizable.
 *
 * -------------------------------------------------------------------
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
} from 'react-native';

import { COLORS } from '../../constants/colors';
import { FONT_SIZE } from '../../constants/typography';
import { SPACING } from '../../constants/spacing';

interface HeaderProps {
  title: string;
}

export default function Header({
  title,
}: HeaderProps) {
  return (
    <View style={styles.container}>

      <View style={styles.center}>

        <Image
          source={require('../../assets/icons/logo.png')}
          style={styles.logo}
        />

        <Text style={styles.title}>
          {title}
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    height: 70,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },

  center: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  logo: {
    width: 30,
    height: 30,
    marginRight: SPACING.sm,
    resizeMode: 'contain',
  },

  title: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: 'bold',
  },

});