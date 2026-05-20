import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, ScrollView, TouchableOpacity, Alert, StyleSheet,
  KeyboardAvoidingView, Platform, Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useTheme } from '../context/ThemeContext';
import { createRecipe, getCategories } from '../api/recipeApi';
import { Typography, Spacing, BorderRadius } from '../theme/typography';

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

const AddRecipeScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const [categories, setCategories] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [cookTime, setCookTime] = useState('');
  const [prepTime, setPrepTime] = useState('');
  const [servings, setServings] = useState('');
  const [difficulty, setDifficulty] = useState('Easy');
  const [image, setImage] = useState('');
  const [ingredients, setIngredients] = useState(['']);
  const [steps, setSteps] = useState(['']);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getCategories().then(data => { setCategories(data); if (data.length) setCategory(data[0].name); }).catch(console.error);
  }, []);

  const updateList = (list, setList, i, val) => { const u = [...list]; u[i] = val; setList(u); };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSubmit = async () => {
    if (!title.trim() || !description.trim() || !cookTime) {
      Alert.alert('Required', 'Please fill in title, description, and cook time'); return;
    }
    const validIng = ingredients.filter(i => i.trim());
    const validSteps = steps.filter(s => s.trim());
    if (!validIng.length || !validSteps.length) { Alert.alert('Required', 'Add at least one ingredient and step'); return; }

    setSubmitting(true);
    try {
      await createRecipe({
        title: title.trim(), description: description.trim(), category,
        cookTime: parseInt(cookTime) || 0, prepTime: parseInt(prepTime) || 0,
        servings: parseInt(servings) || 1, difficulty,
        image: image.trim() || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=800',
        ingredients: validIng, steps: validSteps,
      });
      Alert.alert('Success!', 'Recipe created', [{ text: 'OK', onPress: () => navigation.goBack() }]);
    } catch (e) { Alert.alert('Error', 'Failed to create recipe. Check API server.'); }
    finally { setSubmitting(false); }
  };

  return (
    <KeyboardAvoidingView style={[styles.container, { backgroundColor: colors.background }]} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <View style={[styles.header, { backgroundColor: colors.surface }]}>
          <Text style={[styles.pageTitle, { color: colors.text }]}>New Recipe</Text>
          <Text style={[styles.pageSub, { color: colors.textMuted }]}>Share your culinary creation</Text>
        </View>
        <View style={styles.ig}>
          <Text style={[styles.label, { color: colors.text }]}>Recipe Title *</Text>
          <TextInput style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
            value={title} onChangeText={setTitle} placeholder="e.g. Creamy Garlic Pasta" placeholderTextColor={colors.textMuted} />
        </View>
        <View style={styles.ig}>
          <Text style={[styles.label, { color: colors.text }]}>Description *</Text>
          <TextInput style={[styles.input, styles.ta, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
            value={description} onChangeText={setDescription} placeholder="Brief description..." placeholderTextColor={colors.textMuted} multiline />
        </View>
        <View style={styles.ig}>
          <Text style={[styles.label, { color: colors.text }]}>Recipe Image</Text>
          <TouchableOpacity 
            style={[styles.imagePicker, { backgroundColor: colors.surface, borderColor: colors.border }]} 
            onPress={pickImage}>
            {image ? (
              <Image source={{ uri: image }} style={styles.imagePreview} />
            ) : (
              <View style={styles.imagePickerPlaceholder}>
                <Ionicons name="image-outline" size={32} color={colors.textMuted} />
                <Text style={[styles.imagePickerText, { color: colors.textMuted }]}>Tap to upload image</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
        <View style={styles.ig}>
          <Text style={[styles.label, { color: colors.text }]}>Category</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map(c => (
              <TouchableOpacity key={c.id} style={[styles.chip, { backgroundColor: category === c.name ? colors.primary : colors.surface, borderColor: category === c.name ? colors.primary : colors.border }]}
                onPress={() => setCategory(c.name)}>
                <Text style={[styles.chipT, { color: category === c.name ? '#FFF' : colors.textSecondary }]}>{c.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
        <View style={styles.ig}>
          <Text style={[styles.label, { color: colors.text }]}>Difficulty</Text>
          <View style={styles.row}>
            {DIFFICULTIES.map(d => (
              <TouchableOpacity key={d} style={[styles.chip, { backgroundColor: difficulty === d ? colors.primary : colors.surface, borderColor: difficulty === d ? colors.primary : colors.border }]}
                onPress={() => setDifficulty(d)}>
                <Text style={[styles.chipT, { color: difficulty === d ? '#FFF' : colors.textSecondary }]}>{d}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={styles.numRow}>
          <View style={styles.numItem}>
            <Text style={[styles.label, { color: colors.text }]}>Prep (min)</Text>
            <TextInput style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
              value={prepTime} onChangeText={setPrepTime} keyboardType="numeric" placeholder="15" placeholderTextColor={colors.textMuted} />
          </View>
          <View style={styles.numItem}>
            <Text style={[styles.label, { color: colors.text }]}>Cook (min) *</Text>
            <TextInput style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
              value={cookTime} onChangeText={setCookTime} keyboardType="numeric" placeholder="30" placeholderTextColor={colors.textMuted} />
          </View>
          <View style={styles.numItem}>
            <Text style={[styles.label, { color: colors.text }]}>Servings</Text>
            <TextInput style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
              value={servings} onChangeText={setServings} keyboardType="numeric" placeholder="4" placeholderTextColor={colors.textMuted} />
          </View>
        </View>
        <View style={styles.ig}>
          <View style={styles.dh}>
            <Text style={[styles.label, { color: colors.text }]}>Ingredients *</Text>
            <TouchableOpacity onPress={() => setIngredients([...ingredients, ''])} style={[styles.addBtn, { backgroundColor: colors.primary }]}>
              <Ionicons name="add" size={16} color="#FFF" />
            </TouchableOpacity>
          </View>
          {ingredients.map((item, i) => (
            <View key={i} style={styles.dr}>
              <TextInput style={[styles.input, { flex: 1, backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
                value={item} onChangeText={v => updateList(ingredients, setIngredients, i, v)} placeholder={`Ingredient ${i+1}`} placeholderTextColor={colors.textMuted} />
              {ingredients.length > 1 && <TouchableOpacity onPress={() => setIngredients(ingredients.filter((_, idx) => idx !== i))} style={styles.rb}>
                <Ionicons name="close-circle" size={22} color={colors.error} /></TouchableOpacity>}
            </View>
          ))}
        </View>
        <View style={styles.ig}>
          <View style={styles.dh}>
            <Text style={[styles.label, { color: colors.text }]}>Steps *</Text>
            <TouchableOpacity onPress={() => setSteps([...steps, ''])} style={[styles.addBtn, { backgroundColor: colors.primary }]}>
              <Ionicons name="add" size={16} color="#FFF" />
            </TouchableOpacity>
          </View>
          {steps.map((item, i) => (
            <View key={i} style={styles.dr}>
              <View style={[styles.sb, { backgroundColor: colors.primary }]}><Text style={styles.sbt}>{i+1}</Text></View>
              <TextInput style={[styles.input, styles.ta, { flex: 1, backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
                value={item} onChangeText={v => updateList(steps, setSteps, i, v)} placeholder={`Step ${i+1}`} placeholderTextColor={colors.textMuted} multiline />
              {steps.length > 1 && <TouchableOpacity onPress={() => setSteps(steps.filter((_, idx) => idx !== i))} style={styles.rb}>
                <Ionicons name="close-circle" size={22} color={colors.error} /></TouchableOpacity>}
            </View>
          ))}
        </View>
        <TouchableOpacity style={[styles.submitBtn, { backgroundColor: colors.primary, opacity: submitting ? 0.6 : 1 }]} onPress={handleSubmit} disabled={submitting}>
          <Ionicons name="checkmark-circle-outline" size={20} color="#FFF" />
          <Text style={styles.submitText}>{submitting ? 'Creating...' : 'Create Recipe'}</Text>
        </TouchableOpacity>
        <View style={{ height: 40 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: Spacing.lg },
  header: { paddingTop: Spacing.xxxl + 10, paddingBottom: Spacing.lg, marginHorizontal: -Spacing.lg, paddingHorizontal: Spacing.lg, marginBottom: Spacing.lg },
  pageTitle: { ...Typography.h1 },
  pageSub: { ...Typography.bodySmall, marginTop: 2 },
  ig: { marginBottom: Spacing.xl },
  label: { ...Typography.label, marginBottom: Spacing.sm },
  input: { borderWidth: 1, borderRadius: BorderRadius.md, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, ...Typography.body },
  ta: { minHeight: 80, textAlignVertical: 'top' },
  row: { flexDirection: 'row', gap: 8 },
  chip: { paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm, borderRadius: BorderRadius.full, borderWidth: 1, marginRight: Spacing.sm },
  chipT: { ...Typography.caption, fontWeight: '600' },
  numRow: { flexDirection: 'row', gap: 12, marginBottom: Spacing.xl },
  numItem: { flex: 1 },
  dh: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.sm },
  addBtn: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  dr: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.sm },
  rb: { marginLeft: Spacing.sm },
  sb: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: Spacing.sm },
  sbt: { ...Typography.caption, color: '#FFF', fontWeight: '800', fontSize: 10 },
  submitBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: Spacing.lg, borderRadius: BorderRadius.lg, gap: 8, marginTop: Spacing.md },
  submitText: { ...Typography.button, color: '#FFF' },
  imagePicker: { height: 200, borderWidth: 1, borderRadius: BorderRadius.md, borderStyle: 'dashed', overflow: 'hidden', justifyContent: 'center', alignItems: 'center' },
  imagePreview: { width: '100%', height: '100%', resizeMode: 'cover' },
  imagePickerPlaceholder: { alignItems: 'center' },
  imagePickerText: { ...Typography.caption, marginTop: Spacing.sm },
});

export default AddRecipeScreen;
