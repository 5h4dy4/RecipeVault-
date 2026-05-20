import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { getRecipes, getCategories } from '../api/recipeApi';
import RecipeCard from '../components/RecipeCard';
import SearchBar from '../components/SearchBar';
import CategoryChip from '../components/CategoryChip';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';
import { Typography, Spacing } from '../theme/typography';

const SearchScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try { const [r, c] = await Promise.all([getRecipes(), getCategories()]); setRecipes(r); setCategories(c); }
      catch (e) { console.error(e); } finally { setLoading(false); }
    };
    load();
  }, []);

  useEffect(() => {
    const unsub = navigation.addListener('focus', async () => {
      try { const r = await getRecipes(); setRecipes(r); } catch (e) {}
    });
    return unsub;
  }, [navigation]);

  const filtered = recipes.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = !selectedCategory || r.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  if (loading) return <LoadingSpinner />;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.surface }]}>
        <Text style={[styles.title, { color: colors.text }]}>Search</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>Find your favorite recipes</Text>
      </View>

      <SearchBar value={searchQuery} onChangeText={setSearchQuery} />

      <View style={styles.chipsWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          <CategoryChip category={{ id: 0, name: 'All' }} isActive={!selectedCategory}
            onPress={() => setSelectedCategory(null)} />
          {categories.map((cat) => (
            <CategoryChip key={cat.id} category={cat} isActive={selectedCategory === cat.name}
              onPress={(c) => setSelectedCategory(c.name)} />
          ))}
        </ScrollView>
      </View>

      <Text style={[styles.resultCount, { color: colors.textMuted }]}>{filtered.length} recipes found</Text>

      {filtered.length === 0 ? (
        <EmptyState icon="search-outline" title="No recipes found" message="Try a different search" />
      ) : (
        <FlatList data={filtered} numColumns={2} contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.gridRow} showsVerticalScrollIndicator={false}
          renderItem={({ item }) => <RecipeCard recipe={item} onPress={(r) => navigation.navigate('RecipeDetail', { recipe: r })} />}
          keyExtractor={item => String(item.id)} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.xxxl + 10, paddingBottom: Spacing.sm },
  title: { ...Typography.h1 },
  subtitle: { ...Typography.bodySmall, marginTop: 2 },
  chips: { paddingHorizontal: Spacing.lg, alignItems: 'center' },
  chipsWrapper: { height: 44, marginVertical: Spacing.xs },
  resultCount: { ...Typography.caption, paddingHorizontal: Spacing.lg, marginBottom: Spacing.sm },
  grid: { paddingHorizontal: Spacing.lg, paddingBottom: 20 },
  gridRow: { justifyContent: 'space-between' },
});

export default SearchScreen;
