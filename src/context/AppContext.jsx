import { createContext, useContext, useState } from "react";

export const AppContext = createContext();

export function AppProvider({ children }) {
    const [favorites, setFavorites] = useState([]);
    const [shoppingList, setShoppingList] = useState([]);

    // Правильна функція видалення групи
    const removeShoppingGroup = (idMeal) => {
        setShoppingList(shoppingList.filter(g => g.idMeal !== idMeal));
    };

    return (
        <AppContext.Provider
            value={{
                favorites,
                setFavorites,
                shoppingList,
                setShoppingList,
                removeShoppingGroup
            }}
        >
            {children}
        </AppContext.Provider>
    );
}

// Правильний хук
export function useAppContext() {
    return useContext(AppContext);
}

export default AppProvider;
