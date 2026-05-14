import React, { useState, useCallback } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  RefreshControl, ActivityIndicator, StyleSheet, Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { BASE_URL, getHeaders } from '../api';
import { COLORS, styles as S } from '../styles';

export default function Accueil({ token, userNom, onLogout }) {
  const [tachesJour, setTachesJour] = useState([]);
  const [totalNonTerminees, setTotalNonTerminees] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  async function chargerDonnees() {
    try {
      const r1 = await fetch(`${BASE_URL}/api/taches/aujourd-hui`, {
        headers: getHeaders(token),
      });
      const taches = await r1.json();
      setTachesJour(taches);

      const r2 = await fetch(`${BASE_URL}/api/taches/non-terminees/count`, {
        headers: getHeaders(token),
      });
      const data = await r2.json();
      setTotalNonTerminees(data.total);
    } catch (error) {
      console.error('Erreur chargement accueil :', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      chargerDonnees();
    }, [])
  );

  function getGreeting() {
    const heure = new Date().getHours();
    if (heure < 12) return 'Bonjour';
    if (heure < 18) return 'Bon apres-midi';
    return 'Bonsoir';
  }

  function formatHeure(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  }

  // Augmenter la progression de 10%
  async function augmenterProgression(id, valeurActuelle) {
    const nouvelle = Math.min(100, valeurActuelle + 10);
    try {
      await fetch(`${BASE_URL}/api/taches/${id}/progression`, {
        method: 'PUT',
        headers: getHeaders(token),
        body: JSON.stringify({ progression: nouvelle }),
      });
      setTachesJour(prev =>
        prev.map(t => t.id === id ? { ...t, progression: nouvelle } : t)
      );
    } catch {
      Alert.alert('Erreur', 'Impossible de mettre a jour la progression.');
    }
  }

  // Marquer comme terminee
  async function terminerTache(id) {
    try {
      await fetch(`${BASE_URL}/api/taches/${id}/terminer`, {
        method: 'PUT',
        headers: getHeaders(token),
      });
      setTachesJour(prev =>
        prev.map(t => t.id === id ? { ...t, terminee: 1, progression: 100 } : t)
      );
    } catch {
      Alert.alert('Erreur', 'Impossible de terminer la tache.');
    }
  }

  // Confirmation avant deconnexion
  function confirmerDeconnexion() {
    Alert.alert(
      'Deconnexion',
      'Veux-tu vraiment te deconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Deconnecter', style: 'destructive', onPress: onLogout },
      ]
    );
  }

  if (loading) {
    return (
      <View style={[S.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <ScrollView
      style={S.scrollContainer}
      contentContainerStyle={{ padding: 20, paddingTop: 52, paddingBottom: 40 }}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => { setRefreshing(true); chargerDonnees(); }}
        />
      }
    >
      {/* En-tete : salutation + bouton deconnexion */}
      <View style={local.headerCard}>
        <View style={local.headerRow}>
          <View>
            <Text style={local.greeting}>{getGreeting()},</Text>
            <Text style={local.userName}>{userNom}</Text>
            <Text style={local.date}>
              {new Date().toLocaleDateString('fr-FR', {
                weekday: 'long', day: 'numeric', month: 'long',
              })}
            </Text>
          </View>
          {/* Bouton deconnexion */}
          <TouchableOpacity style={local.logoutBtn} onPress={confirmerDeconnexion}>
            <Ionicons name="log-out-outline" size={22} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Stats */}
      <View style={local.statsRow}>
        <View style={[local.statCard, { backgroundColor: COLORS.primaryLight }]}>
          <Text style={local.statNumber}>{totalNonTerminees}</Text>
          <Text style={local.statLabel}>taches a faire</Text>
        </View>
        <View style={[local.statCard, { backgroundColor: '#FFF3E0' }]}>
          <Text style={[local.statNumber, { color: COLORS.warning }]}>{tachesJour.length}</Text>
          <Text style={local.statLabel}>taches aujourd'hui</Text>
        </View>
      </View>

      {/* Taches du jour */}
      <Text style={S.sectionTitle}>Taches du jour</Text>

      {tachesJour.length === 0 ? (
        <View style={S.card}>
          <Text style={[S.textGray, { textAlign: 'center' }]}>Aucune tache pour aujourd'hui !</Text>
        </View>
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {tachesJour.map((tache) => (
            <View key={tache.id} style={local.tacheCard}>
              {/* Domaine */}
              <View style={S.badge}>
                <Text style={S.badgeText}>{tache.nom_domaine}</Text>
              </View>

              {/* Titre */}
              <Text style={local.tacheTitre} numberOfLines={2}>{tache.titre}</Text>

              {/* Heure */}
              <View style={local.infoRow}>
                <Ionicons name="time-outline" size={13} color={COLORS.textGray} />
                <Text style={[S.textSmall, { marginLeft: 4 }]}>{formatHeure(tache.date_heure)}</Text>
              </View>

              {/* Barre de progression */}
              <View style={[S.progressBar, { marginTop: 10 }]}>
                <View
                  style={[
                    S.progressFill,
                    { width: `${tache.progression}%` },
                    tache.terminee === 1 && { backgroundColor: COLORS.success },
                  ]}
                />
              </View>
              <Text style={[S.textSmall, { marginTop: 4 }]}>{tache.progression}%</Text>

              {/* Boutons d'action */}
              {tache.terminee === 1 ? (
                <View style={[S.badgeSuccess, { marginTop: 8 }]}>
                  <Text style={S.badgeSuccessText}>Terminee</Text>
                </View>
              ) : (
                <View style={local.actionBtns}>
                  <TouchableOpacity
                    style={local.btnPlus}
                    onPress={() => augmenterProgression(tache.id, tache.progression)}
                  >
                    <Ionicons name="trending-up-outline" size={14} color={COLORS.primary} />
                    <Text style={local.btnPlusText}>+10%</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={local.btnTerminer}
                    onPress={() => terminerTache(tache.id)}
                  >
                    <Ionicons name="checkmark-circle-outline" size={14} color={COLORS.success} />
                    <Text style={local.btnTerminerText}>OK</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          ))}
        </ScrollView>
      )}

      {/* Conseil du jour */}
      <View style={[S.card, { marginTop: 20, backgroundColor: '#FFF8E1', flexDirection: 'row', gap: 10 }]}>
        <Ionicons name="bulb-outline" size={20} color="#F59E0B" style={{ marginTop: 1 }} />
        <Text style={{ fontSize: 14, color: '#795548', lineHeight: 20, flex: 1 }}>
          <Text style={{ fontWeight: 'bold' }}>Conseil :</Text> Commence par les taches
          les plus difficiles le matin, quand ton energie est au maximum !
        </Text>
      </View>
    </ScrollView>
  );
}

const local = StyleSheet.create({
  headerCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 22,
    marginBottom: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  greeting: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
  },
  userName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 2,
  },
  date: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 6,
    textTransform: 'capitalize',
  },
  logoutBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 10,
    padding: 8,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textGray,
    textAlign: 'center',
    marginTop: 4,
  },
  tacheCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    width: 190,
    marginRight: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
  },
  tacheTitre: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textDark,
    marginVertical: 8,
    minHeight: 40,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionBtns: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 10,
  },
  btnPlus: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    backgroundColor: COLORS.primaryLight,
    borderRadius: 8,
    paddingVertical: 7,
  },
  btnPlusText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  btnTerminer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    backgroundColor: '#E8FAF5',
    borderRadius: 8,
    paddingVertical: 7,
  },
  btnTerminerText: {
    color: COLORS.success,
    fontSize: 12,
    fontWeight: '700',
  },
});
