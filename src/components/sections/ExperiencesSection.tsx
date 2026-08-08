/**
 * -------------------------------------------------------------------
 * Archivo: ExperiencesSection.tsx
 * Proyecto: Barco Velero Hotel
 * Autor: Diana Salomé Luna Gavilanes
 * Diplomado: Diseño y Programación de Apps
 *
 * Descripción:
 * Sección que muestra las experiencias mediante
 * un carrusel horizontal.
 * -------------------------------------------------------------------
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

import ExperienceCard from '../cards/ExperienceCard';

import { COLORS } from '../../constants/colors';
import { FONT_SIZE } from '../../constants/typography';
import { SPACING } from '../../constants/spacing';

interface ExperiencesSectionProps {
  onReserve: (experience: string) => void;
}

export default function ExperiencesSection({
  onReserve,
}: ExperiencesSectionProps) {

    const [currentPage, setCurrentPage] = useState(0);

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Explora nuestras experiencias
      </Text>

<ScrollView
  horizontal
  showsHorizontalScrollIndicator={false}
  contentContainerStyle={styles.scrollContent}
  //pagingEnabled
  onScroll={(event) => {

    const page = Math.round(
      event.nativeEvent.contentOffset.x / 300
    );

    setCurrentPage(page);

  }}
  scrollEventThrottle={16}
>

  <ExperienceCard
    image={require('../../assets/images/experiences/relax.jpg')}
    title="Relájate"
    description="Disfruta de un momento de paz frente al mar."
    onPress={() => onReserve('Relájate')}
  />

  <ExperienceCard
    image={require('../../assets/images/experiences/adventure.jpg')}
    title="Aventura"
    description="Vive deportes acuáticos y recorridos inolvidables."
    onPress={() => onReserve('Aventura')}
  />

  <ExperienceCard
    image={require('../../assets/images/experiences/food.jpg')}
    title="Sabores del mar"
    description="Descubre nuestra gastronomía internacional."
    onPress={() => onReserve('Sabores del mar')}
  />

  <ExperienceCard
    image={require('../../assets/images/experiences/discover.jpg')}
    title="Descubre"
    description="Explora playas y paisajes únicos."
    onPress={() => onReserve('Descubre')}
  />

</ScrollView>

      <View style={styles.dotsContainer}>

  {[0, 1, 2, 3].map((index) => (

    <View
      key={index}
      style={[
        styles.dot,
        currentPage === index && styles.activeDot,
      ]}
    />

  ))}

</View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
  },

  title: {
    fontSize: FONT_SIZE.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.lg,
  },
  scrollContent: {
  paddingHorizontal: SPACING.lg,
},

dotsContainer: {
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: SPACING.lg,
},

dot: {
  width: 10,
  height: 10,
  borderRadius: 5,
  backgroundColor: '#D1D5DB',
  marginHorizontal: 5,
},

activeDot: {
  backgroundColor: COLORS.primary,
},

});