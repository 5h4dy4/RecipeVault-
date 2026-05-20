import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { Typography, Spacing, BorderRadius } from '../theme/typography';

const IngredientItem = ({ ingredient, index }) => {
  const { colors } = useTheme();
  const [checked, setChecked] = useState(false);

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => setChecked(!checked)}
      style={[
        styles.container,
        { backgroundColor: checked ? colors.chipBg : 'transparent' },
      ]}
    >
      <View
        style={[
          styles.checkbox,
          {
            borderColor: checked ? colors.primary : colors.border,
            backgroundColor: checked ? colors.primary : 'transparent',
          },
        ]}
      >
        {checked && <Ionicons name="checkmark" size={14} color="#FFF" />}
      </View>
      <Text
        style={[
          styles.text,
          {
            color: checked ? colors.textMuted : colors.text,
            textDecorationLine: checked ? 'line-through' : 'none',
          },
        ]}
      >
        {ingredient}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.xs,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  text: {
    ...Typography.body,
    flex: 1,
  },
});

export default IngredientItem;
