import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function RadioGroup({ options, selectedValue, onSelect }) {
  return (
    <View style={styles.radioGroup}>
      {options.map((option, index) => (
        <TouchableOpacity 
          key={index}
          style={styles.radioButtonContainer} 
          onPress={() => onSelect(option.value)}
          activeOpacity={0.7}
        >
          <View style={styles.radioCircle}>
            {selectedValue === option.value && <View style={styles.radioDot} />}
          </View>
          <Text style={styles.radioText}>{option.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  radioGroup: {
    flexDirection: 'row',
    marginBottom: 15,
    marginTop: 5,
  },
  radioButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  radioCircle: {
    height: 18,
    width: 18,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#666',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  radioDot: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: '#666',
  },
  radioText: {
    fontSize: 14,
    color: '#333',
  },
});
