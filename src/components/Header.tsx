import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  return (
    <header>
      <h2>Student Tracker</h2>
      <nav className="nav-bar">
        <Link to="/">Home</Link> | <Link to="/list">Student List</Link> |{" "}
        <Link to="/add">Add Student</Link>
      </nav>
      <hr />
    </header>
  );
};

export default Header;
