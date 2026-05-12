import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import styles from '../styles';

const API_URL = 'http://localhost:3001';

export default function Revisions({ token }) {
  const [revisions, setRevisions] = useState([]);
  const [titre, setTitre] = useState('');
  const [datePrevue, setDatePrevue] = useState('');
  const [progression, setProgression] = useState('0');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  function getOptions() {
    return {
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    };
  }

  async function loadRevisions() {
    try {
      const response = await fetch(`${API_URL}/api/revisions`, getOptions());
      const data = await response.json();
      setRevisions(data);
    } catch (error) {
      setError('Impossible de charger les révisions.');
    }
  }

  useEffect(() => {
    loadRevisions();
  }, [token]);

  async function handleSave() {
    setError('');
    if (!titre.trim() || !datePrevue.trim()) {
      setError('Le titre et la date sont requis.');
      return;
    }

    const payload = {
      titre,
      date_prevue: datePrevue,
      progression: Number(progression) || 0,
    };

    try {
      const url = editingId ? `${API_URL}/api/revisions/${editingId}` : `${API_URL}/api/revisions`;
      const method = editingId ? 'PUT' : 'POST';
      const response = await fetch(url, { method, ...getOptions(), body: JSON.stringify(payload) });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || 'Erreur révision.');
        return;
      }
      setTitre('');
      setDatePrevue('');
      setProgression('0');
      setEditingId(null);
      loadRevisions();
    } catch (error) {
      setError('Problème de connexion au serveur.');
    }
  }

  async function handleDelete(id) {
    await fetch(`${API_URL}/api/revisions/${id}`, { method: 'DELETE', ...getOptions() });
    loadRevisions();
  }

  function handleEdit(item) {
    setTitre(item.titre);
    setDatePrevue(item.date_prevue);
    setProgression(String(item.progression || 0));
    setEditingId(item.id);
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={styles.title}>Révisions</Text>
      <Text style={styles.subtitle}>Planifie tes prochaines révisions ici.</Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>{editingId ? 'Modifier une révision' : 'Nouvelle révision'}</Text>
        <Text style={styles.label}>Titre</Text>
        <TextInput value={titre} onChangeText={setTitre} style={styles.input} placeholder="Titre de la révision" />
        <Text style={styles.label}>Date prévue</Text>
        <TextInput
          value={datePrevue}
          onChangeText={setDatePrevue}
          style={styles.input}
          placeholder="2026-05-20"
        />
        <Text style={styles.label}>Progression (%)</Text>
        <TextInput
          value={progression}
          onChangeText={setProgression}
          keyboardType="numeric"
          style={styles.input}
          placeholder="0"
        />
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>{editingId ? 'Mettre à jour' : 'Ajouter'}</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Révisions à venir</Text>
      {revisions.length === 0 ? (
        <View style={styles.card}>
          <Text style={styles.subtitle}>Aucune révision planifiée.</Text>
        </View>
      ) : (
        revisions.map((item) => (
          <View key={item.id} style={[styles.card, { backgroundColor: '#f8f9ff' }]}> 
            <View style={styles.row}>
              <Text style={{ fontWeight: '700', fontSize: 16 }}>{item.titre}</Text>
              <Text style={styles.badgeText}>{item.progression || 0}%</Text>
            </View>
            <Text style={styles.subtitle}>{item.date_prevue}</Text>
            <View style={[styles.row, { marginTop: 12 }]}> 
              <TouchableOpacity style={styles.smallButton} onPress={() => handleEdit(item)}>
                <Text style={{ color: '#4c6ef5', fontWeight: '700' }}>Modifier</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.smallButton, { backgroundColor: '#ffe9eb' }]} onPress={() => handleDelete(item.id)}>
                <Text style={{ color: '#bf2a2a', fontWeight: '700' }}>Supprimer</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}
