import { Link } from "react-router";
import '../styles/navbar.css';

function Navbar() {
  return (
    <>
      <div className="navBar">
        <header>
          <h1 className="text-3xl font-bold">Mini Food</h1>
        </header>
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/menu">Menu</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/dashboard">Dashboard</Link>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}

export default Navbar;
