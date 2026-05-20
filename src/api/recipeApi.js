import axios from 'axios';
import Constants from 'expo-constants';
const getDevServerIP = () => {
  try {
    const debuggerHost = Constants.expoConfig?.hostUri || Constants.manifest?.debuggerHost || '';
    const ip = debuggerHost.split(':')[0];
    if (ip) return ip;
  } catch (e) {
    console.log('Could not auto-detect IP');
  }
  return 'localhost';
};

const DEFAULT_BASE_URL = `http://${getDevServerIP()}:3001`;

let baseURL = DEFAULT_BASE_URL;

export const setBaseURL = (url) => {
  baseURL = url;
  api.defaults.baseURL = url;
};

export const getBaseURL = () => baseURL;

const api = axios.create({
  baseURL: DEFAULT_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});
const fixImageUrl = (recipe) => {
  if (recipe && recipe.image && recipe.image.startsWith('/images/')) {
    return { ...recipe, image: `${baseURL}${recipe.image}` };
  }
  return recipe;
};
export const getRecipes = async () => {
  try {
    const response = await api.get('/recipes');
    return response.data.map(fixImageUrl);
  } catch (error) {
    console.error('Error fetching recipes:', error.message);
    throw error;
  }
};

export const getRecipe = async (id) => {
  try {
    const response = await api.get(`/recipes/${id}`);
    return fixImageUrl(response.data);
  } catch (error) {
    console.error('Error fetching recipe:', error.message);
    throw error;
  }
};

export const createRecipe = async (recipeData) => {
  try {
    const response = await api.post('/recipes', {
      ...recipeData,
      createdAt: new Date().toISOString(),
      rating: 0,
      isFeatured: false,
    });
    return response.data;
  } catch (error) {
    console.error('Error creating recipe:', error.message);
    throw error;
  }
};

export const updateRecipe = async (id, recipeData) => {
  try {
    const response = await api.put(`/recipes/${id}`, recipeData);
    return response.data;
  } catch (error) {
    console.error('Error updating recipe:', error.message);
    throw error;
  }
};

export const deleteRecipe = async (id) => {
  try {
    const response = await api.delete(`/recipes/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting recipe:', error.message);
    throw error;
  }
};
export const getCategories = async () => {
  try {
    const response = await api.get('/categories');
    return response.data;
  } catch (error) {
    console.error('Error fetching categories:', error.message);
    throw error;
  }
};
export const getUser = async (id = 1) => {
  try {
    const response = await api.get(`/users/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching user:', error.message);
    throw error;
  }
};

export default api;
