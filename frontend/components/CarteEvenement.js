import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles';

export default function CarteEvenement({ evenement, onEdit, onDelete }) {
  const getTypeColor = (type) => {
    switch(type) {
      case 'Cours': return '#4c6ef5';
      case 'examen': return '#dc3545';
      default: return '#28a745';
    }
  };

  return (
    <View style={[styles.smallCard, { borderLeftWidth: 4, borderLeftColor: getTypeColor(evenement.type) }]}>
      <View style={{ flex: 1 }}>
        <Text style={{ fontWeight: 'bold', fontSize: 16, color: '#2d334a' }}>
          {evenement.titre}
        </Text>
        <Text style={{ fontSize: 13, color: '#6c757d', marginTop: 4 }}>
          📅 {new Date(evenement.date_heure).toLocaleString()}
        </Text>
        <Text style={{ fontSize: 12, color: '#4c6ef5', marginTop: 2 }}>
          {evenement.type || 'Événement'}
        </Text>
      </View>
      <View style={styles.containerFlexRow}>
        <TouchableOpacity onPress={onEdit} style={styles.smallButton}>
          <Text style={{ color: '#4c6ef5', fontWeight: 'bold' }}>✏️</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onDelete} style={styles.smallButton}>
          <Text style={{ color: '#dc3545', fontWeight: 'bold' }}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}