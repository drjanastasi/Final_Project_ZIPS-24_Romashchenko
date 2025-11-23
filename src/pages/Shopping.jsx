import React from "react";
import { useAppContext } from "../context/AppContext";
function Shopping() {
    const { shoppingList, removeShoppingGroup } = useAppContext();
    return (
        <div className="page">
            <h2>Shopping List</h2>
            {!shoppingList.length ? (
                <p>Your shopping list is empty.</p>
            ) : (
                <div className="shopping-list">
                    {shoppingList.map(group => (
                        <div key={group.idMeal} className="shopping-group">
                            <div className="shopping-header">
                                <h3>{group.strMeal}</h3>
                                <button onClick={() => removeShoppingGroup(group.idMeal)}>Remove group</button>
                            </div>
                            <ul>
                                {group.ingredients.map((ing, idx) => (
                                    <li key={idx}>{ing}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
export default Shopping;
