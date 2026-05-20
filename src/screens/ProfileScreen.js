import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';
import { getUser, getRecipes } from '../api/recipeApi';
import RecipeCard from '../components/RecipeCard';
import { Typography, Spacing, BorderRadius } from '../theme/typography';

const ProfileScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const { favoritesCount, favorites } = useFavorites();
  const [user, setUser] = useState(null);
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [u, r] = await Promise.all([getUser(), getRecipes()]);
        setUser(u); setRecipes(r);
      } catch (e) { console.error(e); }
    };
    load();
  }, []);

  const stats = [
    { label: 'Recipes', value: recipes.length, color: '#F5A623', icon: 'restaurant' },
    { label: 'Favorites', value: favoritesCount, color: '#EF4444', icon: 'heart' },
    { label: 'Categories', value: 5, color: '#4CAF50', icon: 'grid' },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} showsVerticalScrollIndicator={false}>
      <View style={[styles.header, { backgroundColor: colors.surface }]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Profile</Text>
        <TouchableOpacity 
          style={[styles.settingsBtn, { backgroundColor: colors.primary }]}
          onPress={() => navigation.navigate('Settings')}
        >
          <Ionicons name="settings-outline" size={18} color="#FFF" />
        </TouchableOpacity>
      </View>
      <View style={[styles.profileCard, { backgroundColor: colors.surface }]}>
        <View style={styles.logoContainer}>
          <Image source={require('../../assets/images/smi_logo.png')}
            style={styles.avatar} resizeMode="contain" />
        </View>
        <Text style={[styles.name, { color: colors.text }]}>{user?.name || 'Chef Malik'}</Text>
        <Text style={[styles.email, { color: colors.textSecondary }]}>{user?.email || 'malik@recipevault.com'}</Text>
        <Text style={[styles.university, { color: colors.primary }]}>SMI University</Text>
      </View>
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Report <Text style={[styles.sectionSub, { color: colors.textMuted }]}>this week</Text>
        </Text>
        <View style={[styles.reportCard, { backgroundColor: colors.surface }]}>
          <View style={styles.ringContainer}>
            <View style={[styles.ring, { borderColor: colors.primary }]}>
              <Text style={[styles.ringValue, { color: colors.primary }]}>{recipes.length}</Text>
              <Text style={[styles.ringLabel, { color: colors.textMuted }]}>total</Text>
            </View>
          </View>
          <View style={styles.statsLegend}>
            {stats.map((stat, i) => (
              <View key={i} style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: stat.color }]} />
                <View>
                  <Text style={[styles.legendLabel, { color: colors.textMuted }]}>{stat.label}</Text>
                  <Text style={[styles.legendValue, { color: colors.text }]}>{stat.value}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>My Recipes</Text>
          <TouchableOpacity>
            <Text style={[styles.seeAll, { color: colors.primary }]}>See all</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.recipeScroll}>
          {recipes.slice(0, 5).map((recipe) => (
            <View key={recipe.id} style={styles.horizontalCard}>
              <RecipeCard recipe={recipe} onPress={(r) => {
                if (navigation && navigation.navigate) {
                  try { navigation.navigate('HomeTab', { screen: 'RecipeDetail', params: { recipe: r } }); } catch(e) {}
                }
              }} />
            </View>
          ))}
        </ScrollView>
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: Spacing.lg, paddingTop: Spacing.xxxl + 10, paddingBottom: Spacing.lg,
  },
  headerTitle: { ...Typography.h1 },
  settingsBtn: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  profileCard: {
    alignItems: 'center', paddingVertical: Spacing.xxl, marginHorizontal: Spacing.lg,
    borderRadius: BorderRadius.xl, elevation: 2, shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8,
  },
  avatar: { width: 90, height: 90, borderRadius: 16 },
  logoContainer: { 
    width: 100, height: 100, borderRadius: 20, backgroundColor: '#FFF', 
    alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.md,
    elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.08, shadowRadius: 6,
  },
  name: { ...Typography.h3, marginBottom: 2 },
  email: { ...Typography.bodySmall },
  university: { ...Typography.caption, fontWeight: '700', marginTop: 4 },
  section: { paddingHorizontal: Spacing.lg, marginTop: Spacing.xxl },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.md },
  sectionTitle: { ...Typography.h3, marginBottom: Spacing.md },
  sectionSub: { ...Typography.bodySmall, fontWeight: '400' },
  seeAll: { ...Typography.label, fontSize: 12 },
  reportCard: {
    borderRadius: BorderRadius.xl, padding: Spacing.xl, flexDirection: 'row',
    alignItems: 'center', elevation: 2, shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8,
  },
  ringContainer: { marginRight: Spacing.xxl },
  ring: {
    width: 100, height: 100, borderRadius: 50, borderWidth: 8,
    alignItems: 'center', justifyContent: 'center',
  },
  ringValue: { ...Typography.h2 },
  ringLabel: { ...Typography.caption },
  statsLegend: { flex: 1, gap: Spacing.md },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendLabel: { ...Typography.caption },
  legendValue: { ...Typography.label },
  recipeScroll: { paddingRight: Spacing.lg },
  horizontalCard: { width: 170, marginRight: Spacing.md },
});

export default ProfileScreen;
