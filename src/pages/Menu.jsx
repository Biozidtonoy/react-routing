import Navbar from "../components/Navbar";
import { Link, Outlet } from "react-router";

function Menu() {
  return (
    <>
    <Navbar/>
    <h1 className="text-3xl font-bold  text-center">We provide the best food Menu</h1>
    <nav>
      <Link to="burger">Burger</Link>
      <br />
      <Link to="pizza" >Pizza</Link>
    </nav>
    <Outlet/>
    </>
  );
}

export default Menu;