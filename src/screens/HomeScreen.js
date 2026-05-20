import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, FlatList, ScrollView, RefreshControl, TouchableOpacity,
  Image, StyleSheet, Dimensions, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { getRecipes, getCategories } from '../api/recipeApi';
import RecipeCard from '../components/RecipeCard';
import CategoryChip from '../components/CategoryChip';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import { Typography, Spacing, BorderRadius } from '../theme/typography';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { colors, isDark } = useTheme();
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      const [recipesData, categoriesData] = await Promise.all([getRecipes(), getCategories()]);
      setRecipes(recipesData);
      setCategories(categoriesData);
    } catch (error) { console.error('Error fetching data:', error); }
    finally { setLoading(false); setRefreshing(false); }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);
  useEffect(() => {
    const unsub = navigation.addListener('focus', () => { fetchData(); });
    return unsub;
  }, [navigation, fetchData]);

  const onRefresh = () => { setRefreshing(true); fetchData(); };

  const filteredRecipes = selectedCategory
    ? recipes.filter((r) => r.category === selectedCategory) : recipes;

  const handleRecipePress = (recipe) => { navigation.navigate('RecipeDetail', { recipe }); };
  const handleCategoryPress = (category) => {
    setSelectedCategory(selectedCategory === category.name ? null : category.name);
  };

  if (loading) return <LoadingSpinner text="Loading recipes..." />;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <ScrollView showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} colors={[colors.primary]} />}>
        <View style={[styles.header, { backgroundColor: colors.surface }]}>
          <TouchableOpacity onPress={() => navigation.openDrawer()} style={[styles.menuBtn, { backgroundColor: colors.surfaceVariant }]}>
            <Ionicons name="menu-outline" size={22} color={colors.text} />
          </TouchableOpacity>
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={16} color={colors.primary} />
            <Text style={[styles.locationText, { color: colors.text }]}>RecipeVault</Text>
          </View>
          <TouchableOpacity 
            style={[styles.avatarWrap, { backgroundColor: colors.primary }]}
            onPress={() => navigation.navigate('ProfileTab')}
          >
            <Ionicons name="person" size={18} color="#FFF" />
          </TouchableOpacity>
        </View>
        <SearchBar value="" onChangeText={() => navigation.navigate('SearchTab')} placeholder="Search by food name..." />
        <View style={styles.bannerWrap}>
          <View style={[styles.banner, { backgroundColor: colors.primary }]}>
            <View style={styles.bannerContent}>
              <Text style={styles.bannerTitle}>Find your food{'\n'}recipe <Text style={styles.bannerBold}>easily</Text></Text>
              <TouchableOpacity 
                style={styles.bannerBtn}
                onPress={() => navigation.navigate('SearchTab')}
              >
                <Text style={styles.bannerBtnText}>Explore</Text>
                <Ionicons name="arrow-forward" size={14} color={colors.primary} />
              </TouchableOpacity>
            </View>
            <Image source={{ uri: recipes[0]?.image || 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400' }}
              style={styles.bannerImage} resizeMode="cover" />
          </View>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipList}>
          <CategoryChip category={{ name: 'Recommend' }} isActive={!selectedCategory} onPress={() => setSelectedCategory(null)} />
          {categories.map((cat) => (
            <CategoryChip key={cat.id} category={cat} isActive={selectedCategory === cat.name} onPress={handleCategoryPress} />
          ))}
        </ScrollView>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Based on the type of food you like
            </Text>
            <TouchableOpacity>
              <Text style={[styles.seeAll, { color: colors.primary }]}>See all</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.grid}>
            {filteredRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} onPress={handleRecipePress} />
            ))}
          </View>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: Spacing.lg, paddingTop: Spacing.xxxl + 10, paddingBottom: Spacing.md,
  },
  menuBtn: {
    width: 40, height: 40, borderRadius: BorderRadius.md, alignItems: 'center', justifyContent: 'center',
  },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  locationText: { ...Typography.label, fontSize: 14 },
  avatarWrap: {
    width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center',
  },
  bannerWrap: { paddingHorizontal: Spacing.lg, marginTop: Spacing.md, marginBottom: Spacing.lg },
  banner: {
    borderRadius: BorderRadius.xxl, flexDirection: 'row', overflow: 'hidden',
    height: 150, padding: Spacing.xl,
  },
  bannerContent: { flex: 1, justifyContent: 'center' },
  bannerTitle: { ...Typography.h3, color: '#FFF', lineHeight: 24, marginBottom: Spacing.md },
  bannerBold: { fontWeight: '900', fontStyle: 'italic' },
  bannerBtn: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF',
    alignSelf: 'flex-start', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full, gap: 4,
  },
  bannerBtnText: { ...Typography.label, color: '#F5A623', fontSize: 12 },
  bannerImage: { width: 120, height: 120, borderRadius: 60, position: 'absolute', right: 15, top: 15 },
  chipList: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.xl },
  section: { paddingHorizontal: Spacing.lg },
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.lg,
  },
  sectionTitle: { ...Typography.h4, flex: 1 },
  seeAll: { ...Typography.label, fontSize: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
});

export default HomeScreen;
