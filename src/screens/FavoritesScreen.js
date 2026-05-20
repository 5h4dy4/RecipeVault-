import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';
import RecipeCard from '../components/RecipeCard';
import EmptyState from '../components/EmptyState';
import { Typography, Spacing } from '../theme/typography';

const FavoritesScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const { favorites } = useFavorites();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.surface }]}>
        <Text style={[styles.title, { color: colors.text }]}>Favorites</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          {favorites.length} saved recipe{favorites.length !== 1 ? 's' : ''}
        </Text>
      </View>
      {favorites.length === 0 ? (
        <EmptyState icon="heart-outline" title="No favorites yet" message="Tap the heart icon on any recipe to save it here" />
      ) : (
        <FlatList data={favorites} numColumns={2} contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.gridRow} showsVerticalScrollIndicator={false}
          renderItem={({ item }) => <RecipeCard recipe={item} onPress={(r) => navigation.navigate('RecipeDetail', { recipe: r })} />}
          keyExtractor={item => String(item.id)} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.xxxl + 10, paddingBottom: Spacing.lg },
  title: { ...Typography.h1 },
  subtitle: { ...Typography.bodySmall, marginTop: 2 },
  grid: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.md, paddingBottom: 20 },
  gridRow: { justifyContent: 'space-between' },
});

export default FavoritesScreen;
