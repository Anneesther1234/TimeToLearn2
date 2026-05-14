import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  Alert, ActivityIndicator, KeyboardAvoidingView,
  Platform, ScrollView,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { BASE_URL, getHeaders } from '../api';
import { COLORS, styles as S } from '../styles';

export default function AjoutDomaine() {
  const navigation = useNavigation();
  const route = useRoute();
  const { token } = route.params; 

  // États du formulaire
  const [nom, setNom] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  // Envoi du formulaire à l'API
  async function creerDomaine() {
    // Validation simple
    if (!nom.trim()) {
      Alert.alert('Champ requis', 'Veuillez entrer un nom pour le domaine.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/api/domaines`, {
        method: 'POST',
        headers: getHeaders(token),
        body: JSON.stringify({ nom: nom.trim(), description: description.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        Alert.alert('Erreur', data.message || 'Impossible de créer le domaine.');
        return;
      }

      Alert.alert('✅ Succès', `Le domaine "${nom}" a été créé !`, [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      Alert.alert('Erreur réseau', 'Impossible de contacter le serveur.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: COLORS.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={{ padding: 24 }}>
        {/* Illustration */}
        <Text style={{ fontSize: 48, textAlign: 'center', marginBottom: 16 }}>📚</Text>
        <Text style={[S.subtitle, { textAlign: 'center', marginBottom: 24 }]}>
          Nouveau domaine d'études
        </Text>

        {/* Champ : Nom du domaine */}
        <Text style={S.label}>Nom du domaine *</Text>
        <TextInput
          style={S.input}
          placeholder="ex: Mathématiques, Anglais, Histoire..."
          value={nom}
          onChangeText={setNom}
          maxLength={150}
        />

        {/* Champ : Description (optionnel) */}
        <Text style={S.label}>Description (optionnel)</Text>
        <TextInput
          style={[S.input, { height: 100, textAlignVertical: 'top' }]}
          placeholder="Décris ce que tu vas étudier dans ce domaine..."
          value={description}
          onChangeText={setDescription}
          multiline
          maxLength={500}
        />

        {/* Bouton de création */}
        <TouchableOpacity style={S.button} onPress={creerDomaine} disabled={loading}>
          {loading
            ? <ActivityIndicator color={COLORS.white} />
            : <Text style={S.buttonText}>Créer le domaine</Text>}
        </TouchableOpacity>

        {/* Bouton annuler */}
        <TouchableOpacity
          style={[S.buttonOutline, { marginTop: 12 }]}
          onPress={() => navigation.goBack()}
        >
          <Text style={S.buttonOutlineText}>Annuler</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
