import React, { useState, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  Alert, ActivityIndicator, StyleSheet,
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { BASE_URL, getHeaders } from '../api';
import { COLORS, styles as S } from '../styles';

// Tableau de couleurs pour différencier visuellement les domaines
const DOMAIN_COLORS = ['#6C63FF', '#FF6584', '#43D9AD', '#FFB347', '#5C9BF5', '#C67BE8'];

export default function Domaines({ token }) {
  const navigation = useNavigation();
  const [domaines, setDomaines] = useState([]);
  const [loading, setLoading] = useState(true);

  // Charger les domaines depuis l'API
  async function chargerDomaines() {
    try {
      const response = await fetch(`${BASE_URL}/api/domaines`, {
        headers: getHeaders(token),
      });
      const data = await response.json();
      setDomaines(data);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de charger les domaines.');
    } finally {
      setLoading(false);
    }
  }

  // Recharger à chaque fois que la page est affichée
  useFocusEffect(
    useCallback(() => {
      chargerDomaines();
    }, [])
  );

  // Supprimer un domaine après confirmation
  async function supprimerDomaine(id, nom) {
    Alert.alert(
      'Supprimer le domaine ?',
      `"${nom}" et toutes ses tâches seront supprimés.`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer', style: 'destructive',
          onPress: async () => {
            try {
              await fetch(`${BASE_URL}/api/domaines/${id}`, {
                method: 'DELETE',
                headers: getHeaders(token),
              });
              // On retire le domaine de l'état local sans recharger toute la liste
              setDomaines(prev => prev.filter(d => d.id !== id));
            } catch {
              Alert.alert('Erreur', 'Impossible de supprimer le domaine.');
            }
          },
        },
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

  // Rendu d'une carte de domaine
  function renderDomaine({ item, index }) {
    // Couleur cyclique selon l'index
    const couleur = DOMAIN_COLORS[index % DOMAIN_COLORS.length];

    return (
      <TouchableOpacity
        style={local.domaineCard}
        // Naviguer vers les tâches de ce domaine
        onPress={() => navigation.navigate('Taches', { domaine: item, token })}
        activeOpacity={0.85}
      >
        {/* Bande colorée à gauche */}
        <View style={[local.colorStripe, { backgroundColor: couleur }]} />

        <View style={local.cardContent}>
          <View style={S.row}>
            {/* Initiale du domaine dans un cercle coloré */}
            <View style={[local.avatar, { backgroundColor: couleur + '22' }]}>
              <Text style={[local.avatarText, { color: couleur }]}>
                {item.nom.charAt(0).toUpperCase()}
              </Text>
            </View>

            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={S.subtitle} numberOfLines={1}>{item.nom}</Text>
              {item.description ? (
                <Text style={S.textGray} numberOfLines={2}>{item.description}</Text>
              ) : null}
            </View>

            {/* Bouton supprimer */}
            <TouchableOpacity
              onPress={() => supprimerDomaine(item.id, item.nom)}
              style={local.deleteBtn}
            >
              <Text style={local.deleteBtnText}>🗑</Text>
            </TouchableOpacity>
          </View>

          {/* Lien vers les tâches */}
          <Text style={[local.voirTaches, { color: couleur }]}>
            Voir les tâches →
          </Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background }}>
      {/* En-tête */}
      <View style={local.header}>
        <Text style={S.title}>📚 Mes domaines</Text>
        <Text style={S.textGray}>{domaines.length} domaine{domaines.length !== 1 ? 's' : ''}</Text>
      </View>

      {/* Liste des domaines */}
      <FlatList
        data={domaines}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderDomaine}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}
        ListEmptyComponent={
          <View style={S.emptyContainer}>
            <Text style={{ fontSize: 48 }}>📂</Text>
            <Text style={S.emptyText}>Aucun domaine pour l'instant</Text>
            <Text style={S.textSmall}>Appuie sur + pour en ajouter un</Text>
          </View>
        }
      />

      {/* Bouton flottant pour ajouter un domaine */}
      <TouchableOpacity
        style={S.fab}
        onPress={() => navigation.navigate('AjoutDomaine', { token })}
      >
        <Text style={S.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const local = StyleSheet.create({
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  domaineCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    marginBottom: 12,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
  },
  colorStripe: {
    width: 6,
  },
  cardContent: {
    flex: 1,
    padding: 14,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  voirTaches: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 10,
  },
  deleteBtn: {
    padding: 6,
  },
  deleteBtnText: {
    fontSize: 18,
  },
});
