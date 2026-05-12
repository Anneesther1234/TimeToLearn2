import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';

const API_URL = 'http://localhost:3001';

export default function Accueil({ token, user, onLogout }) {
  const [events, setEvents] = useState([]);
  const [revisions, setRevisions] = useState([]);
  const [quiz, setQuiz] = useState([]);
  const [notions, setNotions] = useState([]);
  const [domaines, setDomaines] = useState([]);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    if (!token) return;

    // Extraire le prénom de l'utilisateur
    if (user?.nom) {
      const firstName = user.nom.split(' ')[0];
      setUserName(firstName);
    }

    const options = { headers: { Authorization: `Bearer ${token}` } };

    Promise.all([
      fetch(`${API_URL}/api/evenements`, options).then((res) => res.json()),
      fetch(`${API_URL}/api/revisions`, options).then((res) => res.json()),
      fetch(`${API_URL}/api/quiz`, options).then((res) => res.json()),
      fetch(`${API_URL}/api/notions/recent`, options).then((res) => res.json()),
      fetch(`${API_URL}/api/domaines`, options).then((res) => res.json()),
    ])
      .then(([eventsData, revisionsData, quizData, notionsData, domainesData]) => {
        setEvents(eventsData || []);
        setRevisions(revisionsData || []);
        setQuiz(quizData || []);
        setNotions(notionsData || []);
        setDomaines(domainesData || []);
      })
      .catch((error) => {
        console.warn('Erreur Accueil', error);
      });
  }, [token, user]);

  const tasksCount = revisions.length + quiz.length;
  
  // Événements du jour
  const todayEvents = events.filter((item) => {
    const date = new Date(item.date_heure);
    const now = new Date();
    return (
      date.getDate() === now.getDate() &&
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
    );
  });

  // Tâches du jour (révisions + quiz)
  const todayTasks = [...revisions, ...quiz].slice(0, 5);

  return (
    <ScrollView 
      style={localStyles.container} 
      showsVerticalScrollIndicator={false}
      contentContainerStyle={localStyles.scrollContent}
    >
      {/* Header avec déconnexion */}
      <View style={localStyles.header}>
        <View>
          <Text style={localStyles.greeting}>Good morning {userName || 'Student'} 👋</Text>
          <Text style={localStyles.subGreeting}>Ready to learn today?</Text>
        </View>
        <TouchableOpacity onPress={onLogout} style={localStyles.logoutButton}>
          <Text style={localStyles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Statistiques principales */}
      <View style={localStyles.statsCard}>
        <Text style={localStyles.statsText}>
          You have
          <Text style={localStyles.statsNumber}> {tasksCount} tasks</Text>
        </Text>
        <Text style={localStyles.statsMonth}>This month 👍</Text>
      </View>

      {/* Cartes des fonctionnalités */}
      <View style={localStyles.featuresRow}>
        <View style={localStyles.featureCard}>
          <View style={[localStyles.iconCircle, { backgroundColor: "#ffe0e1", borderColor: "#ED1C24" }]}>
            <Text style={[localStyles.iconText, { color: '#ED1C24' }]}>📅</Text>
          </View>
          <Text style={localStyles.featureText}>Calendar</Text>
          <Text style={localStyles.featureCount}>{events.length} events</Text>
        </View>

        <View style={localStyles.featureCard}>
          <View style={[localStyles.iconCircle, { backgroundColor: "#feffdf", borderColor: "#f7e817" }]}>
            <Text style={[localStyles.iconText, { color: '#f7e817' }]}>📚</Text>
          </View>
          <Text style={localStyles.featureText}>Topics</Text>
          <Text style={localStyles.featureCount}>{domaines.length} domains</Text>
        </View>

        <View style={localStyles.featureCard}>
          <View style={[localStyles.iconCircle, { backgroundColor: "#e2ffde", borderColor: "#34ed1c" }]}>
            <Text style={[localStyles.iconText, { color: '#34ed1c' }]}>✓</Text>
          </View>
          <Text style={localStyles.featureText}>Done/Quiz</Text>
          <Text style={localStyles.featureCount}>{quiz.length} completed</Text>
        </View>
      </View>

      {/* Section Tâches du jour */}
      <View style={localStyles.sectionHeader}>
        <Text style={localStyles.sectionTitle}>Today's Tasks</Text>
        <TouchableOpacity>
          <Text style={localStyles.seeAll}>See All ›</Text>
        </TouchableOpacity>
      </View>

      {/* Scroll horizontal des tâches */}
      <ScrollView 
        horizontal={true} 
        showsHorizontalScrollIndicator={false} 
        style={localStyles.tasksScrollView}
        contentContainerStyle={localStyles.tasksContainer}
      >
        {todayTasks.length === 0 ? (
          <View style={[localStyles.taskCard, { backgroundColor: '#f0f0f0', justifyContent: 'center' }]}>
            <Text style={[localStyles.taskTitle, { color: '#666' }]}>No tasks today 🎉</Text>
            <Text style={[localStyles.taskDesc, { color: '#999' }]}>Enjoy your free time!</Text>
          </View>
        ) : (
          todayTasks.map((task, index) => {
            const colors = ['#FF6B6B', '#C06C84', '#6C5B7B', '#F8B195', '#92A8D1'];
            const bgColor = colors[index % colors.length];
            const progress = task.progression || Math.floor(Math.random() * 100);
            
            return (
              <View key={task.id || index} style={[localStyles.taskCard, { backgroundColor: bgColor }]}>
                <Text style={localStyles.taskTitle}>
                  {task.titre || `Task ${index + 1}`}
                </Text>
                <Text style={localStyles.taskDesc} numberOfLines={2}>
                  {task.description || 'Review your learning materials'}
                </Text>
                <Text style={localStyles.taskTime}>
                  {task.date_prevue ? new Date(task.date_prevue).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : 'Today'}
                </Text>
                <View style={localStyles.progressRow}>
                  <Text style={localStyles.progressLabel}>Progress</Text>
                  <Text style={localStyles.progressPercent}>{progress}%</Text>
                </View>
                <View style={localStyles.progressBar}>
                  <View style={[localStyles.progressFill, { width: `${progress}%` }]} />
                </View>
              </View>
            );
          })
        )}
      </ScrollView>

      {/* Événements du jour */}
      {todayEvents.length > 0 && (
        <>
          <Text style={[localStyles.sectionTitle, { marginTop: 20 }]}>Today's Events</Text>
          {todayEvents.slice(0, 3).map((event) => (
            <View key={event.id} style={localStyles.eventCard}>
              <View style={[localStyles.eventDot, { backgroundColor: '#ED1C24' }]} />
              <View style={localStyles.eventContent}>
                <Text style={localStyles.eventTitle}>{event.titre}</Text>
                <Text style={localStyles.eventTime}>
                  {new Date(event.date_heure).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                </Text>
                <Text style={localStyles.eventType}>{event.type}</Text>
              </View>
            </View>
          ))}
        </>
      )}
    </ScrollView>
  );
}

const localStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 20,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2d334a',
  },
  subGreeting: {
    
    fontSize: 14,
    color: '#6c757d',
    marginTop: 4,
  },
  logoutButton: {
    backgroundColor: '#ffe0e1',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#ED1C24',
  },
  logoutText: {
    color: '#ED1C24',
    fontWeight: 'bold',
    fontSize: 14,
  },
  statsCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginVertical: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  statsText: {
    fontWeight: 'bold',
    fontSize: 20,
    color: '#2d334a',
  },
  statsNumber: {
    color: '#007AFF',
    fontSize: 24,
  },
  statsMonth: {
    fontWeight: 'bold',
    fontSize: 20,
    color: '#2d334a',
    marginTop: 5,
  },
  featuresRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginVertical: 15,
  },
  featureCard: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 15,
    paddingHorizontal: 5,
    backgroundColor: '#fff',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  iconCircle: {
    borderRadius: 50,
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  iconText: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  featureText: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#2d334a',
  },
  featureCount: {
    fontSize: 12,
    color: '#6c757d',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 15,
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 20,
    color: '#2d334a',
  },
  seeAll: {
    color: 'gray',
    fontSize: 14,
  },
  tasksScrollView: {
    flexGrow: 0,
  },
  tasksContainer: {
    gap: 15,
    paddingVertical: 5,
  },
  taskCard: {
    height: 220,
    width: 200,
    borderRadius: 20,
    padding: 20,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  taskTitle: {
    fontWeight: 'bold',
    color: 'white',
    fontSize: 17,
  },
  taskDesc: {
    color: 'white',
    fontSize: 13,
    opacity: 0.9,
  },
  taskTime: {
    fontWeight: 'bold',
    color: 'white',
    fontSize: 15,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressLabel: {
    fontWeight: 'bold',
    color: 'white',
    fontSize: 13,
  },
  progressPercent: {
    fontWeight: 'bold',
    color: 'white',
    fontSize: 13,
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 2,
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  eventDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 12,
  },
  eventContent: {
    flex: 1,
  },
  eventTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#2d334a',
  },
  eventTime: {
    fontSize: 13,
    color: '#6c757d',
    marginTop: 2,
  },
  eventType: {
    fontSize: 12,
    color: '#007AFF',
    marginTop: 2,
  },
});