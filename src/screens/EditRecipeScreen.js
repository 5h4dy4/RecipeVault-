import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, Alert, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { updateRecipe, getCategories } from '../api/recipeApi';
import { Typography, Spacing, BorderRadius } from '../theme/typography';

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

const EditRecipeScreen = ({ route, navigation }) => {
  const { recipe } = route.params;
  const { colors } = useTheme();
  const [categories, setCategories] = useState([]);
  const [title, setTitle] = useState(recipe.title);
  const [description, setDescription] = useState(recipe.description);
  const [category, setCategory] = useState(recipe.category);
  const [cookTime, setCookTime] = useState(String(recipe.cookTime));
  const [prepTime, setPrepTime] = useState(String(recipe.prepTime || 0));
  const [servings, setServings] = useState(String(recipe.servings));
  const [difficulty, setDifficulty] = useState(recipe.difficulty);
  const [image, setImage] = useState(recipe.image);
  const [ingredients, setIngredients] = useState(recipe.ingredients || ['']);
  const [steps, setSteps] = useState(recipe.steps || ['']);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { getCategories().then(setCategories).catch(console.error); }, []);

  const updateList = (list, setList, i, val) => { const u = [...list]; u[i] = val; setList(u); };

  const handleSubmit = async () => {
    if (!title.trim() || !description.trim() || !cookTime) {
      Alert.alert('Required', 'Title, description, and cook time are required'); return;
    }
    setSubmitting(true);
    try {
      await updateRecipe(recipe.id, {
        ...recipe, title: title.trim(), description: description.trim(), category,
        cookTime: parseInt(cookTime) || 0, prepTime: parseInt(prepTime) || 0,
        servings: parseInt(servings) || 1, difficulty, image: image.trim() || recipe.image,
        ingredients: ingredients.filter(i => i.trim()), steps: steps.filter(s => s.trim()),
      });
      Alert.alert('Updated!', 'Recipe saved', [{ text: 'OK', onPress: () => navigation.goBack() }]);
    } catch (e) { Alert.alert('Error', 'Failed to update recipe'); }
    finally { setSubmitting(false); }
  };

  return (
    <KeyboardAvoidingView style={[styles.c, { backgroundColor: colors.background }]} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        <View style={styles.ig}><Text style={[styles.l, { color: colors.text }]}>Title *</Text>
          <TextInput style={[styles.inp, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]} value={title} onChangeText={setTitle} /></View>

        <View style={styles.ig}><Text style={[styles.l, { color: colors.text }]}>Description *</Text>
          <TextInput style={[styles.inp, styles.ta, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]} value={description} onChangeText={setDescription} multiline /></View>

        <View style={styles.ig}><Text style={[styles.l, { color: colors.text }]}>Image URL</Text>
          <TextInput style={[styles.inp, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]} value={image} onChangeText={setImage} /></View>

        <View style={styles.ig}><Text style={[styles.l, { color: colors.text }]}>Category</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map(c => (<TouchableOpacity key={c.id} style={[styles.ch, { backgroundColor: category === c.name ? colors.primary : colors.surface, borderColor: category === c.name ? colors.primary : colors.border }]} onPress={() => setCategory(c.name)}><Text style={[styles.cht, { color: category === c.name ? '#FFF' : colors.textSecondary }]}>{c.name}</Text></TouchableOpacity>))}
          </ScrollView></View>

        <View style={styles.ig}><Text style={[styles.l, { color: colors.text }]}>Difficulty</Text>
          <View style={styles.row}>{DIFFICULTIES.map(d => (<TouchableOpacity key={d} style={[styles.ch, { backgroundColor: difficulty === d ? colors.primary : colors.surface, borderColor: difficulty === d ? colors.primary : colors.border }]} onPress={() => setDifficulty(d)}><Text style={[styles.cht, { color: difficulty === d ? '#FFF' : colors.textSecondary }]}>{d}</Text></TouchableOpacity>))}</View></View>

        <View style={styles.nr}>
          <View style={styles.ni}><Text style={[styles.l, { color: colors.text }]}>Prep</Text><TextInput style={[styles.inp, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]} value={prepTime} onChangeText={setPrepTime} keyboardType="numeric" /></View>
          <View style={styles.ni}><Text style={[styles.l, { color: colors.text }]}>Cook *</Text><TextInput style={[styles.inp, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]} value={cookTime} onChangeText={setCookTime} keyboardType="numeric" /></View>
          <View style={styles.ni}><Text style={[styles.l, { color: colors.text }]}>Servings</Text><TextInput style={[styles.inp, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]} value={servings} onChangeText={setServings} keyboardType="numeric" /></View>
        </View>

        <View style={styles.ig}><View style={styles.dh}><Text style={[styles.l, { color: colors.text }]}>Ingredients *</Text>
          <TouchableOpacity onPress={() => setIngredients([...ingredients, ''])} style={[styles.ab, { backgroundColor: colors.primary }]}><Ionicons name="add" size={16} color="#FFF" /></TouchableOpacity></View>
          {ingredients.map((item, i) => (<View key={i} style={styles.dr}><TextInput style={[styles.inp, { flex: 1, backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]} value={item} onChangeText={v => updateList(ingredients, setIngredients, i, v)} placeholder={`Ingredient ${i+1}`} placeholderTextColor={colors.textMuted} />
            {ingredients.length > 1 && <TouchableOpacity onPress={() => setIngredients(ingredients.filter((_, idx) => idx !== i))} style={styles.rb}><Ionicons name="close-circle" size={22} color={colors.error} /></TouchableOpacity>}</View>))}</View>

        <View style={styles.ig}><View style={styles.dh}><Text style={[styles.l, { color: colors.text }]}>Steps *</Text>
          <TouchableOpacity onPress={() => setSteps([...steps, ''])} style={[styles.ab, { backgroundColor: colors.primary }]}><Ionicons name="add" size={16} color="#FFF" /></TouchableOpacity></View>
          {steps.map((item, i) => (<View key={i} style={styles.dr}><View style={[styles.sb, { backgroundColor: colors.primary }]}><Text style={styles.sbt}>{i+1}</Text></View>
            <TextInput style={[styles.inp, styles.ta, { flex: 1, backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]} value={item} onChangeText={v => updateList(steps, setSteps, i, v)} placeholder={`Step ${i+1}`} placeholderTextColor={colors.textMuted} multiline />
            {steps.length > 1 && <TouchableOpacity onPress={() => setSteps(steps.filter((_, idx) => idx !== i))} style={styles.rb}><Ionicons name="close-circle" size={22} color={colors.error} /></TouchableOpacity>}</View>))}</View>

        <TouchableOpacity style={[styles.btn, { backgroundColor: colors.primary, opacity: submitting ? 0.6 : 1 }]} onPress={handleSubmit} disabled={submitting}>
          <Ionicons name="save-outline" size={20} color="#FFF" />
          <Text style={styles.btnt}>{submitting ? 'Saving...' : 'Save Changes'}</Text>
        </TouchableOpacity>
        <View style={{ height: 40 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  c: { flex: 1 }, scroll: { padding: Spacing.lg },
  ig: { marginBottom: Spacing.xl }, l: { ...Typography.label, marginBottom: Spacing.sm },
  inp: { borderWidth: 1, borderRadius: BorderRadius.md, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, ...Typography.body },
  ta: { minHeight: 80, textAlignVertical: 'top' }, row: { flexDirection: 'row', gap: 8 },
  ch: { paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm, borderRadius: BorderRadius.full, borderWidth: 1, marginRight: Spacing.sm },
  cht: { ...Typography.caption, fontWeight: '600' },
  nr: { flexDirection: 'row', gap: 12, marginBottom: Spacing.xl }, ni: { flex: 1 },
  dh: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.sm },
  ab: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  dr: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.sm }, rb: { marginLeft: Spacing.sm },
  sb: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: Spacing.sm },
  sbt: { ...Typography.caption, color: '#FFF', fontWeight: '800', fontSize: 10 },
  btn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: Spacing.lg, borderRadius: BorderRadius.lg, gap: 8, marginTop: Spacing.md },
  btnt: { ...Typography.button, color: '#FFF' },
});

export default EditRecipeScreen;
