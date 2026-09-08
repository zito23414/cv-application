import { Link } from "react-router";

export default function ErrorPage() {
  return (
    <div className="error-page">
      <h1>Oops!</h1>

      <p>Sorry, something went wrong.</p>

      <Link to="/" className="nav-button">
        Back to Home
      </Link>
    </div>
  );
}
