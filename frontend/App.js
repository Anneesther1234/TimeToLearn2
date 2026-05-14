import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import Accueil from './screens/Accueil';
import Domaines from './screens/Domaines';
import AjoutDomaine from './screens/AjoutDomaine';
import Taches from './screens/Taches';
import AjoutTache from './screens/AjoutTache';
import TachesMois from './screens/TachesMois';
import LoginScreen from './screens/Login';
import Quiz from './screens/Quiz';

import { COLORS } from './styles';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function TabNavigator({ token, userNom, onLogout }) {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textGray,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopWidth: 0,
          elevation: 12,
          shadowOpacity: 0.12,
          height: 75,
          paddingBottom: 12,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Accueil"
        options={{
          tabBarLabel: 'Accueil',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" color={color} size={size} />
          ),
        }}
      >
        {() => <Accueil token={token} userNom={userNom} onLogout={onLogout} />}
      </Tab.Screen>

      <Tab.Screen
        name="Domaines"
        options={{
          tabBarLabel: 'Domaines',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="book-outline" color={color} size={size} />
          ),
        }}
      >
        {() => <Domaines token={token} />}
      </Tab.Screen>

      <Tab.Screen
        name="TachesMois"
        options={{
          tabBarLabel: 'Ce mois',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="calendar-outline" color={color} size={size} />
          ),
        }}
      >
        {() => <TachesMois token={token} />}
      </Tab.Screen>

      <Tab.Screen
        name="Quiz"
        options={{
          tabBarLabel: 'Quiz',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="help-circle-outline" color={color} size={size} />
          ),
        }}
      >
        {() => <Quiz token={token} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function App() {
  const [token, setToken] = useState(null);
  const [userNom, setUserNom] = useState('');
  const [userId, setUserId] = useState(null);

  function handleLogin(data) {
    setToken(data.token);
    setUserNom(data.user.nom);
    setUserId(data.user.id);
  }

  function handleLogout() {
    setToken(null);
    setUserNom('');
    setUserId(null);
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!token ? (
          <Stack.Screen name="Login">
            {() => <LoginScreen onLogin={handleLogin} />}
          </Stack.Screen>
        ) : (
          <>
            <Stack.Screen name="Main">
              {() => (
                <TabNavigator
                  token={token}
                  userId={userId}
                  userNom={userNom}
                  onLogout={handleLogout}
                />
              )}
            </Stack.Screen>

            <Stack.Screen
              name="AjoutDomaine"
              component={AjoutDomaine}
              options={{
                headerShown: true,
                title: 'Nouveau domaine',
                headerTintColor: COLORS.primary,
              }}
            />
            <Stack.Screen
              name="Taches"
              component={Taches}
              options={{
                headerShown: true,
                title: 'Taches',
                headerTintColor: COLORS.primary,
              }}
            />
            <Stack.Screen
              name="AjoutTache"
              component={AjoutTache}
              options={{
                headerShown: true,
                title: 'Nouvelle tache',
                headerTintColor: COLORS.primary,
              }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
