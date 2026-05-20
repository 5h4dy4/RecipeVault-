import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import TabNavigator from './TabNavigator';
import SettingsScreen from '../screens/SettingsScreen';
import AboutScreen from '../screens/AboutScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import { Typography, Spacing, BorderRadius } from '../theme/typography';

const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props) => {
  const { colors } = useTheme();
  return (
    <DrawerContentScrollView {...props} style={{ backgroundColor: colors.drawerBg }}>
      <View style={[styles.drawerHeader, { borderBottomColor: colors.border }]}>
        <View style={styles.logoContainer}>
          <Image source={require('../../assets/images/smi_logo.png')} style={styles.logoImage} resizeMode="contain" />
        </View>
        <Text style={[styles.appTitle, { color: colors.text }]}>RecipeVault</Text>
        <Text style={[styles.appTagline, { color: colors.textMuted }]}>Pakistani Recipes 🇵🇰</Text>
      </View>
      <DrawerItemList {...props} />
      <View style={[styles.drawerFooter, { borderTopColor: colors.border }]}>
        <Text style={[styles.footerText, { color: colors.textMuted }]}>v1.0.0 • Made with SMIU</Text>
      </View>
    </DrawerContentScrollView>
  );
};

const DrawerNavigator = () => {
  const { colors } = useTheme();

  const screenOptions = {
    headerShown: false,
    drawerActiveTintColor: colors.primary,
    drawerInactiveTintColor: colors.textSecondary,
    drawerActiveBackgroundColor: colors.primaryBg,
    drawerLabelStyle: { ...Typography.body, fontWeight: '500', marginLeft: -10 },
    drawerItemStyle: { borderRadius: BorderRadius.md, marginHorizontal: 8, marginVertical: 2 },
    drawerStyle: { backgroundColor: colors.drawerBg, width: 280 },
  };

  return (
    <Drawer.Navigator drawerContent={(props) => <CustomDrawerContent {...props} />} screenOptions={screenOptions}>
      <Drawer.Screen name="MainTabs" component={TabNavigator}
        options={{ drawerLabel: 'Home', drawerIcon: ({ color }) => <Ionicons name="home-outline" size={20} color={color} /> }} />
      <Drawer.Screen name="Categories" component={CategoriesScreen}
        options={{ headerShown: true, title: 'Categories', headerStyle: { backgroundColor: colors.surface }, headerTintColor: colors.text, headerShadowVisible: false,
          drawerIcon: ({ color }) => <Ionicons name="grid-outline" size={20} color={color} /> }} />
      <Drawer.Screen name="Settings" component={SettingsScreen}
        options={{ headerShown: true, title: 'Settings', headerStyle: { backgroundColor: colors.surface }, headerTintColor: colors.text, headerShadowVisible: false,
          drawerIcon: ({ color }) => <Ionicons name="settings-outline" size={20} color={color} /> }} />
      <Drawer.Screen name="About" component={AboutScreen}
        options={{ headerShown: true, title: 'About', headerStyle: { backgroundColor: colors.surface }, headerTintColor: colors.text, headerShadowVisible: false,
          drawerIcon: ({ color }) => <Ionicons name="information-circle-outline" size={20} color={color} /> }} />
    </Drawer.Navigator>
  );
};

const styles = StyleSheet.create({
  drawerHeader: { padding: Spacing.xxl, paddingTop: Spacing.xxxl, borderBottomWidth: 1, marginBottom: Spacing.sm },
  logoContainer: { width: 60, height: 60, borderRadius: 16, backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.md, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 4 },
  logoImage: { width: 50, height: 50, borderRadius: 10 },
  appTitle: { ...Typography.h2, marginBottom: 2 },
  appTagline: { ...Typography.caption },
  drawerFooter: { padding: Spacing.xl, borderTopWidth: 1, marginTop: Spacing.xl },
  footerText: { ...Typography.caption, textAlign: 'center' },
});

export default DrawerNavigator;
