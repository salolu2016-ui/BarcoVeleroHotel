/**
 * -------------------------------------------------------------------
 * Archivo: ExperiencesScreen.tsx
 * Proyecto: Barco Velero Hotel
 * Autor: Diana Salomé Luna Gavilanes
 * Diplomado: Diseño y Programación de Apps
 *
 * Descripción:
 * Pantalla de experiencias.
 * -------------------------------------------------------------------
 */

import React, { useState } from 'react';
import {
  View,
  StyleSheet,
} from 'react-native';

import ExperiencesSection from '../../components/sections/ExperiencesSection';
import Footer from '../../components/common/Footer';

import { COLORS } from '../../constants/colors';

import ReservationModal from '../../components/modals/ReservationModal';

export default function ExperiencesScreen({
  navigation,
}: any) {

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState('');

  return (

    <View style={styles.container}>

      <ExperiencesSection
        onReserve={(experience) => {
          setSelectedExperience(experience);
          setModalVisible(true);
        }}
      />

      <ReservationModal
        visible={modalVisible}
        experience={selectedExperience}
        onClose={() => setModalVisible(false)}
      />

      <Footer navigation={navigation} />

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

});