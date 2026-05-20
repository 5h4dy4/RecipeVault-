import React, { useState } from 'react';
import { View, Text, Switch, TouchableOpacity, Alert, StyleSheet, ScrollView, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';
import { setBaseURL, getBaseURL } from '../api/recipeApi';
import { Typography, Spacing, BorderRadius } from '../theme/typography';

const SettingsScreen = () => {
  const { colors, isDark, toggleTheme } = useTheme();
  const { clearFavorites, favoritesCount } = useFavorites();
  const [apiUrl, setApiUrl] = useState(getBaseURL());
  const [notifications, setNotifications] = useState(true);

  const handleClearFavorites = () => {
    Alert.alert('Clear Favorites', `Remove all ${favoritesCount} favorites?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: clearFavorites },
    ]);
  };

  const handleSaveApiUrl = () => { setBaseURL(apiUrl); Alert.alert('Saved', 'API URL updated'); };

  const Row = ({ icon, label, desc, right, onPress }) => (
    <TouchableOpacity style={[styles.row, { borderBottomColor: colors.border }]} onPress={onPress} disabled={!onPress} activeOpacity={onPress ? 0.7 : 1}>
      <View style={[styles.iconWrap, { backgroundColor: colors.primaryBg }]}>
        <Ionicons name={icon} size={18} color={colors.primary} />
      </View>
      <View style={styles.rowText}>
        <Text style={[styles.rowLabel, { color: colors.text }]}>{label}</Text>
        {desc && <Text style={[styles.rowDesc, { color: colors.textMuted }]}>{desc}</Text>}
      </View>
      {right}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} showsVerticalScrollIndicator={false}>
      <Text style={[styles.secLabel, { color: colors.textMuted }]}>APPEARANCE</Text>
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Row icon="moon-outline" label="Dark Mode" desc="Toggle theme"
          right={<Switch value={isDark} onValueChange={toggleTheme} trackColor={{ false: colors.border, true: colors.primary }} thumbColor="#FFF" />} />
      </View>

      <Text style={[styles.secLabel, { color: colors.textMuted }]}>NOTIFICATIONS</Text>
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Row icon="notifications-outline" label="Push Notifications" desc="Recipe updates"
          right={<Switch value={notifications} onValueChange={setNotifications} trackColor={{ false: colors.border, true: colors.primary }} thumbColor="#FFF" />} />
      </View>


      <Text style={[styles.secLabel, { color: colors.textMuted }]}>DATA</Text>
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Row icon="heart-dislike-outline" label="Clear Favorites" desc={`${favoritesCount} saved`}
          onPress={handleClearFavorites} right={<Ionicons name="chevron-forward" size={18} color={colors.textMuted} />} />
      </View>
      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: Spacing.lg },
  secLabel: { ...Typography.caption, marginBottom: Spacing.sm, marginTop: Spacing.xl, letterSpacing: 1 },
  card: { borderRadius: BorderRadius.lg, borderWidth: 1, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', padding: Spacing.lg, borderBottomWidth: 1 },
  iconWrap: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: Spacing.md },
  rowText: { flex: 1 },
  rowLabel: { ...Typography.body, fontWeight: '600' },
  rowDesc: { ...Typography.caption, marginTop: 1 },
  apiSection: { padding: Spacing.lg },
  input: { borderWidth: 1, borderRadius: BorderRadius.md, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, ...Typography.body, marginBottom: Spacing.md },
  saveBtn: { alignItems: 'center', paddingVertical: Spacing.md, borderRadius: BorderRadius.md },
  saveBtnText: { ...Typography.button, color: '#FFF' },
});

export default SettingsScreen;
