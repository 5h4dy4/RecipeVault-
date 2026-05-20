import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';
import { Typography, BorderRadius, Spacing } from '../theme/typography';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

const RecipeCard = ({ recipe, onPress, style, large = false }) => {
  const { colors } = useTheme();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(recipe.id);

  const cardWidth = large ? width - 32 : CARD_WIDTH;

  if (large) {
    return (
      <TouchableOpacity activeOpacity={0.85} onPress={() => onPress(recipe)}
        style={[styles.largeCard, { backgroundColor: colors.card, shadowColor: colors.shadow }, style]}>
        <Image source={{ uri: recipe.image }} style={styles.largeImage} resizeMode="cover" />
        <View style={styles.largeContent}>
          <Text style={[styles.largeTitle, { color: colors.text }]} numberOfLines={2}>{recipe.title}</Text>
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Ionicons name="flame-outline" size={14} color={colors.primary} />
              <Text style={[styles.metaText, { color: colors.textSecondary }]}>{recipe.cookTime} min</Text>
            </View>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={12} color="#FFF" />
              <Text style={styles.ratingText}>{recipe.rating}</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity style={styles.favBtn} onPress={() => toggleFavorite(recipe)}>
          <Ionicons name={favorited ? 'heart' : 'heart-outline'} size={20} color={favorited ? '#EF4444' : colors.textMuted} />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity activeOpacity={0.85} onPress={() => onPress(recipe)}
      style={[styles.card, { width: cardWidth, backgroundColor: colors.card, shadowColor: colors.shadow }, style]}>
      <View style={styles.imageWrap}>
        <Image source={{ uri: recipe.image }} style={styles.image} resizeMode="cover" />
        <TouchableOpacity style={[styles.heartBtn, { backgroundColor: colors.surface }]} onPress={() => toggleFavorite(recipe)}>
          <Ionicons name={favorited ? 'heart' : 'heart-outline'} size={14} color={favorited ? '#EF4444' : colors.textMuted} />
        </TouchableOpacity>
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>{recipe.title}</Text>
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="flame-outline" size={12} color={colors.primary} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>{recipe.cookTime} min</Text>
          </View>
          <View style={[styles.ratingBadge, { backgroundColor: colors.primary }]}>
            <Ionicons name="star" size={10} color="#FFF" />
            <Text style={styles.ratingText}>{recipe.rating}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    marginBottom: Spacing.lg,
    elevation: 3,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  imageWrap: {
    position: 'relative',
  },
  image: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
  },
  heartBtn: {
    position: 'absolute',
    top: Spacing.lg,
    right: Spacing.md,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  content: {
    padding: Spacing.md,
    paddingTop: Spacing.sm,
  },
  title: {
    ...Typography.label,
    marginBottom: Spacing.xs,
    lineHeight: 18,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.xs,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  metaText: {
    ...Typography.caption,
    fontSize: 10,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5A623',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
    gap: 2,
  },
  ratingText: {
    ...Typography.caption,
    color: '#FFF',
    fontSize: 10,
    fontWeight: '700',
  },
  largeCard: {
    flexDirection: 'row',
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    elevation: 3,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    position: 'relative',
  },
  largeImage: {
    width: 100,
    height: 100,
    borderRadius: BorderRadius.lg,
  },
  largeContent: {
    flex: 1,
    marginLeft: Spacing.md,
    justifyContent: 'center',
  },
  largeTitle: {
    ...Typography.h4,
    marginBottom: Spacing.sm,
  },
  favBtn: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
  },
});

export default RecipeCard;
