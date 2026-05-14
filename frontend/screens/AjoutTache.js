import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  Alert, ActivityIndicator, ScrollView,
  KeyboardAvoidingView, Platform, StyleSheet,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { BASE_URL, getHeaders } from '../api';
import { COLORS, styles as S } from '../styles';

export default function AjoutTache() {
  const navigation = useNavigation();
  const route = useRoute();
  const { domaine, token } = route.params;

  // États du formulaire
  const [titre, setTitre] = useState('');
  const [description, setDescription] = useState('');
  // Date/heure par défaut : aujourd'hui à l'heure actuelle, format YYYY-MM-DD HH:MM
  const [dateHeure, setDateHeure] = useState(() => {
    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
  });
  const [loading, setLoading] = useState(false);

  // Envoi de la tâche à l'API
  async function creerTache() {
    if (!titre.trim()) {
      Alert.alert('Champ requis', 'Veuillez entrer un titre pour la tâche.');
      return;
    }
    if (!dateHeure.trim()) {
      Alert.alert('Champ requis', 'Veuillez entrer une date et heure.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/api/taches`, {
        method: 'POST',
        headers: getHeaders(token),
        body: JSON.stringify({
          id_domaine: domaine.id,
          titre: titre.trim(),
          description: description.trim(),
          date_heure: dateHeure.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        Alert.alert('Erreur', data.message || 'Impossible de créer la tâche.');
        return;
      }

      Alert.alert('✅ Succès', 'La tâche a été créée !', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch {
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
        {/* Indication du domaine */}
        <View style={local.domaineBadge}>
          <Text style={local.domaineText}>📚 {domaine.nom}</Text>
        </View>

        <Text style={[S.subtitle, { marginBottom: 20 }]}>Nouvelle tâche</Text>

        {/* Titre */}
        <Text style={S.label}>Titre de la tâche *</Text>
        <TextInput
          style={S.input}
          placeholder="ex: Réviser les fonctions..."
          value={titre}
          onChangeText={setTitre}
          maxLength={200}
        />

        {/* Description */}
        <Text style={S.label}>Description (optionnel)</Text>
        <TextInput
          style={[S.input, { height: 90, textAlignVertical: 'top' }]}
          placeholder="Détails, ressources, chapitres à revoir..."
          value={description}
          onChangeText={setDescription}
          multiline
          maxLength={500}
        />

        {/* Date et heure */}
        <Text style={S.label}>Date et heure *</Text>
        <TextInput
          style={S.input}
          // Format attendu : YYYY-MM-DD HH:MM
          placeholder="2026-05-13 14:00"
          value={dateHeure}
          onChangeText={setDateHeure}
        />
        <Text style={[S.textSmall, { marginTop: -8, marginBottom: 12 }]}>
          Format : AAAA-MM-JJ HH:MM (ex: 2026-05-13 14:00)
        </Text>

        {/* Bouton créer */}
        <TouchableOpacity style={S.button} onPress={creerTache} disabled={loading}>
          {loading
            ? <ActivityIndicator color={COLORS.white} />
            : <Text style={S.buttonText}>Créer la tâche</Text>}
        </TouchableOpacity>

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

const local = StyleSheet.create({
  domaineBadge: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 14,
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  domaineText: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 14,
  },
});
