import Navbar from "../components/Navbar";
import { Link, Outlet } from "react-router";

function Dashboard() {
  return (
    <>
    <Navbar/>
    <nav>
      <Link to="profile">Profile</Link>
      <br />
      <Link to="order">Order</Link>
    </nav>

    <Outlet/>
    </>
  );
}

export default Dashboard;