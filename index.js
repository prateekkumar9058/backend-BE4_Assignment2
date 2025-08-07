const express = require("express");
const { initializeDatabase } = require("./db/db.connect");
const cors = require("cors");
const Recipe = require("./models/recipe.model");
const app = express();

app.use(cors());

app.use(express.json());

// Question 2
initializeDatabase();

// Question 3, Question 4 and Question 5
app.post("/recipes", async (req, res) => {
  const newRecipe = req.body;
  try {
    const recipe = new Recipe(newRecipe);
    const savedRecipe = recipe.save();
    res.status(200).json({ message: "Recipe saved successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to save the recipe." });
  }
});

// Question 6
app.get("/recipes", async (req, res) => {
  try {
    const recipes = await Recipe.find();
    if (recipes.length != 0) {
      res.json(recipes);
    } else {
      res.status(404).json({ error: "Recipes not found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch the recipes." });
  }
});

// Question 7
app.get("/recipes/:title", async (req, res) => {
  try {
    const recipe = await Recipe.findOne({ title: req.params.title });
    if (recipe) {
      res.json(recipe);
    } else {
      res.status(404).json({ error: "Recipe not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch the recipe." });
  }
});

// Question 8
app.get("/recipes/authors/:authorName", async (req, res) => {
  try {
    const recipes = await Recipe.find({ author: req.params.authorName });
    if (recipes.length != 0) {
      res.json(recipes);
    } else {
      res.status(404).json({ error: "Recipes not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch the recipes." });
  }
});

// Question 9
app.get("/recipes/difficulty/:difficultyName", async (req, res) => {
  try {
    const recipes = await Recipe.find({
      difficulty: req.params.difficultyName,
    });
    if (recipes.length != 0) {
      res.json(recipes);
    } else {
      res.status(404).json({ error: "Recipes not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch the recipes." });
  }
});

// Question 10
app.post("/recipes/id/:recipeId", async (req, res) => {
  try {
    const recipe = await Recipe.findByIdAndUpdate(
      req.params.recipeId,
      req.body,
      { new: true }
    );
    if (recipe) {
      res
        .status(200)
        .json({ message: "Recipe updated successfully", recipe: recipe });
    } else {
      res.status(404).json({ error: "Recipe not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to update the recipe." });
  }
});

// Question 11
app.post("/recipes/title/:recipeTitle", async (req, res) => {
  try {
    const recipe = await Recipe.findOneAndUpdate(
      { title: req.params.recipeTitle },
      req.body,
      { new: true }
    );
    if (recipe) {
      res
        .status(200)
        .json({ message: "Recipe updated successfully", recipe: recipe });
    } else {
      res.status(404).json({ error: "Recipe not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to update the recipe." });
  }
});

// Question 12
app.delete("/recipes/:recipeId", async (req, res) => {
  try {
    const deletedRecipe = await Recipe.findByIdAndDelete(req.params.recipeId);
    if (deletedRecipe) {
      res.status(200).json({ message: "Recipe deleted successfully" });
    } else {
      res.status(404).json({ error: "Recipe not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to delete the recipe." });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
