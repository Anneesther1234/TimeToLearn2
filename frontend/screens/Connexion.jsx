import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import styles from '../styles';

const API_URL = 'http://localhost:3001';

export default function Connexion({ navigation, onLogin }) {
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [message, setMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit() {
    setMessage('');
    if (!email.trim() || !motDePasse.trim()) {
      setMessage('Veuillez remplir tous les champs.');
      return;
    }
    
    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, mot_de_passe: motDePasse }),
      });
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || 'Email ou mot de passe incorrect.');
        return;
      }
      onLogin(data);
    } catch (error) {
      setMessage('Impossible de contacter le serveur. Vérifie ta connexion.');
    }
  }

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: '#f8f9fa' }}
    >
      <ScrollView 
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.loginContainer}>
          
          {/* Zone décorative en haut */}
          <View style={styles.loginHeader}>
            <View style={styles.loginIconContainer}>
              <Text style={styles.loginIcon}>📚</Text>
            </View>
            <Text style={styles.loginTitle}>TimeToLearn</Text>
            <Text style={styles.loginSubtitle}>Apprendre n'a jamais été aussi simple</Text>
          </View>

          {/* Formulaire de connexion */}
          <View style={styles.loginFormCard}>
            <Text style={styles.formTitle}>Connexion</Text>
            
            {/* Champ Email */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>📧 Email</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.loginInput}
                placeholder="exemple@email.com"
                placeholderTextColor="#adb5bd"
              />
            </View>

            {/* Champ Mot de passe */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>🔒 Mot de passe</Text>
              <View style={styles.passwordContainer}>
                <TextInput
                  value={motDePasse}
                  onChangeText={setMotDePasse}
                  secureTextEntry={!showPassword}
                  style={[styles.loginInput, { flex: 1 }]}
                  placeholder="••••••••"
                  placeholderTextColor="#adb5bd"
                />
                <TouchableOpacity 
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeButton}
                >
                  <Text style={styles.eyeIcon}>{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Lien Mot de passe oublié */}
            <TouchableOpacity style={styles.forgotButton}>
              <Text style={styles.forgotText}>Mot de passe oublié ?</Text>
            </TouchableOpacity>

            {/* Message d'erreur */}
            {message ? (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>⚠️ {message}</Text>
              </View>
            ) : null}

            {/* Bouton de connexion */}
            <TouchableOpacity style={styles.loginButton} onPress={handleSubmit}>
              <Text style={styles.loginButtonText}>Se connecter</Text>
            </TouchableOpacity>

            {/* Séparateur */}
            <View style={styles.separator}>
              <View style={styles.separatorLine} />
              <Text style={styles.separatorText}>ou</Text>
              <View style={styles.separatorLine} />
            </View>

            {/* Lien vers inscription */}
            <TouchableOpacity 
              style={styles.signupButton}
              onPress={() => navigation.navigate('Inscription')}
            >
              <Text style={styles.signupButtonText}>Créer un compte</Text>
            </TouchableOpacity>
          </View>

          {/* Citation inspirante */}
          <View style={styles.quoteContainer}>
            <Text style={styles.quoteText}>💡 "L'apprentissage est un trésor qui suivra son propriétaire partout."</Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}