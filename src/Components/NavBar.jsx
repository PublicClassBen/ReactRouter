import { NavLink } from 'react-router-dom';
import './NavBar.css';

const NavBar = () => {
    return (
        <nav className='NavBar'>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/Mars">Mars</NavLink>
            <NavLink to="/Venus">Venus</NavLink>
            <NavLink to="/Orion_Nebula">Orion Nebula</NavLink>
            <NavLink to="/Andromeda_Galaxy">Andromeda Galaxy</NavLink>
        </nav>
    )
}

export default NavBar;