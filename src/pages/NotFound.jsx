import { Link } from "react-router";

Link;
function NotFound() {
  return (
    <>
      <h1>404 Page Not Found</h1>
      <p>The page does not exist.</p>
      <nav>
        <Link to="/">You can go back to the home Page by clicking this link</Link>
      </nav>
    </>
  );
}

export default NotFound;