import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import styles from '../styles';

const API_URL = 'http://localhost:3001';

export default function Quiz({ token }) {
  const [domaines, setDomaines] = useState([]);
  const [selectedDomainId, setSelectedDomainId] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!token) {
      return;
    }
    fetch(`${API_URL}/api/domaines`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => res.json())
      .then(setDomaines)
      .catch(() => setMessage('Impossible de charger les domaines.'));
  }, [token]);

  async function handleGenerate() {
    setMessage('');
    setQuestions([]);
    setScore(null);
    if (!selectedDomainId) {
      setMessage('Sélectionne un domaine.');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/quiz/generate/${selectedDomainId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (!response.ok) {
        setMessage(data.message || 'Erreur de génération.');
        return;
      }
      setQuestions(data.questions || []);
      setAnswers({});
    } catch (error) {
      setMessage('Problème de connexion au serveur.');
    }
  }

  function handleAnswer(questionId, value) {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }

  function handleSubmit() {
    let correct = 0;
    questions.forEach((question) => {
      const answer = (answers[question.id] || '').trim().toLowerCase();
      if (answer === question.answer.trim().toLowerCase()) {
        correct += 1;
      }
    });
    setScore(questions.length ? Math.round((correct / questions.length) * 100) : 0);
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={styles.title}>Quiz</Text>
      <Text style={styles.subtitle}>Génère un quiz basé sur les notions d’un domaine.</Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Choisir un domaine</Text>
        {domaines.length === 0 ? (
          <Text style={styles.subtitle}>Aucun domaine trouvé, ajoute-en dans « Domaines ».</Text>
        ) : (
          domaines.map((domain) => (
            <TouchableOpacity
              key={domain.id}
              style={[
                styles.smallCard,
                selectedDomainId === domain.id && { backgroundColor: '#dfe7ff' },
              ]}
              onPress={() => setSelectedDomainId(domain.id)}
            >
              <Text style={{ fontWeight: '700' }}>{domain.nom}</Text>
              <Text style={styles.subtitle}>{domain.description}</Text>
            </TouchableOpacity>
          ))
        )}

        <TouchableOpacity style={styles.button} onPress={handleGenerate}>
          <Text style={styles.buttonText}>Générer le quiz</Text>
        </TouchableOpacity>
        {message ? <Text style={styles.errorText}>{message}</Text> : null}
      </View>

      {questions.length > 0 && (
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Questions</Text>
          {questions.map((question) => (
            <View key={question.id} style={{ marginBottom: 14 }}>
              <Text style={{ fontWeight: '700', fontSize: 16 }}>{question.question}</Text>
              <TextInput
                value={answers[question.id] || ''}
                onChangeText={(text) => handleAnswer(question.id, text)}
                style={styles.input}
                placeholder="Ta réponse"
              />
            </View>
          ))}
          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Valider</Text>
          </TouchableOpacity>
          {score !== null && (
            <Text style={[styles.sectionTitle, { marginTop: 14 }]}>Ton score : {score}%</Text>
          )}
        </View>
      )}
    </ScrollView>
  );
}
