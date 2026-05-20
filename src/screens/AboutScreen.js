import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { Typography, Spacing, BorderRadius } from '../theme/typography';

const AboutScreen = () => {
  const { colors } = useTheme();

  const features = [
    { icon: 'create-outline', title: 'Create Recipes', desc: 'Add your own recipes' },
    { icon: 'search-outline', title: 'Search & Filter', desc: 'Find recipes by name or category' },
    { icon: 'heart-outline', title: 'Save Favorites', desc: 'Bookmark your favorites' },
    { icon: 'cloud-outline', title: 'API Connected', desc: 'Full CRUD with REST API' },
    { icon: 'color-palette-outline', title: 'Dark/Light Mode', desc: 'Switch themes easily' },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} showsVerticalScrollIndicator={false}>
      <View style={styles.hero}>
        <View style={[styles.logoWrap, { backgroundColor: colors.primary }]}>
          <Ionicons name="restaurant" size={36} color="#FFF" />
        </View>
        <Text style={[styles.appName, { color: colors.text }]}>RecipeVault</Text>
        <Text style={[styles.version, { color: colors.textMuted }]}>Version 1.0.0</Text>
        <Text style={[styles.tagline, { color: colors.textSecondary }]}>
          Your personal cookbook — discover, create, and share amazing recipes.
        </Text>
      </View>

      <Text style={[styles.secTitle, { color: colors.text }]}>Features</Text>
      {features.map((f, i) => (
        <View key={i} style={[styles.featureRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.featureIcon, { backgroundColor: colors.primaryBg }]}>
            <Ionicons name={f.icon} size={20} color={colors.primary} />
          </View>
          <View style={styles.featureText}>
            <Text style={[styles.featureTitle, { color: colors.text }]}>{f.title}</Text>
            <Text style={[styles.featureDesc, { color: colors.textMuted }]}>{f.desc}</Text>
          </View>
        </View>
      ))}

      <Text style={[styles.secTitle, { color: colors.text }]}>Tech Stack</Text>
      <View style={[styles.techCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        {['React Native + Expo', 'React Navigation (Drawer + Tabs + Stack)', 'Axios + JSON Server REST API', 'AsyncStorage', '@expo/vector-icons'].map((t, i) => (
          <View key={i} style={styles.techRow}>
            <Ionicons name="checkmark-circle" size={16} color={colors.primary} />
            <Text style={[styles.techText, { color: colors.text }]}>{t}</Text>
          </View>
        ))}
      </View>

      <View style={[styles.footer, { borderTopColor: colors.border }]}>
        <Text style={[styles.footerText, { color: colors.textMuted }]}>Built by Malik Masood using React Native</Text>
        <Text style={[styles.footerText, { color: colors.textMuted }]}>© 2026 RecipeVault</Text>
      </View>
      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: { alignItems: 'center', paddingVertical: Spacing.xxl, paddingHorizontal: Spacing.lg },
  logoWrap: { width: 70, height: 70, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.lg },
  appName: { ...Typography.h1, marginBottom: 4 },
  version: { ...Typography.caption, marginBottom: Spacing.md },
  tagline: { ...Typography.body, textAlign: 'center', lineHeight: 20 },
  secTitle: { ...Typography.h4, paddingHorizontal: Spacing.lg, marginBottom: Spacing.md, marginTop: Spacing.lg },
  featureRow: { flexDirection: 'row', alignItems: 'center', marginHorizontal: Spacing.lg, marginBottom: Spacing.sm, padding: Spacing.lg, borderRadius: BorderRadius.lg, borderWidth: 1 },
  featureIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: Spacing.md },
  featureText: { flex: 1 },
  featureTitle: { ...Typography.label, marginBottom: 2 },
  featureDesc: { ...Typography.caption },
  techCard: { marginHorizontal: Spacing.lg, padding: Spacing.lg, borderRadius: BorderRadius.lg, borderWidth: 1 },
  techRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: Spacing.sm },
  techText: { ...Typography.body, fontSize: 13 },
  footer: { alignItems: 'center', paddingVertical: Spacing.xxl, marginTop: Spacing.xl, marginHorizontal: Spacing.lg, borderTopWidth: 1 },
  footerText: { ...Typography.caption, marginBottom: 4 },
});

export default AboutScreen;
