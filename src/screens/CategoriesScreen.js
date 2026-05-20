import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { getCategories, getRecipes } from '../api/recipeApi';
import RecipeCard from '../components/RecipeCard';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';
import { CategoryColors } from '../theme/colors';
import { Typography, Spacing, BorderRadius } from '../theme/typography';

const CategoriesScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const [categories, setCategories] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try { const [c, r] = await Promise.all([getCategories(), getRecipes()]); setCategories(c); setRecipes(r); }
      catch (e) { console.error(e); } finally { setLoading(false); }
    };
    load();
  }, []);

  const filtered = selected ? recipes.filter(r => r.category === selected) : [];
  if (loading) return <LoadingSpinner />;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {!selected ? (
        <FlatList data={categories} numColumns={2} contentContainerStyle={styles.grid} columnWrapperStyle={styles.gridRow}
          ListHeaderComponent={<Text style={[styles.subtitle, { color: colors.textMuted }]}>Browse by category</Text>}
          renderItem={({ item }) => {
            const count = recipes.filter(r => r.category === item.name).length;
            return (
              <TouchableOpacity style={[styles.catCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
                onPress={() => setSelected(item.name)} activeOpacity={0.8}>
                <View style={[styles.catIcon, { backgroundColor: (CategoryColors[item.name] || colors.primary) + '18' }]}>
                  <Ionicons name={item.icon || 'restaurant-outline'} size={26} color={CategoryColors[item.name] || colors.primary} />
                </View>
                <Text style={[styles.catName, { color: colors.text }]}>{item.name}</Text>
                <Text style={[styles.catCount, { color: colors.textMuted }]}>{count} recipes</Text>
              </TouchableOpacity>
            );
          }} keyExtractor={item => String(item.id)} />
      ) : (
        <View style={{ flex: 1 }}>
          <TouchableOpacity style={styles.backRow} onPress={() => setSelected(null)}>
            <Ionicons name="arrow-back" size={18} color={colors.primary} />
            <Text style={[styles.backText, { color: colors.primary }]}>All Categories</Text>
          </TouchableOpacity>
          <Text style={[styles.selectedTitle, { color: colors.text }]}>{selected}</Text>
          {filtered.length === 0 ? (
            <EmptyState icon="restaurant-outline" title="No recipes" message={`No ${selected} recipes yet`} />
          ) : (
            <FlatList data={filtered} numColumns={2} contentContainerStyle={styles.grid} columnWrapperStyle={styles.gridRow}
              renderItem={({ item }) => <RecipeCard recipe={item} onPress={(r) => navigation.navigate('MainTabs', { screen: 'HomeTab', params: { screen: 'RecipeDetail', params: { recipe: r } } })} />}
              keyExtractor={item => String(item.id)} />
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  subtitle: { ...Typography.bodySmall, paddingHorizontal: Spacing.lg, marginBottom: Spacing.lg },
  grid: { paddingHorizontal: Spacing.lg },
  gridRow: { justifyContent: 'space-between', marginBottom: Spacing.md },
  catCard: {
    width: '48%', padding: Spacing.xl, borderRadius: BorderRadius.xl, borderWidth: 1,
    alignItems: 'center', elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 6,
  },
  catIcon: { width: 56, height: 56, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.md },
  catName: { ...Typography.label, marginBottom: 2 },
  catCount: { ...Typography.caption },
  backRow: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: Spacing.lg, marginBottom: Spacing.sm, marginTop: Spacing.sm },
  backText: { ...Typography.label },
  selectedTitle: { ...Typography.h2, paddingHorizontal: Spacing.lg, marginBottom: Spacing.lg },
});

export default CategoriesScreen;
