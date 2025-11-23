import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchRecipeById } from "../api/recipesAPI";
import { useAppContext } from "../context/AppContext";

function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);

  const { favorites, setFavorites, shoppingList, setShoppingList } = useAppContext();

  useEffect(() => {
    fetchRecipeById(id).then(setRecipe);
  }, [id]);

  if (!recipe) return <p>Завантаження...</p>;

  // ДОДАТИ / ВИДАЛИТИ З УЛЮБЛЕНИХ
  const toggleFavorite = () => {
    if (favorites.find(f => f.idMeal === recipe.idMeal)) {
      setFavorites(favorites.filter(f => f.idMeal !== recipe.idMeal));
    } else {
      setFavorites([...favorites, recipe]);
    }
  };

  // ДОДАТИ ІНГРЕДІЄНТИ ДО СПИСКУ ПОКУПОК
  const addToShopping = () => {
    const ingredients = [];

    for (let i = 1; i <= 20; i++) {
      const ing = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];

      if (ing && ing.trim() !== "") {
        ingredients.push(`${ing} - ${measure}`);
      }
    }

    if (!shoppingList.find(r => r.idMeal === recipe.idMeal)) {
      setShoppingList([...shoppingList, { ...recipe, ingredients }]);
    }
  };

  // ДЛЯ ВІДОБРАЖЕННЯ НА СТОРІНЦІ
  const displayIngredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ing && ing.trim() !== "") displayIngredients.push(`${ing} - ${measure}`);
  }

  return (
    <div className="page">
      <button onClick={() => navigate(-1)}>Назад</button>

      <h2>{recipe.strMeal}</h2>

      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        style={{ maxWidth: "400px", borderRadius: "10px", margin: "10px 0" }}
      />

      <div style={{ margin: "10px 0", display: "flex", gap: "10px" }}>
        <button onClick={toggleFavorite}>
          {favorites.find(f => f.idMeal === recipe.idMeal)
            ? "Видалити з улюблених"
            : "Додати до улюблених"}
        </button>

        <button onClick={addToShopping}>Додати інгредієнти до списку покупок</button>
      </div>

      <h3>Інгредієнти:</h3>
      <ul>
        {displayIngredients.map((ing, idx) => (
          <li key={idx}>{ing}</li>
        ))}
      </ul>

      <h3>Інструкція приготування:</h3>
      <p>{recipe.strInstructions}</p>
    </div>
  );
}

export default RecipeDetails;
