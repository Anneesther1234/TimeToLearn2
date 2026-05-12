import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import styles from '../styles';

const API_URL = 'http://localhost:3001';

export default function Inscription({ navigation, onLogin }) {
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit() {
    setMessage('');
    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom, email, mot_de_passe: motDePasse }),
      });
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || 'Erreur pendant l’inscription.');
        return;
      }
      onLogin(data);
    } catch (error) {
      setMessage('Impossible de contacter le serveur.');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Créer un compte</Text>
      <Text style={styles.subtitle}>Inscris-toi pour commencer ton suivi d’apprentissage.</Text>

      <Text style={styles.label}>Prénom</Text>
      <TextInput
        value={nom}
        onChangeText={setNom}
        style={styles.input}
        placeholder="Ton prénom"
      />

      <Text style={styles.label}>Email</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
        placeholder="exemple@mail.com"
      />

      <Text style={styles.label}>Mot de passe</Text>
      <TextInput
        value={motDePasse}
        onChangeText={setMotDePasse}
        secureTextEntry
        style={styles.input}
        placeholder="••••••••"
      />

      {message ? <Text style={styles.errorText}>{message}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>S’inscrire</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Connexion')}>
        <Text style={styles.textButton}>J’ai déjà un compte</Text>
      </TouchableOpacity>
    </View>
  );
}
