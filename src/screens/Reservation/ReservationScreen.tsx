/**
 * -------------------------------------------------------------------
 * Archivo: ReservationModal.tsx
 * Proyecto: Barco Velero Hotel
 * Autor: Diana Salomé Luna Gavilanes
 * Diplomado: Diseño y Programación de Apps
 *
 * Descripción:
 * Modal para realizar la reserva de una experiencia.
 * -------------------------------------------------------------------
 */

import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';

import { COLORS } from '../../constants/colors';
import { FONT_SIZE } from '../../constants/typography';
import { SPACING } from '../../constants/spacing';

interface ReservationModalProps {
  visible: boolean;
  experience: string;
  onClose: () => void;
}

export default function ReservationModal({
  visible,
  experience,
  onClose,
}: ReservationModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
    >
      <View style={styles.background}>

        <View style={styles.container}>

          <Text style={styles.title}>
            Reservar experiencia
          </Text>

          <Text style={styles.label}>
            Experiencia seleccionada
          </Text>

          <Text style={styles.experience}>
            {experience}
          </Text>

          <Pressable
            style={styles.button}
            onPress={onClose}
          >
            <Text style={styles.buttonText}>
              Cerrar
            </Text>
          </Pressable>

        </View>

      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({

  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.45)',
  },

  container: {
    width: '88%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: SPACING.xl,
  },

  title: {
    fontSize: FONT_SIZE.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.lg,
  },

  label: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.subtitle,
  },

  experience: {
    fontSize: FONT_SIZE.lg,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xl,
  },

  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: FONT_SIZE.md,
  },

});