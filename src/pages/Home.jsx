import React, { useEffect, useState } from "react";
import RecipedCard from "../components/RecipeCard";
import {fetchRecipes , fetchRandomRecipes} from "../api/recipesAPI";
function Home(){
  const [search , setSearch] = useState("");
  const[recipes, setRecipes] = useState([]);
  useEffect(() => {
    fetchRandomRecipes().then(setRecipes);
  },[]);
  const handleSearch = async() =>{
    if(!search) return;
    const data = await fetchRecipes(search);
    setRecipes(data);
  };
  return (
    <div className="page">
      <div className="search-bar">
      <input type="text" placeholder="Пошук рецептів" value={search} onChange={e=>setSearch(e.target.value)} />
      <button onClick={handleSearch}>Пошук</button>
      </div>
      <div className="recipes">
        {Array.isArray(recipes) && recipes.length > 0? (
          recipes.map(recipe => recipe && <RecipedCard key = {recipe.idMeal} recipe={recipe} />)
        ):(
          <p>Рецепти не знайдено...</p>
        )}
      </div>
    </div>
  );
}
export default Home;