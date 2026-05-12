import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import styles from '../styles';
import CarteEvenement from '../components/CarteEvenement';

const API_URL = 'http://localhost:3001';

export default function Evenements({ token }) {
  const [evenements, setEvenements] = useState([]);
  const [titre, setTitre] = useState('');
  const [dateHeure, setDateHeure] = useState('');
  const [type, setType] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  function getOptions() {
    return {
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    };
  }

  async function loadEvenements() {
    try {
      const response = await fetch(`${API_URL}/api/evenements`, getOptions());
      const data = await response.json();
      setEvenements(data);
    } catch (error) {
      setError('Impossible de charger les événements.');
    }
  }

  useEffect(() => {
    loadEvenements();
  }, [token]);

  async function handleSave() {
    setError('');
    if (!titre.trim() || !dateHeure.trim()) {
      setError('Le titre et la date sont requis.');
      return;
    }
    try {
      const url = editingId ? `${API_URL}/api/evenements/${editingId}` : `${API_URL}/api/evenements`;
      const method = editingId ? 'PUT' : 'POST';
      const body = JSON.stringify({ titre, date_heure: dateHeure, type });
      const response = await fetch(url, { method, ...getOptions(), body });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || 'Erreur événement.');
        return;
      }
      setTitre('');
      setDateHeure('');
      setType('');
      setEditingId(null);
      loadEvenements();
    } catch (error) {
      setError('Problème de connexion au serveur.');
    }
  }

  async function handleDelete(id) {
    await fetch(`${API_URL}/api/evenements/${id}`, { method: 'DELETE', ...getOptions() });
    loadEvenements();
  }

  function handleEdit(event) {
    setTitre(event.titre);
    setDateHeure(event.date_heure);
    setType(event.type);
    setEditingId(event.id);
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={styles.title}>Événements</Text>
      <Text style={styles.subtitle}>Planifie des cours, examens ou rendez-vous.</Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>{editingId ? 'Modifier un événement' : 'Ajouter un événement'}</Text>
        <Text style={styles.label}>Titre</Text>
        <TextInput value={titre} onChangeText={setTitre} style={styles.input} placeholder="Titre de l’événement" />
        <Text style={styles.label}>Date & heure</Text>
        <TextInput
          value={dateHeure}
          onChangeText={setDateHeure}
          style={styles.input}
          placeholder="2026-05-20 14:30"
        />
        <Text style={styles.label}>Type</Text>
        <TextInput value={type} onChangeText={setType} style={styles.input} placeholder="Cours, examen, perso" />
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>{editingId ? 'Enregistrer' : 'Ajouter'}</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Liste des événements</Text>
      {evenements.length === 0 ? (
        <View style={styles.card}>
          <Text style={styles.subtitle}>Aucun événement planifié.</Text>
        </View>
      ) : (
        evenements.map((item) => (
          <CarteEvenement
            key={item.id}
            evenement={item}
            onEdit={() => handleEdit(item)}
            onDelete={() => handleDelete(item.id)}
          />
        ))
      )}
    </ScrollView>
  );
}
