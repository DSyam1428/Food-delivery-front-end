import React from "react";
import { Link } from "react-router";

const Navbar = () => {

    return (
        <nav>
            <ul>
                <li><Link to="Home">Home</Link></li>
                <li><Link to="Menu">Menu</Link></li>
                <li><Link to="Category">Categories</Link></li>
                <li><Link to="About">About</Link></li>
                <li><Link to="Contact">Contact</Link></li>
            </ul>
        </nav>
    )
}

export default Navbar;