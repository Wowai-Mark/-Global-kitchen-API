import { Router } from 'express';
import recipeController from '../controllers/recipeController.js';

const router = Router();

// GET /recipes        → all recipes (supports ?category= filter)
// POST /recipes       → create new recipe
router
  .route('/')
  .get(recipeController.getAllRecipes)
  .post(recipeController.createRecipe);

// GET /recipes/:id    → single recipe
// PATCH /recipes/:id  → partial update
// DELETE /recipes/:id → remove recipe
router
  .route('/:id')
  .get(recipeController.getRecipeById)
  .patch(recipeController.updateRecipe)
  .delete(recipeController.deleteRecipe);

export default router;
