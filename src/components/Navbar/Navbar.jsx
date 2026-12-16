import { NavLink, Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
    return (
        <header className="navbar">
            <Link to="/" className="navbar-brand">
                <img className="logo-light" src="/images/logo.webp" alt="Abdul" width="1890" height="832" />
                <img className="logo-dark" src="/images/logo-dark.webp" alt="Abdul" width="1890" height="832" />
                <p>Software Engineer</p>
            </Link>

            <nav className="navbar-links">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/projects">Projects</NavLink>
            </nav>

            <Link to="/contact" className="navbar-contact">Contact</Link>
        </header>
    )
}

export default Navbar;
