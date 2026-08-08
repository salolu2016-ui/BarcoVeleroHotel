/**
 * -------------------------------------------------------------------
 * Archivo: ExperienceCard.tsx
 * Proyecto: Barco Velero Hotel
 * Autor: Diana Salomé Luna Gavilanes
 * Diplomado: Diseño y Programación de Apps
 *
 * Descripción:
 * Tarjeta reutilizable para mostrar una experiencia.
 * -------------------------------------------------------------------
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageSourcePropType,
} from 'react-native';

import PrimaryButton from '../buttons/PrimaryButton';
import { COLORS } from '../../constants/colors';
import { FONT_SIZE } from '../../constants/typography';
import { SPACING } from '../../constants/spacing';

interface ExperienceCardProps {
  image: ImageSourcePropType;
  title: string;
  description: string;
  onPress: () => void;
}

export default function ExperienceCard({
  image,
  title,
  description,
  onPress,
}: ExperienceCardProps) {
  return (
    <View style={styles.card}>

      <Image
        source={image}
        style={styles.image}
      />

      <View style={styles.content}>

        <Text style={styles.title}>
          {title}
        </Text>

        <Text style={styles.description}>
          {description}
        </Text>

        <PrimaryButton
          title="Reservar"
          onPress={onPress}
        />

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

 card: {
  width: 280,
  height: 420,
  borderRadius: 18,
  overflow: 'hidden',
  backgroundColor: COLORS.secondary,
  elevation: 4,
  marginRight: SPACING.lg,
},

  image: {
    width: '100%',
    height: 250,
  },

  content: {
    padding: SPACING.md,
  },

  title: {
    fontSize: FONT_SIZE.lg,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  description: {
    marginTop: SPACING.sm,
    marginBottom: SPACING.md,
    fontSize: FONT_SIZE.md,
    color: COLORS.subtitle,
  },

});