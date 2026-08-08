/**
 * -------------------------------------------------------------------
 * Archivo: HomeScreen.tsx
 * Proyecto: Barco Velero Hotel
 * Autor: Diana Salomé Luna Gavilanes
 * Diplomado: Diseño y Programación de Apps
 *
 * Descripción:
 * Pantalla principal de la aplicación.
 * -------------------------------------------------------------------
 */

import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
} from 'react-native';

import Banner from '../../components/common/Banner';
import ServicesSection from '../../components/sections/ServicesSection';
import OffersSection from '../../components/sections/OffersSection';
import RoomsSection from '../../components/sections/RoomsSection';
import PrimaryButton from '../../components/buttons/PrimaryButton';

import { COLORS } from '../../constants/colors';
import { SPACING } from '../../constants/spacing';
import Footer from '../../components/common/Footer';

export default function HomeScreen({ navigation }: any) {
  return (
  <View style={styles.container}>

    <ScrollView
  style={styles.content}
  showsVerticalScrollIndicator={false}
>

  <Banner />

  <View style={styles.body}>

    <ServicesSection />

    <OffersSection />

    <RoomsSection />

    <PrimaryButton
      title="Ir a Experiencias"
      onPress={() => navigation.navigate('Experiences')}
    />

  </View>

</ScrollView>

<Footer navigation={navigation} />

  </View>
);
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    flex: 1,
  },

  body: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xl,
  },

});