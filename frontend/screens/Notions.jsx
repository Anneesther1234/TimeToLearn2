import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import styles from '../styles';
import CarteNotion from '../components/CarteNotion';

const API_URL = 'http://localhost:3001';

export default function Notions({ route, token, navigation }) {
  const domain = route.params?.domain;
  const [notions, setNotions] = useState([]);
  const [titre, setTitre] = useState('');
  const [contenu, setContenu] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (domain && token) {
      loadNotions();
    }
  }, [domain, token]);

  function getOptions() {
    return {
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    };
  }

  async function loadNotions() {
    try {
      const response = await fetch(`${API_URL}/api/notions/domaines/${domain.id}`, getOptions());
      const data = await response.json();
      setNotions(data);
    } catch (error) {
      setError('Impossible de charger les notions.');
    }
  }

  async function handleSave() {
    setError('');
    if (!titre.trim()) {
      setError('Le titre est requis.');
      return;
    }

    try {
      const url = editingId ? `${API_URL}/api/notions/${editingId}` : `${API_URL}/api/notions`;
      const method = editingId ? 'PUT' : 'POST';
      const body = JSON.stringify({ titre, contenu, id_domaine: domain.id });
      const response = await fetch(url, { method, ...getOptions(), body });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || 'Erreur de notion.');
        return;
      }
      setTitre('');
      setContenu('');
      setEditingId(null);
      loadNotions();
    } catch (error) {
      setError('Problème de connexion au serveur.');
    }
  }

  async function handleDelete(id) {
    await fetch(`${API_URL}/api/notions/${id}`, { method: 'DELETE', ...getOptions() });
    loadNotions();
  }

  function handleEdit(notion) {
    setTitre(notion.titre);
    setContenu(notion.contenu);
    setEditingId(notion.id);
  }

  if (!domain) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Notions</Text>
        <Text style={styles.subtitle}>Choisis d’abord un domaine dans l’onglet Domaines.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={styles.row}>
        <View>
          <Text style={styles.title}>Notions de {domain.nom}</Text>
          <Text style={styles.subtitle}>{domain.description}</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('MainTabs', { screen: 'Domaines' })}>
          <Text style={styles.textButton}>Retour</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>{editingId ? 'Modifier une notion' : 'Ajouter une notion'}</Text>
        <Text style={styles.label}>Titre</Text>
        <TextInput value={titre} onChangeText={setTitre} style={styles.input} placeholder="Titre de la notion" />
        <Text style={styles.label}>Contenu</Text>
        <TextInput
          value={contenu}
          onChangeText={setContenu}
          style={[styles.input, { height: 100 }]}
          placeholder="Description ou définition"
          multiline
        />
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>{editingId ? 'Enregistrer' : 'Ajouter'}</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Mes notions</Text>
      {notions.length === 0 ? (
        <View style={styles.card}>
          <Text style={styles.subtitle}>Aucune notion dans ce domaine pour l’instant.</Text>
        </View>
      ) : (
        notions.map((notion) => (
          <CarteNotion
            key={notion.id}
            notion={notion}
            onEdit={() => handleEdit(notion)}
            onDelete={() => handleDelete(notion.id)}
          />
        ))
      )}
    </ScrollView>
  );
}
