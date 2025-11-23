import React from "react";
import {useAppContext} from "../context/AppContext";
import RecipeCard from "../components/RecipeCard";
function Favorites() {
    const {favorites} = useAppContext();
    return(
        <div className = "page">
            <h2>Улюблені рецепти</h2>
            {favorites.length === 0 ? (
                <p></p>
            ):(
                <div className="recipes">
                    {favorites.map(recipe => recipe && <RecipeCard key = {recipe.idMeal} recipe={recipe}/>)}
                </div>
            
            )}
        </div>
    );
}
export default Favorites;
