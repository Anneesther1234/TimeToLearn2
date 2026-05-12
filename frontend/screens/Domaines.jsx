import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import styles from '../styles';

const API_URL = 'http://localhost:3001';

export default function Domaines({ navigation, token }) {
  const [domaines, setDomaines] = useState([]);

  useEffect(() => {
    fetchDomaines();
  }, []);

  const fetchDomaines = async () => {
    try {
      const response = await fetch(`${API_URL}/api/domaines`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      setDomaines(data || []);
    } catch (error) {
      console.warn('Erreur Domaines', error);
    }
  };

  const handleEdit = (domain) => {
    // Logique d'édition à implémenter
    console.log('Edit domain', domain);
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`${API_URL}/api/domaines/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchDomaines();
    } catch (error) {
      console.warn('Erreur suppression domaine', error);
    }
  };

  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FECA57'];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Domaines</Text>

      {/* Ajouter domaine */}
      <TouchableOpacity style={styles.button} onPress={() => {/* logique ajout */}}>
        <Text style={styles.buttonText}>Ajouter un domaine</Text>
      </TouchableOpacity>

      {/* Liste domaines */}
      <Text style={styles.sectionTitle}>📚 Mes domaines</Text>
      {domaines.length === 0 ? (
        <View style={[styles.card, { alignItems: 'center', justifyContent: 'center', padding: 40 }]}>
          <Text style={{ fontSize: 48, marginBottom: 10 }}>📂</Text>
          <Text style={styles.subtitle}>Aucun domaine pour l’instant.</Text>
          <Text style={{ fontSize: 12, color: '#6c757d', marginTop: 5 }}>Ajoute ton premier domaine ci-dessus ↑</Text>
        </View>
      ) : (
        domaines.map((domain, index) => {
          const bgColor = colors[index % colors.length];
          return (
            <TouchableOpacity key={domain.id} onPress={() => navigation.navigate('Notions', { domain })}>
              <View style={[styles.smallCard, { backgroundColor: bgColor, marginBottom: 12 }]}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontWeight: 'bold', fontSize: 18, color: '#2d334a' }}>
                    {domain.nom}
                  </Text>
                  <Text style={{ fontSize: 13, color: '#6c757d', marginTop: 4 }}>
                    {domain.description || 'Clique pour voir les notions'}
                  </Text>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
                  <TouchableOpacity onPress={() => handleEdit(domain)} style={{ padding: 10 }}>
                    <Text style={{ color: '#4c6ef5', fontWeight: 'bold' }}>✏️</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => handleDelete(domain.id)} style={{ padding: 10 }}>
                    <Text style={{ color: '#dc3545', fontWeight: 'bold' }}>🗑️</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          );
        })
      )}
    </ScrollView>
  );
}