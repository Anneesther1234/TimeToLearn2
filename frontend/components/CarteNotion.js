import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles';

export default function CarteNotion({ notion, onEdit, onDelete }) {
  return (
    <View style={styles.smallCard}>
      <View style={{ flex: 1 }}>
        <Text style={{ fontWeight: 'bold', fontSize: 16, color: '#2d334a' }}>
          📚 {notion.titre}
        </Text>
        <Text style={{ fontSize: 13, color: '#6c757d', marginTop: 4 }} numberOfLines={2}>
          {notion.contenu || 'Pas de contenu'}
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