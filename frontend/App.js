import 'react-native-gesture-handler';
import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Connexion from './screens/Connexion.jsx';
import Inscription from './screens/Inscription.jsx';
import Accueil from './screens/Accueil.jsx';
import Domaines from './screens/Domaines.jsx';
import Evenements from './screens/Evenements.jsx';
import Revisions from './screens/Revisions.jsx';
import Quiz from './screens/Quiz.jsx';
import Notions from './screens/Notions.jsx';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs({ token, user, onLogout }) {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Accueil">
        {(props) => <Accueil {...props} token={token} user={user} onLogout={onLogout} />}
      </Tab.Screen>
      <Tab.Screen name="Domaines">
        {(props) => <Domaines {...props} token={token} />}
      </Tab.Screen>
      <Tab.Screen name="Evenements">
        {(props) => <Evenements {...props} token={token} />}
      </Tab.Screen>
      <Tab.Screen name="Revisions">
        {(props) => <Revisions {...props} token={token} />}
      </Tab.Screen>
      <Tab.Screen name="Quiz">
        {(props) => <Quiz {...props} token={token} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function App() {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  function handleLogin(data) {
    setToken(data.token);
    setUser(data.user);
  }

  function handleLogout() {
    setToken(null);
    setUser(null);
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!token ? (
          <>
            <Stack.Screen name="Connexion">
              {(props) => <Connexion {...props} onLogin={handleLogin} />}
            </Stack.Screen>
            <Stack.Screen name="Inscription">
              {(props) => <Inscription {...props} onLogin={handleLogin} />}
            </Stack.Screen>
          </>
        ) : (
          <>
            <Stack.Screen name="MainTabs">
              {(props) => <MainTabs {...props} token={token} user={user} onLogout={handleLogout} />}
            </Stack.Screen>
            <Stack.Screen name="Notions">
              {(props) => <Notions {...props} token={token} />}
            </Stack.Screen>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
