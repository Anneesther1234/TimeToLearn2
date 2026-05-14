import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator, KeyboardAvoidingView, Platform,
} from 'react-native';
import { BASE_URL } from '../api';
import { COLORS, styles as S } from '../styles';

export default function LoginScreen({ onLogin }) {
  // États locaux pour le formulaire
  const [email, setEmail] = useState('anne@example.com');
  const [motDePasse, setMotDePasse] = useState('password123');
  const [loading, setLoading] = useState(false);

  // Fonction de connexion : envoie email + mot de passe à l'API
  async function handleLogin() {
    if (!email || !motDePasse) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, mot_de_passe: motDePasse }),
      });

      const data = await response.json();

      if (!response.ok) {
        Alert.alert('Erreur', data.message || 'Connexion échouée.');
        return;
      }

      // Appel du callback parent pour enregistrer token + user
      onLogin(data);
    } catch (error) {
      Alert.alert('Erreur réseau', 'Impossible de contacter le serveur.');
    } finally {
      setLoading(false);
    }
  }

  return (
    
    <KeyboardAvoidingView
      style={local.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* En-tête avec emoji et titre */}
      <View style={local.header}>
        <Text style={local.emoji}>📖</Text>
        <Text style={local.appName}>TimeToLearn</Text>
        <Text style={local.tagline}>Organise tes études facilement</Text>
      </View>

      {/* Formulaire de connexion */}
      <View style={local.form}>
        <Text style={S.label}>Adresse email</Text>
        <TextInput
          style={S.input}
          placeholder="ton@email.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={S.label}>Mot de passe</Text>
        <TextInput
          style={S.input}
          placeholder="••••••••"
          value={motDePasse}
          onChangeText={setMotDePasse}
          secureTextEntry
        />

        <TouchableOpacity style={S.button} onPress={handleLogin} disabled={loading}>
          {loading
            ? <ActivityIndicator color={COLORS.white} />
            : <Text style={S.buttonText}>Se connecter</Text>}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const local = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    padding: 28,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  emoji: {
    fontSize: 56,
    marginBottom: 12,
  },
  appName: {
    fontSize: 30,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  tagline: {
    fontSize: 15,
    color: COLORS.textGray,
    marginTop: 4,
  },
  form: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 24,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },
});
