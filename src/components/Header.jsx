import React from "react";
import { NavLink } from "react-router-dom";
export default function Header(){
    const activeStyle = {textDecoration : "underline"};
    
    return(
        <header style={{ background:"#ff6347", padding:"10px 20px"}}>
            <nav>
                <NavLink to = "/" style={({isActive}) => (isActive ? activeStyle : undefined)}>Home</NavLink>{" "}|{" "}
                <NavLink to = "/favorites" style={({isActive}) => (isActive ? activeStyle : undefined)}>Favorites</NavLink>{" "}|{" "}
                 <NavLink to = "/shopping" style={({isActive}) => (isActive ? activeStyle : undefined)}>Shopping</NavLink>
            </nav>
        </header>
    );
}