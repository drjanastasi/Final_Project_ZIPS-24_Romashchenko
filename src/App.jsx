import React from "react";
import { BrowserRouter as Router, Routes , Route , Link} from "react-router-dom";
import  Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import Shopping from "./pages/Shopping";
import RecipeDetails from "./pages/RecipeDetails";
import "./App.css";
function App() {
  return(
    <Router>
      <nav className="navbar">
        <ul>
        <li><Link to = "/">Головна</Link></li>
        <li><Link to = "/favorites">Улюблені</Link></li>
        <li><Link to ="/shopping">Список покупок</Link></li>
        </ul>
      </nav>
      <Routes>
      <Route path = "/" element = {<Home />}/>
      <Route path = "/favorites" element = {<Favorites />}/>
      <Route path = "/shopping" element = {<Shopping />}/>
      <Route path = "/recipe/:id" element = {<RecipeDetails />}/>
      </Routes>
    </Router>
  );
}
export default App;