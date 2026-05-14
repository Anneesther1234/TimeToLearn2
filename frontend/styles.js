
import { StyleSheet } from 'react-native';

// 🎨 Palette de couleurs douces
export const COLORS = {
  primary: '#6C63FF',       
  primaryLight: '#EEF0FF',  
  secondary: '#FF6584',     
  success: '#43D9AD',       
  warning: '#FFB347',       
  background: '#F7F8FC',    
  white: '#FFFFFF',
  textDark: '#2D2D2D',     
  textGray: '#9E9E9E',      
  border: '#E8E8E8',        
};

export const styles = StyleSheet.create({
  // ─── Conteneurs ────────────────────────────────
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 20,
  },
  scrollContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  // ─── Cartes ────────────────────────────────────
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    // Ombre pour iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    // Ombre pour Android
    elevation: 3,
  },
  cardHighlight: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },

  // ─── Textes ─────────────────────────────────────
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textDark,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textDark,
    marginBottom: 10,
    marginTop: 8,
  },
  text: {
    fontSize: 14,
    color: COLORS.textDark,
    lineHeight: 20,
  },
  textGray: {
    fontSize: 13,
    color: COLORS.textGray,
  },
  textSmall: {
    fontSize: 12,
    color: COLORS.textGray,
  },

  // ─── Boutons ────────────────────────────────────
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
  buttonOutline: {
    borderWidth: 2,
    borderColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonOutlineText: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: '600',
  },
  buttonSuccess: {
    backgroundColor: COLORS.success,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginTop: 8,
  },

  // ─── Formulaires ────────────────────────────────
  input: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: COLORS.textDark,
    marginBottom: 12,
  },
  inputFocused: {
    borderColor: COLORS.primary,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textDark,
    marginBottom: 6,
  },

  // ─── Header de page ─────────────────────────────
  header: {
    marginBottom: 20,
  },

  // ─── Barre de progression ───────────────────────
  progressBar: {
    height: 8,
    backgroundColor: COLORS.border,
    borderRadius: 4,
    marginTop: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 4,
  },

  // ─── Badge / Tag ────────────────────────────────
  badge: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  badgeText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '600',
  },
  badgeSuccess: {
    backgroundColor: '#E8FAF5',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  badgeSuccessText: {
    color: COLORS.success,
    fontSize: 12,
    fontWeight: '600',
  },

  // ─── État vide ──────────────────────────────────
  emptyContainer: {
    alignItems: 'center',
    marginTop: 60,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.textGray,
    marginTop: 12,
  },

  // ─── FAB (bouton flottant +) ─────────────────────
  fab: {
    position: 'absolute',
    bottom: 28,
    right: 24,
    backgroundColor: COLORS.primary,
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
  },
  fabText: {
    color: COLORS.white,
    fontSize: 28,
    fontWeight: '300',
    lineHeight: 32,
  },

  // ─── Rangée d'actions ───────────────────────────
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
