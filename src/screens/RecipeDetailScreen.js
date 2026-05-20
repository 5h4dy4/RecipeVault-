import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, Image, TouchableOpacity, Alert, StyleSheet, Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';
import { deleteRecipe, getRecipe } from '../api/recipeApi';
import IngredientItem from '../components/IngredientItem';
import { DifficultyColors } from '../theme/colors';
import { Typography, Spacing, BorderRadius } from '../theme/typography';

const { width } = Dimensions.get('window');

const RecipeDetailScreen = ({ route, navigation }) => {
  const { recipe: initialRecipe } = route.params;
  const [recipe, setRecipe] = useState(initialRecipe);
  const { colors, isDark } = useTheme();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(recipe.id);

  useEffect(() => {
    const unsub = navigation.addListener('focus', async () => {
      try { const updated = await getRecipe(recipe.id); setRecipe(updated); } catch (e) {}
    });
    return unsub;
  }, [navigation, recipe.id]);

  const handleDelete = () => {
    Alert.alert('Delete Recipe', `Are you sure you want to delete "${recipe.title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        try { await deleteRecipe(recipe.id); navigation.goBack(); } catch (e) { Alert.alert('Error', 'Failed to delete'); }
      }},
    ]);
  };

  const ingredientIcons = ['nutrition-outline', 'leaf-outline', 'fish-outline', 'cafe-outline', 'water-outline'];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[styles.heroSection, { backgroundColor: colors.surfaceVariant }]}>
          <View style={styles.heroHeader}>
            <TouchableOpacity style={[styles.backBtn, { backgroundColor: colors.surface }]} onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={20} color={colors.text} />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.backBtn, { backgroundColor: colors.surface }]} onPress={() => toggleFavorite(recipe)}>
              <Ionicons name={favorited ? 'heart' : 'heart-outline'} size={20} color={favorited ? '#EF4444' : colors.text} />
            </TouchableOpacity>
          </View>
          <View style={styles.heroImageWrap}>
            <Image source={{ uri: recipe.image }} style={styles.heroImage} resizeMode="cover" />
          </View>
        </View>
        <View style={[styles.content, { backgroundColor: colors.background }]}>
          <Text style={[styles.title, { color: colors.text }]}>{recipe.title}</Text>
          <Text style={[styles.description, { color: colors.textSecondary }]}>{recipe.description}</Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.primary }]}>+{((recipe.id * 7 + 3) % 9) + 1}K</Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>views</Text>
            </View>
            <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.primary }]}>{recipe.rating}</Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>rating</Text>
            </View>
            <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.primary }]}>{recipe.servings}</Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>servings</Text>
            </View>
          </View>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Ingredients</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.ingredientCircles}>
            {recipe.ingredients?.slice(0, 6).map((item, i) => (
              <View key={i} style={styles.ingredientCircleWrap}>
                <View style={[styles.ingredientCircle, { backgroundColor: colors.primaryBg }]}>
                  <Ionicons name={ingredientIcons[i % ingredientIcons.length]} size={24} color={colors.primary} />
                </View>
                <Text style={[styles.ingredientLabel, { color: colors.textSecondary }]} numberOfLines={1}>
                  {item.split(' ').slice(-1)[0]}
                </Text>
              </View>
            ))}
            {recipe.ingredients?.length > 6 && (
              <View style={styles.ingredientCircleWrap}>
                <View style={[styles.ingredientCircle, { backgroundColor: colors.primary }]}>
                  <Text style={styles.moreText}>+{recipe.ingredients.length - 6}</Text>
                </View>
                <Text style={[styles.ingredientLabel, { color: colors.primary }]}>More</Text>
              </View>
            )}
          </ScrollView>
          <View style={styles.ingredientList}>
            {recipe.ingredients?.map((ingredient, index) => (
              <IngredientItem key={index} ingredient={ingredient} index={index} />
            ))}
          </View>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Instructions</Text>
          {recipe.steps?.map((step, index) => (
            <View key={index} style={[styles.stepItem, { backgroundColor: colors.surface }]}>
              <View style={[styles.stepNumber, { backgroundColor: colors.primary }]}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <Text style={[styles.stepText, { color: colors.text }]}>{step}</Text>
            </View>
          ))}
          <View style={styles.actionRow}>
            <TouchableOpacity style={[styles.editBtn, { backgroundColor: colors.primary }]}
              onPress={() => navigation.navigate('EditRecipe', { recipe })}>
              <Ionicons name="create-outline" size={18} color="#FFF" />
              <Text style={styles.editBtnText}>Edit Recipe</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.deleteBtn, { borderColor: colors.error }]} onPress={handleDelete}>
              <Ionicons name="trash-outline" size={18} color={colors.error} />
            </TouchableOpacity>
          </View>

          <View style={{ height: 30 }} />
        </View>
      </ScrollView>
      <View style={[styles.bottomBar, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
        <View style={styles.bottomLeft}>
          <Ionicons name="time-outline" size={20} color={colors.primary} />
          <Text style={[styles.bottomText, { color: colors.text }]}>{recipe.cookTime} mins to cook</Text>
        </View>
        <View style={[styles.diffBadge, { backgroundColor: DifficultyColors[recipe.difficulty] || colors.primary }]}>
          <Text style={styles.diffBadgeText}>{recipe.difficulty}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  heroSection: { paddingTop: 50, paddingBottom: Spacing.xl, alignItems: 'center' },
  heroHeader: {
    flexDirection: 'row', justifyContent: 'space-between', width: '100%',
    paddingHorizontal: Spacing.lg, marginBottom: Spacing.lg,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center',
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 4,
  },
  heroImageWrap: { alignItems: 'center' },
  heroImage: { width: width * 0.6, height: width * 0.6, borderRadius: width * 0.3 },
  content: { padding: Spacing.lg, marginTop: -10, borderTopLeftRadius: BorderRadius.xxl, borderTopRightRadius: BorderRadius.xxl },
  title: { ...Typography.h1, marginBottom: Spacing.xs },
  description: { ...Typography.body, lineHeight: 20, marginBottom: Spacing.lg },
  statsRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    marginBottom: Spacing.xxl, paddingVertical: Spacing.lg,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { ...Typography.h3, marginBottom: 2 },
  statLabel: { ...Typography.caption },
  statDivider: { width: 1, height: 30 },
  sectionTitle: { ...Typography.h3, marginBottom: Spacing.lg },
  ingredientCircles: { paddingBottom: Spacing.lg, gap: Spacing.lg },
  ingredientCircleWrap: { alignItems: 'center', width: 65 },
  ingredientCircle: {
    width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.xs,
  },
  ingredientLabel: { ...Typography.caption, textAlign: 'center' },
  moreText: { ...Typography.label, color: '#FFF' },
  ingredientList: { marginBottom: Spacing.xxl },
  stepItem: {
    flexDirection: 'row', padding: Spacing.md, borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm, alignItems: 'flex-start',
  },
  stepNumber: {
    width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center', marginRight: Spacing.md, marginTop: 2,
  },
  stepNumberText: { ...Typography.caption, color: '#FFF', fontWeight: '800' },
  stepText: { ...Typography.body, flex: 1, lineHeight: 20 },
  actionRow: { flexDirection: 'row', gap: 12, marginTop: Spacing.xl },
  editBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: Spacing.md, borderRadius: BorderRadius.lg, gap: 6,
  },
  editBtnText: { ...Typography.button, color: '#FFF', fontSize: 14 },
  deleteBtn: {
    width: 48, height: 48, borderRadius: BorderRadius.lg, borderWidth: 1.5,
    alignItems: 'center', justifyContent: 'center',
  },
  bottomBar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md, borderTopWidth: 1,
  },
  bottomLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  bottomText: { ...Typography.label },
  diffBadge: { paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm, borderRadius: BorderRadius.full },
  diffBadgeText: { ...Typography.label, color: '#FFF', fontSize: 11 },
});

export default RecipeDetailScreen;
