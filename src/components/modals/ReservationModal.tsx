/**
 * ---------------------------------------------------------
 * Archivo: ReservationModal.tsx
 * Proyecto: Barco Velero Hotel
 * Autor: Diana Salomé Luna Gavilanes
 * Diplomado: Diseño y Programación de Apps
 *
 * Descripción:
 * Modal para realizar una reserva de experiencia.
 * Permite seleccionar experiencia, fecha, huéspedes
 * y número de noches.
 * ---------------------------------------------------------
 */

import React, { useState } from 'react';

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

  // Cantidad inicial de huéspedes
  const [guests, setGuests] = useState(2);

  // Cantidad inicial de noches
  const [nights, setNights] = useState(3);

  // Fecha actual
  const today = new Date();

  const formattedDate = `${String(today.getDate()).padStart(2, '0')}/${String(
    today.getMonth() + 1,
  ).padStart(2, '0')}/${today.getFullYear()}`;

  // Aumentar huéspedes
  const increaseGuests = () => {
    setGuests((current) => current + 1);
  };

  // Disminuir huéspedes
  const decreaseGuests = () => {
    setGuests((current) => Math.max(1, current - 1));
  };

  // Aumentar noches
  const increaseNights = () => {
    setNights((current) => current + 1);
  };

  // Disminuir noches
  const decreaseNights = () => {
    setNights((current) => Math.max(1, current - 1));
  };

  // Temporalmente solo mostramos los datos.
  // En el siguiente paso aquí conectaremos Google.
  const handleConfirmReservation = () => {
    console.log('Reserva:', {
      experience,
      date: formattedDate,
      guests,
      nights,
    });
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
    >
      <View style={styles.background}>

        <View style={styles.container}>

          {/* Título */}
          <Text style={styles.title}>
            Reservar experiencia
          </Text>

          {/* Experiencia */}
          <Text style={styles.label}>
            Experiencia
          </Text>

          <Text style={styles.experience}>
            [ {experience} ]
          </Text>

          {/* Fecha */}
          <Text style={styles.label}>
            Fecha
          </Text>

          <Text style={styles.value}>
            [ {formattedDate} ]
          </Text>

          {/* Huéspedes */}
          <Text style={styles.label}>
            Huéspedes
          </Text>

          <View style={styles.counterRow}>

            <Pressable
              style={styles.counterButton}
              onPress={decreaseGuests}
            >
              <Text style={styles.counterButtonText}>
                -
              </Text>
            </Pressable>

            <Text style={styles.counterValue}>
              {guests}
            </Text>

            <Pressable
              style={styles.counterButton}
              onPress={increaseGuests}
            >
              <Text style={styles.counterButtonText}>
                +
              </Text>
            </Pressable>

          </View>

          {/* Noches */}
          <Text style={styles.label}>
            Noches
          </Text>

          <View style={styles.counterRow}>

            <Pressable
              style={styles.counterButton}
              onPress={decreaseNights}
            >
              <Text style={styles.counterButtonText}>
                -
              </Text>
            </Pressable>

            <Text style={styles.counterValue}>
              {nights}
            </Text>

            <Pressable
              style={styles.counterButton}
              onPress={increaseNights}
            >
              <Text style={styles.counterButtonText}>
                +
              </Text>
            </Pressable>

          </View>

          {/* Separador */}
          <View style={styles.separator} />

          {/* Confirmar reserva */}
          <Pressable
            style={styles.confirmButton}
            onPress={handleConfirmReservation}
          >
            <Text style={styles.confirmButtonText}>
              Confirmar reserva
            </Text>
          </Pressable>

          {/* Regresar */}
          <Pressable
            style={styles.backButton}
            onPress={onClose}
          >
            <Text style={styles.backButtonText}>
              Regresar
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
    marginBottom: SPACING.xl,
  },

  label: {
    fontSize: FONT_SIZE.md,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },

  experience: {
    fontSize: FONT_SIZE.lg,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: SPACING.lg,
  },

  value: {
    fontSize: FONT_SIZE.md,
    color: COLORS.text,
    marginBottom: SPACING.lg,
  },

  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },

  counterButton: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  counterButtonText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },

  counterValue: {
    minWidth: 50,
    textAlign: 'center',
    fontSize: FONT_SIZE.lg,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  separator: {
    height: 1,
    backgroundColor: '#DDDDDD',
    marginVertical: SPACING.md,
  },

  confirmButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: SPACING.md,
  },

  confirmButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: FONT_SIZE.md,
  },

  backButton: {
    alignItems: 'center',
    paddingVertical: 14,
    marginTop: SPACING.sm,
  },

  backButtonText: {
    color: COLORS.primary,
    fontSize: FONT_SIZE.md,
    fontWeight: '600',
  },

});