import React, { useState, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  Alert, ActivityIndicator, StyleSheet,
} from 'react-native';
import { useNavigation, useRoute, useFocusEffect } from '@react-navigation/native';
import { BASE_URL, getHeaders } from '../api';
import { COLORS, styles as S } from '../styles';

export default function Taches() {
  const navigation = useNavigation();
  const route = useRoute();
  // Les paramètres sont passés depuis la page Domaines
  const { domaine, token } = route.params;

  const [taches, setTaches] = useState([]);
  const [loading, setLoading] = useState(true);

  // Charger les tâches du domaine
  async function chargerTaches() {
    try {
      const response = await fetch(`${BASE_URL}/api/taches/domaine/${domaine.id}`, {
        headers: getHeaders(token),
      });
      const data = await response.json();
      setTaches(data);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de charger les tâches.');
    } finally {
      setLoading(false);
    }
  }

  // Rafraîchir quand on revient sur la page
  useFocusEffect(
    useCallback(() => {
      chargerTaches();
    }, [])
  );

  // Marquer une tâche comme terminée
  async function terminerTache(id) {
    try {
      await fetch(`${BASE_URL}/api/taches/${id}/terminer`, {
        method: 'PUT',
        headers: getHeaders(token),
      });
      // Mettre à jour l'état local directement, sans recharger tout
      setTaches(prev =>
        prev.map(t => t.id === id ? { ...t, terminee: 1, progression: 100 } : t)
      );
    } catch {
      Alert.alert('Erreur', 'Impossible de terminer la tâche.');
    }
  }

  // Modifier la progression avec un bouton simple (+10%)
  async function modifierProgression(id, valeurActuelle) {
    // On ajoute 10% à chaque appui, jusqu'à 100
    const nouvelleValeur = Math.min(100, valeurActuelle + 10);

    try {
      await fetch(`${BASE_URL}/api/taches/${id}/progression`, {
        method: 'PUT',
        headers: getHeaders(token),
        body: JSON.stringify({ progression: nouvelleValeur }),
      });
      // Mise à jour locale
      setTaches(prev =>
        prev.map(t => t.id === id ? { ...t, progression: nouvelleValeur } : t)
      );
    } catch {
      Alert.alert('Erreur', 'Impossible de mettre à jour la progression.');
    }
  }

  // Formate la date en français
  function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
    });
  }

  if (loading) {
    return (
      <View style={[S.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  // Rendu d'une carte de tâche
  function renderTache({ item }) {
    const estTerminee = item.terminee === 1;

    return (
      <View style={[S.card, estTerminee && local.cardTerminee]}>
        {/* Titre + badge terminée */}
        <View style={S.row}>
          <Text style={[S.subtitle, { flex: 1 }, estTerminee && local.textBarre]}>
            {item.titre}
          </Text>
          {estTerminee && (
            <View style={S.badgeSuccess}>
              <Text style={S.badgeSuccessText}>✓</Text>
            </View>
          )}
        </View>

        {/* Description si elle existe */}
        {item.description ? (
          <Text style={[S.textGray, { marginBottom: 8 }]}>{item.description}</Text>
        ) : null}

        {/* Date */}
        <Text style={S.textSmall}>📅 {formatDate(item.date_heure)}</Text>

        {/* Barre de progression */}
        <View style={[S.progressBar, { marginTop: 10 }]}>
          <View
            style={[
              S.progressFill,
              { width: `${item.progression}%` },
              estTerminee && { backgroundColor: COLORS.success }
            ]}
          />
        </View>
        <Text style={[S.textSmall, { marginTop: 4 }]}>
          Progression : {item.progression}%
        </Text>

        {/* Boutons d'action (seulement si pas terminée) */}
        {!estTerminee && (
          <View style={[S.row, { marginTop: 12, gap: 8 }]}>
            {/* Bouton +10% progression */}
            <TouchableOpacity
              style={[local.actionBtn, { backgroundColor: COLORS.primaryLight }]}
              onPress={() => modifierProgression(item.id, item.progression)}
            >
              <Text style={[local.actionBtnText, { color: COLORS.primary }]}>
                +10% 📈
              </Text>
            </TouchableOpacity>

            {/* Bouton terminer */}
            <TouchableOpacity
              style={[local.actionBtn, { backgroundColor: '#E8FAF5' }]}
              onPress={() => terminerTache(item.id)}
            >
              <Text style={[local.actionBtnText, { color: COLORS.success }]}>
                Terminée ✓
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background }}>
      {/* En-tête avec le nom du domaine */}
      <View style={local.header}>
        <Text style={S.title}>{domaine.nom}</Text>
        <Text style={S.textGray}>
          {taches.filter(t => t.terminee === 0).length} tâche(s) en cours
        </Text>
      </View>

      <FlatList
        data={taches}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderTache}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}
        ListEmptyComponent={
          <View style={S.emptyContainer}>
            <Text style={{ fontSize: 48 }}>📝</Text>
            <Text style={S.emptyText}>Aucune tâche dans ce domaine</Text>
          </View>
        }
      />

      {/* Bouton + pour ajouter une tâche */}
      <TouchableOpacity
        style={S.fab}
        onPress={() => navigation.navigate('AjoutTache', { domaine, token })}
      >
        <Text style={S.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const local = StyleSheet.create({
  header: {
    padding: 20,
    paddingBottom: 8,
  },
  cardTerminee: {
    opacity: 0.7,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.success,
  },
  textBarre: {
    textDecorationLine: 'line-through',
    color: COLORS.textGray,
  },
  actionBtn: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  actionBtnText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
