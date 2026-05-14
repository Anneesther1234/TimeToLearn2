import React, { useState, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  Alert, ActivityIndicator, StyleSheet,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { BASE_URL, getHeaders } from '../api';
import { COLORS, styles as S } from '../styles';

export default function TachesMois({ token }) {
  const [taches, setTaches] = useState([]);
  const [loading, setLoading] = useState(true);

  async function chargerTachesMois() {
    try {
      const response = await fetch(`${BASE_URL}/api/taches/mois`, {
        headers: getHeaders(token),
      });
      const data = await response.json();
      setTaches(data);
    } catch {
      Alert.alert('Erreur', 'Impossible de charger les taches du mois.');
    } finally {
      setLoading(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      chargerTachesMois();
    }, [])
  );

  async function terminerTache(id) {
    try {
      await fetch(`${BASE_URL}/api/taches/${id}/terminer`, {
        method: 'PUT',
        headers: getHeaders(token),
      });
      setTaches(prev =>
        prev.map(t => t.id === id ? { ...t, terminee: 1, progression: 100 } : t)
      );
    } catch {
      Alert.alert('Erreur', 'Impossible de terminer la tache.');
    }
  }

  async function augmenterProgression(id, valeurActuelle) {
    const nouvelle = Math.min(100, valeurActuelle + 10);
    try {
      await fetch(`${BASE_URL}/api/taches/${id}/progression`, {
        method: 'PUT',
        headers: getHeaders(token),
        body: JSON.stringify({ progression: nouvelle }),
      });
      setTaches(prev =>
        prev.map(t => t.id === id ? { ...t, progression: nouvelle } : t)
      );
    } catch {
      Alert.alert('Erreur', 'Impossible de mettre a jour la progression.');
    }
  }

  function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      weekday: 'short', day: 'numeric', month: 'short',
      hour: '2-digit', minute: '2-digit',
    });
  }

  const terminees = taches.filter(t => t.terminee === 1).length;
  const enCours = taches.length - terminees;

  if (loading) {
    return (
      <View style={[S.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  function renderTache({ item }) {
    const estTerminee = item.terminee === 1;
    return (
      <View style={[S.card, estTerminee && {
        borderLeftWidth: 4,
        borderLeftColor: COLORS.success,
        opacity: 0.75,
      }]}>
        {/* Domaine */}
        <View style={S.badge}>
          <Text style={S.badgeText}>{item.nom_domaine}</Text>
        </View>

        {/* Titre */}
        <Text style={[
          S.subtitle,
          estTerminee && { textDecorationLine: 'line-through', color: COLORS.textGray },
        ]}>
          {item.titre}
        </Text>

        {/* Date */}
        <View style={local.infoRow}>
          <Ionicons name="calendar-outline" size={13} color={COLORS.textGray} />
          <Text style={[S.textSmall, { marginLeft: 4 }]}>{formatDate(item.date_heure)}</Text>
        </View>

        {/* Barre de progression */}
        <View style={[S.progressBar, { marginTop: 8 }]}>
          <View
            style={[
              S.progressFill,
              { width: `${item.progression}%` },
              estTerminee && { backgroundColor: COLORS.success },
            ]}
          />
        </View>
        <Text style={[S.textSmall, { marginTop: 4 }]}>{item.progression}%</Text>

        {/* Boutons ou badge */}
        {estTerminee ? (
          <View style={[S.badgeSuccess, { marginTop: 8 }]}>
            <Text style={S.badgeSuccessText}>Terminee</Text>
          </View>
        ) : (
          <View style={local.actionBtns}>
            <TouchableOpacity
              style={local.btnPlus}
              onPress={() => augmenterProgression(item.id, item.progression)}
            >
              <Ionicons name="trending-up-outline" size={14} color={COLORS.primary} />
              <Text style={local.btnPlusText}>+10%</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={local.btnTerminer}
              onPress={() => terminerTache(item.id)}
            >
              <Ionicons name="checkmark-circle-outline" size={14} color={COLORS.success} />
              <Text style={local.btnTerminerText}>Terminer</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  }

  const nomMois = new Date().toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background }}>
      {/* En-tete avec plus d'espace en haut */}
      <View style={local.header}>
        <Text style={S.title}>
          {nomMois.charAt(0).toUpperCase() + nomMois.slice(1)}
        </Text>

        {/* Mini statistiques */}
        <View style={[S.row, { marginTop: 14, gap: 10 }]}>
          <View style={local.miniStat}>
            <Text style={[local.miniStatNum, { color: COLORS.primary }]}>{taches.length}</Text>
            <Text style={S.textSmall}>Total</Text>
          </View>
          <View style={local.miniStat}>
            <Text style={[local.miniStatNum, { color: COLORS.warning }]}>{enCours}</Text>
            <Text style={S.textSmall}>En cours</Text>
          </View>
          <View style={local.miniStat}>
            <Text style={[local.miniStatNum, { color: COLORS.success }]}>{terminees}</Text>
            <Text style={S.textSmall}>Terminees</Text>
          </View>
        </View>
      </View>

      <FlatList
        data={taches}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderTache}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}
        ListEmptyComponent={
          <View style={S.emptyContainer}>
            <Ionicons name="calendar-outline" size={52} color={COLORS.border} />
            <Text style={S.emptyText}>Aucune tache ce mois-ci</Text>
          </View>
        }
      />
    </View>
  );
}

const local = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: 52,     // Espace supplementaire en haut
    paddingBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  miniStat: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  miniStatNum: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  actionBtns: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  btnPlus: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    backgroundColor: COLORS.primaryLight,
    borderRadius: 10,
    paddingVertical: 9,
  },
  btnPlusText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  btnTerminer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    backgroundColor: '#E8FAF5',
    borderRadius: 10,
    paddingVertical: 9,
  },
  btnTerminerText: {
    color: COLORS.success,
    fontSize: 13,
    fontWeight: '700',
  },
});
