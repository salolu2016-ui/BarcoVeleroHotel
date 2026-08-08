/**
 * ------------------------------------------------------------
 * Archivo: ServiceCard.tsx
 * Proyecto: Barco Velero Hotel
 * Autor: Diana Salomé Luna Gavilanes
 * Diplomado: Diseño y Programación de Apps
 *
 * Descripción:
 * Tarjeta reutilizable para presentar los servicios
 * principales del hotel.
 * ------------------------------------------------------------
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageSourcePropType,
} from 'react-native';

import { COLORS } from '../../constants/colors';
import { FONT_SIZE } from '../../constants/typography';
import { SPACING } from '../../constants/spacing';

/**
 * Propiedades de la tarjeta.
 */
interface ServiceCardProps {
  image: ImageSourcePropType;
  title: string;
  description: string;
  rating: number;
  price: string;
}

/**
 * Tarjeta reutilizable para mostrar
 * información de habitaciones y servicios.
 */
export default function ServiceCard({
  image,
  title,
  description,
  rating,
  price,
}: ServiceCardProps) {
  return (
    <View style={styles.card}>

      <Image
        source={image}
        style={styles.image}
      />

      <Text style={styles.title}>
        {title}
      </Text>

      <Text style={styles.rating}>
        {'⭐'.repeat(rating)}
        </Text>

      <Text style={styles.description}>
        {description}
      </Text>

      <Text style={styles.price}>
        {price}
        </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  card: {
    width: '100%',
    backgroundColor: COLORS.secondary,
    borderRadius: 20,
    overflow: 'hidden',
    marginTop: SPACING.lg,
    elevation: 4,
  },

  image: {
    width: '100%',
    height: 180,
  },

  title: {
    fontSize: FONT_SIZE.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: SPACING.md,
    textAlign: 'center',
  },

  description: {
    marginTop: SPACING.sm,
    marginBottom: SPACING.lg,
    textAlign: 'center',
    fontSize: FONT_SIZE.md,
    color: COLORS.subtitle,
    paddingHorizontal: SPACING.lg,
  },

  rating: {
  textAlign: 'center',
  fontSize: FONT_SIZE.md,
  marginTop: SPACING.sm,
},

price: {
  textAlign: 'center',
  fontSize: FONT_SIZE.lg,
  fontWeight: 'bold',
  color: COLORS.primary,
  marginTop: SPACING.sm,
  marginBottom: SPACING.lg,
},

});