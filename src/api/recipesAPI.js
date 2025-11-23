export const fetchRecipes = async(query) =>{
    try{
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
        const data = await res.json();
        return data.meals ? data.meals : [];
    }catch(err){
        console.error("Помилка FetchRecipes: ", err);
        return [];
    }
};
export  const fetchRecipeById = async (id) =>{
    try{
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        const data = await res.json();
        return data.meals ? data.meals[0] : null;
    } catch(err){
        console.error("Помилка FetchRecipeById: ", err);
        return null;
    }
};
export const fetchRandomRecipes = async (count = 6) => {
    try{
        const promises = Array.from({length: count} , () => 
            fetch(`https://www.themealdb.com/api/json/v1/1/random.php`).then(r => r.json())
    );
    const results = await Promise.all(promises);
    return results.map( r => r.meals ? r.meals[0]:null).filter(Boolean);
    } catch(err){
        console.error("Помилка FetchRandomRecipes" , err);
        return [];
    }
};