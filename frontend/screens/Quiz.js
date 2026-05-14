import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, ActivityIndicator, Alert, StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BASE_URL, getHeaders } from '../api';
import { COLORS, styles as S } from '../styles';

// Etats possibles de la page
const ETATS = {
  FORMULAIRE: 'formulaire',   // Saisie de la notion
  CHARGEMENT: 'chargement',   // Generation du quiz en cours
  QUIZ: 'quiz',               // Quiz en cours
  RESULTATS: 'resultats',     // Affichage des resultats
};

export default function Quiz({ token }) {
  const [etat, setEtat] = useState(ETATS.FORMULAIRE);
  const [notion, setNotion] = useState('');
  const [nombreQuestions, setNombreQuestions] = useState(5);
  const [questions, setQuestions] = useState([]);
  const [indexQuestion, setIndexQuestion] = useState(0);
  const [reponseSelectionnee, setReponseSelectionnee] = useState(null);
  const [reponseValidee, setReponseValidee] = useState(false);
  const [score, setScore] = useState(0);
  const [detailsReponses, setDetailsReponses] = useState([]); // Pour le recapitulatif

  async function genererQuiz() {
    Alert.alert('Erreur','En cours de dévéloppement');
    
  }
    return (
      <ScrollView
        style={S.scrollContainer}
        contentContainerStyle={{ padding: 20, paddingTop: 52, paddingBottom: 40 }}
      >
        <View style={local.headerSection}>
          <Ionicons name="help-circle-outline" size={48} color={COLORS.primary} />
          <Text style={[S.title, { marginTop: 10 }]}>Creer un quiz</Text>
          <Text style={S.textGray}>Saisis une notion et genere des questions automatiquement</Text>
        </View>

        <Text style={S.label}>Notion a tester *</Text>
        <TextInput
          style={S.input}
          placeholder="ex: Les fonctions en mathematiques, La Revolution francaise..."
          value={notion}
          onChangeText={setNotion}
          multiline
        />

        {/* Choix du nombre de questions */}
        <Text style={[S.label, { marginTop: 8 }]}>Nombre de questions</Text>
        <View style={local.nbQuestionsRow}>
          {[3, 5, 7, 10].map(n => (
            <TouchableOpacity
              key={n}
              style={[local.nbBtn, nombreQuestions === n && local.nbBtnActif]}
              onPress={() => setNombreQuestions(n)}
            >
              <Text style={[local.nbBtnText, nombreQuestions === n && local.nbBtnTextActif]}>
                {n}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={[S.button, { marginTop: 24 }]} onPress={genererQuiz}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Text style={S.buttonText}>Generer le quiz</Text>
          </View>
        </TouchableOpacity>

        {/* Info sur le fonctionnement */}
        <View style={[S.card, { marginTop: 20, backgroundColor: COLORS.primaryLight }]}>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <Ionicons name="information-circle-outline" size={20} color={COLORS.primary} />
            <Text style={[S.text, { flex: 1, color: COLORS.primary }]}>
              Le quiz est genere par l'API a partir des notions enregistrées.
            </Text>
          </View>
        </View>
      </ScrollView>
    );

}

const local = StyleSheet.create({
  headerSection: {
    alignItems: 'center',
    marginBottom: 28,
  },
  nbQuestionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  nbBtn: {
    flex: 1,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  nbBtnActif: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  nbBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textGray,
  },
  nbBtnTextActif: {
    color: COLORS.primary,
  },
  quizHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  quizCounter: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  quizScore: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
  questionText: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.textDark,
    lineHeight: 24,
  },
  reponseCard: {
    borderRadius: 14,
    marginTop: 10,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  reponseInner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  reponseLetter: {
    fontSize: 16,
    fontWeight: '800',
    width: 24,
  },
  reponseText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 20,
  },
  resultatHeader: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
  },
  resultatMention: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginTop: 12,
  },
  resultatScore: {
    fontSize: 40,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginTop: 4,
  },
});
