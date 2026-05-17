import Recipe from '../models/Recipe.js';

/**
 * Retrieve all recipes, with optional category filter.
 * Business logic: match filter for categories.
 */
const getAllRecipes = async (category) => {
  const filter = category ? { category } : {};
  const recipes = await Recipe.find(filter).sort({ createdAt: -1 });
  return recipes;
};

/**
 * Retrieve a single recipe by its MongoDB _id.
 */
const getRecipeById = async (id) => {
  const recipe = await Recipe.findById(id);
  return recipe; // null if not found — controller handles the 404
};

/**
 * Create a new recipe document.
 * Business logic: cookingTime must be a positive number (enforced by schema + here).
 */
const createRecipe = async (recipeData) => {
  const { cookingTime } = recipeData;

  if (!cookingTime || cookingTime <= 0) {
    const error = new Error('Cooking time must be a positive number');
    error.statusCode = 400;
    throw error;
  }

  const recipe = await Recipe.create(recipeData);
  return recipe;
};

/**
 * Partially update a recipe — only provided fields are changed.
 * Business logic: if cookingTime is being updated, it must stay positive.
 */
const updateRecipe = async (id, updateData) => {
  if (updateData.cookingTime !== undefined && updateData.cookingTime <= 0) {
    const error = new Error('Cooking time must be a positive number');
    error.statusCode = 400;
    throw error;
  }

  const updatedRecipe = await Recipe.findByIdAndUpdate(
    id,
    { $set: updateData },
    {
      new: true,          // Return the updated document
      runValidators: true, // Re-run schema validators on update
    }
  );

  return updatedRecipe; // null if not found — controller handles 404
};

/**
 * Delete a recipe by its _id.
 */
const deleteRecipe = async (id) => {
  const deletedRecipe = await Recipe.findByIdAndDelete(id);
  return deletedRecipe; // null if not found — controller handles 404
};

export default {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
};
