import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles';

export default function CarteDomaine({ domaine, onView, onEdit, onDelete }) {
  const colors = ['#ffe0e1', '#feffdf', '#e2ffde', '#e1f0ff', '#ffe6f0'];
  const bgColor = colors[Math.floor(Math.random() * colors.length)];
  
  return (
    <TouchableOpacity onPress={onView} activeOpacity={0.7}>
      <View style={[styles.smallCard, { backgroundColor: bgColor }]}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontWeight: 'bold', fontSize: 18, color: '#2d334a' }}>
            {domaine.nom}
          </Text>
          <Text style={{ fontSize: 13, color: '#6c757d', marginTop: 4 }}>
            {domaine.description || 'Aucune description'}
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
    </TouchableOpacity>
  );
}