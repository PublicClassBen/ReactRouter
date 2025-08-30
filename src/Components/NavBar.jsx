import { NavLink } from 'react-router-dom';
import './NavBar.css';

const NavBar = () => {
    return (
        <nav className='NavBar'>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/mars">Mars</NavLink>
            <NavLink to="/venus">Venus</NavLink>
            <NavLink to="/orion_nebula">Orion Nebula</NavLink>
            <NavLink to="/andromeda_galaxy">Andromeda Galaxy</NavLink>
        </nav>
    )
}

export default NavBar;