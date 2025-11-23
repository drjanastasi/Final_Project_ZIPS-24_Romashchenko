import React from "react";
import {Link} from "react-router-dom";
import { useAppContext } from "../context/AppContext";
function RecipeCard({recipe}) {
    const {favorites, setFavorites, shoppingList, setShoppingList} = useAppContext();
    if(!recipe) return null;
    const toggleFavorite = () => {
        if(favorites.find(f => f.idMeal !== recipe.idMeal)){
            setFavorites(favorites.filter(f=> f.idMeal !== recipe.idMeal));
        }else{
        setFavorites([... favorites, recipe]);
    }
};
const addToShopping = () => {
    const ingredients = [];
    for(let i=1;i<=20;i++){
        const ing = recipe[`strIngredient${i}`];
        const meas = recipe[`strMeasure${i}`];
        if(ing && ing.trim() !== ""){
            ingredients.push(`${ing} - ${meas}`);
        }        
    }   
    if(!shoppingList.find(r => r.idMeal === recipe.idMeal)){
        setShoppingList([...shoppingList, {... recipe, ingredients}]);
    }
};
return(
    <div className = "recipe-card">
        <Link to ={`/recipe/${recipe.idMeal}`}>
        <img src={recipe.strMealThumb} alt={recipe.strMeal} />
        <h3>{recipe.strMeal}</h3>
        </Link>
        <button onClick={toggleFavorite}>
            {favorites.find(f=>f.idMeal === recipe.idMeal)? "Видалити з улюблених" : "Додати до улюдлених"}
        </button>
        <button onClick={addToShopping}>Додати до покупок</button>
    </div>
);
}
export default RecipeCard;