import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function CustomToggle({ label, value, onToggle }) {
  return (
    <View style={styles.toggleContainer}>
      <TouchableOpacity 
        style={[styles.toggleSwitch, value ? styles.toggleSwitchActive : styles.toggleSwitchInactive]}
        onPress={onToggle}
        activeOpacity={0.8}
      >
        <View style={[styles.toggleKnob, value ? styles.toggleKnobActive : styles.toggleKnobInactive]} />
      </TouchableOpacity>
      <Text style={styles.toggleLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  toggleSwitch: {
    width: 44,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    padding: 2,
  },
  toggleSwitchActive: {
    backgroundColor: '#00bfa5', // Cor estilo Switch ativado
  },
  toggleSwitchInactive: {
    backgroundColor: '#dcdcdc',
  },
  toggleKnob: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#fff',
  },
  toggleKnobActive: {
    alignSelf: 'flex-end',
  },
  toggleKnobInactive: {
    alignSelf: 'flex-start',
  },
  toggleLabel: {
    marginLeft: 10,
    fontSize: 14,
    color: '#333',
  },
});
